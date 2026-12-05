"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, LazyMotion, domAnimation, m, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Building2,
  HeartPulse,
  ShoppingBag,
  Wrench,
  Check,
  CheckCheck,
  Sparkles,
} from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";
import { NicheId, NicheItem, siteConfig, waLink } from "@/lib/site";
import { track } from "@/lib/track";

const ICONS = { HeartPulse, Building2, ShoppingBag, Wrench };

const STEPS = [
  { n: "1", t: "Escolha seu segmento" },
  { n: "2", t: "Veja a automação em ação" },
  { n: "3", t: "Fale comigo e receba o diagnóstico" },
];

function ChatMock({ niche }: { niche: NicheItem }) {
  const reduced = useReducedMotion();
  const msgs = niche.conversation?.messages ?? [];
  const [shown, setShown] = useState(reduced ? msgs.length : 0);

  useEffect(() => {
    if (reduced) {
      setShown(msgs.length);
      return;
    }
    setShown(0);
    const timers = msgs.map((_, i) => setTimeout(() => setShown(i + 1), 450 + i * 900));
    return () => timers.forEach(clearTimeout);
  }, [niche.id, msgs, reduced]);

  if (!niche.conversation) {
    return (
      <div className="flex h-full flex-col justify-center gap-3 p-6">
        {niche.automates.map((step, i) => (
          <m.div
            key={step}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 + i * 0.15 }}
            className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4"
          >
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-(color:--color-n3-accent) text-sm font-bold text-white">
              {i + 1}
            </span>
            <span className="text-sm text-white/90">{step}</span>
          </m.div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
        <span className="h-8 w-8 rounded-full bg-(color:--color-n3-accent)/30" />
        <div>
          <p className="text-sm font-semibold text-white">{niche.conversation.contactLabel}</p>
          <p className="text-[11px] text-(color:--color-n3-accent)">online · responde em segundos</p>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2.5 p-4">
        <AnimatePresence initial={false}>
          {msgs.slice(0, shown).map((msg, i) => (
            <m.div
              key={`${niche.id}-${i}`}
              initial={{ opacity: 0, y: 8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={cn(
                "max-w-[82%] rounded-2xl px-3.5 py-2 text-sm leading-snug",
                msg.sender === "client"
                  ? "self-start rounded-tl-sm bg-white/10 text-white"
                  : "self-end rounded-tr-sm bg-(color:--color-n3-accent) text-white"
              )}
            >
              {msg.text}
              <span className="ml-2 inline-flex items-center gap-0.5 align-bottom text-[10px] opacity-70">
                {msg.time}
                {msg.sender === "assistant" && <CheckCheck className="h-3 w-3" aria-hidden="true" />}
              </span>
            </m.div>
          ))}
        </AnimatePresence>
        {shown >= msgs.length && msgs.length > 0 && (
          <m.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-auto inline-flex items-center gap-2 self-center rounded-full border border-(color:--color-n3-accent)/50 bg-(color:--color-n3-accent)/15 px-3 py-1.5 text-xs font-medium text-green-300"
          >
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            {niche.conversation.statusChip}
          </m.div>
        )}
      </div>
    </div>
  );
}

export function NichesSection() {
  const [activeId, setActiveId] = useState<NicheId>("saude");
  const active = siteConfig.niches.find((n) => n.id === activeId)!;

  const select = (id: NicheId) => {
    setActiveId(id);
    track("niche_select", { niche: id });
  };

  const cta =
    active.ctaType === "route" ? (
      <Link
        href={active.ctaHref}
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-(color:--color-n3-accent) px-7 text-sm font-semibold text-white shadow-lg shadow-green-600/25 transition-transform hover:-translate-y-0.5"
      >
        {active.ctaLabel}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    ) : (
      <a
        href={waLink(
          active.ctaType === "whatsapp"
            ? active.ctaHref
            : "Oi Lucas, tenho um processo repetitivo e quero desenhar uma automação sob medida."
        )}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track("whatsapp_click", { origin: `niche_${active.id}` })}
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-(color:--color-n3-accent) px-7 text-sm font-semibold text-white shadow-lg shadow-green-600/25 transition-transform hover:-translate-y-0.5"
      >
        {active.ctaType === "whatsapp" ? `Quero isso para ${active.name.toLowerCase()}` : active.ctaLabel}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </a>
    );

  return (
    <LazyMotion features={domAnimation}>
      <section id="nichos" className="py-16 sm:py-20 lg:py-24">
        <div className="n3-container">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="inline-flex items-center gap-1.5 rounded-full border border-(color:--color-n3-accent)/30 bg-(color:--color-n3-accent)/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-(color:--color-n3-accent)">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Segmentos
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-(color:--color-n3-ink) sm:text-5xl">
                {siteConfig.nichesSection.title}
              </h2>
              <p className="mt-3 text-base text-(color:--color-n3-grey) sm:text-lg">
                {siteConfig.nichesSection.subtitle}
              </p>

              {/* Como usar esta seção */}
              <ol className="mt-7 flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-0">
                {STEPS.map((s, i) => (
                  <li key={s.n} className="flex items-center">
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-(color:--color-n3-ink)">
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-(color:--color-n3-ink) text-xs font-bold text-white">
                        {s.n}
                      </span>
                      {s.t}
                    </span>
                    {i < STEPS.length - 1 && (
                      <span className="mx-4 hidden h-px w-10 bg-(color:--color-n3-line) sm:block" aria-hidden="true" />
                    )}
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-12">
              {/* Seletor */}
              <div className="grid grid-cols-2 gap-3 lg:col-span-5 lg:grid-cols-1" role="tablist" aria-label="Segmentos">
                {siteConfig.niches.map((niche) => {
                  const Icon = ICONS[niche.icon];
                  const selected = niche.id === activeId;
                  return (
                    <button
                      key={niche.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => select(niche.id)}
                      className={cn(
                        "group relative flex flex-col items-start gap-3 rounded-2xl border p-4 text-left transition-all sm:flex-row sm:items-center lg:p-5",
                        selected
                          ? "border-(color:--color-n3-ink) bg-white shadow-xl shadow-black/5"
                          : "border-(color:--color-n3-line) bg-white/60 hover:border-(color:--color-n3-grey) hover:bg-white"
                      )}
                    >
                      {selected && (
                        <m.span
                          layoutId="niche-indicator"
                          className="absolute inset-y-3 left-0 hidden w-1 rounded-r-full bg-(color:--color-n3-accent) lg:block"
                        />
                      )}
                      <span
                        className={cn(
                          "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors",
                          selected
                            ? "bg-(color:--color-n3-accent) text-white"
                            : "bg-(color:--color-n3-page) text-(color:--color-n3-ink)"
                        )}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-semibold text-(color:--color-n3-ink) sm:text-base">
                            {niche.name}
                          </span>
                          {niche.badgeTone === "active" && (
                            <span className="rounded-full bg-(color:--color-n3-accent)/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-(color:--color-n3-accent)">
                              Pronto
                            </span>
                          )}
                        </span>
                        <span className="mt-0.5 hidden text-sm text-(color:--color-n3-grey) sm:block">
                          {niche.painTitle}
                        </span>
                      </span>
                      <ArrowRight
                        className={cn(
                          "hidden h-4 w-4 shrink-0 transition-all lg:block",
                          selected ? "text-(color:--color-n3-accent)" : "text-(color:--color-n3-line) group-hover:translate-x-0.5"
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>

              {/* Painel de demonstração */}
              <div
                id="painel-demonstracao"
                role="tabpanel"
                className="relative overflow-hidden rounded-3xl bg-(color:--color-n3-ink) p-5 text-white sm:p-8 lg:col-span-7"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-(color:--color-n3-accent)/30 blur-3xl"
                />
                <AnimatePresence mode="wait">
                  <m.div
                    key={active.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="relative grid gap-6 md:grid-cols-2"
                  >
                    <div className="flex flex-col">
                      <span className="text-xs font-semibold uppercase tracking-wider text-green-300">
                        {active.badge}
                      </span>
                      <h3 className="mt-2 text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
                        {active.painTitle}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-white/70">{active.supportText}</p>

                      <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-white/50">
                        {siteConfig.nichesSection.automatesTitle}
                      </p>
                      <ul className="mt-3 space-y-2.5">
                        {active.automates.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm text-white/90">
                            <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-(color:--color-n3-accent)">
                              <Check className="h-3 w-3" aria-hidden="true" />
                            </span>
                            {item}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-7 md:mt-auto md:pt-7">{cta}</div>
                    </div>

                    <div className="min-h-[340px] overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]">
                      <ChatMock niche={active} />
                    </div>
                  </m.div>
                </AnimatePresence>
                {active.conversation && (
                  <p className="relative mt-4 text-[11px] text-white/40">{siteConfig.nichesSection.illustrativeLabel}</p>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </LazyMotion>
  );
}
