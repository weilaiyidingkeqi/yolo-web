import * as ort from "onnxruntime-web";
import type { ExecutionProvider, ModelName, YoloModelConfig } from "./types";

export const MODELS: Record<ModelName, YoloModelConfig> = {
  yolo26n: {
    name: "yolo26n",
    url: "/models/yolo26n.onnx",
    outputFormat: "end2end",
    description: "YOLO26n · NMS-free 端到端 · 最新版 (2025)",
    sizeApproxMB: 9.9,
  },
  yolo11n: {
    name: "yolo11n",
    url: "/models/yolo11n.onnx",
    outputFormat: "classic",
    description: "YOLO11n · 经典 head · 稳定版 (2024)",
    sizeApproxMB: 10.5,
  },
};

interface SessionEntry {
  session: ort.InferenceSession;
  executionProvider: ExecutionProvider;
  inferenceCount: number;
  config: YoloModelConfig;
}

const sessionCache = new Map<ModelName, SessionEntry>();
const loadingPromises = new Map<ModelName, Promise<SessionEntry>>();
const RECYCLE_THRESHOLD = 400;
let wasmInitialized = false;

function initOrt() {
  if (wasmInitialized) return;
  ort.env.wasm.wasmPaths = "/ort/";
  if (typeof navigator !== "undefined") {
    ort.env.wasm.numThreads = Math.max(1, Math.min(4, navigator.hardwareConcurrency ?? 2));
  }
  wasmInitialized = true;
}

async function createSession(config: YoloModelConfig): Promise<SessionEntry> {
  initOrt();

  const tryEPs: Array<{ ep: ExecutionProvider; providers: ort.InferenceSession.SessionOptions["executionProviders"] }> = [
    { ep: "webgpu", providers: ["webgpu" as never] },
    { ep: "wasm", providers: ["wasm"] },
  ];

  let lastErr: unknown;
  for (const { ep, providers } of tryEPs) {
    try {
      const session = await ort.InferenceSession.create(config.url, {
        executionProviders: providers,
        graphOptimizationLevel: "all",
      });
      console.info(`[yolo/session] loaded ${config.name} on ${ep}`);
      return { session, executionProvider: ep, inferenceCount: 0, config };
    } catch (err) {
      console.warn(`[yolo/session] EP "${ep}" failed for ${config.name}:`, err);
      lastErr = err;
    }
  }
  throw new Error(`Failed to create ONNX session for ${config.name}: ${String(lastErr)}`);
}

export async function getSession(modelName: ModelName): Promise<SessionEntry> {
  const config = MODELS[modelName];
  if (!config) throw new Error(`Unknown model: ${modelName}`);

  let entry = sessionCache.get(modelName);

  if (entry && entry.inferenceCount >= RECYCLE_THRESHOLD) {
    console.info(`[yolo/session] recycling ${modelName} after ${entry.inferenceCount} inferences`);
    try {
      await entry.session.release();
    } catch (e) {
      console.warn("[yolo/session] release failed:", e);
    }
    sessionCache.delete(modelName);
    entry = undefined;
  }

  if (!entry) {
    let loading = loadingPromises.get(modelName);
    if (!loading) {
      loading = createSession(config);
      loadingPromises.set(modelName, loading);
    }
    try {
      entry = await loading;
      sessionCache.set(modelName, entry);
    } finally {
      loadingPromises.delete(modelName);
    }
  }

  entry.inferenceCount++;
  return entry;
}

export function getSessionStatus(modelName: ModelName): { loaded: boolean; ep?: ExecutionProvider; count?: number } {
  const entry = sessionCache.get(modelName);
  if (!entry) return { loaded: false };
  return { loaded: true, ep: entry.executionProvider, count: entry.inferenceCount };
}

export async function disposeAll() {
  for (const [name, entry] of sessionCache.entries()) {
    try {
      await entry.session.release();
    } catch (e) {
      console.warn(`[yolo/session] dispose ${name} failed:`, e);
    }
  }
  sessionCache.clear();
}

if (typeof document !== "undefined") {
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      console.debug("[yolo/session] page hidden — sessions kept, frame loop should pause externally");
    }
  });
}
