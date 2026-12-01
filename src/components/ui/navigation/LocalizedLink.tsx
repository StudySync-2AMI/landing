"use client";

import React from "react";
import Link, { LinkProps } from "next/link";
import { useLanguage } from "@/context/LanguageContext";

type LocalizedLinkProps = Omit<LinkProps, "href"> & {
  href: string;
  children: React.ReactNode;
  className?: string;
  title?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  "aria-label"?: string;
};

export function LocalizedLink({ href, ...rest }: LocalizedLinkProps) {
  const { href: localize } = useLanguage();
  const resolved = href.startsWith("/") ? localize(href) : href;
  return <Link href={resolved} {...rest} />;
}

