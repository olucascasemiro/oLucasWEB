declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "";

// Meta Pixel (BM Lucas WEB). O ID de pixel é público por natureza.
export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || "1248497492537085";

const META_STANDARD: Record<string, string> = {
  lead_submit: "Lead",
  whatsapp_click: "Contact",
};

export function track(event: string, params?: Record<string, string | number | boolean>) {
  if (typeof window !== "undefined" && typeof window.fbq === "function") {
    try {
      const std = META_STANDARD[event];
      if (std) window.fbq("track", std, params);
      else window.fbq("trackCustom", event, params);
    } catch {
      /* rastreamento nunca quebra a página */
    }
  }
  if (!GA_ID || typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }
  window.gtag("event", event, params);
}
