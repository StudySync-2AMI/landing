"use client";

import React, { useState } from "react";
import { LocalizedLink as Link } from "@/components/ui/navigation/LocalizedLink";
import { useRouter } from "next/navigation";
import { Mail, Lock, Building, CheckCircle2, Eye, EyeOff, Info } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";
import { Tape, PaperClip, CornerPointer } from "@/ui";
import { ActiveScholarCard } from "./ActiveScholarCard";

export function SignInSection() {
  const router = useRouter();
  const { dict, href } = useLanguage();
  const { isAuthenticated, signIn } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [forgotSent, setForgotSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      signIn(
        email || "scholar@studysync.edu",
        dict.auth.demoName,
        "student",
        dict.auth.demoFaculty
      );
      setIsSubmitting(false);
      setSuccessMsg(dict.auth.toastSignInSuccess);
      setTimeout(() => {
        router.push(href("/"));
      }, 900);
    }, 700);
  };

  const handleDemoSignIn = () => {
    signIn();
    setSuccessMsg(dict.auth.toastSignInSuccess);
    setTimeout(() => {
      router.push(href("/"));
    }, 900);
  };

  if (isAuthenticated) {
    return (
      <section className="relative w-full max-w-2xl mx-auto py-6 sm:py-10">
        <ActiveScholarCard />
      </section>
    );
  }

  return (
    <section className="relative w-full max-w-2xl mx-auto py-6 sm:py-10">
      <div className="relative rounded-xl border-2 border-[var(--border-paper)] dark:border-[#3E4A5C] bg-[var(--surface-card)] dark:bg-[#18212D] shadow-[6px_6px_0px_var(--shadow-anchor)] dark:shadow-[6px_6px_0px_#0A0D12] p-5 sm:p-8 paper-ruled">
        <Tape color="yellow" className="absolute -top-3.5 start-10 w-28 sm:w-36 -rotate-2" />
        <PaperClip className="absolute -top-4 end-8" color="brass" />

        <div className="border-b-2 border-dashed border-[var(--border-paper)]/25 dark:border-white/10 pb-4 mb-6">
          <span className="font-mono text-[9px] sm:text-[10px] font-black tracking-widest text-[var(--ink-muted)] uppercase">
            {dict.auth.dossierNumber}
          </span>
          <h2 className="font-serif text-xl sm:text-2xl font-black text-[var(--ink-primary)] mt-0.5">
            {dict.auth.signInTitle}
          </h2>
          <p className="font-sans text-xs sm:text-sm text-[var(--ink-secondary)] mt-1">
            {dict.auth.signInSubtitle}
          </p>
        </div>

        {successMsg && (
          <div className="mb-5 flex items-center gap-2 p-3 rounded-lg border-2 border-[#265935] dark:border-[#3D8F55] bg-[#E8F4EB] dark:bg-[#152519] text-[#265935] dark:text-[#A8E6B5] font-mono text-xs sm:text-sm shadow-[2px_2px_0px_#265935]">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span className="font-bold">{successMsg}</span>
          </div>
        )}

        {forgotSent && (
          <div className="mb-5 flex items-center gap-2 p-3 rounded-lg border-2 border-[var(--accent-terracotta)] bg-[#FFF6E9] dark:bg-[#201712] text-[var(--accent-terracotta)] font-mono text-xs shadow-[2px_2px_0px_var(--shadow-anchor)]">
            <Info className="w-4 h-4 shrink-0" />
            <span className="font-bold">{dict.auth.forgotPasswordSent}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="block font-mono text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-[var(--ink-secondary)]">
              {dict.auth.emailLabel}
            </label>
            <div className="relative flex items-center">
              <Mail className="absolute start-3 w-4 h-4 text-[var(--ink-muted)] pointer-events-none" />
              <input
                type="text"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={dict.auth.emailPlaceholder}
                className="w-full ps-9 pe-3 py-2 text-xs sm:text-sm font-mono rounded-md border-2 border-[var(--border-paper)] dark:border-[#3E4A5C] bg-[var(--surface-subtle)] dark:bg-[#11161F] text-[var(--ink-primary)] focus:border-[var(--accent-terracotta)] focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="block font-mono text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-[var(--ink-secondary)]">
              {dict.auth.passwordLabel}
            </label>
            <div className="relative flex items-center">
              <Lock className="absolute start-3 w-4 h-4 text-[var(--ink-muted)] pointer-events-none" />
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={dict.auth.passwordPlaceholder}
                className="w-full ps-9 pe-10 py-2 text-xs sm:text-sm font-mono rounded-md border-2 border-[var(--border-paper)] dark:border-[#3E4A5C] bg-[var(--surface-subtle)] dark:bg-[#11161F] text-[var(--ink-primary)] focus:border-[var(--accent-terracotta)] focus:outline-none transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute end-3 text-[var(--ink-muted)] hover:text-[var(--ink-primary)] transition-colors cursor-pointer"
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded border-2 border-[var(--border-paper)] dark:border-[#3E4A5C] accent-[var(--accent-terracotta)] cursor-pointer"
              />
              <span className="font-sans text-[11px] sm:text-xs text-[var(--ink-secondary)]">
                {dict.auth.rememberMe}
              </span>
            </label>

            <button
              type="button"
              onClick={() => setForgotSent(true)}
              className="font-mono text-[10px] sm:text-[11px] text-[var(--accent-terracotta)] hover:underline cursor-pointer"
            >
              {dict.auth.forgotPassword}
            </button>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-2.5 sm:py-3 px-4 rounded-md border-2 border-[#B84224] dark:border-[#FF8A65] bg-[#B84224] dark:bg-[#E86A46] text-[#FFF6E9] font-mono text-xs sm:text-sm font-black uppercase tracking-wider shadow-[3px_3px_0px_var(--shadow-anchor)] dark:shadow-[3px_3px_0px_#0A0D12] hover:-translate-y-0.5 active:translate-y-0.5 transition-all cursor-pointer disabled:opacity-50"
          >
            {isSubmitting ? dict.auth.submitting : dict.auth.signInSubmit}
          </button>
        </form>

        <div className="mt-6 pt-5 border-t-2 border-dashed border-[var(--border-paper)]/25 dark:border-white/10 space-y-2.5">
          <div className="flex items-center justify-center">
            <span className="px-3 font-mono text-[9px] sm:text-[10px] font-black uppercase text-[var(--ink-muted)]">
              {dict.auth.orInstitutional}
            </span>
          </div>
          <button
            type="button"
            onClick={handleDemoSignIn}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-md border-2 border-[var(--border-paper)] dark:border-[#3E4A5C] bg-[var(--surface-subtle)] dark:bg-[#141B24] text-[var(--ink-primary)] font-mono text-xs font-bold shadow-[2px_2px_0px_var(--shadow-anchor)] dark:shadow-[2px_2px_0px_#0A0D12] hover:-translate-y-0.5 active:translate-y-0.5 transition-all cursor-pointer"
          >
            <Building className="w-3.5 h-3.5 text-[var(--accent-terracotta)]" />
            <span>{dict.auth.ssoButton}</span>
          </button>
          <button
            type="button"
            onClick={handleDemoSignIn}
            className="w-full flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-md border border-dashed border-[var(--border-paper)]/50 dark:border-white/20 bg-transparent text-[var(--accent-terracotta)] hover:bg-[var(--surface-subtle)] font-mono text-[11px] font-bold transition-all cursor-pointer"
          >
            <span>⚡ {dict.auth.guestDemo}</span>
          </button>
        </div>

        <div className="mt-6 pt-4 border-t border-[var(--border-paper)]/15 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-start">
          <p className="font-handwriting text-xs text-[var(--ink-muted)] flex items-center gap-1">
            <CornerPointer size="xs" />
            <span>{dict.auth.securityNotice}</span>
          </p>

          <div className="flex items-center gap-1.5 font-mono text-[11px]">
            <span className="text-[var(--ink-secondary)]">{dict.auth.noAccount}</span>
            <Link
              href="/signup"
              className="font-black text-[var(--accent-terracotta)] hover:underline cursor-pointer whitespace-nowrap"
            >
              {dict.auth.switchToSignUp}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

