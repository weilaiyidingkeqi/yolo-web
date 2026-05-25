"use client";

import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Languages } from "lucide-react";
import { useT } from "@/lib/i18n/context";

export function LanguageToggle() {
  const { locale, toggle, t } = useT();
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="ghost" size="sm" onClick={toggle} className="gap-2">
          <Languages className="h-4 w-4" />
          <span className="font-mono text-xs">
            {locale === "zh" ? "EN" : "中文"}
          </span>
        </Button>
      </TooltipTrigger>
      <TooltipContent>{t.header.switchLanguage}</TooltipContent>
    </Tooltip>
  );
}
