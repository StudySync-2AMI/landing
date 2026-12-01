import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/home/HeroSection";
import { PitchNoteSection } from "@/components/sections/home/PitchNoteSection";
import { HomeBelowFold } from "@/components/sections/home/HomeBelowFold";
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
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: buildAlternates(lang, "/"),
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLang(lang)) notFound();

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-paper)] text-[var(--ink-primary)] selection:bg-[#FAF0CB] selection:text-[#28231D] paper-grain-overlay">
      <Header />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-10 md:py-16 space-y-24 md:space-y-32">
        <HeroSection />
        <PitchNoteSection />
        <HomeBelowFold />
      </main>

      <Footer />
    </div>
  );
}

