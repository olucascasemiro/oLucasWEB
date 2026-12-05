import React from "react";
import Link from "next/link";
import { ArrowRight, Clock, MessageCircle, Moon, UserX, Zap, ClipboardCheck, Users } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { CONVERT_IA_CASE } from "@/src/data/proof";
import { waLink } from "@/lib/site";

const BEFORE = [
  { icon: Moon, t: "Mensagens fora do horário ficam sem resposta" },
  { icon: Clock, t: "Recepção sobrecarregada nos horários de pico" },
  { icon: UserX, t: "Paciente desiste e procura outra clínica" },
];

const AFTER = [
  { icon: Zap, t: "Resposta em segundos, 24h por dia" },
  { icon: ClipboardCheck, t: "Interesse registrado e organizado" },
  { icon: Users, t: "Recepção recebe o contato já com contexto" },
];

export function CaseSection() {
  return (
    <section id="case" className="py-16 sm:py-20 lg:py-24">
      <div className="n3-container">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-(color:--color-n3-ink) p-6 text-white sm:p-10 lg:p-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-(color:--color-n3-accent)/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
                backgroundSize: "48px 48px",
              }}
            />

            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-wider text-green-300">
                {CONVERT_IA_CASE.eyebrow}
              </p>
              <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
                {CONVERT_IA_CASE.title}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/70">
                {CONVERT_IA_CASE.solution}
              </p>

              {/* Antes x Depois */}
              <div className="mt-10 grid items-stretch gap-4 lg:grid-cols-[1fr_auto_1fr]">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-red-300/80">Antes</p>
                  <ul className="mt-4 space-y-4">
                    {BEFORE.map(({ icon: Icon, t }) => (
                      <li key={t} className="flex items-start gap-3 text-sm text-white/60">
                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-400/10 text-red-300">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="pt-1.5">{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-center" aria-hidden="true">
                  <span className="inline-flex h-12 w-12 rotate-90 items-center justify-center rounded-full bg-(color:--color-n3-accent) shadow-lg shadow-green-500/30 lg:rotate-0">
                    <ArrowRight className="h-5 w-5" />
                  </span>
                </div>

                <div className="rounded-2xl border border-(color:--color-n3-accent)/50 bg-(color:--color-n3-accent)/10 p-6 shadow-[0_0_60px_-20px_rgba(22,163,74,0.6)]">
                  <p className="text-xs font-bold uppercase tracking-wider text-green-300">Com CONVERT IA</p>
                  <ul className="mt-4 space-y-4">
                    {AFTER.map(({ icon: Icon, t }) => (
                      <li key={t} className="flex items-start gap-3 text-sm font-medium text-white">
                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-(color:--color-n3-accent) text-white">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="pt-1.5">{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {!CONVERT_IA_CASE.hasRealResult ? (
                <p className="mt-6 text-xs text-white/40">{CONVERT_IA_CASE.resultPlaceholder}</p>
              ) : (
                <p className="mt-6 text-base font-medium text-green-300">{CONVERT_IA_CASE.resultReal}</p>
              )}

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={CONVERT_IA_CASE.ctaHref}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-(color:--color-n3-accent) px-7 text-sm font-semibold text-white shadow-lg shadow-green-600/30 transition-transform hover:-translate-y-0.5"
                >
                  {CONVERT_IA_CASE.ctaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={waLink("Oi Lucas, vi o case CONVERT IA e quero isso na minha clínica.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/20 px-7 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Quero isso na minha clínica
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
