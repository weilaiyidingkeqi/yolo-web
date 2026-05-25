"use client";

import { motion } from "framer-motion";
import { Binary, Camera, Cpu, Layers, Maximize2, ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useT } from "@/lib/i18n/context";

export function HowItWorks() {
  const { t } = useT();
  const steps = [
    { num: "01", icon: Camera, ...t.sections.how.stepInput },
    { num: "02", icon: Maximize2, ...t.sections.how.stepPreprocess },
    { num: "03", icon: Cpu, ...t.sections.how.stepInference },
    { num: "04", icon: Binary, ...t.sections.how.stepDecode },
    { num: "05", icon: Layers, ...t.sections.how.stepRender },
  ];

  return (
    <section id="how-it-works" className="relative w-full border-b border-border">
      <div className="max-w-7xl mx-auto px-4 py-20 md:py-24">
        <div className="mb-12">
          <div className="section-eyebrow mb-3">{t.sections.how.eyebrow}</div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-3">
            {t.sections.how.title}
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl">
            {t.sections.how.subtitle}
          </p>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3"
        >
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.num}
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
                }}
              >
                <Card className="h-full p-5 hover:border-accent/50 transition-colors group">
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-mono text-xs text-muted-foreground tracking-[0.18em]">
                      {step.num}
                    </span>
                    <Icon className="h-5 w-5 text-muted-foreground group-hover:text-accent transition-colors" />
                  </div>
                  <h3 className="font-semibold text-base mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mt-10 flex justify-center"
        >
          <Badge variant="outline" className="gap-2 py-2 px-4 text-xs font-mono tracking-wider">
            <ShieldCheck className="h-3.5 w-3.5 text-accent" />
            {t.sections.how.privacy}
          </Badge>
        </motion.div>
      </div>
    </section>
  );
}
