import type { Detection } from "@/lib/yolo";
import type { GTBox } from "./data";

export interface PerClassStats {
  tp: number;
  fp: number;
  fn: number;
}

export interface MatchResult {
  tp: number;
  fp: number;
  fn: number;
  perClass: Record<number, PerClassStats>;
  matched: Array<{ pred: Detection; gt: GTBox; iou: number }>;
  unmatchedPreds: Detection[];
  unmatchedGT: GTBox[];
  iouThreshold: number;
}

export interface MetricsSummary {
  precision: number;
  recall: number;
  f1: number;
}

interface BoxLike {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export function iou(a: BoxLike, b: BoxLike): number {
  const x1 = Math.max(a.x1, b.x1);
  const y1 = Math.max(a.y1, b.y1);
  const x2 = Math.min(a.x2, b.x2);
  const y2 = Math.min(a.y2, b.y2);
  const inter = Math.max(0, x2 - x1) * Math.max(0, y2 - y1);
  if (inter <= 0) return 0;
  const areaA = (a.x2 - a.x1) * (a.y2 - a.y1);
  const areaB = (b.x2 - b.x1) * (b.y2 - b.y1);
  const union = areaA + areaB - inter;
  return union > 0 ? inter / union : 0;
}

export function matchDetections(
  preds: Detection[],
  gts: GTBox[],
  iouThreshold: number = 0.5
): MatchResult {
  const sortedPreds = [...preds].sort((a, b) => b.confidence - a.confidence);
  const usedGT = new Set<number>();
  const matched: MatchResult["matched"] = [];
  const unmatchedPreds: Detection[] = [];

  for (const pred of sortedPreds) {
    let bestIou = 0;
    let bestIdx = -1;
    for (let i = 0; i < gts.length; i++) {
      if (usedGT.has(i)) continue;
      if (gts[i].classId !== pred.classId) continue;
      const score = iou(pred, gts[i]);
      if (score > bestIou) {
        bestIou = score;
        bestIdx = i;
      }
    }
    if (bestIdx >= 0 && bestIou >= iouThreshold) {
      matched.push({ pred, gt: gts[bestIdx], iou: bestIou });
      usedGT.add(bestIdx);
    } else {
      unmatchedPreds.push(pred);
    }
  }

  const unmatchedGT = gts.filter((_, i) => !usedGT.has(i));

  const perClass: Record<number, PerClassStats> = {};
  const ensure = (cid: number) => {
    if (!perClass[cid]) perClass[cid] = { tp: 0, fp: 0, fn: 0 };
    return perClass[cid];
  };
  for (const m of matched) ensure(m.gt.classId).tp++;
  for (const p of unmatchedPreds) ensure(p.classId).fp++;
  for (const g of unmatchedGT) ensure(g.classId).fn++;

  return {
    tp: matched.length,
    fp: unmatchedPreds.length,
    fn: unmatchedGT.length,
    perClass,
    matched,
    unmatchedPreds,
    unmatchedGT,
    iouThreshold,
  };
}

export function computeMetrics(m: { tp: number; fp: number; fn: number }): MetricsSummary {
  const { tp, fp, fn } = m;
  const precision = tp + fp > 0 ? tp / (tp + fp) : 0;
  const recall = tp + fn > 0 ? tp / (tp + fn) : 0;
  const f1 = precision + recall > 0 ? (2 * precision * recall) / (precision + recall) : 0;
  return { precision, recall, f1 };
}

export function aggregateMatches(matches: MatchResult[]): {
  tp: number;
  fp: number;
  fn: number;
  perClass: Record<number, PerClassStats>;
} {
  let tp = 0;
  let fp = 0;
  let fn = 0;
  const perClass: Record<number, PerClassStats> = {};
  for (const m of matches) {
    tp += m.tp;
    fp += m.fp;
    fn += m.fn;
    for (const [cidStr, stats] of Object.entries(m.perClass)) {
      const cid = Number(cidStr);
      if (!perClass[cid]) perClass[cid] = { tp: 0, fp: 0, fn: 0 };
      perClass[cid].tp += stats.tp;
      perClass[cid].fp += stats.fp;
      perClass[cid].fn += stats.fn;
    }
  }
  return { tp, fp, fn, perClass };
}
