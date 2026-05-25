"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useT } from "@/lib/i18n/context";
import { useApp } from "@/lib/store/settings";

export function Hero() {
  const { t } = useT();
  const stats = useApp((s) => s.stats);
  const live = stats.fpsHistory.length > 0;
  const avgFps = live ? stats.fpsHistory.reduce((a, b) => a + b, 0) / stats.fpsHistory.length : 0;

  const statCards = [
    { value: t.sections.hero.statBrowserValue, label: t.sections.hero.statBrowser },
    { value: t.sections.hero.statServerValue, label: t.sections.hero.statServer },
    { value: t.sections.hero.statClassesValue, label: t.sections.hero.statClasses },
    { value: t.sections.hero.statAccelValue, label: t.sections.hero.statAccel },
  ];

  return (
    <section className="relative w-full overflow-hidden border-b border-border">
      <div className="absolute inset-0 bg-dots opacity-30 pointer-events-none" />
      <div
        className="absolute -top-32 -right-32 h-[28rem] w-[28rem] rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: "var(--color-accent)" }}
      />
      <div
        className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: "var(--color-accent)" }}
      />

      <div className="relative max-w-7xl mx-auto px-4 pt-20 pb-12 md:pt-28 md:pb-16">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="section-eyebrow mb-10 flex items-center gap-3"
        >
          <span className="inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
          <span>{t.sections.hero.eyebrow}</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="space-y-3 mb-8"
        >
          <h1 className="text-xl md:text-2xl font-mono text-muted-foreground tracking-wide uppercase">
            {t.sections.hero.titleLine1}
          </h1>
          <h2 className="text-6xl md:text-8xl font-bold tracking-tight leading-[0.95]">
            {t.sections.hero.titleHighlight}
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-base md:text-lg text-muted-foreground max-w-2xl mb-10 leading-relaxed"
        >
          {t.sections.hero.subhead}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap items-center gap-3 mb-16"
        >
          <Button asChild size="lg" className="gap-2">
            <a href="#live-demo">
              {t.sections.hero.cta}
              <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
          <Button asChild size="lg" variant="outline" className="gap-2">
            <a href="#roadmap">
              {t.sections.hero.ctaSecondary}
              <ChevronDown className="h-4 w-4" />
            </a>
          </Button>
          {live && (
            <div className="ml-2 flex items-center gap-2 font-mono text-xs">
              <span className="inline-flex h-2 w-2 rounded-full bg-accent animate-pulse" />
              <span className="text-muted-foreground tracking-wider">{t.sections.hero.live}</span>
              <span className="font-bold tabular-nums text-foreground">{avgFps.toFixed(0)} FPS</span>
            </div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 divide-x divide-border border-y border-border"
        >
          {statCards.map((s, i) => (
            <div key={i} className="px-4 py-5 md:py-6">
              <div className="font-mono text-2xl md:text-3xl font-bold tabular-nums">{s.value}</div>
              <div className="text-xs md:text-sm text-muted-foreground mt-1">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
