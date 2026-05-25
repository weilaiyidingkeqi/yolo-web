export interface Detection {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  confidence: number;
  classId: number;
  className: string;
  classNameZh: string;
}

export interface LetterboxInfo {
  ratio: number;
  padW: number;
  padH: number;
  newW: number;
  newH: number;
}

export interface InferenceResult {
  detections: Detection[];
  preprocessMs: number;
  inferenceMs: number;
  postprocessMs: number;
  totalMs: number;
  executionProvider: ExecutionProvider;
  modelName: ModelName;
  sourceWidth: number;
  sourceHeight: number;
}

export type ExecutionProvider = "webgpu" | "wasm" | "unknown";

export type ModelName = "yolo26n" | "yolo11n";

export interface YoloModelConfig {
  name: ModelName;
  url: string;
  outputFormat: "end2end" | "classic";
  description: string;
  sizeApproxMB: number;
}

export interface DetectionSettings {
  modelName: ModelName;
  confThreshold: number;
  iouThreshold: number;
  inputSize: 320 | 480 | 640;
  maxDetections: number;
}

export const DEFAULT_SETTINGS: DetectionSettings = {
  modelName: "yolo26n",
  confThreshold: 0.25,
  iouThreshold: 0.45,
  inputSize: 640,
  maxDetections: 100,
};
