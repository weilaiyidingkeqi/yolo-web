import type { Detection, InferenceResult, ModelName } from "@/lib/yolo";

export interface ExportFrameData {
  frameIndex: number;
  videoTime?: number;
  timestamp: string;
  inferenceMs: number;
  preprocessMs: number;
  postprocessMs: number;
  totalMs: number;
  detections: Detection[];
}

export interface ExportMetadata {
  source: "image" | "video" | "webcam";
  filename?: string;
  fileSize?: number;
  videoDuration?: number;
  videoFps?: number;
  sourceWidth: number;
  sourceHeight: number;
  model: ModelName;
  executionProvider: string;
  inputSize: number;
  confThreshold: number;
  iouThreshold?: number;
  exportedAt: string;
}

export interface ExportPayload {
  metadata: ExportMetadata;
  frames: ExportFrameData[];
  summary: {
    totalFrames: number;
    totalDetections: number;
    classCounts: Record<string, number>;
    classCountsZh: Record<string, number>;
    avgInferenceMs: number;
    avgTotalMs: number;
  };
}

export function buildExportPayload(
  results: InferenceResult[],
  metadata: Omit<ExportMetadata, "exportedAt" | "sourceWidth" | "sourceHeight" | "model" | "executionProvider">,
  perFrameExtra?: { videoTimes?: number[] }
): ExportPayload {
  if (results.length === 0) {
    throw new Error("Cannot build export payload from empty results");
  }
  const first = results[0];

  const frames: ExportFrameData[] = results.map((r, i) => ({
    frameIndex: i,
    videoTime: perFrameExtra?.videoTimes?.[i],
    timestamp: new Date().toISOString(),
    inferenceMs: round1(r.inferenceMs),
    preprocessMs: round1(r.preprocessMs),
    postprocessMs: round1(r.postprocessMs),
    totalMs: round1(r.totalMs),
    detections: r.detections.map((d) => ({
      ...d,
      x1: Math.round(d.x1 * 10) / 10,
      y1: Math.round(d.y1 * 10) / 10,
      x2: Math.round(d.x2 * 10) / 10,
      y2: Math.round(d.y2 * 10) / 10,
      confidence: Math.round(d.confidence * 10000) / 10000,
    })),
  }));

  const classCounts: Record<string, number> = {};
  const classCountsZh: Record<string, number> = {};
  let totalDetections = 0;
  let sumInf = 0;
  let sumTotal = 0;

  for (const r of results) {
    sumInf += r.inferenceMs;
    sumTotal += r.totalMs;
    for (const d of r.detections) {
      classCounts[d.className] = (classCounts[d.className] ?? 0) + 1;
      classCountsZh[d.classNameZh] = (classCountsZh[d.classNameZh] ?? 0) + 1;
      totalDetections++;
    }
  }

  return {
    metadata: {
      ...metadata,
      sourceWidth: first.sourceWidth,
      sourceHeight: first.sourceHeight,
      model: first.modelName,
      executionProvider: first.executionProvider,
      exportedAt: new Date().toISOString(),
    },
    frames,
    summary: {
      totalFrames: results.length,
      totalDetections,
      classCounts,
      classCountsZh,
      avgInferenceMs: round1(sumInf / results.length),
      avgTotalMs: round1(sumTotal / results.length),
    },
  };
}

export function downloadJson(payload: ExportPayload, suggestedName: string) {
  const json = JSON.stringify(payload, null, 2);
  const blob = new Blob([json], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = suggestedName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function round1(n: number) {
  return Math.round(n * 10) / 10;
}
