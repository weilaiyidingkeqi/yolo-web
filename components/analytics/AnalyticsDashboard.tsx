"use client";

import { useT } from "@/lib/i18n/context";
import { ClassDistribution } from "./ClassDistribution";
import { ConfidenceHistogram } from "./ConfidenceHistogram";
import { LatencyChart } from "./LatencyChart";

export function AnalyticsDashboard() {
  const { t } = useT();
  return (
    <section className="w-full max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-2">
          {t.analytics.title}
        </h2>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        <ClassDistribution />
        <ConfidenceHistogram />
        <LatencyChart />
      </div>
    </section>
  );
}
