"use client";

import { useEffect, useRef } from "react";

interface BoxLike {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label?: string;
  confidence?: number;
}

interface Props {
  boxes: BoxLike[];
  color: string;
  sourceWidth: number;
  sourceHeight: number;
  dashed?: boolean;
}

export function LayerOverlay({ boxes, color, sourceWidth, sourceHeight, dashed }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || sourceWidth === 0 || sourceHeight === 0) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = sourceWidth;
    canvas.height = sourceHeight;
    ctx.clearRect(0, 0, sourceWidth, sourceHeight);

    const lineWidth = Math.max(2, Math.min(sourceWidth, sourceHeight) / 300);
    const fontSize = Math.max(11, Math.min(sourceWidth, sourceHeight) / 50);
    ctx.font = `bold ${fontSize}px system-ui, "Noto Sans SC", sans-serif`;
    ctx.textBaseline = "top";

    for (const b of boxes) {
      ctx.strokeStyle = color;
      ctx.lineWidth = lineWidth;
      if (dashed) {
        ctx.setLineDash([lineWidth * 3, lineWidth * 2]);
      } else {
        ctx.setLineDash([]);
      }
      const w = b.x2 - b.x1;
      const h = b.y2 - b.y1;
      ctx.strokeRect(b.x1, b.y1, w, h);

      if (b.label) {
        ctx.setLineDash([]);
        const text =
          b.confidence !== undefined ? `${b.label} ${(b.confidence * 100).toFixed(0)}%` : b.label;
        const metrics = ctx.measureText(text);
        const padX = 5;
        const padY = 3;
        const labelW = metrics.width + padX * 2;
        const labelH = fontSize + padY * 2;
        const labelY = b.y1 - labelH > 0 ? b.y1 - labelH : b.y1;
        ctx.fillStyle = color;
        ctx.fillRect(b.x1, labelY, labelW, labelH);
        ctx.fillStyle = "#ffffff";
        ctx.fillText(text, b.x1 + padX, labelY + padY);
      }
    }
  }, [boxes, color, sourceWidth, sourceHeight, dashed]);

  return (
    <canvas
      ref={canvasRef}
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
