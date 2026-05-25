"use client";

import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useApp } from "@/lib/store/settings";
import { Activity, Cpu, Gauge, Zap } from "lucide-react";
import { useT } from "@/lib/i18n/context";

export function ModelStatusBadge() {
  const lastResult = useApp((s) => s.lastResult);
  const stats = useApp((s) => s.stats);
  const modelName = useApp((s) => s.modelName);
  const loading = useApp((s) => s.modelLoading);
  const { t } = useT();

  const avgFps = stats.fpsHistory.length
    ? stats.fpsHistory.reduce((a, b) => a + b, 0) / stats.fpsHistory.length
    : 0;
  const avgLatency = stats.latencyHistory.length
    ? stats.latencyHistory.reduce((a, b) => a + b, 0) / stats.latencyHistory.length
    : 0;

  if (loading) {
    return (
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="outline" className="gap-1 animate-pulse">
          <Cpu className="h-3 w-3" />
          {t.status.loading}
        </Badge>
      </div>
    );
  }

  if (!lastResult) {
    return (
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="outline" className="gap-1">
          <Cpu className="h-3 w-3" />
          {modelName}
        </Badge>
        <span className="text-xs text-muted-foreground">{t.status.waiting}</span>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge variant="default" className="gap-1">
        <Cpu className="h-3 w-3" />
        {lastResult.modelName}
      </Badge>

      <Tooltip>
        <TooltipTrigger asChild>
          <Badge variant="secondary" className="gap-1">
            <Zap className="h-3 w-3" />
            {lastResult.executionProvider.toUpperCase()}
          </Badge>
        </TooltipTrigger>
        <TooltipContent>
          {lastResult.executionProvider === "webgpu" ? t.status.gpuTip : t.status.cpuTip}
        </TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <Badge variant="outline" className="gap-1">
            <Activity className="h-3 w-3" />
            {avgFps.toFixed(1)} FPS
          </Badge>
        </TooltipTrigger>
        <TooltipContent>{t.status.fpsTip(stats.fpsHistory.length)}</TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <Badge variant="outline" className="gap-1">
            <Gauge className="h-3 w-3" />
            {avgLatency.toFixed(1)}ms
          </Badge>
        </TooltipTrigger>
        <TooltipContent>{t.status.latencyTip}</TooltipContent>
      </Tooltip>

      <Badge variant="outline" className="text-xs">
        {t.status.summary(lastResult.detections.length, stats.totalDetections)}
      </Badge>
    </div>
  );
}
