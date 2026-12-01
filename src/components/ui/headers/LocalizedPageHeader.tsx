"use client";

import React from "react";
import { PageHeader } from "@/ui/PageHeader";
import { useLanguage } from "@/context/LanguageContext";

type PageHeaderKey =
  | "academics"
  | "attendanceSafety"
  | "ecosystem"
  | "intelligence"
  | "privacy"
  | "signIn"
  | "signUp";

export function LocalizedPageHeader({ pageKey }: { pageKey: PageHeaderKey }) {
  const { dict } = useLanguage();
  const header = dict.pageHeaders[pageKey];

  return (
    <PageHeader
      code={header.code}
      stamp={header.stamp}
      title={header.title}
      subtitle={header.subtitle}
    />
  );
}

