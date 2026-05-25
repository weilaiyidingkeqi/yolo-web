"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Camera, Download, Video, VideoOff } from "lucide-react";
import { toast } from "sonner";
import { DetectionOverlay } from "./DetectionOverlay";
import { useDetection } from "@/hooks/useDetection";
import { useApp } from "@/lib/store/settings";
import { useT } from "@/lib/i18n/context";
import { buildExportPayload, downloadJson } from "@/lib/utils/exportJson";

export function WebcamCanvas() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const runningRef = useRef(false);
  const [active, setActive] = useState(false);
  const [dims, setDims] = useState<{ width: number; height: number } | null>(null);
  const { detect } = useDetection();
  const lastResult = useApp((s) => s.lastResult);
  const { t } = useT();

  const stopWebcam = useCallback(() => {
    runningRef.current = false;
    streamRef.current?.getTracks().forEach((tr) => tr.stop());
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
    setActive(false);
    setDims(null);
  }, []);

  const detectLoop = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return;
    while (runningRef.current) {
      if (video.readyState >= 2 && !document.hidden && video.videoWidth > 0) {
        try {
          await detect(video);
        } catch (e) {
          console.error("[WebcamCanvas] detect failed:", e);
        }
      } else {
        await new Promise((r) => setTimeout(r, 100));
      }
    }
  }, [detect]);

  const startWebcam = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: "user" },
        audio: false,
      });
      streamRef.current = stream;
      const video = videoRef.current;
      if (!video) return;
      video.srcObject = stream;
      await video.play();

      const setMetadata = () => {
        if (video.videoWidth > 0) {
          setDims({ width: video.videoWidth, height: video.videoHeight });
        }
      };
      setMetadata();
      video.onloadedmetadata = setMetadata;

      setActive(true);
      runningRef.current = true;
      detectLoop();
    } catch (err) {
      console.error("[WebcamCanvas] getUserMedia failed:", err);
      toast.error(t.webcam.failTitle, {
        description: err instanceof Error ? err.message : t.webcam.failHint,
      });
    }
  }, [detectLoop, t]);

  useEffect(() => {
    return () => {
      stopWebcam();
    };
  }, [stopWebcam]);

  const handleExport = () => {
    if (!lastResult) {
      toast.error(t.toast.exportEmpty);
      return;
    }
    const settings = useApp.getState();
    const payload = buildExportPayload([lastResult], {
      source: "webcam",
      inputSize: settings.inputSize,
      confThreshold: settings.confThreshold,
      iouThreshold: settings.iouThreshold,
    });
    const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
    const downloadName = `webcam-${stamp}.json`;
    downloadJson(payload, downloadName);
    toast.success(t.toast.exportSuccess(downloadName));
  };

  return (
    <div className="space-y-3">
      <Card>
        <CardContent className="p-2">
          <div className="relative w-full aspect-video bg-muted rounded-md overflow-hidden flex items-center justify-center">
            <video
              ref={videoRef}
              playsInline
              muted
              className="absolute inset-0 w-full h-full object-contain bg-black"
            />
            {!active && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-muted-foreground z-10 bg-muted">
                <Camera className="h-12 w-12 mb-3" />
                <p className="text-sm">{t.webcam.promptStart}</p>
                <p className="text-xs mt-1">{t.webcam.permissionHint}</p>
              </div>
            )}
            {active && dims && lastResult && (
              <DetectionOverlay
                detections={lastResult.detections}
                sourceWidth={dims.width}
                sourceHeight={dims.height}
              />
            )}
          </div>
        </CardContent>
      </Card>
      <div className="flex flex-wrap gap-2 items-center">
        {!active ? (
          <Button onClick={startWebcam} className="gap-2">
            <Video className="h-4 w-4" />
            {t.webcam.start}
          </Button>
        ) : (
          <Button onClick={stopWebcam} variant="destructive" className="gap-2">
            <VideoOff className="h-4 w-4" />
            {t.webcam.stop}
          </Button>
        )}
        <Button
          variant="secondary"
          size="default"
          onClick={handleExport}
          disabled={!lastResult}
          className="gap-2"
        >
          <Download className="h-4 w-4" />
          {t.webcam.exportFrame}
        </Button>
        {active && dims && (
          <span className="text-xs text-muted-foreground tabular-nums ml-auto">
            {dims.width}×{dims.height}
          </span>
        )}
      </div>
    </div>
  );
}
