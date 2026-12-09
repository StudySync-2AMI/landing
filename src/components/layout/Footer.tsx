"use client";

import React, { useState } from "react";
import { LocalizedLink as Link } from "@/components/ui/navigation/LocalizedLink";
import { useLanguage } from "@/context/LanguageContext";
import { APP_URL } from "@/lib/siteConfig";
import { BookOpen, ShieldCheck, ArrowUp, Send, CheckCircle2, Lock, Award, FileText } from "lucide-react";
import { ArchivalStamp, Tape } from "@/ui";

export function Footer() {
  const { dict } = useLanguage();
  const f = dict.footer;
  const l = f.links;
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative mt-24 border-t-2 border-[var(--border-paper)] bg-[var(--surface-card)] pt-14 pb-10 transition-colors">
      <Tape color="yellow" rotation="slight-left" position="top-left" className="w-28 h-5" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Header: Atelier Brand & Registrar Dispatch Subscription */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pb-10 border-b-2 border-dashed border-[var(--border-paper)]/25">
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[var(--surface-subtle)] border-2 border-[var(--border-paper)] flex items-center justify-center p-1.5 shadow-[2px_2px_0px_var(--shadow-anchor)]">
                <img
                  src="/logo_light.png"
                  alt="StudySync"
                  className="w-full h-full object-contain dark:hidden"
                />
                <img
                  src="/logo_dark.png"
                  alt="StudySync"
                  className="w-full h-full object-contain hidden dark:block"
                />
              </div>
              <div>
                <span className="font-serif text-2xl font-black tracking-tight text-[var(--ink-primary)]">
                  StudySync
                </span>
                <span className="block font-mono text-[10px] text-[var(--accent-terracotta)] font-black uppercase tracking-widest">
                  {f.manifestoTitle}
                </span>
              </div>
            </div>
            <p className="font-sans text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed max-w-lg">
              {f.manifestoQuote}
            </p>
          </div>

          <div className="lg:col-span-6 p-4 sm:p-5 rounded-xl border-2 border-[var(--border-paper)] bg-[var(--surface-subtle)] shadow-[3px_3px_0px_var(--shadow-anchor)]">
            <div className="flex items-center justify-between gap-2 mb-2">
              <h4 className="font-serif text-sm font-bold text-[var(--ink-primary)] flex items-center gap-2">
                <span>{f.dispatchTitle}</span>
              </h4>
              <span className="font-mono text-[9px] uppercase px-2 py-0.5 rounded bg-[var(--surface-card)] border border-[var(--border-paper)]/30 font-bold text-[var(--ink-secondary)]">
                DISPATCH
              </span>
            </div>
            <p className="font-mono text-xs text-[var(--ink-secondary)] mb-3">
              {f.dispatchSubtitle}
            </p>
            {subscribed ? (
              <div className="p-2.5 rounded-lg bg-[var(--surface-card)] border border-[var(--accent-sage)] text-[var(--accent-sage)] text-xs font-mono font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{f.dispatchSuccess}</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={f.dispatchPlaceholder}
                  required
                  aria-label={f.dispatchTitle}
                  className="flex-1 px-3 py-1.5 rounded-lg border-2 border-[var(--border-paper)] bg-[var(--surface-card)] text-xs font-mono text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-terracotta)]"
                />
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg border-2 border-[var(--border-paper)] bg-[var(--accent-terracotta)] text-white text-xs font-serif font-bold shadow-[2px_2px_0px_var(--shadow-anchor)] hover:-translate-y-0.5 active:translate-y-0.5 transition-all flex items-center gap-1.5 cursor-pointer shrink-0"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{f.dispatchButton}</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Four Archival Link Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-xs">
          <div className="space-y-3">
            <h5 className="font-mono text-[10px] font-black uppercase tracking-wider text-[var(--ink-muted)]">
              {f.prospectus}
            </h5>
            <ul className="space-y-2 font-medium text-[var(--ink-secondary)]">
              <li><Link href="#overview" className="hover:text-[var(--accent-terracotta)] hover:underline">{l.overview}</Link></li>
              <li><Link href="#engines" className="hover:text-[var(--accent-terracotta)] hover:underline">{l.engines}</Link></li>
              <li><Link href="#safety" className="hover:text-[var(--accent-terracotta)] hover:underline">{l.safety}</Link></li>
              <li><Link href="#safety" className="hover:text-[var(--accent-terracotta)] hover:underline">{l.matrix}</Link></li>
              <li><Link href="#roles" className="hover:text-[var(--accent-terracotta)] hover:underline">{l.roles}</Link></li>
              <li><Link href="#intelligence" className="hover:text-[var(--accent-terracotta)] hover:underline">{l.intelligence}</Link></li>
              <li><Link href="#faq" className="hover:text-[var(--accent-terracotta)] hover:underline">{l.faq}</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h5 className="font-mono text-[10px] font-black uppercase tracking-wider text-[var(--ink-muted)]">
              {f.roles}
            </h5>
            <ul className="space-y-2 font-medium text-[var(--ink-secondary)]">
              <li><Link href="#roles" className="hover:text-[var(--accent-terracotta)] hover:underline">{l.students}</Link></li>
              <li><Link href="#roles" className="hover:text-[var(--accent-terracotta)] hover:underline">{l.faculty}</Link></li>
              <li><Link href="#roles" className="hover:text-[var(--accent-terracotta)] hover:underline">{l.admins}</Link></li>
              <li><Link href="#roles" className="hover:text-[var(--accent-terracotta)] hover:underline">{l.parents}</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h5 className="font-mono text-[10px] font-black uppercase tracking-wider text-[var(--ink-muted)]">
              {f.governance}
            </h5>
            <ul className="space-y-2 font-medium text-[var(--ink-secondary)]">
              <li><Link href="/privacy" className="hover:text-[var(--accent-terracotta)] hover:underline">{l.privacy}</Link></li>
              <li><Link href="/privacy#ferpa" className="hover:text-[var(--accent-terracotta)] hover:underline">{l.ferpa}</Link></li>
              <li><Link href="/privacy#security" className="hover:text-[var(--accent-terracotta)] hover:underline">{l.security}</Link></li>
              <li><Link href="/privacy#terms" className="hover:text-[var(--accent-terracotta)] hover:underline">{l.terms}</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h5 className="font-mono text-[10px] font-black uppercase tracking-wider text-[var(--ink-muted)]">
              {f.access}
            </h5>
            <ul className="space-y-2 font-medium text-[var(--ink-secondary)]">
              <li>
                <a
                  href={APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[var(--accent-terracotta)] hover:underline"
                >
                  {l.tryApp}
                </a>
              </li>
              <li><Link href="#faq" className="hover:text-[var(--accent-terracotta)] hover:underline">{l.pilot}</Link></li>
              <li><Link href="/ecosystem" className="hover:text-[var(--accent-terracotta)] hover:underline">{l.whitepaper}</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Ledger: Badges, Copyright & Back to Top */}
        <div className="pt-8 border-t-2 border-[var(--border-paper)]/25 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-[var(--ink-muted)]">
          <p className="font-mono text-center md:text-start">{f.copyright}</p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <span className="flex items-center gap-1.5 font-mono text-[11px] text-[var(--accent-sage)] font-bold">
              <ShieldCheck className="w-4 h-4" />
              <span>{f.ferpaBadge}</span>
            </span>
            <span className="flex items-center gap-1.5 font-mono text-[11px] text-[var(--accent-oxford)] font-bold">
              <Lock className="w-3.5 h-3.5" />
              <span>{f.ledgerBadge}</span>
            </span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="group flex items-center gap-1.5 px-3 py-1.5 rounded-lg border-2 border-[var(--border-paper)] bg-[var(--surface-subtle)] text-[var(--ink-primary)] font-mono text-xs font-bold shadow-[2px_2px_0px_var(--shadow-anchor)] hover:-translate-y-0.5 active:translate-y-0.5 transition-all cursor-pointer"
          >
            <span>{f.backToTop}</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
