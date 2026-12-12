"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Bot, CheckCircle2, Send, Sparkles } from "lucide-react";
import { AI_DEMO_DATA } from "@/data/ai-demo";
import { cn } from "@/lib/cn";

/**
 * Pure front-end simulated AI chat showcase (no network or AI API calls).
 */
export function AiAgentsChatDemo() {
  const shouldReduceMotion = useReducedMotion();
  const scenarios = AI_DEMO_DATA.chatDemo.scenarios;

  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const typingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeScenario = scenarios[scenarioIndex] ?? scenarios[0];

  useEffect(() => {
    if (hasInteracted || shouldReduceMotion) return undefined;

    const interval = setInterval(() => {
      setScenarioIndex((prev) => (prev + 1) % scenarios.length);
      setIsTyping(true);

      if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
      typingTimerRef.current = setTimeout(() => {
        setIsTyping(false);
      }, 480);
    }, 6500);

    return () => {
      clearInterval(interval);
      if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
    };
  }, [hasInteracted, scenarios.length, shouldReduceMotion]);

  const handleSelectScenario = (index: number) => {
    setHasInteracted(true);
    setScenarioIndex(index);

    if (typingTimerRef.current) clearTimeout(typingTimerRef.current);

    if (shouldReduceMotion) {
      setIsTyping(false);
      return;
    }

    setIsTyping(true);
    typingTimerRef.current = setTimeout(() => {
      setIsTyping(false);
    }, 450);
  };

  return (
    <div className="relative">
      {/* Floating efficiency metric badge */}
      <div className="mb-3 inline-flex items-center gap-2 rounded-pill border border-white/25 bg-brand-gradient px-4 py-2 text-white shadow-glow sm:absolute sm:-top-4 sm:right-5 sm:z-20 sm:mb-0">
        <Sparkles aria-hidden="true" className="size-4 shrink-0 text-white" />
        <span className="font-display text-sm font-extrabold">
          {AI_DEMO_DATA.floatingBadge.value}
        </span>
        <span className="text-xs font-medium text-white/95">
          {AI_DEMO_DATA.floatingBadge.label}
        </span>
      </div>

      <div className="overflow-hidden rounded-xl border border-white/20 bg-slate-950/75 p-5 text-white shadow-2xl backdrop-blur-xl sm:p-6">
        {/* Chat window header */}
        <div className="flex items-center justify-between gap-3 border-b border-white/15 pb-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-gradient text-white shadow-cta">
              <Bot aria-hidden="true" className="size-5" />
            </span>
            <div>
              <p className="font-display text-sm font-bold text-white">
                {AI_DEMO_DATA.chatDemo.agentName}
              </p>
              <p className="text-xs text-white/65">Autonomous RevOps &amp; Support</p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-pill border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-emerald-400 motion-safe:animate-pulse"
            />
            <span>{AI_DEMO_DATA.chatDemo.liveLabel}</span>
          </span>
        </div>

        {/* Suggestion prompt chips */}
        <div className="mt-4">
          <p className="mb-2 text-[11px] font-bold tracking-[0.2em] text-white/60 uppercase">
            Try a workflow scenario
          </p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Demo scenario prompts">
            {scenarios.map((scenario, index) => {
              const isActive = index === scenarioIndex;
              return (
                <button
                  key={scenario.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleSelectScenario(index)}
                  className={cn(
                    "min-h-9 rounded-pill px-3 py-1.5 text-xs font-semibold transition-colors motion-reduce:transition-none",
                    isActive
                      ? "bg-white text-navy shadow-sm"
                      : "border border-white/15 bg-white/[0.06] text-white/85 hover:bg-white/15"
                  )}
                >
                  {scenario.chipLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Simulated message stream */}
        <div
          aria-live="polite"
          className="mt-5 flex min-h-[235px] flex-col justify-between gap-4 rounded-lg border border-white/10 bg-white/[0.04] p-4"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeScenario.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.22 }}
              className="flex flex-col gap-3.5"
            >
              {/* User / event message */}
              <div className="ml-auto max-w-[90%] rounded-lg rounded-tr-sm bg-brand-gradient px-4 py-3 text-sm leading-relaxed text-white shadow-sm">
                {activeScenario.userMessage}
              </div>

              {/* Agent reply or simulated typing dots */}
              {isTyping ? (
                <div className="inline-flex w-fit items-center gap-1.5 rounded-lg rounded-tl-sm border border-white/15 bg-white/10 px-4 py-3 text-xs text-white/80">
                  <span className="size-1.5 rounded-full bg-magenta-light motion-safe:animate-bounce" />
                  <span
                    className="size-1.5 rounded-full bg-magenta-light motion-safe:animate-bounce"
                    style={{ animationDelay: "120ms" }}
                  />
                  <span
                    className="size-1.5 rounded-full bg-magenta-light motion-safe:animate-bounce"
                    style={{ animationDelay: "240ms" }}
                  />
                  <span className="ml-1 font-medium">Executing actions&hellip;</span>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  <div className="max-w-[95%] rounded-lg rounded-tl-sm border border-white/15 bg-white/10 px-4 py-3 text-sm leading-relaxed text-white/90">
                    {activeScenario.agentReply}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {activeScenario.statusChips.map((chip) => (
                      <span
                        key={chip}
                        className="inline-flex items-center gap-1.5 rounded-pill border border-cyan-tech/35 bg-cyan-tech/15 px-3 py-1 text-xs font-semibold text-cyan-200"
                      >
                        <CheckCircle2 aria-hidden="true" className="size-3.5 shrink-0" />
                        <span>{chip}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Disabled preview input */}
        <div className="mt-4 flex items-center gap-2">
          <input
            type="text"
            disabled
            aria-label="Disabled demo chat input"
            placeholder={AI_DEMO_DATA.chatDemo.inputPlaceholder}
            className="min-h-11 flex-1 cursor-not-allowed rounded-md border border-white/15 bg-white/[0.05] px-4 py-2.5 text-sm text-white/60 placeholder:text-white/50"
          />
          <button
            type="button"
            disabled
            aria-label="Send message disabled in demo preview"
            className="inline-flex size-11 shrink-0 cursor-not-allowed items-center justify-center rounded-md border border-white/15 bg-white/10 text-white/45"
          >
            <Send aria-hidden="true" className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
