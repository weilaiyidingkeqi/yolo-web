import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Roadmap } from "@/components/sections/Roadmap";
import { Phases } from "@/components/sections/Phases";
import { Concepts } from "@/components/sections/Concepts";
import { Projects } from "@/components/sections/Projects";
import { DetectionLab } from "@/components/detection/DetectionLab";
import { AnalyticsDashboard } from "@/components/analytics/AnalyticsDashboard";
import { ErrorAnalysis } from "@/components/error-analysis/ErrorAnalysis";

export default function Home() {
  return (
    <main className="min-h-screen">
      <SiteHeader />
      <Hero />
      <DetectionLab />
      <AnalyticsDashboard />
      <ErrorAnalysis />
      <HowItWorks />
      <Phases />
      <Roadmap />
      <Concepts />
      <Projects />
      <SiteFooter />
    </main>
  );
}
