"use client";

import { useCallback, useRef, useState } from "react";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Image as ImageIcon, Loader2, Upload, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { DetectionOverlay } from "./DetectionOverlay";
import { useDetection } from "@/hooks/useDetection";
import { useApp } from "@/lib/store/settings";
import { useT } from "@/lib/i18n/context";
import { buildExportPayload, downloadJson } from "@/lib/utils/exportJson";

export function ImageDropzone() {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [fileSize, setFileSize] = useState(0);
  const [dims, setDims] = useState<{ width: number; height: number } | null>(null);
  const [dragging, setDragging] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  const { detect, running } = useDetection();
  const lastResult = useApp((s) => s.lastResult);
  const { t } = useT();

  const handleFile = useCallback(
    (file: File) => {
      if (!file.type.startsWith("image/")) return;
      if (imageUrl) URL.revokeObjectURL(imageUrl);
      setImageUrl(URL.createObjectURL(file));
      setFileName(file.name);
      setFileSize(file.size);
      setDims(null);
    },
    [imageUrl]
  );

  const handleImageLoad = useCallback(async () => {
    const img = imgRef.current;
    if (!img) return;
    setDims({ width: img.naturalWidth, height: img.naturalHeight });
    await detect(img);
  }, [detect]);

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      const file = e.dataTransfer.files?.[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const clear = () => {
    if (imageUrl) URL.revokeObjectURL(imageUrl);
    setImageUrl(null);
    setFileName(null);
    setFileSize(0);
    setDims(null);
  };

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
    e.target.value = "";
  };

  const handleExport = () => {
    if (!lastResult) {
      toast.error(t.toast.exportEmpty);
      return;
    }
    const settings = useApp.getState();
    const payload = buildExportPayload([lastResult], {
      source: "image",
      filename: fileName ?? undefined,
      fileSize,
      inputSize: settings.inputSize,
      confThreshold: settings.confThreshold,
      iouThreshold: settings.iouThreshold,
    });
    const baseName = (fileName ?? "image").replace(/\.[^.]+$/, "");
    const downloadName = `${baseName}-detections.json`;
    downloadJson(payload, downloadName);
    toast.success(t.toast.exportSuccess(downloadName));
  };

  return (
    <div className="space-y-3">
      {!imageUrl ? (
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
              <Upload className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-1">{t.dropzone.dropTitle}</h3>
              <p className="text-sm text-muted-foreground mb-4">{t.dropzone.dropHint}</p>
              <span className="inline-flex items-center justify-center h-9 px-4 rounded-md text-sm font-medium bg-secondary text-secondary-foreground gap-2 hover:bg-secondary/80 transition-colors">
                <ImageIcon className="h-4 w-4" />
                {t.dropzone.chooseImage}
              </span>
              <p className="text-xs text-muted-foreground mt-6">{t.dropzone.formatNote}</p>
            </CardContent>
            <input
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={onInputChange}
            />
          </label>
        </Card>
      ) : (
        <Card>
          <CardContent className="p-2">
            <div className="relative w-full bg-muted rounded-md overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                ref={imgRef}
                src={imageUrl}
                alt=""
                onLoad={handleImageLoad}
                className="w-full h-auto block"
              />
              {dims && lastResult && (
                <DetectionOverlay
                  detections={lastResult.detections}
                  sourceWidth={dims.width}
                  sourceHeight={dims.height}
                />
              )}
              {running && (
                <div className="absolute inset-0 bg-background/60 flex items-center justify-center">
                  <div className="flex items-center gap-2 text-sm bg-background/90 px-4 py-2 rounded-full shadow">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    {t.dropzone.inferring}
                  </div>
                </div>
              )}
            </div>
            <div className="flex flex-wrap justify-end mt-2 gap-2">
              <Button asChild variant="ghost" size="sm" className="gap-1 cursor-pointer">
                <label>
                  <Upload className="h-4 w-4" />
                  {t.dropzone.change}
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={onInputChange}
                  />
                </label>
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={handleExport}
                disabled={!lastResult}
                className="gap-1"
              >
                <Download className="h-4 w-4" />
                {t.common.exportJson}
              </Button>
              <Button variant="ghost" size="sm" onClick={clear} className="gap-1">
                <X className="h-4 w-4" />
                {t.dropzone.clear}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
