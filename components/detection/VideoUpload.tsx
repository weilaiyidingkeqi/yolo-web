"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Film, Upload, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { DetectionOverlay } from "./DetectionOverlay";
import { useDetection } from "@/hooks/useDetection";
import { useApp } from "@/lib/store/settings";
import { useT } from "@/lib/i18n/context";
import type { InferenceResult } from "@/lib/yolo";
import { buildExportPayload, downloadJson } from "@/lib/utils/exportJson";

interface FrameEntry {
  result: InferenceResult;
  videoTime: number;
}

export function VideoUpload() {
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [fileSize, setFileSize] = useState(0);
  const [duration, setDuration] = useState(0);
  const [dims, setDims] = useState<{ width: number; height: number } | null>(null);
  const [frames, setFrames] = useState<FrameEntry[]>([]);
  const [dragging, setDragging] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const runningRef = useRef(false);
  const { detect } = useDetection();
  const lastResult = useApp((s) => s.lastResult);
  const { t } = useT();

  const handleFile = useCallback(
    (file: File) => {
      if (!file.type.startsWith("video/")) return;
      if (videoUrl) URL.revokeObjectURL(videoUrl);
      setVideoUrl(URL.createObjectURL(file));
      setFileName(file.name);
      setFileSize(file.size);
      setFrames([]);
      setDims(null);
      setDuration(0);
    },
    [videoUrl]
  );

  const runLoop = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return;
    while (runningRef.current) {
      if (
        video.readyState >= 2 &&
        !video.paused &&
        !video.ended &&
        !document.hidden &&
        video.videoWidth > 0
      ) {
        const time = video.currentTime;
        try {
          const r = await detect(video);
          if (r && runningRef.current) {
            setFrames((prev) => [...prev, { result: r, videoTime: time }]);
          }
        } catch (e) {
          console.error("[VideoUpload] detect failed:", e);
        }
      } else {
        await new Promise((r) => setTimeout(r, 100));
      }
    }
  }, [detect]);

  const onPlay = useCallback(() => {
    if (runningRef.current) return;
    runningRef.current = true;
    runLoop();
  }, [runLoop]);

  const onPause = useCallback(() => {
    runningRef.current = false;
  }, []);

  const clear = () => {
    runningRef.current = false;
    if (videoUrl) URL.revokeObjectURL(videoUrl);
    setVideoUrl(null);
    setFileName(null);
    setFileSize(0);
    setDuration(0);
    setDims(null);
    setFrames([]);
  };

  const handleExport = () => {
    if (frames.length === 0) return;
    const settings = useApp.getState();
    const payload = buildExportPayload(
      frames.map((f) => f.result),
      {
        source: "video",
        filename: fileName ?? undefined,
        fileSize,
        videoDuration: duration,
        inputSize: settings.inputSize,
        confThreshold: settings.confThreshold,
        iouThreshold: settings.iouThreshold,
      },
      { videoTimes: frames.map((f) => f.videoTime) }
    );
    const baseName = (fileName ?? "video").replace(/\.[^.]+$/, "");
    downloadJson(payload, `${baseName}-detections.json`);
  };

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
    e.target.value = "";
  };

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      const file = e.dataTransfer.files?.[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  useEffect(() => {
    return () => {
      runningRef.current = false;
    };
  }, []);

  return (
    <div className="space-y-3">
      {!videoUrl ? (
        <Card
          className={cn(
            "border-2 border-dashed transition-all overflow-hidden p-0",
            dragging && "border-primary bg-primary/5 scale-[0.99]"
          )}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
        >
          <label className="block cursor-pointer hover:bg-muted/30 transition-colors">
            <CardContent className="flex flex-col items-center justify-center py-20 text-center">
              <Film className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-1">{t.video.dropTitle}</h3>
              <p className="text-sm text-muted-foreground mb-4">{t.video.dropHint}</p>
              <span className="inline-flex items-center justify-center h-9 px-4 rounded-md text-sm font-medium bg-secondary text-secondary-foreground gap-2 hover:bg-secondary/80 transition-colors">
                <Upload className="h-4 w-4" />
                {t.video.chooseVideo}
              </span>
              <p className="text-xs text-muted-foreground mt-6">{t.video.formatNote}</p>
            </CardContent>
            <input
              type="file"
              accept="video/*"
              className="sr-only"
              onChange={onInputChange}
            />
          </label>
        </Card>
      ) : (
        <Card>
          <CardContent className="p-2">
            <div className="relative w-full bg-black rounded-md overflow-hidden">
              <video
                ref={videoRef}
                src={videoUrl}
                controls
                playsInline
                className="w-full h-auto block max-h-[70vh]"
                onPlay={onPlay}
                onPause={onPause}
                onEnded={() => {
                  runningRef.current = false;
                }}
                onLoadedMetadata={() => {
                  const v = videoRef.current;
                  if (v) {
                    setDims({ width: v.videoWidth, height: v.videoHeight });
                    setDuration(v.duration);
                  }
                }}
              />
              {dims && lastResult && (
                <DetectionOverlay
                  detections={lastResult.detections}
                  sourceWidth={dims.width}
                  sourceHeight={dims.height}
                />
              )}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 mt-2 px-1">
              <div className="text-xs text-muted-foreground font-mono tabular-nums truncate max-w-[60%]">
                {fileName} · {(fileSize / 1024 / 1024).toFixed(1)}MB
                {duration > 0 && ` · ${duration.toFixed(1)}s`}
                {frames.length > 0 && ` · ${t.video.framesAnalyzed(frames.length)}`}
              </div>
              <div className="flex gap-2">
                <Button asChild variant="ghost" size="sm" className="gap-1 cursor-pointer">
                  <label>
                    <Upload className="h-4 w-4" />
                    {t.video.change}
                    <input
                      type="file"
                      accept="video/*"
                      className="sr-only"
                      onChange={onInputChange}
                    />
                  </label>
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={handleExport}
                  disabled={frames.length === 0}
                  className="gap-1"
                >
                  <Download className="h-4 w-4" />
                  {t.video.exportJson}
                </Button>
                <Button variant="ghost" size="sm" onClick={clear} className="gap-1">
                  <X className="h-4 w-4" />
                  {t.video.clear}
                </Button>
              </div>
            </div>
            {frames.length === 0 && (
              <p className="text-xs text-muted-foreground text-center mt-2">
                {t.video.playPrompt}
              </p>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
