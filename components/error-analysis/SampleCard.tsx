"use client";

import { cn } from "@/lib/utils";
import type { Sample } from "@/lib/error-analysis/data";

interface Props {
  sample: Sample;
  selected: boolean;
  onClick: () => void;
  hasResult: boolean;
}

export function SampleCard({ sample, selected, onClick, hasResult }: Props) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "relative aspect-square overflow-hidden rounded-md border-2 transition-all group",
        selected
          ? "border-accent ring-2 ring-accent/30 scale-[0.98]"
          : "border-border hover:border-accent/50"
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={sample.url}
        alt={sample.id}
        className="w-full h-full object-cover transition-transform group-hover:scale-105"
      />
      <div className="absolute top-1 right-1 bg-background/90 backdrop-blur px-1.5 py-0.5 rounded text-[10px] font-mono tabular-nums">
        {sample.groundTruth.length}GT
      </div>
      {hasResult && (
        <div className="absolute bottom-1 right-1 h-2 w-2 rounded-full bg-accent shadow-md" />
      )}
      <div className="absolute bottom-1 left-1 px-1.5 py-0.5 bg-background/90 rounded text-[10px] font-mono">
        {sample.split}
      </div>
    </button>
  );
}
