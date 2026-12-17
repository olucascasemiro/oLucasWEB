import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Portfólio de sites | oLucasWEB",
  description: "Sites e landing pages desenvolvidos por Lucas Casemiro para empresas de vários segmentos.",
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
      "Site institucional de uma empresa com 40 anos de mercado. As linhas de serviço ficam organizadas para o síndico achar rápido o que precisa.",
    entregas: ["Páginas por serviço", "Botão de emergência", "WhatsApp", "Blog"],
  },
  {
    slug: "focustax",
    nome: "Focus Tax",
    nicho: "Consultoria tributária",
    resumo:
      "Presença digital para uma consultoria B2B, com visual sóbrio, soluções bem separadas e uma área para captar parceiros.",
    entregas: ["Página de soluções", "Captação de parceiros", "Artigos"],
  },
  {
    slug: "faturamax",
    nome: "Faturamax",
    nicho: "Gestão e faturamento para a saúde",
    resumo:
      "Site para uma assessoria que atende clínicas e consultórios, com destaque para cada frente de serviço e contato direto com especialista.",
    entregas: ["Banner de soluções", "WhatsApp", "Artigos"],
  },
  {
    slug: "jaqueline",
    nome: "Dra. Jaqueline Neves",
    nicho: "Ginecologia e reprodução humana",
    resumo:
      "Site médico com tom acolhedor, conteúdo por especialidade e contato por telefone e WhatsApp sempre à mão no celular.",
    entregas: ["Páginas por especialidade", "Contato fixo no mobile", "Artigos"],
  },
  {
    slug: "icc",
    nome: "ICC Escadas",
    nicho: "Arquitetura e escadas sob medida",
    resumo:
      "Site com estética premium para valorizar o produto, com galeria de obras e chamada direta para orçamento.",
    entregas: ["Galeria de projetos", "Visual premium", "WhatsApp"],
  },
];

const NUMEROS = [
  { valor: "40+", rotulo: "sites entregues" },
  { valor: "100%", rotulo: "responsivos" },
  { valor: "WhatsApp", rotulo: "em todos os projetos" },
];

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-(color:--color-n3-page) text-(color:--color-n3-ink)">
      <div className="n3-container max-w-6xl py-10 sm:py-14">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-(color:--color-n3-grey) hover:text-(color:--color-n3-ink)"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>oLucasWEB</span>
        </Link>

        <header className="mt-6 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-(color:--color-n3-accent)">
              Portfólio de sites
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
              Sites que ajudam empresas a serem encontradas e contatadas
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-(color:--color-n3-grey)">
              Uma amostra de projetos em segmentos diferentes. Cada site foi pensado para o público do cliente,
              funciona bem no celular e leva a pessoa direto para o contato.
            </p>
          </div>
          <dl className="grid grid-cols-3 gap-3">
            {NUMEROS.map((n) => (
              <div key={n.rotulo} className="rounded-2xl border border-(color:--color-n3-line) bg-white px-3 py-4">
                <dt className="sr-only">{n.rotulo}</dt>
                <dd>
                  <span className="block text-lg font-semibold tracking-tight sm:text-xl">{n.valor}</span>
                  <span className="mt-0.5 block text-xs leading-snug text-(color:--color-n3-grey)">{n.rotulo}</span>
                </dd>
              </div>
            ))}
          </dl>
        </header>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROJETOS.map((p, i) => (
            <li key={p.slug}>
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-(color:--color-n3-line) bg-white">
                <div className="relative overflow-hidden bg-neutral-100 px-5 pt-5">
                  <div className="overflow-hidden rounded-t-lg border border-b-0 border-neutral-300 bg-white shadow-sm">
                    <div className="flex items-center gap-1 border-b border-neutral-200 bg-neutral-50 px-2.5 py-1.5" aria-hidden="true">
                      <span className="h-1.5 w-1.5 rounded-full bg-neutral-300" />
                      <span className="h-1.5 w-1.5 rounded-full bg-neutral-300" />
                      <span className="h-1.5 w-1.5 rounded-full bg-neutral-300" />
                    </div>
                    <div className="relative aspect-video w-full">
                      <Image
                        src={`/portfolio/${p.slug}-desktop.webp`}
                        alt={`Página inicial do site ${p.nome} no computador`}
                        fill
                        sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 90vw"
                        className="object-cover object-top"
                        priority={i < 3}
                      />
                    </div>
                  </div>
                  <div className="absolute bottom-0 right-8 w-[22%] translate-y-5 overflow-hidden rounded-t-xl border-4 border-b-0 border-neutral-900 bg-neutral-900 shadow-lg">
                    <Image
                      src={`/portfolio/${p.slug}-mobile.webp`}
                      alt={`Página inicial do site ${p.nome} no celular`}
                      width={375}
                      height={812}
                      sizes="90px"
                      className="h-auto w-full"
                    />
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5 pt-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-(color:--color-n3-accent)">
                    {p.nicho}
                  </p>
                  <h2 className="mt-1.5 text-xl font-semibold tracking-tight">{p.nome}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-(color:--color-n3-grey)">{p.resumo}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {p.entregas.map((e) => (
                      <li
                        key={e}
                        className="rounded-full border border-(color:--color-n3-line) bg-(color:--color-n3-page) px-2.5 py-1 text-xs font-medium"
                      >
                        {e}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </li>
          ))}
        </ul>

        <section className="mt-12 rounded-3xl bg-(color:--color-n3-ink) p-8 text-white sm:p-12">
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
