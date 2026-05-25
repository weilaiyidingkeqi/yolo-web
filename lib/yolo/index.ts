import { preprocess } from "./preprocess";
import { postprocessEnd2End } from "./postprocess";
import { postprocessClassic } from "./postprocess-legacy";
import { getSession, MODELS } from "./session";
import type { Detection, DetectionSettings, InferenceResult, ModelName } from "./types";

type ImageSource =
  | HTMLImageElement
  | HTMLCanvasElement
  | HTMLVideoElement
  | ImageBitmap
  | ImageData;

export async function runDetection(
  source: ImageSource,
  settings: DetectionSettings
): Promise<InferenceResult> {
  const config = MODELS[settings.modelName];
  const entry = await getSession(settings.modelName);

  const preStart = performance.now();
  const { tensor, info, sourceWidth, sourceHeight } = preprocess(source, settings.inputSize);
  const preprocessMs = performance.now() - preStart;

  const infStart = performance.now();
  const inputName = entry.session.inputNames[0] ?? "images";
  const outputs = await entry.session.run({ [inputName]: tensor });
  const inferenceMs = performance.now() - infStart;

  const outName = entry.session.outputNames[0];
  const outputTensor = outputs[outName];
  const data = outputTensor.data as Float32Array;

  const postStart = performance.now();
  let detections: Detection[];
  if (config.outputFormat === "end2end") {
    detections = postprocessEnd2End(
      data,
      info,
      sourceWidth,
      sourceHeight,
      settings.confThreshold,
      settings.maxDetections
    );
  } else {
    detections = postprocessClassic(
      data,
      info,
      sourceWidth,
      sourceHeight,
      settings.confThreshold,
      settings.iouThreshold,
      settings.maxDetections
    );
  }
  const postprocessMs = performance.now() - postStart;
  const totalMs = preprocessMs + inferenceMs + postprocessMs;

  return {
    detections,
    preprocessMs,
    inferenceMs,
    postprocessMs,
    totalMs,
    executionProvider: entry.executionProvider,
    modelName: settings.modelName,
    sourceWidth,
    sourceHeight,
  };
}

export { MODELS, getSession, getSessionStatus, disposeAll } from "./session";
export { COCO_CLASSES, classLabel, classColor } from "./labels";
export type {
  Detection,
  DetectionSettings,
  InferenceResult,
  ModelName,
  ExecutionProvider,
  YoloModelConfig,
  LetterboxInfo,
} from "./types";
export { DEFAULT_SETTINGS } from "./types";
