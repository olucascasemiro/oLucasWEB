"use client";

import { useEffect, useState } from "react";
import { GA_ID, META_PIXEL_ID } from "@/lib/track";

const KEY = "olw-cookie-consent";
export const OPEN_COOKIE_PREFS = "olw:open-cookie-prefs";
type Choice = "granted" | "denied";

type TrackWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  fbq?: (...args: unknown[]) => void;
  _fbq?: unknown;
};

function read(): Choice | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

function save(c: Choice) {
  try {
    localStorage.setItem(KEY, c);
  } catch {
    /* sem armazenamento: vale só nesta visita */
  }
}

function addScript(src: string) {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

let loaded = false;

/** Carrega GA4 e Meta Pixel uma única vez, SOMENTE depois do aceite (LGPD). */
function loadTracking() {
  if (loaded) return;
  loaded = true;
  const w = window as TrackWindow;

  if (GA_ID) {
    w.dataLayer = w.dataLayer || [];
    w.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer!.push(arguments);
    };
    w.gtag("js", new Date());
    w.gtag("config", GA_ID);
    addScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`);
  }

  if (META_PIXEL_ID && !w.fbq) {
    type Fbq = ((...args: unknown[]) => void) & Record<string, unknown>;
    const n = function (...args: unknown[]) {
      if (typeof n.callMethod === "function") (n.callMethod as (...a: unknown[]) => void)(...args);
      else (n.queue as unknown[]).push(args);
    } as Fbq;
    n.push = n;
    n.loaded = true;
    n.version = "2.0";
    n.queue = [];
    w.fbq = n;
    w._fbq = n;
    n("init", META_PIXEL_ID);
    n("track", "PageView");
    addScript("https://connect.facebook.net/en_US/fbevents.js");
  }
}

export function CookieConsent() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const saved = read();
    if (saved === "granted") loadTracking();
    setOpen(saved === null);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_COOKIE_PREFS, reopen);
    return () => window.removeEventListener(OPEN_COOKIE_PREFS, reopen);
  }, []);

  if (!open) return null;

  const choose = (c: Choice) => {
    save(c);
    setOpen(false);
    if (c === "granted") loadTracking();
    else {
      const w = window as TrackWindow;
      if (GA_ID) (w as unknown as Record<string, unknown>)[`ga-disable-${GA_ID}`] = true;
      w.fbq?.("consent", "revoke");
    }
  };

  return (
    <div
      role="dialog"
      aria-label="Aviso de cookies"
      className="fixed inset-x-3 bottom-24 z-50 mx-auto max-w-xl rounded-2xl border border-(color:--color-n3-line) bg-white p-4 shadow-lg sm:inset-x-6 md:bottom-6 sm:p-5"
    >
      <p className="text-sm leading-relaxed text-(color:--color-n3-ink)">
        Uso cookies do Google Analytics e do Pixel da Meta para medir as visitas e mostrar anúncios
        a quem já conhece o oLucasWEB. Você aceita? Saiba mais na{" "}
        <a href="/privacidade" className="underline">
          política de privacidade
        </a>
        .
      </p>
      <div className="mt-3 flex flex-wrap justify-end gap-2">
        <button
          type="button"
          onClick={() => choose("denied")}
          className="min-h-11 rounded-full px-4 py-2 text-sm font-medium text-(color:--color-n3-grey) ring-1 ring-(color:--color-n3-line) transition hover:text-(color:--color-n3-ink)"
        >
          Recusar
        </button>
        <button
          type="button"
          onClick={() => choose("granted")}
          className="min-h-11 rounded-full bg-(color:--color-n3-accent) px-4 py-2 text-sm font-semibold text-white transition hover:brightness-105"
        >
          Aceitar
        </button>
      </div>
    </div>
  );
}
