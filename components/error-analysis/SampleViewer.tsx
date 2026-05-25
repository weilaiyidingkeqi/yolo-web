"use client";

import { useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Loader2 } from "lucide-react";
import type { InferenceResult } from "@/lib/yolo";
import type { Sample } from "@/lib/error-analysis/data";
import {
  computeMetrics,
  matchDetections,
  type MatchResult,
} from "@/lib/error-analysis/metrics";
import { LayerOverlay } from "./LayerOverlay";
import { useT } from "@/lib/i18n/context";

const COLOR_GT = "#10b981";
const COLOR_Y26 = "#a78bfa";
const COLOR_Y11 = "#f59e0b";

interface Props {
  sample: Sample;
  y26: InferenceResult | null;
  y11: InferenceResult | null;
  running: boolean;
}

export function SampleViewer({ sample, y26, y11, running }: Props) {
  const [layers, setLayers] = useState({ gt: true, y26: true, y11: true });
  const iouThreshold = 0.5;
  const { t, locale } = useT();

  const y26Match = useMemo(
    () => (y26 ? matchDetections(y26.detections, sample.groundTruth, iouThreshold) : null),
    [y26, sample]
  );
  const y11Match = useMemo(
    () => (y11 ? matchDetections(y11.detections, sample.groundTruth, iouThreshold) : null),
    [y11, sample]
  );
  const y26Metrics = y26Match ? computeMetrics(y26Match) : null;
  const y11Metrics = y11Match ? computeMetrics(y11Match) : null;

  return (
    <div className="grid lg:grid-cols-[2fr_1fr] gap-4">
      <Card className="p-2">
        <div className="relative w-full bg-muted rounded-md overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={sample.url} alt={sample.id} className="w-full h-auto block" />
          {layers.gt && (
            <LayerOverlay
              boxes={sample.groundTruth.map((g) => ({
                ...g,
                label: `GT·${locale === "zh" ? g.classNameZh : g.className}`,
              }))}
              color={COLOR_GT}
              sourceWidth={sample.width}
              sourceHeight={sample.height}
              dashed
            />
          )}
          {layers.y26 && y26 && (
            <LayerOverlay
              boxes={y26.detections.map((d) => ({
                ...d,
                label: `Y26·${locale === "zh" ? d.classNameZh : d.className}`,
              }))}
              color={COLOR_Y26}
              sourceWidth={sample.width}
              sourceHeight={sample.height}
            />
          )}
          {layers.y11 && y11 && (
            <LayerOverlay
              boxes={y11.detections.map((d) => ({
                ...d,
                label: `Y11·${locale === "zh" ? d.classNameZh : d.className}`,
              }))}
              color={COLOR_Y11}
              sourceWidth={sample.width}
              sourceHeight={sample.height}
            />
          )}
          {running && (
            <div className="absolute inset-0 bg-background/60 flex items-center justify-center backdrop-blur-sm">
              <div className="flex items-center gap-2 bg-background/90 px-4 py-2 rounded-full shadow text-sm">
                <Loader2 className="h-4 w-4 animate-spin" />
                {t.errorAnalysis.running}
              </div>
            </div>
          )}
        </div>
        <div className="flex flex-wrap gap-4 mt-3 px-2 text-xs">
          <label className="flex items-center gap-2 cursor-pointer">
            <Checkbox
              checked={layers.gt}
              onCheckedChange={(c) => setLayers((s) => ({ ...s, gt: !!c }))}
            />
            <span style={{ color: COLOR_GT }} className="font-medium font-mono">
              ━━ {t.errorAnalysis.layerGT} ({sample.groundTruth.length})
            </span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <Checkbox
              checked={layers.y26}
              onCheckedChange={(c) => setLayers((s) => ({ ...s, y26: !!c }))}
            />
            <span style={{ color: COLOR_Y26 }} className="font-medium font-mono">
              ━━ {t.errorAnalysis.layerY26} ({y26?.detections.length ?? "-"})
            </span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <Checkbox
              checked={layers.y11}
              onCheckedChange={(c) => setLayers((s) => ({ ...s, y11: !!c }))}
            />
            <span style={{ color: COLOR_Y11 }} className="font-medium font-mono">
              ━━ {t.errorAnalysis.layerY11} ({y11?.detections.length ?? "-"})
            </span>
          </label>
        </div>
      </Card>

      <Card className="p-4 space-y-4 h-fit">
        <div>
          <div className="section-eyebrow mb-3">{t.errorAnalysis.metricsTitle}</div>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-[10px] text-muted-foreground border-b uppercase tracking-wider">
                <th className="text-left py-2 font-medium">{t.errorAnalysis.modelHeader}</th>
                <th className="text-right py-2 px-1 font-medium">TP</th>
                <th className="text-right py-2 px-1 font-medium">FP</th>
                <th className="text-right py-2 px-1 font-medium">FN</th>
                <th className="text-right py-2 px-1 font-medium">P</th>
                <th className="text-right py-2 px-1 font-medium">R</th>
                <th className="text-right py-2 px-1 font-medium">F1</th>
              </tr>
            </thead>
            <tbody>
              <ModelRow color={COLOR_Y26} name="Y26" match={y26Match} metrics={y26Metrics} />
              <ModelRow color={COLOR_Y11} name="Y11" match={y11Match} metrics={y11Metrics} />
            </tbody>
          </table>
        </div>

        <div className="text-xs text-muted-foreground font-mono pt-2 border-t border-border">
          {t.errorAnalysis.iouLabel}: {iouThreshold.toFixed(2)} · {sample.split}/{sample.id}
        </div>

        {y26Match && y11Match && (
          <ErrorBreakdown y26={y26Match} y11={y11Match} locale={locale} />
        )}
      </Card>
    </div>
  );
}

function ModelRow({
  color,
  name,
  match,
  metrics,
}: {
  color: string;
  name: string;
  match: MatchResult | null;
  metrics: { precision: number; recall: number; f1: number } | null;
}) {
  if (!match || !metrics) {
    return (
      <tr className="border-b last:border-0">
        <td className="py-2 font-mono font-medium" style={{ color }}>
          {name}
        </td>
        <td colSpan={6} className="text-center text-muted-foreground text-xs">
          -
        </td>
      </tr>
    );
  }
  return (
    <tr className="border-b last:border-0">
      <td className="py-2 font-mono font-medium" style={{ color }}>
        {name}
      </td>
      <td className="text-right px-1 font-mono tabular-nums">{match.tp}</td>
      <td className="text-right px-1 font-mono tabular-nums text-destructive">{match.fp}</td>
      <td className="text-right px-1 font-mono tabular-nums text-destructive">{match.fn}</td>
      <td className="text-right px-1 font-mono tabular-nums">{(metrics.precision * 100).toFixed(0)}%</td>
      <td className="text-right px-1 font-mono tabular-nums">{(metrics.recall * 100).toFixed(0)}%</td>
      <td className="text-right px-1 font-mono tabular-nums font-bold">{(metrics.f1 * 100).toFixed(0)}%</td>
    </tr>
  );
}

function ErrorBreakdown({
  y26,
  y11,
  locale,
}: {
  y26: MatchResult;
  y11: MatchResult;
  locale: "zh" | "en";
}) {
  const { t } = useT();
  const hasErrors = y26.fp + y26.fn + y11.fp + y11.fn > 0;
  if (!hasErrors) return null;

  const list = (m: MatchResult, color: string, name: string) => {
    if (m.fp === 0 && m.fn === 0) {
      return (
        <div className="text-xs text-muted-foreground py-1">
          <span style={{ color }} className="font-mono">{name}</span>: ✓
        </div>
      );
    }
    return (
      <div className="text-xs space-y-1">
        <div className="font-mono" style={{ color }}>{name}</div>
        {m.unmatchedPreds.length > 0 && (
          <div className="text-destructive">
            FP: {m.unmatchedPreds.map((d) => locale === "zh" ? d.classNameZh : d.className).join(", ")}
          </div>
        )}
        {m.unmatchedGT.length > 0 && (
          <div className="text-amber-600">
            FN: {m.unmatchedGT.map((g) => locale === "zh" ? g.classNameZh : g.className).join(", ")}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="pt-2 border-t border-border">
      <div className="section-eyebrow mb-2">{t.errorAnalysis.errorsLabel}</div>
      <div className="space-y-2">
        {list(y26, COLOR_Y26, "YOLO26n")}
        {list(y11, COLOR_Y11, "YOLO11n")}
      </div>
    </div>
  );
}
