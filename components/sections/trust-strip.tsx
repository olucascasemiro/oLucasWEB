import React from "react";
import { Zap, Clock, LifeBuoy } from "lucide-react";
import { TRUST_INDICATORS, TRUST_TOOLS } from "@/src/data/proof";

const ICONS: Record<string, typeof Zap> = {
  response: Zap,
  availability: Clock,
  onboarding: LifeBuoy,
};

export function TrustStrip() {
  return (
    <section aria-label="Garantias e ferramentas" className="relative z-10 -mt-6 pb-4">
      <div className="n3-container">
        <div className="rounded-3xl border border-(color:--color-n3-line) bg-white shadow-xl shadow-black/[0.04]">
          <div className="grid divide-y divide-(color:--color-n3-line) sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {TRUST_INDICATORS.map((item) => {
              const Icon = ICONS[item.id] ?? Zap;
              return (
                <div key={item.id} className="flex items-center gap-4 p-5 sm:p-6">
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-(color:--color-n3-accent)/10 text-(color:--color-n3-accent)">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-base font-semibold leading-tight text-(color:--color-n3-ink)">{item.label}</p>
                    <p className="mt-0.5 text-sm text-(color:--color-n3-grey)">{item.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-(color:--color-n3-line) bg-(color:--color-n3-page)/60 px-5 py-3.5 rounded-b-3xl">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-(color:--color-n3-grey)">
              Construído com
            </span>
            {TRUST_TOOLS.map((tool) => (
              <span key={tool.id} className="text-sm font-semibold text-(color:--color-n3-ink)/70">
                {tool.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
