import type { Detection, LetterboxInfo } from "./types";
import { classLabel } from "./labels";

/**
 * Parse YOLO26 end-to-end (NMS-free) output.
 * Shape: (1, 300, 6) - 300 max detections, each [x1, y1, x2, y2, conf, class_id]
 * Coordinates are in the model's letterboxed input space (e.g., 640x640).
 */
export function postprocessEnd2End(
  raw: Float32Array,
  info: LetterboxInfo,
  sourceWidth: number,
  sourceHeight: number,
  confThreshold: number,
  maxDetections: number = 300
): Detection[] {
  const detections: Detection[] = [];
  const numCandidates = Math.min(maxDetections, raw.length / 6);

  for (let i = 0; i < numCandidates; i++) {
    const offset = i * 6;
    const conf = raw[offset + 4];
    if (conf < confThreshold) continue;

    const classId = raw[offset + 5] | 0;
    const x1Box = (raw[offset + 0] - info.padW) / info.ratio;
    const y1Box = (raw[offset + 1] - info.padH) / info.ratio;
    const x2Box = (raw[offset + 2] - info.padW) / info.ratio;
    const y2Box = (raw[offset + 3] - info.padH) / info.ratio;

    detections.push({
      x1: Math.max(0, Math.min(sourceWidth, x1Box)),
      y1: Math.max(0, Math.min(sourceHeight, y1Box)),
      x2: Math.max(0, Math.min(sourceWidth, x2Box)),
      y2: Math.max(0, Math.min(sourceHeight, y2Box)),
      confidence: conf,
      classId,
      className: classLabel(classId, "en"),
      classNameZh: classLabel(classId, "zh"),
    });
  }

  detections.sort((a, b) => b.confidence - a.confidence);
  return detections;
}
