"use client";

import React, { useState, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { ArchivalStamp, Tape, PaperClip } from "@/ui";
import {
  QrCode,
  Clock,
  AlertTriangle,
  RotateCw,
  CheckCircle2,
  Radio,
} from "lucide-react";

export function AttendanceSection() {
  const { dict } = useLanguage();
  const s = dict.s5_attendance;

  const [timeLeft, setTimeLeft] = useState(10);
  const [token, setToken] = useState("TK-88219-XF");
  const [isScanned, setIsScanned] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setToken(`TK-${Math.floor(10000 + Math.random() * 90000)}-${Math.random().toString(36).substring(2, 4).toUpperCase()}`);
          return 10;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSimulateScan = async () => {
    setIsScanned(true);
    try {
      const confetti = (await import("canvas-confetti")).default;
      confetti({
        particleCount: 35,
        spread: 55,
        origin: { y: 0.7 },
      });
    } catch {
      // Graceful fallback
    }
    setTimeout(() => {
      setIsScanned(false);
    }, 4000);
  };

  return (
    <section id="safety" className="space-y-8 scroll-mt-24 select-none">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl sm:text-4xl font-black text-[var(--ink-primary)]">
            {s.title}
          </h2>
          <p className="font-mono text-xs sm:text-sm text-[var(--ink-secondary)] mt-1.5 max-w-2xl">
            {s.subtitle}
          </p>
        </div>
        <ArchivalStamp variant="terracotta">{s.stamp}</ArchivalStamp>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-3.5">
          {s.features.map((feat, idx) => {
            const num = String(idx + 1).padStart(2, "0");
            return (
              <div
                key={idx}
                className="relative p-4 sm:p-5 rounded-xl border-2 border-[var(--border-paper)] bg-[var(--surface-card)] shadow-[3px_3px_0px_var(--shadow-anchor)] transition-all hover:-translate-y-0.5"
              >
                <div className="flex items-start gap-3.5">
                  <span className="font-mono text-[11px] font-black px-2 py-0.5 rounded bg-[var(--surface-subtle)] border border-[var(--border-paper)]/40 text-[var(--accent-terracotta)] shrink-0 mt-0.5">
                    PROTOCOL.{num}
                  </span>
                  <div>
                    <h3 className="font-serif text-sm sm:text-base font-bold text-[var(--ink-primary)] mb-1">
                      {feat.title}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="lg:col-span-5">
          <div className="relative p-6 sm:p-7 rounded-2xl border-2 border-[var(--border-paper)] bg-[var(--surface-card)] shadow-[6px_6px_0px_var(--shadow-anchor)]">
            <div className="absolute -top-3.5 start-8 pointer-events-none">
              <Tape color="peach" rotation="slight-left" className="w-24 h-6" />
            </div>
            <div className="absolute -top-3 end-6 pointer-events-none">
              <PaperClip color="brass" size="sm" />
            </div>

            <div className="flex items-center justify-between gap-2 mb-5 pt-1">
              <span className="font-mono text-xs font-bold text-[var(--ink-muted)] flex items-center gap-1.5">
                <Radio className="w-3.5 h-3.5 text-[var(--accent-terracotta)] animate-pulse" />
                <span>{s.interactive.liveSession}</span>
              </span>
              <span className="font-mono text-[10px] font-black uppercase px-2 py-0.5 rounded bg-[var(--surface-subtle)] border border-[var(--border-paper)]/40 text-[var(--accent-sage)]">
                ★ ENCRYPTED
              </span>
            </div>

            <div className="relative mx-auto w-52 h-52 rounded-xl bg-[var(--surface-subtle)] p-4 border-2 border-[var(--border-paper)] shadow-[2px_2px_0px_var(--shadow-anchor)] flex flex-col items-center justify-center">
              <QrCode className="w-32 h-32 text-[var(--ink-primary)] opacity-95 transition-all" />
              <div className="mt-2 font-mono text-[11px] font-bold tracking-wider px-2 py-0.5 rounded bg-[var(--surface-card)] border border-[var(--border-paper)]/40 text-[var(--accent-oxford)]">
                {token}
              </div>

              <div className="absolute top-2.5 end-2.5 px-2 py-0.5 rounded border border-[var(--border-paper)] bg-[var(--surface-card)] text-[var(--accent-terracotta)] font-mono text-[10px] font-black flex items-center gap-1 shadow-xs">
                <RotateCw className="w-2.5 h-2.5 animate-spin" />
                <span>{timeLeft}s</span>
              </div>
            </div>

            <div className="mt-4 text-xs font-mono text-[var(--ink-secondary)] flex items-center justify-center gap-1.5">
              <span>{s.interactive.tokenRefresh}:</span>
              <span className="font-black text-[var(--accent-terracotta)]">
                {timeLeft} {s.interactive.seconds}
              </span>
            </div>

            <button
              onClick={handleSimulateScan}
              disabled={isScanned}
              className="mt-4 w-full py-3 px-4 rounded-xl border-2 border-[var(--border-paper)] bg-[var(--accent-terracotta)] hover:brightness-105 active:translate-y-0.5 text-white font-serif text-sm font-black shadow-[3px_3px_0px_var(--shadow-anchor)] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
            >
              <QrCode className="w-4 h-4" />
              <span>{s.interactive.scanBtn}</span>
            </button>

            {isScanned && (
              <div className="mt-3 p-3 rounded-lg border-2 border-[#265935]/40 bg-[#D1E8D1] dark:bg-[#265935]/30 text-[#1E3A24] dark:text-[#A7E8C4] text-xs font-mono font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#265935] shrink-0" />
                <span>{s.interactive.scannedSuccess}</span>
              </div>
            )}

            <div className="mt-6 pt-5 border-t-2 border-dashed border-[var(--border-paper)]/25">
              <div className="flex items-center justify-between text-xs font-bold mb-2">
                <span className="text-[var(--ink-secondary)] flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 text-[var(--accent-amber)]" />
                  <span>{s.interactive.remainingAbsences}</span>
                </span>
                <span className="text-[var(--accent-terracotta)] font-mono font-black">
                  {s.interactive.absenceCount}
                </span>
              </div>

              <div className="w-full h-3 rounded-md bg-[var(--surface-subtle)] border-2 border-[var(--border-paper)] overflow-hidden flex">
                <div className="h-full bg-[var(--accent-sage)] w-[77%]" />
                <div className="h-full bg-[var(--accent-terracotta)]/50 w-[23%]" />
              </div>

              <div className="flex justify-between text-[10px] text-[var(--ink-muted)] mt-1.5 font-mono font-bold">
                <span>0%</span>
                <span className="text-[var(--accent-terracotta)] font-black">
                  75% {s.interactive.threshold}
                </span>
                <span>100%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
