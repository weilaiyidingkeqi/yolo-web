import * as ort from "onnxruntime-web";
import type { LetterboxInfo } from "./types";

type ImageSource =
  | HTMLImageElement
  | HTMLCanvasElement
  | HTMLVideoElement
  | ImageBitmap
  | ImageData;

function getSourceSize(source: ImageSource): { width: number; height: number } {
  if (source instanceof HTMLImageElement) {
    return { width: source.naturalWidth, height: source.naturalHeight };
  }
  if (source instanceof HTMLVideoElement) {
    return { width: source.videoWidth, height: source.videoHeight };
  }
  return { width: source.width, height: source.height };
}

let scratchCanvas: HTMLCanvasElement | null = null;
let scratchCtx: CanvasRenderingContext2D | null = null;

function getScratchCanvas(size: number): { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D } {
  if (!scratchCanvas) {
    scratchCanvas = document.createElement("canvas");
    scratchCtx = scratchCanvas.getContext("2d", { willReadFrequently: true });
  }
  if (scratchCanvas.width !== size || scratchCanvas.height !== size) {
    scratchCanvas.width = size;
    scratchCanvas.height = size;
  }
  if (!scratchCtx) {
    throw new Error("Failed to get 2D context for preprocess scratch canvas");
  }
  return { canvas: scratchCanvas, ctx: scratchCtx };
}

export function preprocess(
  source: ImageSource,
  inputSize: number = 640
): { tensor: ort.Tensor; info: LetterboxInfo; sourceWidth: number; sourceHeight: number } {
  const { width: srcW, height: srcH } = getSourceSize(source);
  if (!srcW || !srcH) {
    throw new Error("Source image has zero dimensions (image not loaded?)");
  }

  const ratio = Math.min(inputSize / srcW, inputSize / srcH);
  const newW = Math.round(srcW * ratio);
  const newH = Math.round(srcH * ratio);
  const padW = (inputSize - newW) / 2;
  const padH = (inputSize - newH) / 2;

  const { ctx } = getScratchCanvas(inputSize);

  ctx.fillStyle = "rgb(114, 114, 114)";
  ctx.fillRect(0, 0, inputSize, inputSize);

  if (source instanceof ImageData) {
    const temp = document.createElement("canvas");
    temp.width = source.width;
    temp.height = source.height;
    temp.getContext("2d")!.putImageData(source, 0, 0);
    ctx.drawImage(temp, padW, padH, newW, newH);
  } else {
    ctx.drawImage(source as CanvasImageSource, padW, padH, newW, newH);
  }

  const { data: pixels } = ctx.getImageData(0, 0, inputSize, inputSize);
  const planeSize = inputSize * inputSize;
  const tensorData = new Float32Array(3 * planeSize);

  for (let i = 0; i < planeSize; i++) {
    const j = i * 4;
    tensorData[i] = pixels[j] / 255;
    tensorData[i + planeSize] = pixels[j + 1] / 255;
    tensorData[i + 2 * planeSize] = pixels[j + 2] / 255;
  }

  const tensor = new ort.Tensor("float32", tensorData, [1, 3, inputSize, inputSize]);
  return {
    tensor,
    info: { ratio, padW, padH, newW, newH },
    sourceWidth: srcW,
    sourceHeight: srcH,
  };
}
