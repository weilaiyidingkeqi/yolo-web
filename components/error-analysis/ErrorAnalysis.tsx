"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, Play } from "lucide-react";
import { runDetection, type InferenceResult } from "@/lib/yolo";
import { useApp } from "@/lib/store/settings";
import { useT } from "@/lib/i18n/context";
import { loadCoco8Manifest, type Sample, type SampleManifest } from "@/lib/error-analysis/data";
import {
  aggregateMatches,
  computeMetrics,
  matchDetections,
} from "@/lib/error-analysis/metrics";
import { SampleCard } from "./SampleCard";
import { SampleViewer } from "./SampleViewer";

interface SampleResults {
  y26: InferenceResult | null;
  y11: InferenceResult | null;
}

async function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load ${url}`));
    img.src = url;
  });
}

export function ErrorAnalysis() {
  const [manifest, setManifest] = useState<SampleManifest | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [results, setResults] = useState<Record<string, SampleResults>>({});
  const [runningId, setRunningId] = useState<string | null>(null);
  const [runningAll, setRunningAll] = useState(false);
  const [progress, setProgress] = useState(0);
  const { t } = useT();

  useEffect(() => {
    loadCoco8Manifest()
      .then((m) => {
        setManifest(m);
        if (m.samples.length > 0) setSelectedId(m.samples[0].id);
      })
      .catch((e) => console.error("[ErrorAnalysis] manifest load failed:", e));
  }, []);

  const runOnSample = useCallback(async (sample: Sample): Promise<SampleResults> => {
    const img = await loadImage(sample.url);
    const baseSettings = useApp.getState();
    const settings = {
      confThreshold: baseSettings.confThreshold,
      iouThreshold: baseSettings.iouThreshold,
      inputSize: baseSettings.inputSize,
      maxDetections: baseSettings.maxDetections,
    };
    const y26 = await runDetection(img, { ...settings, modelName: "yolo26n" });
    const y11 = await runDetection(img, { ...settings, modelName: "yolo11n" });
    return { y26, y11 };
  }, []);

  const handleSelect = async (sample: Sample) => {
    setSelectedId(sample.id);
    if (results[sample.id] || runningId === sample.id) return;
    setRunningId(sample.id);
    try {
      const r = await runOnSample(sample);
      setResults((prev) => ({ ...prev, [sample.id]: r }));
    } catch (e) {
      console.error("[ErrorAnalysis] detect failed:", e);
    } finally {
      setRunningId(null);
    }
  };

  const handleRunAll = async () => {
    if (!manifest || runningAll) return;
    setRunningAll(true);
    setProgress(0);
    for (let i = 0; i < manifest.samples.length; i++) {
      const sample = manifest.samples[i];
      if (!results[sample.id]) {
        try {
          const r = await runOnSample(sample);
          setResults((prev) => ({ ...prev, [sample.id]: r }));
        } catch (e) {
          console.error("[ErrorAnalysis] runAll error on", sample.id, e);
        }
      }
      setProgress(((i + 1) / manifest.samples.length) * 100);
    }
    setRunningAll(false);
  };

  const aggregate = useMemo(() => {
    if (!manifest) return null;
    const y26Matches = [];
    const y11Matches = [];
    for (const sample of manifest.samples) {
      const r = results[sample.id];
      if (!r) continue;
      if (r.y26) y26Matches.push(matchDetections(r.y26.detections, sample.groundTruth, 0.5));
      if (r.y11) y11Matches.push(matchDetections(r.y11.detections, sample.groundTruth, 0.5));
    }
    if (y26Matches.length === 0 && y11Matches.length === 0) return null;
    return {
      y26: y26Matches.length > 0 ? aggregateMatches(y26Matches) : null,
      y11: y11Matches.length > 0 ? aggregateMatches(y11Matches) : null,
      processed: Math.max(y26Matches.length, y11Matches.length),
    };
  }, [results, manifest]);

  if (!manifest) {
    return (
      <section id="error-analysis" className="relative w-full border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="text-center text-muted-foreground flex items-center justify-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin" />
            {t.errorAnalysis.loading}
          </div>
        </div>
      </section>
    );
  }

  const selected = manifest.samples.find((s) => s.id === selectedId);
  const selectedResults = selectedId ? results[selectedId] : undefined;

  return (
    <section id="error-analysis" className="relative w-full border-b border-border">
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="section-eyebrow mb-3">{t.errorAnalysis.eyebrow}</div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-3">
              {t.errorAnalysis.title}
            </h2>
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl">
              {t.errorAnalysis.subtitle}
            </p>
          </div>
          <Button onClick={handleRunAll} disabled={runningAll} className="gap-2">
            {runningAll ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                {progress.toFixed(0)}%
              </>
            ) : (
              <>
                <Play className="h-4 w-4" />
                {t.errorAnalysis.runAll}
              </>
            )}
          </Button>
        </div>

        <div className="grid grid-cols-4 md:grid-cols-8 gap-2 mb-6">
          {manifest.samples.map((sample) => (
            <SampleCard
              key={sample.id}
              sample={sample}
              selected={selectedId === sample.id}
              onClick={() => handleSelect(sample)}
              hasResult={!!results[sample.id]}
            />
          ))}
        </div>

        {selected && (
          <SampleViewer
            sample={selected}
            y26={selectedResults?.y26 ?? null}
            y11={selectedResults?.y11 ?? null}
            running={runningId === selected.id}
          />
        )}

        {aggregate && (
          <Card className="mt-6 p-6">
            <div className="section-eyebrow mb-4">
              {t.errorAnalysis.aggregateTitle(aggregate.processed, manifest.samples.length)}
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[640px]">
                <thead>
                  <tr className="text-[10px] text-muted-foreground border-b uppercase tracking-wider">
                    <th className="text-left py-2 font-medium">{t.errorAnalysis.modelHeader}</th>
                    <th className="text-right py-2 px-2 font-medium">{t.errorAnalysis.totalPredsHeader}</th>
                    <th className="text-right py-2 px-2 font-medium">TP</th>
                    <th className="text-right py-2 px-2 font-medium">FP</th>
                    <th className="text-right py-2 px-2 font-medium">FN</th>
                    <th className="text-right py-2 px-2 font-medium">{t.errorAnalysis.precisionHeader}</th>
                    <th className="text-right py-2 px-2 font-medium">{t.errorAnalysis.recallHeader}</th>
                    <th className="text-right py-2 px-2 font-medium">{t.errorAnalysis.f1Header}</th>
                  </tr>
                </thead>
                <tbody>
                  {aggregate.y26 && (
                    <AggRow color="#a78bfa" name="YOLO26n" data={aggregate.y26} />
                  )}
                  {aggregate.y11 && (
                    <AggRow color="#f59e0b" name="YOLO11n" data={aggregate.y11} />
                  )}
                </tbody>
              </table>
            </div>
          </Card>
        )}
      </div>
    </section>
  );
}

function AggRow({
  color,
  name,
  data,
}: {
  color: string;
  name: string;
  data: { tp: number; fp: number; fn: number };
}) {
  const m = computeMetrics(data);
  return (
    <tr className="border-b last:border-0">
      <td className="py-2.5 font-medium font-mono" style={{ color }}>
        {name}
      </td>
      <td className="text-right px-2 font-mono tabular-nums">{data.tp + data.fp}</td>
      <td className="text-right px-2 font-mono tabular-nums">{data.tp}</td>
      <td className="text-right px-2 font-mono tabular-nums text-destructive">{data.fp}</td>
      <td className="text-right px-2 font-mono tabular-nums text-destructive">{data.fn}</td>
      <td className="text-right px-2 font-mono tabular-nums">{(m.precision * 100).toFixed(1)}%</td>
      <td className="text-right px-2 font-mono tabular-nums">{(m.recall * 100).toFixed(1)}%</td>
      <td className="text-right px-2 font-mono tabular-nums font-bold">{(m.f1 * 100).toFixed(1)}%</td>
    </tr>
  );
}
