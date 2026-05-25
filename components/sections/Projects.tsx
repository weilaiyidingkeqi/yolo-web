"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ArrowUpRight, Check, Circle } from "lucide-react";
import { useT } from "@/lib/i18n/context";
import { PROJECTS } from "@/lib/constants/projects";
import { cn } from "@/lib/utils";

export function Projects() {
  const { t, locale } = useT();

  return (
    <section id="projects" className="relative w-full">
      <div className="max-w-7xl mx-auto px-4 py-20 md:py-24">
        <div className="mb-12">
          <div className="section-eyebrow mb-3">{t.sections.projects.eyebrow}</div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-3">
            {t.sections.projects.title}
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl">
            {t.sections.projects.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {PROJECTS.map((project, pi) => {
            const data = project[locale];
            const statusText =
              project.status === "completed"
                ? t.sections.projects.statusCompleted
                : project.status === "in-progress"
                  ? t.sections.projects.statusInProgress
                  : t.sections.projects.statusUpcoming;

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.45, delay: pi * 0.08 }}
                className="h-full"
              >
                <Card
                  className={cn(
                    "h-full p-6 flex flex-col relative transition-all",
                    project.status === "completed" && "border-accent/30 hover:border-accent/60",
                    project.status === "in-progress" && "border-accent",
                    project.status === "upcoming" && "border-dashed border-border/60 hover:border-border"
                  )}
                >
                  <div className="flex items-start justify-between mb-5">
                    <div className="font-mono text-5xl font-bold text-accent leading-none">
                      0{project.id}
                    </div>
                    <Badge
                      variant={
                        project.status === "completed"
                          ? "default"
                          : project.status === "in-progress"
                            ? "secondary"
                            : "outline"
                      }
                      className="gap-1.5"
                    >
                      {project.status === "completed" && <Check className="h-3 w-3" />}
                      {project.status === "in-progress" && (
                        <span className="inline-flex h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
                      )}
                      {project.status === "upcoming" && <Circle className="h-3 w-3" />}
                      {statusText}
                    </Badge>
                  </div>

                  <div className="mb-4">
                    <h3 className="text-lg font-semibold">{data.title}</h3>
                    <p className="text-xs text-muted-foreground font-mono mt-1">{data.subtitle}</p>
                  </div>

                  <div className="mb-4">
                    <div className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground mb-1.5">
                      {t.sections.projects.goalLabel}
                    </div>
                    <p className="text-sm">{data.goal}</p>
                  </div>

                  <div className="mb-4">
                    <div className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground mb-2">
                      {t.sections.projects.contentLabel}
                    </div>
                    <ul className="space-y-1.5 text-sm">
                      {data.content.map((line, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="text-muted-foreground/60 select-none mt-0.5">·</span>
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {project.status === "in-progress" && project.progress !== undefined && (
                    <div className="mb-4">
                      <div className="flex justify-between text-xs mb-1.5">
                        <span className="font-mono uppercase tracking-wider text-muted-foreground">
                          {t.sections.projects.progressLabel(project.progress)}
                        </span>
                      </div>
                      <Progress value={project.progress} className="h-1" />
                    </div>
                  )}

                  <div className="mt-auto pt-3 flex flex-wrap gap-1.5">
                    {data.skills.map((skill, i) => (
                      <Badge key={i} variant="outline" className="text-xs font-mono font-normal">
                        {skill}
                      </Badge>
                    ))}
                  </div>

                  {project.status !== "upcoming" && (
                    <a
                      href="#"
                      className="mt-4 inline-flex items-center gap-1 text-xs font-mono uppercase tracking-wider text-accent hover:underline"
                    >
                      {t.sections.projects.viewCode}
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
