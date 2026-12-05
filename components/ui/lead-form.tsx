"use client";

import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { track } from "@/lib/track";

const HUB = process.env.NEXT_PUBLIC_HUB_URL || "https://cliente.olucasweb.com.br";
const SERVICES = ["Site ou landing page", "Automação de atendimento (WhatsApp/IA)", "Manutenção de site", "Sistema sob medida", "Outro"];
const BUDGETS = ["Até R$ 2 mil", "R$ 2 a 5 mil", "R$ 5 a 10 mil", "Acima de R$ 10 mil", "Ainda não sei"];

const phoneMask = (v: string) => {
  const n = v.replace(/\D/g, "").slice(0, 11);
  if (n.length <= 2) return n ? `(${n}` : "";
  if (n.length <= 6) return `(${n.slice(0, 2)}) ${n.slice(2)}`;
  if (n.length <= 10) return `(${n.slice(0, 2)}) ${n.slice(2, 6)}-${n.slice(6)}`;
  return `(${n.slice(0, 2)}) ${n.slice(2, 7)}-${n.slice(7)}`;
};

const field = "w-full rounded-xl border border-(color:--color-n3-line) bg-white px-4 py-3 text-[15px] text-(color:--color-n3-ink) outline-none transition placeholder:text-zinc-400 focus:border-(color:--color-n3-accent) focus:ring-4 focus:ring-green-600/15";

export function LeadForm({ origin = "orcamento" }: { origin?: string }) {
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(SERVICES[0]);
  const [budget, setBudget] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("sending"); setError("");
    try {
      const res = await fetch(`${HUB}/api/leads`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(f), phone, service, budget }),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok || !j.ok) throw new Error(j.error || "Não foi possível enviar.");
      setState("ok");
      track("lead_submit", { origin, service });
    } catch (err) {
      setState("error");
      setError((err as Error).message);
    }
  }

  if (state === "ok")
    return (
      <div className="rounded-2xl border border-green-200 bg-green-50/60 p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-(color:--color-n3-accent)" />
        <h3 className="mt-3 text-xl font-semibold tracking-tight text-(color:--color-n3-ink)">Recebido! 🎉</h3>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-(color:--color-n3-grey)">
          Vou analisar o que você contou e te chamo no WhatsApp em até 1 dia útil com os próximos passos.
        </p>
      </div>
    );

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid gap-4 sm:grid-cols-2">
        <input name="name" required placeholder="Seu nome *" className={field} autoComplete="name" />
        <input name="company" placeholder="Empresa" className={field} autoComplete="organization" />
        <input value={phone} onChange={(e) => setPhone(phoneMask(e.target.value))} required inputMode="numeric" placeholder="WhatsApp *" className={field} autoComplete="tel" />
        <input name="email" type="email" placeholder="E-mail" className={field} autoComplete="email" />
      </div>

      <div>
        <p className="mb-2 text-sm font-medium text-(color:--color-n3-ink)">Do que você precisa?</p>
        <div className="flex flex-wrap gap-2">
          {SERVICES.map((s) => (
            <button type="button" key={s} onClick={() => setService(s)}
              className={`rounded-full border px-4 py-2 text-sm transition ${service === s ? "border-(color:--color-n3-accent) bg-green-50 font-medium text-green-800" : "border-(color:--color-n3-line) bg-white text-zinc-600 hover:border-zinc-400"}`}>
              {s}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2 text-sm font-medium text-(color:--color-n3-ink)">Quanto pretende investir?</p>
        <div className="flex flex-wrap gap-2">
          {BUDGETS.map((b) => (
            <button type="button" key={b} onClick={() => setBudget(b)}
              className={`rounded-full border px-4 py-2 text-sm transition ${budget === b ? "border-(color:--color-n3-accent) bg-green-50 font-medium text-green-800" : "border-(color:--color-n3-line) bg-white text-zinc-600 hover:border-zinc-400"}`}>
              {b}
            </button>
          ))}
        </div>
      </div>

      <textarea name="message" rows={4} required placeholder="Conte um pouco sobre o seu negócio e o que você quer resolver *" className={field} />

      {state === "error" && <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

      <button disabled={state === "sending"}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-(color:--color-n3-accent) px-6 py-3.5 text-[15px] font-semibold text-white transition hover:brightness-105 disabled:opacity-60">
        {state === "sending" ? <><Loader2 className="h-4 w-4 animate-spin" /> Enviando…</> : "Quero meu orçamento"}
      </button>
      <p className="text-center text-xs text-(color:--color-n3-grey)">Respondo em até 1 dia útil. Seus dados ficam só comigo.</p>
    </form>
  );
}
