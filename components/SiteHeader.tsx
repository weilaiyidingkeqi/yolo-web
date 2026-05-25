"use client";

import { LanguageToggle } from "@/components/LanguageToggle";
import { useT } from "@/lib/i18n/context";

export function SiteHeader() {
  const { t } = useT();
  return (
    <header className="border-b">
      <div className="max-w-7xl mx-auto px-4 py-5 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-xl md:text-2xl font-bold tracking-tight truncate">
            {t.header.title}
          </h1>
          <p className="text-xs text-muted-foreground truncate">{t.header.subtitle}</p>
        </div>
        <LanguageToggle />
      </div>
    </header>
  );
}
