"use client";

import { create } from "zustand";
import {
  DEFAULT_SETTINGS,
  type DetectionSettings,
  type InferenceResult,
  type ModelName,
} from "@/lib/yolo";

export interface AggregateStats {
  totalDetections: number;
  totalFrames: number;
  classCounts: Record<number, number>;
  confidenceBins: number[];
  fpsHistory: number[];
  latencyHistory: number[];
  lastUpdateMs: number;
}

const emptyStats = (): AggregateStats => ({
  totalDetections: 0,
  totalFrames: 0,
  classCounts: {},
  confidenceBins: new Array(10).fill(0),
  fpsHistory: [],
  latencyHistory: [],
  lastUpdateMs: 0,
});

interface AppStore extends DetectionSettings {
  lastResult: InferenceResult | null;
  modelLoading: boolean;
  stats: AggregateStats;

  setModel: (n: ModelName) => void;
  setConfThreshold: (v: number) => void;
  setIouThreshold: (v: number) => void;
  setInputSize: (v: 320 | 480 | 640) => void;
  setMaxDetections: (n: number) => void;
  setLoading: (b: boolean) => void;
  setResult: (r: InferenceResult | null) => void;
  resetStats: () => void;
}

function nextStats(prev: AggregateStats, result: InferenceResult): AggregateStats {
  const classCounts = { ...prev.classCounts };
  const confidenceBins = [...prev.confidenceBins];
  let totalDetections = prev.totalDetections;

  for (const d of result.detections) {
    classCounts[d.classId] = (classCounts[d.classId] ?? 0) + 1;
    const bin = Math.min(9, Math.max(0, Math.floor(d.confidence * 10)));
    confidenceBins[bin]++;
    totalDetections++;
  }

  const fps = result.totalMs > 0 ? 1000 / result.totalMs : 0;
  const fpsHistory = [...prev.fpsHistory, fps].slice(-60);
  const latencyHistory = [...prev.latencyHistory, result.totalMs].slice(-60);

  return {
    totalDetections,
    totalFrames: prev.totalFrames + 1,
    classCounts,
    confidenceBins,
    fpsHistory,
    latencyHistory,
    lastUpdateMs: Date.now(),
  };
}

export const useApp = create<AppStore>((set) => ({
  ...DEFAULT_SETTINGS,
  lastResult: null,
  modelLoading: false,
  stats: emptyStats(),

  setModel: (modelName) => set({ modelName }),
  setConfThreshold: (confThreshold) => set({ confThreshold }),
  setIouThreshold: (iouThreshold) => set({ iouThreshold }),
  setInputSize: (inputSize) => set({ inputSize }),
  setMaxDetections: (maxDetections) => set({ maxDetections }),
  setLoading: (modelLoading) => set({ modelLoading }),
  setResult: (lastResult) =>
    set((state) => {
      if (!lastResult) return { lastResult };
      return { lastResult, stats: nextStats(state.stats, lastResult) };
    }),
  resetStats: () => set({ stats: emptyStats() }),
}));
