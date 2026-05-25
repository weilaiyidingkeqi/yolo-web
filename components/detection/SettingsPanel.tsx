"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Info, RotateCcw } from "lucide-react";
import { useApp } from "@/lib/store/settings";
import { type ModelName } from "@/lib/yolo";
import { useT } from "@/lib/i18n/context";

export function SettingsPanel() {
  const modelName = useApp((s) => s.modelName);
  const confThreshold = useApp((s) => s.confThreshold);
  const iouThreshold = useApp((s) => s.iouThreshold);
  const inputSize = useApp((s) => s.inputSize);
  const setModel = useApp((s) => s.setModel);
  const setConfThreshold = useApp((s) => s.setConfThreshold);
  const setIouThreshold = useApp((s) => s.setIouThreshold);
  const setInputSize = useApp((s) => s.setInputSize);
  const resetStats = useApp((s) => s.resetStats);
  const { t } = useT();

  const modelDesc =
    modelName === "yolo26n" ? t.models.yolo26nDesc : t.models.yolo11nDesc;

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base flex items-center justify-between">
          {t.settings.title}
          <Tooltip>
            <TooltipTrigger asChild>
              <Info className="h-4 w-4 text-muted-foreground cursor-help" />
            </TooltipTrigger>
            <TooltipContent className="max-w-xs">{t.settings.tooltip}</TooltipContent>
          </Tooltip>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="space-y-2">
          <div className="text-sm font-medium">{t.settings.model}</div>
          <Tabs value={modelName} onValueChange={(v) => setModel(v as ModelName)}>
            <TabsList className="w-full">
              <TabsTrigger value="yolo26n" className="flex-1">
                YOLO26n
              </TabsTrigger>
              <TabsTrigger value="yolo11n" className="flex-1">
                YOLO11n
              </TabsTrigger>
            </TabsList>
          </Tabs>
          <p className="text-xs text-muted-foreground">{modelDesc}</p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium">{t.settings.confLabel}</span>
            <span className="font-mono text-muted-foreground tabular-nums">
              {confThreshold.toFixed(2)}
            </span>
          </div>
          <Slider
            value={[confThreshold]}
            onValueChange={([v]) => setConfThreshold(v)}
            min={0.05}
            max={0.95}
            step={0.05}
          />
          <p className="text-xs text-muted-foreground">{t.settings.confHint}</p>
        </div>

        {modelName === "yolo11n" && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">{t.settings.iouLabel}</span>
              <span className="font-mono text-muted-foreground tabular-nums">
                {iouThreshold.toFixed(2)}
              </span>
            </div>
            <Slider
              value={[iouThreshold]}
              onValueChange={([v]) => setIouThreshold(v)}
              min={0.1}
              max={0.95}
              step={0.05}
            />
            <p className="text-xs text-muted-foreground">{t.settings.iouHint}</p>
          </div>
        )}

        <div className="space-y-2">
          <div className="text-sm font-medium">{t.settings.inputSize}</div>
          <Tabs
            value={String(inputSize)}
            onValueChange={(v) => setInputSize(Number(v) as 320 | 480 | 640)}
          >
            <TabsList className="w-full">
              <TabsTrigger value="320" className="flex-1">
                320
              </TabsTrigger>
              <TabsTrigger value="480" className="flex-1">
                480
              </TabsTrigger>
              <TabsTrigger value="640" className="flex-1">
                640
              </TabsTrigger>
            </TabsList>
          </Tabs>
          <p className="text-xs text-muted-foreground">{t.settings.inputSizeHint}</p>
        </div>

        <Button variant="outline" className="w-full gap-2" onClick={resetStats}>
          <RotateCcw className="h-4 w-4" />
          {t.settings.reset}
        </Button>
      </CardContent>
    </Card>
  );
}
