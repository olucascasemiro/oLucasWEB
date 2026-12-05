import React from "react";
import { ArrowDownToLine, ArrowUpFromLine, Check, Search, Wrench, Rocket, TrendingUp } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

const STAGES = [
  {
    num: "01",
    icon: Search,
    title: "Diagnóstico",
    whatIDo: "Mapeio seus canais, gargalos de resposta e regras da operação.",
    whatYouSend: "Como os contatos chegam hoje e quais dúvidas mais se repetem.",
    whatYouGet: "Escopo fechado, arquitetura do fluxo e orçamento transparente.",
    timeline: "", // TODO: definir prazo (ex.: 1 a 2 dias)
  },
  {
    num: "02",
    icon: Wrench,
    title: "Construção",
    whatIDo: "Configuro as integrações, fluxos no n8n e regras do agente de IA.",
    whatYouSend: "Acessos às ferramentas e aprovação das respostas-padrão.",
    whatYouGet: "Automação testada em ambiente controlado antes de ir ao ar.",
    timeline: "", // TODO: definir prazo (ex.: 5 a 10 dias)
  },
  {
    num: "03",
    icon: Rocket,
    title: "Operação assistida",
    whatIDo: "Coloco o sistema no ar e acompanho os primeiros atendimentos reais.",
    whatYouSend: "Feedback rápido sobre casos específicos da sua equipe.",
    whatYouGet: "Ajustes finos de tom, triagem e encaminhamento sem ruído.",
    timeline: "Primeiras semanas",
  },
  {
    num: "04",
    icon: TrendingUp,
    title: "Evolução",
    whatIDo: "Expando o fluxo para novas etapas (follow-up, agenda, reativação).",
    whatYouSend: "Novas demandas conforme o volume do negócio cresce.",
    whatYouGet: "Operação cada vez mais previsível e documentada.",
    timeline: "Sob demanda",
  },
];

const DELIVERABLES = [
  "Documentação completa do fluxo",
  "Treinamento prático da equipe",
  "Suporte pós-implantação",
  "Você é dono das contas e dos dados",
];

export function HowIWorkSection() {
  return (
    <section id="como-funciona" className="py-16 sm:py-20 lg:py-24">
      <div className="n3-container">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-(color:--color-n3-accent)">
              Como eu trabalho
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-(color:--color-n3-ink) sm:text-5xl">
              Do diagnóstico à operação assistida
            </h2>
            <p className="mt-3 text-base text-(color:--color-n3-grey) sm:text-lg">
              Um processo transparente para sua equipe saber exatamente o que acontece em cada etapa.
            </p>
          </div>

          <ol className="relative mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {/* Linha conectora */}
            <span
              aria-hidden="true"
              className="absolute left-[12%] right-[12%] top-7 hidden h-px bg-gradient-to-r from-(color:--color-n3-accent)/0 via-(color:--color-n3-accent)/60 to-(color:--color-n3-accent)/0 lg:block"
            />
            {STAGES.map(({ icon: Icon, ...stage }) => (
              <li key={stage.num} className="relative flex flex-col">
                <div className="flex items-center gap-3 lg:flex-col lg:text-center">
                  <span className="relative z-10 inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-(color:--color-n3-ink) text-white shadow-lg ring-8 ring-(color:--color-n3-page)">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-(color:--color-n3-accent)">ETAPA {stage.num}</p>
                    <h3 className="text-lg font-semibold text-(color:--color-n3-ink)">{stage.title}</h3>
                  </div>
                </div>

                <div className="mt-4 flex flex-1 flex-col rounded-2xl border border-(color:--color-n3-line) bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
                  <p className="text-sm font-medium leading-relaxed text-(color:--color-n3-ink)">{stage.whatIDo}</p>
                  <div className="mt-4 space-y-3 border-t border-(color:--color-n3-line) pt-4 text-xs leading-relaxed">
                    <p className="flex gap-2 text-(color:--color-n3-grey)">
                      <ArrowUpFromLine className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span><strong className="text-(color:--color-n3-ink)">Você passa:</strong> {stage.whatYouSend}</span>
                    </p>
                    <p className="flex gap-2 text-(color:--color-n3-grey)">
                      <ArrowDownToLine className="mt-0.5 h-3.5 w-3.5 shrink-0 text-(color:--color-n3-accent)" aria-hidden="true" />
                      <span><strong className="text-(color:--color-n3-ink)">Você recebe:</strong> {stage.whatYouGet}</span>
                    </p>
                  </div>
                  {stage.timeline && (
                    <span className="mt-4 self-start rounded-full bg-(color:--color-n3-page) px-2.5 py-1 text-[11px] font-medium text-(color:--color-n3-grey)">
                      {stage.timeline}
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-10 rounded-3xl bg-(color:--color-n3-ink) p-6 text-white sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-green-300">
              Incluso em qualquer projeto
            </p>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {DELIVERABLES.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm font-medium">
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-(color:--color-n3-accent)">
                    <Check className="h-4 w-4" aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
