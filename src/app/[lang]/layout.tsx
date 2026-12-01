import React from "react";
import { notFound } from "next/navigation";
import { Providers } from "@/components/layout/Providers";
import { getDictionary } from "@/lib/i18n";
import { SUPPORTED_LANGS, isValidLang } from "@/lib/siteConfig";

export function generateStaticParams() {
  return SUPPORTED_LANGS.map((lang) => ({ lang }));
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLang(lang)) notFound();

  const dict = await getDictionary(lang);

  return (
    <Providers initialLang={lang} initialDict={dict}>
      {children}
    </Providers>
  );
}

