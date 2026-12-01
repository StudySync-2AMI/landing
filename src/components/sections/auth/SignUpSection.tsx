"use client";

import React, { useState } from "react";
import { LocalizedLink as Link } from "@/components/ui/navigation/LocalizedLink";
import { useRouter } from "next/navigation";
import { Mail, Lock, User, GraduationCap, Building2, Building, CheckCircle2, Eye, EyeOff } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useAuth, ScholarUser } from "@/context/AuthContext";
import { Tape, PaperClip, CornerPointer } from "@/ui";
import { ActiveScholarCard } from "./ActiveScholarCard";

export function SignUpSection() {
  const router = useRouter();
  const { dict, href } = useLanguage();
  const { isAuthenticated, signUp, signIn } = useAuth();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<ScholarUser["role"]>("student");
  const [faculty, setFaculty] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      signUp(
        fullName || dict.auth.demoName,
        email || "scholar@studysync.edu",
        role,
        faculty || dict.auth.demoFaculty
      );
      setIsSubmitting(false);
      setSuccessMsg(dict.auth.toastSignUpSuccess);
      setTimeout(() => {
        router.push(href("/"));
      }, 900);
    }, 700);
  };

  const handleSsoSignIn = () => {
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
            {dict.auth.signUpTitle}
          </h2>
          <p className="font-sans text-xs sm:text-sm text-[var(--ink-secondary)] mt-1">
            {dict.auth.signUpSubtitle}
          </p>
        </div>

        {successMsg && (
          <div className="mb-5 flex items-center gap-2 p-3 rounded-lg border-2 border-[#265935] dark:border-[#3D8F55] bg-[#E8F4EB] dark:bg-[#152519] text-[#265935] dark:text-[#A8E6B5] font-mono text-xs sm:text-sm shadow-[2px_2px_0px_#265935]">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span className="font-bold">{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="block font-mono text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-[var(--ink-secondary)]">
              {dict.auth.fullNameLabel}
            </label>
            <div className="relative flex items-center">
              <User className="absolute start-3 w-4 h-4 text-[var(--ink-muted)] pointer-events-none" />
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder={dict.auth.fullNamePlaceholder}
                className="w-full ps-9 pe-3 py-2 text-xs sm:text-sm font-sans rounded-md border-2 border-[var(--border-paper)] dark:border-[#3E4A5C] bg-[var(--surface-subtle)] dark:bg-[#11161F] text-[var(--ink-primary)] focus:border-[var(--accent-terracotta)] focus:outline-none transition-colors"
              />
            </div>
          </div>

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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="block font-mono text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-[var(--ink-secondary)]">
                {dict.auth.roleLabel}
              </label>
              <div className="relative flex items-center">
                <GraduationCap className="absolute start-3 w-4 h-4 text-[var(--ink-muted)] pointer-events-none" />
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as ScholarUser["role"])}
                  className="w-full ps-9 pe-3 py-2 text-xs sm:text-sm font-sans rounded-md border-2 border-[var(--border-paper)] dark:border-[#3E4A5C] bg-[var(--surface-subtle)] dark:bg-[#11161F] text-[var(--ink-primary)] focus:border-[var(--accent-terracotta)] focus:outline-none transition-colors appearance-none cursor-pointer"
                >
                  <option value="student">{dict.auth.roles.student}</option>
                  <option value="teachingAssistant">{dict.auth.roles.teachingAssistant}</option>
                  <option value="professor">{dict.auth.roles.professor}</option>
                  <option value="advisor">{dict.auth.roles.advisor}</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="block font-mono text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-[var(--ink-secondary)]">
                {dict.auth.facultyLabel}
              </label>
              <div className="relative flex items-center">
                <Building2 className="absolute start-3 w-4 h-4 text-[var(--ink-muted)] pointer-events-none" />
                <input
                  type="text"
                  value={faculty}
                  onChange={(e) => setFaculty(e.target.value)}
                  placeholder={dict.auth.facultyPlaceholder}
                  className="w-full ps-9 pe-3 py-2 text-xs sm:text-sm font-sans rounded-md border-2 border-[var(--border-paper)] dark:border-[#3E4A5C] bg-[var(--surface-subtle)] dark:bg-[#11161F] text-[var(--ink-primary)] focus:border-[var(--accent-terracotta)] focus:outline-none transition-colors"
                />
              </div>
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

          <div className="pt-1 text-xs">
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
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-2.5 sm:py-3 px-4 rounded-md border-2 border-[#B84224] dark:border-[#FF8A65] bg-[#B84224] dark:bg-[#E86A46] text-[#FFF6E9] font-mono text-xs sm:text-sm font-black uppercase tracking-wider shadow-[3px_3px_0px_var(--shadow-anchor)] dark:shadow-[3px_3px_0px_#0A0D12] hover:-translate-y-0.5 active:translate-y-0.5 transition-all cursor-pointer disabled:opacity-50"
          >
            {isSubmitting ? dict.auth.submitting : dict.auth.signUpSubmit}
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
            onClick={handleSsoSignIn}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-md border-2 border-[var(--border-paper)] dark:border-[#3E4A5C] bg-[var(--surface-subtle)] dark:bg-[#141B24] text-[var(--ink-primary)] font-mono text-xs font-bold shadow-[2px_2px_0px_var(--shadow-anchor)] dark:shadow-[2px_2px_0px_#0A0D12] hover:-translate-y-0.5 active:translate-y-0.5 transition-all cursor-pointer"
          >
            <Building className="w-3.5 h-3.5 text-[var(--accent-terracotta)]" />
            <span>{dict.auth.ssoButton}</span>
          </button>
        </div>

        <div className="mt-6 pt-4 border-t border-[var(--border-paper)]/15 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-start">
          <p className="font-handwriting text-xs text-[var(--ink-muted)] flex items-center gap-1">
            <CornerPointer size="xs" />
            <span>{dict.auth.securityNotice}</span>
          </p>

          <div className="flex items-center gap-1.5 font-mono text-[11px]">
            <span className="text-[var(--ink-secondary)]">{dict.auth.haveAccount}</span>
            <Link
              href="/signin"
              className="font-black text-[var(--accent-terracotta)] hover:underline cursor-pointer whitespace-nowrap"
            >
              {dict.auth.switchToSignIn}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

