"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useApp } from "@/lib/store/settings";
import { classColor } from "@/lib/yolo";
import { useT } from "@/lib/i18n/context";

export function DetectionTable() {
  const lastResult = useApp((s) => s.lastResult);
  const { t, locale } = useT();

  if (!lastResult || lastResult.detections.length === 0) {
    return (
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">{t.table.title}</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground py-8 text-center">
          {t.table.empty}
        </CardContent>
      </Card>
    );
  }

  const detections = lastResult.detections.slice(0, 50);

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base flex items-center justify-between">
          <span>{t.table.title}</span>
          <span className="text-xs font-normal text-muted-foreground">
            {t.table.totalBadge(lastResult.detections.length)}
            {lastResult.detections.length > 50 && ` · ${t.table.showingTop}`}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="max-h-72 overflow-auto">
          <table className="w-full text-sm">
            <thead className="sticky top-0 bg-card border-b">
              <tr className="text-left text-xs text-muted-foreground">
                <th className="px-4 py-2 font-medium">{t.table.headerClass}</th>
                <th className="px-4 py-2 font-medium text-right">{t.table.headerConfidence}</th>
                <th className="px-4 py-2 font-medium text-right hidden sm:table-cell">
                  {t.table.headerSize}
                </th>
              </tr>
            </thead>
            <tbody>
              {detections.map((d, i) => {
                const w = Math.round(d.x2 - d.x1);
                const h = Math.round(d.y2 - d.y1);
                const primary = locale === "zh" ? d.classNameZh : d.className;
                const secondary = locale === "zh" ? d.className : d.classNameZh;
                return (
                  <tr key={i} className="border-b last:border-0 hover:bg-muted/30">
                    <td className="px-4 py-2">
                      <span className="inline-flex items-center gap-2">
                        <span
                          className="h-2.5 w-2.5 rounded-full flex-shrink-0"
                          style={{ backgroundColor: classColor(d.classId) }}
                        />
                        <span className="font-medium">{primary}</span>
                        <span className="text-xs text-muted-foreground">{secondary}</span>
                      </span>
                    </td>
                    <td className="px-4 py-2 text-right font-mono tabular-nums">
                      {(d.confidence * 100).toFixed(1)}%
                    </td>
                    <td className="px-4 py-2 text-right text-xs text-muted-foreground tabular-nums hidden sm:table-cell">
                      {w}×{h}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
