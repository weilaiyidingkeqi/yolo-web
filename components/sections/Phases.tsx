"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useT } from "@/lib/i18n/context";
import { PHASES } from "@/lib/constants/phases";

export function Phases() {
  const { t, locale } = useT();

  return (
    <section id="phases" className="relative w-full border-b border-border">
      <div className="max-w-7xl mx-auto px-4 py-20 md:py-24">
        <div className="mb-12">
          <div className="section-eyebrow mb-3">{t.sections.phases.eyebrow}</div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-3">
            {t.sections.phases.title}
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl">
            {t.sections.phases.subtitle}
          </p>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {PHASES.map((phase) => {
            const data = phase[locale];
            return (
              <motion.div
                key={phase.id}
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
                }}
              >
                <Card className="h-full p-6 hover:border-accent/40 hover:-translate-y-0.5 transition-all flex flex-col">
                  <div className="flex items-start justify-between mb-5">
                    <div className="font-mono text-4xl font-bold text-accent leading-none">
                      0{phase.id}
                    </div>
                    <Badge variant="outline" className="font-mono text-xs">
                      {data.duration}
                    </Badge>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{data.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                    {data.description}
                  </p>
                  <div className="mt-auto pt-2">
                    <div className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground mb-2">
                      {t.sections.phases.skillsLabel}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {data.skills.map((skill, i) => (
                        <Badge key={i} variant="secondary" className="text-xs font-normal">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
