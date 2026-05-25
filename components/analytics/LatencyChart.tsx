"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useApp } from "@/lib/store/settings";
import { useT } from "@/lib/i18n/context";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export function LatencyChart() {
  const stats = useApp((s) => s.stats);
  const { t } = useT();

  const data = stats.latencyHistory.map((ms, i) => ({
    idx: i + 1,
    ms: Math.round(ms * 10) / 10,
    fps: ms > 0 ? Math.round(1000 / ms) : 0,
  }));

  const empty = data.length === 0;

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base">{t.analytics.latencyChart}</CardTitle>
      </CardHeader>
      <CardContent className="h-[220px]">
        {empty ? (
          <div className="h-full flex items-center justify-center text-sm text-muted-foreground">
            {t.analytics.latencyEmpty}
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 4 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
              <XAxis
                dataKey="idx"
                tick={{ fontSize: 10, fill: "var(--color-muted-foreground)" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 10, fill: "var(--color-muted-foreground)" }}
                axisLine={false}
                tickLine={false}
                width={40}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--color-card)",
                  border: "1px solid var(--color-border)",
                  borderRadius: 8,
                  fontSize: 12,
                }}
                formatter={(v, name) =>
                  name === "ms" ? [`${v}ms`, t.analytics.latencyLabel] : [`${v}`, t.analytics.fpsLabel]
                }
                labelFormatter={(l) => `#${l}`}
              />
              <Line
                type="monotone"
                dataKey="ms"
                stroke="var(--color-accent)"
                strokeWidth={2}
                dot={false}
                isAnimationActive={false}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
}
