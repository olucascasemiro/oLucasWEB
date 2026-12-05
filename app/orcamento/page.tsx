import type { Metadata } from "next";
import Navbar2 from "@/components/ui/navbar2";
import { CtaFooter } from "@/components/sections/cta-footer";
import { LeadForm } from "@/components/ui/lead-form";

export const metadata: Metadata = {
  title: "Pedir orçamento — oLucasWEB",
  description: "Conte o que você precisa e receba uma proposta sob medida para o seu site, automação ou sistema.",
};

export default function OrcamentoPage() {
  return (
    <div className="flex min-h-screen flex-col pb-20 md:pb-0">
      <Navbar2 />
      <main className="flex-1">
        <section className="pt-32 pb-16 sm:pt-36 sm:pb-20 lg:pt-40">
          <div className="n3-container grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-start">
            <div className="lg:sticky lg:top-32">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-(color:--color-n3-accent)">Orçamento sem compromisso</p>
              <h1 className="mt-3 text-4xl font-bold leading-[1.1] tracking-[-0.04em] text-(color:--color-n3-ink) sm:text-5xl">
                Vamos tirar sua ideia do papel?
              </h1>
              <p className="mt-5 max-w-md text-base leading-relaxed text-(color:--color-n3-grey)">
                Conte um pouco sobre o seu negócio. Eu analiso e volto com uma proposta clara: o que vou fazer, em quanto tempo e quanto custa.
              </p>
              <ul className="mt-8 grid gap-3 text-sm text-(color:--color-n3-ink)">
                {["Resposta em até 1 dia útil", "Proposta com escopo, prazo e valor fechados", "Contrato e pagamento 100% online", "Você acompanha tudo pela área do cliente"].map((t) => (
                  <li key={t} className="flex items-center gap-3">
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-green-50 text-xs text-(color:--color-n3-accent)">✓</span>{t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-(color:--color-n3-line) bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,.04),0_12px_32px_-12px_rgba(0,0,0,.12)] sm:p-8">
              <LeadForm />
            </div>
          </div>
        </section>
      </main>
      <CtaFooter />
    </div>
  );
}
