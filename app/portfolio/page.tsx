import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, MessageCircle, Monitor, Smartphone } from "lucide-react";
import { waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Portfólio | oLucasWEB",
  description: "Alguns sites e landing pages desenvolvidos por Lucas Casemiro.",
  robots: { index: false, follow: false },
};

type Projeto = {
  slug: string;
  nome: string;
  nicho: string;
  resumo: string;
  entregas: string[];
};

const PROJETOS: Projeto[] = [
  {
    slug: "grupoza",
    nome: "Grupo ZA",
    nicho: "Dedetização e serviços para condomínios",
    resumo:
      "Site institucional para uma empresa com 40 anos de mercado, com várias linhas de serviço organizadas para o síndico encontrar rápido o que precisa.",
    entregas: ["Site institucional", "Páginas por serviço", "WhatsApp e botão de emergência", "Blog"],
  },
  {
    slug: "focustax",
    nome: "Focus Tax",
    nicho: "Consultoria tributária",
    resumo:
      "Presença digital para uma consultoria B2B, com visual sóbrio, soluções bem separadas e área para captar parceiros.",
    entregas: ["Site institucional", "Página de soluções", "Captação de parceiros", "Artigos"],
  },
  {
    slug: "faturamax",
    nome: "Faturamax",
    nicho: "Gestão e faturamento para a área da saúde",
    resumo:
      "Site para uma assessoria que atende clínicas e consultórios, com destaque para cada frente de serviço e contato direto com especialista.",
    entregas: ["Site institucional", "Banner rotativo de soluções", "WhatsApp integrado", "Artigos"],
  },
  {
    slug: "jaqueline",
    nome: "Dra. Jaqueline Neves",
    nicho: "Ginecologia e reprodução humana",
    resumo:
      "Site médico com tom acolhedor, conteúdo por especialidade e contato por telefone e WhatsApp fixo no celular.",
    entregas: ["Site médico", "Páginas por especialidade", "Contato fixo no mobile", "Artigos"],
  },
  {
    slug: "icc",
    nome: "ICC Escadas",
    nicho: "Arquitetura e escadas sob medida",
    resumo:
      "Site com estética premium para valorizar o produto, com portfólio de obras e chamada direta para orçamento.",
    entregas: ["Site institucional", "Galeria de projetos", "Visual premium", "WhatsApp integrado"],
  },
];

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-(color:--color-n3-page) text-(color:--color-n3-ink)">
      <div className="n3-container max-w-6xl py-12 sm:py-16">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-(color:--color-n3-grey) hover:text-(color:--color-n3-ink)"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>oLucasWEB</span>
        </Link>

        <header className="mt-8 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-(color:--color-n3-accent)">
            Portfólio
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
            Alguns sites que eu desenvolvi
          </h1>
          <p className="mt-4 text-base leading-relaxed text-(color:--color-n3-grey)">
            Uma amostra dos mais de 40 sites e landing pages que já entreguei, em nichos diferentes. Todos
            responsivos, com contato fácil pelo WhatsApp e pensados para transformar visita em cliente.
          </p>
        </header>

        <div className="mt-12 space-y-10">
          {PROJETOS.map((p) => (
            <article
              key={p.slug}
              className="grid gap-6 rounded-3xl border border-(color:--color-n3-line) bg-white p-5 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-start"
            >
              <div className="order-2 lg:order-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-(color:--color-n3-grey)">
                  {p.nicho}
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight">{p.nome}</h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-(color:--color-n3-grey)">{p.resumo}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {p.entregas.map((e) => (
                    <li
                      key={e}
                      className="rounded-md border border-(color:--color-n3-line) px-3 py-1 text-xs font-medium"
                    >
                      {e}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 overflow-hidden rounded-xl border border-(color:--color-n3-line)">
                  <div className="flex items-center gap-1.5 border-b border-(color:--color-n3-line) bg-neutral-100 px-3 py-2 text-xs text-(color:--color-n3-grey)">
                    <Monitor className="h-3.5 w-3.5" aria-hidden="true" /> Desktop
                  </div>
                  <Image
                    src={`/portfolio/${p.slug}-desktop.webp`}
                    alt={`Página inicial do site ${p.nome} no computador`}
                    width={800}
                    height={500}
                    className="h-auto w-full"
                  />
                </div>
              </div>

              <div className="order-1 mx-auto w-48 sm:w-56 lg:order-2">
                <div className="flex items-center justify-center gap-1.5 pb-2 text-xs text-(color:--color-n3-grey)">
                  <Smartphone className="h-3.5 w-3.5" aria-hidden="true" /> Celular
                </div>
                <div className="overflow-hidden rounded-[1.75rem] border-[6px] border-neutral-900 bg-neutral-900">
                  <Image
                    src={`/portfolio/${p.slug}-mobile.webp`}
                    alt={`Página inicial do site ${p.nome} no celular`}
                    width={375}
                    height={812}
                    className="h-auto w-full"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>

        <section className="mt-14 rounded-3xl bg-(color:--color-n3-ink) p-8 text-white sm:p-12">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Quer um site assim para o seu negócio?</h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/70">
            Me conta o que você precisa que eu te mando uma proposta.
          </p>
          <a
            href={waLink("Oi Lucas! Vi seu portfólio e quero um orçamento de site.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg bg-(color:--color-n3-accent) px-5 text-sm font-semibold text-white hover:opacity-90"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Pedir orçamento no WhatsApp
          </a>
        </section>
      </div>
    </div>
  );
}
