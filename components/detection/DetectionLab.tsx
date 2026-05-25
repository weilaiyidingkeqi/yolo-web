"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Film, Image as ImageIcon, Video } from "lucide-react";
import { ImageDropzone } from "./ImageDropzone";
import { WebcamCanvas } from "./WebcamCanvas";
import { VideoUpload } from "./VideoUpload";
import { SettingsPanel } from "./SettingsPanel";
import { ModelStatusBadge } from "./ModelStatusBadge";
import { DetectionTable } from "./DetectionTable";
import { useT } from "@/lib/i18n/context";

export function DetectionLab() {
  const { t } = useT();
  return (
    <section id="live-demo" className="w-full max-w-7xl mx-auto px-4 py-16">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-3">
          {t.lab.title}{" "}
          <span className="text-muted-foreground font-normal">· {t.lab.titleEn}</span>
        </h2>
        <p className="text-muted-foreground text-base max-w-xl mx-auto">{t.lab.tagline}</p>
      </div>

      <div className="grid lg:grid-cols-[1fr_340px] gap-6">
        <div className="space-y-4 min-w-0">
          <Tabs defaultValue="upload">
            <TabsList className="grid grid-cols-3 max-w-md">
              <TabsTrigger value="upload" className="gap-2">
                <ImageIcon className="h-4 w-4" />
                {t.lab.tabUpload}
              </TabsTrigger>
              <TabsTrigger value="webcam" className="gap-2">
                <Video className="h-4 w-4" />
                {t.lab.tabWebcam}
              </TabsTrigger>
              <TabsTrigger value="video" className="gap-2">
                <Film className="h-4 w-4" />
                {t.lab.tabVideo}
              </TabsTrigger>
            </TabsList>
            <TabsContent value="upload" className="mt-4">
              <ImageDropzone />
            </TabsContent>
            <TabsContent value="webcam" className="mt-4">
              <WebcamCanvas />
            </TabsContent>
            <TabsContent value="video" className="mt-4">
              <VideoUpload />
            </TabsContent>
          </Tabs>

          <ModelStatusBadge />
          <DetectionTable />
        </div>

        <div className="space-y-4">
          <SettingsPanel />
        </div>
      </div>
    </section>
  );
}
