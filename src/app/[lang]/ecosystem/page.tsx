import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { LocalizedPageHeader } from "@/components/ui/headers/LocalizedPageHeader";
import { OpportunityHubSection } from "@/components/sections/ecosystem/OpportunityHubSection";
import { WorkflowsSection } from "@/components/sections/ecosystem/WorkflowsSection";
import { ScopeMatrixSection } from "@/components/sections/ecosystem/ScopeMatrixSection";
import { ValuePropositionSection } from "@/components/sections/ecosystem/ValuePropositionSection";
import { SummaryPitchSection } from "@/components/sections/ecosystem/SummaryPitchSection";
import { buildAlternates, getDictionary } from "@/lib/i18n";
import { isValidLang } from "@/lib/siteConfig";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLang(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    title: dict.pageHeaders.ecosystem.title,
    description: dict.pageHeaders.ecosystem.subtitle,
    alternates: buildAlternates(lang, "/ecosystem"),
  };
}

export default async function EcosystemPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLang(lang)) notFound();

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-paper)] text-[var(--ink-primary)] paper-grain-overlay">
      <Header />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-10 md:py-16 space-y-20">
        <LocalizedPageHeader pageKey="ecosystem" />
        <OpportunityHubSection />
        <WorkflowsSection />
        <ScopeMatrixSection />
        <ValuePropositionSection />
        <SummaryPitchSection />
      </main>

      <Footer />
    </div>
  );
}

