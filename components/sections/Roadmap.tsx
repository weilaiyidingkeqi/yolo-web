"use client";

import { motion } from "framer-motion";
import { Check, Circle, CircleDashed } from "lucide-react";
import { useT } from "@/lib/i18n/context";
import { CURRENT_WEEK, ROADMAP_WEEKS } from "@/lib/constants/roadmap";
import { cn } from "@/lib/utils";

export function Roadmap() {
  const { t, locale } = useT();

  return (
    <section id="roadmap" className="relative w-full border-b border-border">
      <div className="max-w-7xl mx-auto px-4 py-20 md:py-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="section-eyebrow mb-3">{t.sections.roadmap.eyebrow}</div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-3">
              {t.sections.roadmap.title}
            </h2>
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl">
              {t.sections.roadmap.subtitle}
            </p>
          </div>
          <div className="font-mono text-sm">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-accent/10 text-accent rounded-md border border-accent/30">
              <span className="inline-flex h-2 w-2 rounded-full bg-accent animate-pulse" />
              {t.sections.roadmap.currentLabel(CURRENT_WEEK)}
            </span>
          </div>
        </div>

        <div className="divide-y divide-border border-y border-border">
          {ROADMAP_WEEKS.map((week, i) => {
            const status =
              week.week < CURRENT_WEEK
                ? "done"
                : week.week === CURRENT_WEEK
                  ? "active"
                  : "upcoming";
            const data = week[locale];
            const Icon = status === "done" ? Check : status === "active" ? Circle : CircleDashed;

            return (
              <motion.div
                key={week.week}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.35, delay: i * 0.04 }}
                className={cn(
                  "grid grid-cols-[auto_1fr_auto] gap-4 py-5 px-3 transition-colors",
                  status === "active" ? "bg-accent/5" : "hover:bg-muted/30"
                )}
              >
                <div className="flex items-center gap-3 min-w-[140px]">
                  <div
                    className={cn(
                      "h-7 w-7 rounded-full flex items-center justify-center border shrink-0",
                      status === "done" && "bg-accent text-accent-foreground border-accent",
                      status === "active" && "border-accent text-accent",
                      status === "upcoming" && "border-border text-muted-foreground"
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                  <span className="font-mono text-sm font-medium tabular-nums whitespace-nowrap">
                    {t.sections.roadmap.weekLabel(week.week)}
                  </span>
                </div>
                <div className="min-w-0">
                  <div className="font-medium">{data.focus}</div>
                  <div className="text-xs text-muted-foreground mt-1 md:hidden">
                    {t.sections.roadmap.deliverableLabel}: {data.deliverable}
                  </div>
                </div>
                <div className="hidden md:flex items-center gap-3 text-sm shrink-0">
                  <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    {t.sections.roadmap.deliverableLabel}
                  </span>
                  <span className="font-medium">{data.deliverable}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
