"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { RotateCcw } from "lucide-react";
import { useT } from "@/lib/i18n/context";
import { CONCEPT_CATEGORIES } from "@/lib/constants/concepts";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "yolo-web-concept-progress";

export function Concepts() {
  const { t, locale } = useT();
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setChecked(JSON.parse(saved));
    } catch {
      /* ignore */
    }
  }, []);

  const toggle = (id: string) => {
    setChecked((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  };

  const reset = () => {
    setChecked({});
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  };

  const totalDone = Object.values(checked).filter(Boolean).length;
  const totalItems = CONCEPT_CATEGORIES.reduce((sum, c) => sum + c.zh.items.length, 0);

  return (
    <section id="concepts" className="relative w-full border-b border-border">
      <div className="max-w-7xl mx-auto px-4 py-20 md:py-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="section-eyebrow mb-3">{t.sections.concepts.eyebrow}</div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-3">
              {t.sections.concepts.title}
            </h2>
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl">
              {t.sections.concepts.subtitle}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="font-mono text-sm">
              <span className="text-accent font-bold tabular-nums">{totalDone}</span>
              <span className="text-muted-foreground"> / {totalItems}</span>
            </div>
            <Button variant="outline" size="sm" onClick={reset} className="gap-1.5">
              <RotateCcw className="h-3.5 w-3.5" />
              {t.sections.concepts.reset}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CONCEPT_CATEGORIES.map((category, ci) => {
            const data = category[locale];
            const doneCount = data.items.filter((_, i) => checked[`${category.id}-${i}`]).length;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: ci * 0.06 }}
              >
                <Card className="h-full p-6">
                  <div className="flex items-center justify-between mb-5 pb-4 border-b border-border">
                    <h3 className="text-base font-semibold">{data.title}</h3>
                    <span className="font-mono text-xs text-muted-foreground tabular-nums">
                      {doneCount} / {data.items.length}
                    </span>
                  </div>
                  <ul className="space-y-3">
                    {data.items.map((item, i) => {
                      const key = `${category.id}-${i}`;
                      const isChecked = !!checked[key];
                      return (
                        <li key={i} className="flex items-center gap-3">
                          <Checkbox
                            id={key}
                            checked={isChecked}
                            onCheckedChange={() => toggle(key)}
                          />
                          <label
                            htmlFor={key}
                            className={cn(
                              "text-sm cursor-pointer select-none transition-colors flex-1",
                              isChecked && "text-muted-foreground line-through"
                            )}
                          >
                            {item}
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
