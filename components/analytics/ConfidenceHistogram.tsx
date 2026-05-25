"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useApp } from "@/lib/store/settings";
import { useT } from "@/lib/i18n/context";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export function ConfidenceHistogram() {
  const stats = useApp((s) => s.stats);
  const { t } = useT();

  const data = stats.confidenceBins.map((count, i) => ({
    range: `${i * 10}-${(i + 1) * 10}`,
    count,
  }));
  const total = stats.confidenceBins.reduce((a, b) => a + b, 0);
  const empty = total === 0;

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base">{t.analytics.confidenceHistogram}</CardTitle>
      </CardHeader>
      <CardContent className="h-[220px]">
        {empty ? (
          <div className="h-full flex items-center justify-center text-sm text-muted-foreground">
            {t.analytics.confHistEmpty}
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 4 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
              <XAxis
                dataKey="range"
                tick={{ fontSize: 10, fill: "var(--color-muted-foreground)" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 10, fill: "var(--color-muted-foreground)" }}
                axisLine={false}
                tickLine={false}
                allowDecimals={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--color-card)",
                  border: "1px solid var(--color-border)",
                  borderRadius: 8,
                  fontSize: 12,
                }}
                cursor={{ fill: "var(--color-muted)", opacity: 0.3 }}
                formatter={(v) => [`${v ?? 0}`, t.analytics.countLabel]}
                labelFormatter={(label) => `${label}%`}
              />
              <Bar dataKey="count" fill="var(--color-accent)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
}
