"use client";

import React, { useState, type CSSProperties } from "react";
import WorkflowBlueprint from "@/components/ui/interactive-workflow-blueprint";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";
import { NicheId, siteConfig } from "@/lib/site";
import { NICHE_PAIN_WORKFLOWS, WORKFLOW_APPS } from "@/lib/workflows";
import { track } from "@/lib/track";
import { waLink } from "@/lib/site";
import { ArrowRight, MessageCircle } from "lucide-react";

const FLOW_STEPS = [
  { n: "01", t: "Cliente chama", d: "WhatsApp, Instagram ou site" },
  { n: "02", t: "IA responde", d: "Em segundos, com regras suas" },
  { n: "03", t: "Tudo registrado", d: "Planilha, CRM ou agenda" },
  { n: "04", t: "Equipe assume", d: "Com o contexto completo" },
];

const WORKFLOW_THEME_STYLE = {
  "--color-background": "#f8f7f3",
  "--color-foreground": "#171717",
  "--color-card": "#ffffff",
  "--color-muted-foreground": "#74716c",
  "--color-border": "#d9d6d0",
  "--color-primary": "#16a34a",
  "--color-primary-foreground": "#ffffff",
  "--color-chart-2": "#171717",
  "--color-chart-3": "#15803d",
} as CSSProperties;

export function WorkflowSection() {
  const [nicheId, setNicheId] = useState<NicheId>("saude");
  const nicheConfig = NICHE_PAIN_WORKFLOWS[nicheId];
  const activePain = nicheConfig.pains[0];

  const handleSelectNiche = (id: NicheId) => {
    setNicheId(id);
    track("workflow_niche_select", { niche: id });
  };

  return (
    <section id="fluxo" className="py-14 sm:py-16 lg:py-20">
      <div className="n3-container">
        <Reveal>
          <div className="rounded-3xl border border-(color:--color-n3-line) bg-white p-6 shadow-sm sm:p-8 lg:p-10">
            <div className="flex flex-col gap-5 border-b border-(color:--color-n3-line) pb-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-xl">
                <p className="text-xs font-semibold uppercase tracking-wider text-(color:--color-n3-accent)">
                  Arquitetura do fluxo
                </p>
                <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-(color:--color-n3-ink) sm:text-3xl">
                  Como a automação funciona por trás
                </h2>
                <p className="mt-2 text-sm text-(color:--color-n3-grey) sm:text-base">
                  Veja o caminho de cada mensagem: do primeiro contato no WhatsApp até o registro organizado para a sua equipe.
                </p>
              </div>

              {/* Único seletor: segmento */}
              <div className="flex flex-wrap gap-2" role="group" aria-label="Escolher segmento">
                {siteConfig.niches.map((niche) => {
                  const selected = niche.id === nicheId;
                  return (
                    <button
                      key={niche.id}
                      type="button"
                      onClick={() => handleSelectNiche(niche.id)}
                      aria-pressed={selected}
                      className={cn(
                        "min-h-10 rounded-full border px-4 text-sm font-medium transition-colors",
                        selected
                          ? "border-(color:--color-n3-ink) bg-(color:--color-n3-ink) text-(color:--color-n3-page)"
                          : "border-(color:--color-n3-line) bg-(color:--color-n3-page) text-(color:--color-n3-ink) hover:border-(color:--color-n3-ink)"
                      )}
                    >
                      {niche.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <ol className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {FLOW_STEPS.map((s) => (
                <li key={s.n} className="rounded-2xl border border-(color:--color-n3-line) bg-(color:--color-n3-page) p-4">
                  <span className="text-xs font-bold text-(color:--color-n3-accent)">{s.n}</span>
                  <p className="mt-1 text-sm font-semibold text-(color:--color-n3-ink)">{s.t}</p>
                  <p className="text-xs text-(color:--color-n3-grey)">{s.d}</p>
                </li>
              ))}
            </ol>

            {/* Fluxo React Flow compacto */}
            <div className="relative mt-6 overflow-hidden rounded-2xl border border-(color:--color-n3-line)" style={WORKFLOW_THEME_STYLE}>
              <span className="absolute right-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-(color:--color-n3-ink) shadow-sm">
                <span className="h-2 w-2 animate-pulse rounded-full bg-(color:--color-n3-accent)" />
                Fluxo em execução
              </span>
              <WorkflowBlueprint
                key={`${nicheId}-${activePain.id}`}
                initialGraph={activePain.graph}
                apps={WORKFLOW_APPS}
                title={activePain.label}
                animated
                mode="showcase"
                className="min-h-[340px] sm:min-h-[380px]"
              />
            </div>

            <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl bg-(color:--color-n3-ink) p-5 text-white sm:flex-row sm:items-center sm:p-6">
              <div>
                <p className="text-base font-semibold">Quer esse fluxo rodando no seu negócio?</p>
                <p className="text-sm text-white/60">Eu mapeio o seu processo e mostro como ficaria, sem compromisso.</p>
              </div>
              <a
                href={waLink("Oi Lucas, vi o fluxo de automação no site e quero um diagnóstico para o meu negócio.")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track("whatsapp_click", { origin: "workflow" })}
                className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full bg-(color:--color-n3-accent) px-6 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Quero um diagnóstico
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
