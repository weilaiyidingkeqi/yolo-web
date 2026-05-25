"use client";

import { useEffect, useRef } from "react";
import type { Detection } from "@/lib/yolo";
import { classColor } from "@/lib/yolo";
import { useT } from "@/lib/i18n/context";

interface Props {
  detections: Detection[];
  sourceWidth: number;
  sourceHeight: number;
  className?: string;
}

export function DetectionOverlay({ detections, sourceWidth, sourceHeight, className }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { locale } = useT();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    if (sourceWidth === 0 || sourceHeight === 0) return;

    canvas.width = sourceWidth;
    canvas.height = sourceHeight;
    ctx.clearRect(0, 0, sourceWidth, sourceHeight);

    const lineWidth = Math.max(2, Math.min(sourceWidth, sourceHeight) / 250);
    const fontSize = Math.max(12, Math.min(sourceWidth, sourceHeight) / 38);

    for (const d of detections) {
      const color = classColor(d.classId);
      const w = d.x2 - d.x1;
      const h = d.y2 - d.y1;

      ctx.strokeStyle = color;
      ctx.lineWidth = lineWidth;
      ctx.strokeRect(d.x1, d.y1, w, h);

      ctx.font = `bold ${fontSize}px system-ui, "Noto Sans SC", sans-serif`;
      const displayName = locale === "zh" ? d.classNameZh : d.className;
      const label = `${displayName} ${(d.confidence * 100).toFixed(0)}%`;
      const metrics = ctx.measureText(label);
      const padX = 6;
      const padY = 4;
      const labelW = metrics.width + padX * 2;
      const labelH = fontSize + padY * 2;
      const labelY = d.y1 - labelH > 0 ? d.y1 - labelH : d.y1;

      ctx.fillStyle = color;
      ctx.fillRect(d.x1, labelY, labelW, labelH);

      ctx.fillStyle = "#ffffff";
      ctx.textBaseline = "top";
      ctx.fillText(label, d.x1 + padX, labelY + padY);
    }
  }, [detections, sourceWidth, sourceHeight, locale]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{
        pointerEvents: "none",
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
      }}
    />
  );
}
