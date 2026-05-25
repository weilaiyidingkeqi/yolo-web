import type { Detection, LetterboxInfo } from "./types";
import { classLabel } from "./labels";

/**
 * Parse YOLO11/YOLOv8 classic output.
 * Shape: (1, 84, 8400) - 8400 anchors, each with [cx, cy, w, h, class_0_score, ..., class_79_score]
 * Layout is channel-first: data[c * 8400 + i] = channel c value for anchor i.
 * Confidence per anchor = max class score; class = argmax.
 * Requires JS-side NMS.
 */
export function postprocessClassic(
  raw: Float32Array,
  info: LetterboxInfo,
  sourceWidth: number,
  sourceHeight: number,
  confThreshold: number,
  iouThreshold: number,
  maxDetections: number = 100,
  numClasses: number = 80
): Detection[] {
  const numAnchors = raw.length / (4 + numClasses);
  if (!Number.isInteger(numAnchors)) {
    console.warn("[postprocessClassic] unexpected output length", raw.length);
    return [];
  }

  const raws: Detection[] = [];

  for (let i = 0; i < numAnchors; i++) {
    let bestScore = 0;
    let bestClass = -1;
    for (let c = 0; c < numClasses; c++) {
      const score = raw[(4 + c) * numAnchors + i];
      if (score > bestScore) {
        bestScore = score;
        bestClass = c;
      }
    }
    if (bestScore < confThreshold || bestClass < 0) continue;

    const cx = raw[0 * numAnchors + i];
    const cy = raw[1 * numAnchors + i];
    const w = raw[2 * numAnchors + i];
    const h = raw[3 * numAnchors + i];

    const x1Box = (cx - w / 2 - info.padW) / info.ratio;
    const y1Box = (cy - h / 2 - info.padH) / info.ratio;
    const x2Box = (cx + w / 2 - info.padW) / info.ratio;
    const y2Box = (cy + h / 2 - info.padH) / info.ratio;

    raws.push({
      x1: Math.max(0, Math.min(sourceWidth, x1Box)),
      y1: Math.max(0, Math.min(sourceHeight, y1Box)),
      x2: Math.max(0, Math.min(sourceWidth, x2Box)),
      y2: Math.max(0, Math.min(sourceHeight, y2Box)),
      confidence: bestScore,
      classId: bestClass,
      className: classLabel(bestClass, "en"),
      classNameZh: classLabel(bestClass, "zh"),
    });
  }

  return nonMaxSuppression(raws, iouThreshold, maxDetections);
}

function iou(a: Detection, b: Detection): number {
  const x1 = Math.max(a.x1, b.x1);
  const y1 = Math.max(a.y1, b.y1);
  const x2 = Math.min(a.x2, b.x2);
  const y2 = Math.min(a.y2, b.y2);
  const inter = Math.max(0, x2 - x1) * Math.max(0, y2 - y1);
  if (inter === 0) return 0;
  const areaA = (a.x2 - a.x1) * (a.y2 - a.y1);
  const areaB = (b.x2 - b.x1) * (b.y2 - b.y1);
  return inter / (areaA + areaB - inter);
}

function nonMaxSuppression(
  detections: Detection[],
  iouThreshold: number,
  maxDetections: number
): Detection[] {
  const sorted = [...detections].sort((a, b) => b.confidence - a.confidence);
  const kept: Detection[] = [];
  const suppressed = new Array<boolean>(sorted.length).fill(false);

  for (let i = 0; i < sorted.length && kept.length < maxDetections; i++) {
    if (suppressed[i]) continue;
    const a = sorted[i];
    kept.push(a);
    for (let j = i + 1; j < sorted.length; j++) {
      if (suppressed[j]) continue;
      const b = sorted[j];
      if (b.classId === a.classId && iou(a, b) > iouThreshold) {
        suppressed[j] = true;
      }
    }
  }

  return kept;
}
