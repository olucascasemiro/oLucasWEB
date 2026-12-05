import React from "react";
import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { ArrowRight, MapPin, ShieldCheck, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig, waLink } from "@/lib/site";

const TOOLS = ["n8n", "WhatsApp Business API", "Google Sheets", "Integrações & Webhooks", "Agentes de IA"];

export function AboutSection() {
  const photoExists = fs.existsSync(path.join(process.cwd(), "public", "lucas.jpg"));

  return (
    <section id="sobre" className="py-16 sm:py-20 lg:py-24">
      <div className="n3-container">
        <Reveal>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
            {/* Foto */}
            <div className="relative mx-auto w-full max-w-md lg:col-span-5">
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[2.25rem] bg-gradient-to-br from-(color:--color-n3-accent)/30 via-(color:--color-n3-accent)/5 to-transparent blur-2xl"
              />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-(color:--color-n3-line) bg-(color:--color-n3-page) shadow-2xl shadow-black/10">
                {photoExists ? (
                  <Image
                    src="/lucas.jpg"
                    alt="Lucas Casemiro, especialista em automações e inteligência artificial"
                    fill
                    sizes="(max-width: 1024px) 100vw, 420px"
                    className="object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-6xl font-semibold text-(color:--color-n3-ink)">
                    LC
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5 pt-16 text-white">
                  <p className="text-lg font-semibold">Lucas Casemiro</p>
                  <p className="text-sm text-white/80">Automação e IA para negócios</p>
                </div>
              </div>
              <div className="absolute -right-3 top-6 inline-flex items-center gap-1.5 rounded-full border border-(color:--color-n3-line) bg-white px-3 py-1.5 text-xs font-semibold text-(color:--color-n3-ink) shadow-lg sm:-right-6">
                <MapPin className="h-3.5 w-3.5 text-(color:--color-n3-accent)" aria-hidden="true" />
                São Paulo · atendo todo o Brasil
              </div>
            </div>

            {/* Texto */}
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-(color:--color-n3-accent)">Sobre</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-(color:--color-n3-ink) sm:text-5xl">
                Quem está por trás das automações
              </h2>

              <div className="mt-5 space-y-4 text-base leading-relaxed text-(color:--color-n3-grey) sm:text-lg">
                <p>
                  Sou <strong className="font-semibold text-(color:--color-n3-ink)">Lucas Casemiro</strong>, especialista em
                  automações de atendimento e inteligência artificial aplicadas a negócios em São Paulo.
                </p>
                <p>
                  Comecei criando fluxos para eliminar tarefas manuais e repetitivas no atendimento e na organização de dados,
                  conectando canais como WhatsApp, planilhas e sistemas internos.
                </p>
                <p>
                  Hoje ajudo clínicas, consultórios e empresas de serviços a responder mais rápido, organizar contatos e operar
                  com previsibilidade — <span className="text-(color:--color-n3-ink)">sem substituir a equipe humana.</span>
                </p>
              </div>

              <ul className="mt-7 grid gap-3 sm:grid-cols-3">
                {siteConfig.about.principles.map((p) => (
                  <li
                    key={p}
                    className="flex gap-2.5 rounded-2xl border border-(color:--color-n3-line) bg-white p-4 text-sm font-medium text-(color:--color-n3-ink)"
                  >
                    <ShieldCheck className="h-5 w-5 shrink-0 text-(color:--color-n3-accent)" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {TOOLS.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-(color:--color-n3-line) bg-(color:--color-n3-page) px-3 py-1 text-xs font-medium text-(color:--color-n3-grey)"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              {/* TODO: adicionar credenciais ou certificados reais quando disponíveis */}

              <a
                href={waLink("Oi Lucas, li sobre o seu trabalho e quero conversar sobre uma automação.")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-(color:--color-n3-ink) px-7 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Conversar diretamente com o Lucas
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
