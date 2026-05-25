"use client";

import { useT } from "@/lib/i18n/context";

export function SiteFooter() {
  const { t } = useT();
  return (
    <footer className="border-t mt-16 py-8 text-center text-sm text-muted-foreground">
      <p>{t.footer}</p>
    </footer>
  );
}
