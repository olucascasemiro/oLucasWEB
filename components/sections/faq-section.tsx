"use client";

import React, { useState } from "react";
import { MessageCircle, Plus } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";
import { FAQ_ITEMS } from "@/src/data/faq";
import { waLink } from "@/lib/site";
import { track } from "@/lib/track";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <section id="faq" className="py-16 sm:py-20 lg:py-24">
      <div className="n3-container">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <p className="text-xs font-semibold uppercase tracking-wider text-(color:--color-n3-accent)">
                  Dúvidas frequentes
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-(color:--color-n3-ink) sm:text-4xl">
                  Perguntas frequentes
                </h2>
                <p className="mt-3 text-base text-(color:--color-n3-grey)">
                  Respostas diretas sobre prazos, segurança, LGPD e funcionamento no dia a dia.
                </p>

                <div className="mt-8 rounded-3xl bg-(color:--color-n3-ink) p-6 text-white">
                  <p className="text-base font-semibold">Ficou alguma dúvida?</p>
                  <p className="mt-1 text-sm text-white/60">Pergunte direto para mim. Respondo pessoalmente.</p>
                  <a
                    href={waLink("Oi Lucas, tenho uma dúvida sobre a automação.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => track("whatsapp_click", { origin: "faq" })}
                    className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-(color:--color-n3-accent) px-5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Perguntar no WhatsApp
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-8">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                const panelId = `faq-panel-${item.id}`;
                const buttonId = `faq-btn-${item.id}`;

                return (
                  <div
                    key={item.id}
                    className={cn(
                      "overflow-hidden rounded-2xl border bg-white transition-all",
                      isOpen ? "border-(color:--color-n3-ink) shadow-lg shadow-black/5" : "border-(color:--color-n3-line) hover:border-(color:--color-n3-grey)"
                    )}
                  >
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenId(isOpen ? null : item.id)}
                        className="flex min-h-16 w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-(color:--color-n3-ink) sm:px-6"
                      >
                        <span>{item.question}</span>
                        <span
                          className={cn(
                            "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-200",
                            isOpen
                              ? "rotate-45 bg-(color:--color-n3-accent) text-white"
                              : "bg-(color:--color-n3-page) text-(color:--color-n3-ink)"
                          )}
                        >
                          <Plus className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      hidden={!isOpen}
                      className="px-5 pb-5 text-sm leading-relaxed text-(color:--color-n3-grey) sm:px-6 sm:text-base"
                    >
                      {item.answer}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
