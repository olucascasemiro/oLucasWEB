"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, LazyMotion, domAnimation, m, useReducedMotion } from "motion/react";
import { ArrowRight, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { PROJETOS, type ProjetoPortfolio } from "@/src/data/portfolio";
import { waLink } from "@/lib/site";
import { track } from "@/lib/track";
import { Reveal } from "@/components/ui/reveal";

const EASE = [0.22, 1, 0.36, 1] as const;

const NUMEROS = [
  { valor: "40+", rotulo: "sites entregues" },
  { valor: "100%", rotulo: "responsivos" },
  { valor: "WhatsApp", rotulo: "em todo projeto" },
];

const EM_TODO_PROJETO = [
  { titulo: "Feito para o celular", texto: "A maior parte das visitas vem do celular, então ele é o ponto de partida do layout." },
  { titulo: "Contato em destaque", texto: "WhatsApp e telefone sempre à mão, sem a pessoa precisar procurar." },
  { titulo: "Conteúdo organizado", texto: "Páginas por serviço ou especialidade, para o cliente achar o que precisa rápido." },
  { titulo: "Pronto para crescer", texto: "Blog e artigos quando fazem sentido, para a empresa ser encontrada no Google." },
];

function Desktop({ p, priority = false, sizes }: { p: ProjetoPortfolio; priority?: boolean; sizes: string }) {
  return (
    <div className="overflow-hidden rounded-t-lg border border-b-0 border-neutral-300 bg-white shadow-sm">
      <div className="flex items-center gap-1.5 border-b border-neutral-200 bg-neutral-50 px-3 py-2" aria-hidden="true">
        <span className="h-2 w-2 rounded-full bg-neutral-300" />
        <span className="h-2 w-2 rounded-full bg-neutral-300" />
        <span className="h-2 w-2 rounded-full bg-neutral-300" />
      </div>
      <div className="relative aspect-video w-full">
        <Image
          src={`/portfolio/${p.slug}-desktop.webp`}
          alt={`Página inicial do site ${p.nome} no computador`}
          fill
          sizes={sizes}
          className="object-cover object-top"
          priority={priority}
        />
      </div>
    </div>
  );
}

function Phone({ p, className, sizes }: { p: ProjetoPortfolio; className: string; sizes: string }) {
  return (
    <div className={`overflow-hidden rounded-t-2xl border-4 border-b-0 border-neutral-900 bg-neutral-900 shadow-lg ${className}`}>
      <Image
        src={`/portfolio/${p.slug}-mobile.webp`}
        alt={`Página inicial do site ${p.nome} no celular`}
        width={375}
        height={812}
        sizes={sizes}
        className="h-auto w-full"
      />
    </div>
  );
}

function Fundo({ cor }: { cor: string }) {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0"
      style={{ background: `linear-gradient(135deg, ${cor}38 0%, ${cor}12 55%, transparent 100%)` }}
    />
  );
}

/** Faixa final (em px do site) escondida no pop-up: remove o crédito de rodapé. */
const CORTE_RODAPE = 72;

function SiteFrame({ src, title, fallback, baseWidth, enabled = true, onLoaded, crop = 0 }: { src: string; title: string; fallback: string; baseWidth: number; enabled?: boolean; onLoaded?: () => void; crop?: number }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const medir = () => setScale(el.clientWidth / baseWidth);
    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(el);
    return () => ro.disconnect();
  }, [baseWidth]);

  return (
    <div ref={boxRef} className="relative h-full w-full overflow-hidden bg-white">
      <Image src={fallback} alt="" fill sizes="(min-width: 1024px) 60vw, 100vw" priority className="object-cover object-top" aria-hidden="true" />
      {scale > 0 && enabled && (
        <iframe
          src={src}
          title={title}
          onLoad={onLoaded}
          sandbox="allow-scripts allow-same-origin allow-forms"
          className="absolute left-0 top-0 border-0 bg-white"
          style={{ width: baseWidth, height: `calc(${100 / scale}% + ${crop}px)`, transform: `scale(${scale})`, transformOrigin: "top left" }}
        />
      )}
    </div>
  );
}

function Viewer({ index, onClose }: { index: number; onClose: () => void }) {
  const p = PROJETOS[index];
  const closeRef = useRef<HTMLButtonElement>(null);
  const [deskOk, setDeskOk] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setDeskOk(true), 3500);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <m.div
      className="fixed inset-0 z-50 flex items-end justify-center bg-zinc-950/75 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
    >
      <m.div
        role="dialog"
        aria-modal="true"
        aria-label={`Site ${p.nome}`}
        className="flex h-[96vh] w-full max-w-[1680px] flex-col overflow-hidden rounded-t-3xl bg-neutral-100 sm:h-[94vh] sm:w-[97vw] sm:rounded-3xl"
        initial={{ opacity: 0, y: 32, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.98 }}
        transition={{ duration: 0.3, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-neutral-200 bg-white px-5 py-3">
          <p className="truncate text-sm font-semibold">{p.nome}</p>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid min-h-0 flex-1 gap-5 overflow-y-auto p-4 sm:p-6 lg:grid-cols-[1fr_340px] lg:overflow-hidden">
          <div className="flex min-h-[70vh] min-w-0 flex-col lg:min-h-0">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-(color:--color-n3-grey)">Computador</p>
            <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-neutral-300 bg-white shadow-sm">
              <div className="flex shrink-0 items-center gap-1.5 border-b border-neutral-200 bg-neutral-50 px-3 py-2" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-neutral-300" />
                <span className="h-2 w-2 rounded-full bg-neutral-300" />
                <span className="h-2 w-2 rounded-full bg-neutral-300" />
              </div>
              <div className="min-h-0 flex-1"><SiteFrame src={p.embed} title={`Site ${p.nome} no computador`} fallback={`/portfolio/${p.slug}-desktop.webp`} baseWidth={1440} onLoaded={() => setDeskOk(true)} crop={CORTE_RODAPE} /></div>
            </div>
          </div>

          <div className="mx-auto flex min-h-[70vh] w-full max-w-[340px] min-w-0 flex-col lg:min-h-0">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-(color:--color-n3-grey)">Celular</p>
            <div className="min-h-0 flex-1 overflow-hidden rounded-[2rem] border-[6px] border-neutral-900 bg-neutral-900 shadow-lg">
              <div className="h-full overflow-hidden rounded-[1.5rem] bg-white"><SiteFrame src={p.embed} title={`Site ${p.nome} no celular`} fallback={`/portfolio/${p.slug}-mobile.webp`} baseWidth={390} enabled={deskOk} crop={CORTE_RODAPE} /></div>
            </div>
          </div>
        </div>
      </m.div>
    </m.div>
  );
}

export function PortfolioView() {
  const reduce = useReducedMotion();
  const [aberto, setAberto] = useState<number | null>(null);

  const fechar = useCallback(() => setAberto(null), []);
  const abrir = (i: number) => {
    setAberto(i);
    track("portfolio_open", { project: PROJETOS[i].slug });
  };

  const entrada = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, ease: EASE, delay },
        };

  return (
    <LazyMotion features={domAnimation}>
      <section className="relative overflow-hidden pt-28 sm:pt-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[520px] opacity-60"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(23,23,23,0.09) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
            maskImage: "linear-gradient(to bottom, black 20%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, black 20%, transparent 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-(color:--color-n3-accent)/15 blur-3xl"
        />

        <div className="n3-container relative max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <m.p {...entrada(0)} className="text-xs font-semibold uppercase tracking-wider text-(color:--color-n3-accent)">
              Portfólio de sites
            </m.p>
            <m.h1 {...entrada(0.08)} className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl">
              Sites feitos para a sua empresa ser encontrada e contatada
            </m.h1>
            <m.p {...entrada(0.16)} className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-(color:--color-n3-grey) sm:text-lg">
              Alguns projetos em segmentos diferentes. Clique em um deles para ver o site no computador e no celular, sem sair daqui.
            </m.p>
            <m.div {...entrada(0.24)} className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#projetos"
                className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-(color:--color-n3-ink) px-6 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                Ver projetos
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={waLink("Oi Lucas! Vi seu portfólio e quero um orçamento de site.")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track("whatsapp_click", { origin: "portfolio_hero" })}
                className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-(color:--color-n3-line) bg-white px-6 text-sm font-semibold transition-colors hover:border-(color:--color-n3-ink)"
              >
                <FaWhatsapp className="h-4 w-4 text-(color:--color-n3-accent)" aria-hidden="true" />
                Pedir orçamento
              </a>
            </m.div>
          </div>

          <m.dl {...entrada(0.34)} className="mx-auto mt-12 grid max-w-2xl grid-cols-3 divide-x divide-(color:--color-n3-line) rounded-2xl border border-(color:--color-n3-line) bg-white/80 backdrop-blur">
            {NUMEROS.map((n) => (
              <div key={n.rotulo} className="px-3 py-4 text-center sm:py-5">
                <dd className="text-lg font-semibold tracking-tight sm:text-2xl">{n.valor}</dd>
                <dt className="mt-0.5 text-xs text-(color:--color-n3-grey)">{n.rotulo}</dt>
              </div>
            ))}
          </m.dl>
        </div>
      </section>

      <section id="projetos" className="scroll-mt-24 py-16 sm:py-24">
        <div className="n3-container max-w-6xl">
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PROJETOS.map((p, i) => (
              <li key={p.slug}>
                <Reveal delay={(i % 3) * 0.08} className="h-full">
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-(color:--color-n3-line) bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-18px_rgba(0,0,0,0.25)]">
                    <div className="relative overflow-hidden bg-neutral-100 px-5 pt-5">
                      <Fundo cor={p.cor} />
                      <div className="relative">
                        <Desktop p={p} priority={i < 3} sizes="(min-width: 1024px) 340px, (min-width: 640px) 45vw, 90vw" />
                        <Phone p={p} className="absolute -bottom-px right-4 w-[22%]" sizes="90px" />
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-5 pt-6">
                      <p className="text-xs font-semibold uppercase tracking-wider text-(color:--color-n3-accent)">{p.nicho}</p>
                      <h2 className="mt-1.5 text-xl font-semibold tracking-tight">
                        <button
                          type="button"
                          onClick={() => abrir(i)}
                          aria-haspopup="dialog"
                          className="text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-(color:--color-n3-accent) focus-visible:after:ring-inset"
                        >
                          {p.nome}
                        </button>
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-(color:--color-n3-grey)">{p.resumo}</p>
                      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-(color:--color-n3-accent)">
                        Ver projeto
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                      </span>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y border-(color:--color-n3-line) bg-white py-16 sm:py-20">
        <div className="n3-container max-w-6xl">
          <Reveal>
            <h2 className="max-w-xl text-2xl font-semibold tracking-tight sm:text-3xl">O que vem em todo projeto</h2>
          </Reveal>
          <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {EM_TODO_PROJETO.map((item, i) => (
              <li key={item.titulo}>
                <Reveal delay={i * 0.07}>
                  <p className="text-sm font-semibold tabular-nums text-(color:--color-n3-accent)">0{i + 1}</p>
                  <h3 className="mt-2 text-base font-semibold">{item.titulo}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-(color:--color-n3-grey)">{item.texto}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="n3-container max-w-6xl">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-(color:--color-n3-ink) px-6 py-12 text-white sm:px-14 sm:py-16">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-(color:--color-n3-accent)/30 blur-3xl"
              />
              <div className="relative max-w-2xl">
                <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Quer um site assim para o seu negócio?</h2>
                <p className="mt-4 text-base leading-relaxed text-white/70">
                  Me conta o que você faz e o que precisa. Eu respondo com uma proposta para o seu caso.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={waLink("Oi Lucas! Vi seu portfólio e quero um orçamento de site.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => track("whatsapp_click", { origin: "portfolio_cta" })}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-(color:--color-n3-accent) px-6 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                  >
                    <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                    Pedir orçamento no WhatsApp
                  </a>
                  <Link
                    href="/orcamento"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/25 px-6 text-sm font-semibold transition-colors hover:bg-white/10"
                  >
                    Preencher formulário
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <AnimatePresence>
        {aberto !== null ? <Viewer key="viewer" index={aberto} onClose={fechar} /> : null}
      </AnimatePresence>
    </LazyMotion>
  );
}
