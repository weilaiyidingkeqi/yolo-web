"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useApp } from "@/lib/store/settings";
import { classColor, COCO_CLASSES } from "@/lib/yolo";
import { useT } from "@/lib/i18n/context";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

interface SliceDatum {
  classId: number;
  name: string;
  value: number;
}

export function ClassDistribution() {
  const stats = useApp((s) => s.stats);
  const { t, locale } = useT();

  const entries = Object.entries(stats.classCounts)
    .map(([id, count]) => ({ id: Number(id), count }))
    .sort((a, b) => b.count - a.count);

  const data: SliceDatum[] = entries.slice(0, 8).map((e) => ({
    classId: e.id,
    name:
      locale === "zh" ? COCO_CLASSES[e.id]?.zh ?? `#${e.id}` : COCO_CLASSES[e.id]?.en ?? `#${e.id}`,
    value: e.count,
  }));

  if (entries.length > 8) {
    const restCount = entries.slice(8).reduce((a, b) => a + b.count, 0);
    data.push({ classId: -1, name: "...", value: restCount });
  }

  const empty = data.length === 0;

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base flex items-center justify-between">
          <span>{t.analytics.classDistribution}</span>
          {!empty && (
            <span className="text-xs font-normal text-muted-foreground">
              {t.analytics.totalLabel(stats.totalDetections)}
            </span>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="h-[220px]">
        {empty ? (
          <div className="h-full flex items-center justify-center text-sm text-muted-foreground">
            {t.analytics.classDistEmpty}
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                innerRadius={50}
                outerRadius={85}
                paddingAngle={1.5}
                stroke="var(--color-background)"
                strokeWidth={2}
              >
                {data.map((entry) => (
                  <Cell
                    key={entry.classId}
                    fill={entry.classId === -1 ? "var(--color-muted-foreground)" : classColor(entry.classId)}
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--color-card)",
                  border: "1px solid var(--color-border)",
                  borderRadius: 8,
                  fontSize: 12,
                }}
                formatter={(value, name) => [`${value ?? 0}`, String(name ?? "")]}
              />
            </PieChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
}
