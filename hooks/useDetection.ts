"use client";

import { useCallback, useState } from "react";
import { toast } from "sonner";
import { runDetection } from "@/lib/yolo";
import { useApp } from "@/lib/store/settings";
import { useT } from "@/lib/i18n/context";

type ImageSource =
  | HTMLImageElement
  | HTMLCanvasElement
  | HTMLVideoElement
  | ImageBitmap
  | ImageData;

export function useDetection() {
  const [running, setRunning] = useState(false);
  const setResult = useApp((s) => s.setResult);
  const setLoading = useApp((s) => s.setLoading);
  const { t } = useT();

  const detect = useCallback(
    async (source: ImageSource) => {
      setRunning(true);
      setLoading(true);
      try {
        const s = useApp.getState();
        const result = await runDetection(source, {
          modelName: s.modelName,
          confThreshold: s.confThreshold,
          iouThreshold: s.iouThreshold,
          inputSize: s.inputSize,
          maxDetections: s.maxDetections,
        });
        setResult(result);
        return result;
      } catch (err) {
        console.error("[useDetection] error:", err);
        toast.error(t.toast.detectFail, { description: String(err) });
        return null;
      } finally {
        setRunning(false);
        setLoading(false);
      }
    },
    [setResult, setLoading, t]
  );

  return { detect, running };
}
