import Image from "next/image";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa6";
import { siteConfig, waLink } from "@/lib/site";

export function PortfolioHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 flex justify-center px-4 py-3">
      <div className="flex w-full max-w-6xl items-center justify-between gap-4 rounded-full border border-zinc-200/70 bg-white/90 px-4 py-2.5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-12px_rgba(0,0,0,0.12)] backdrop-blur-md sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label={`${siteConfig.brand.name}, página inicial`}>
          <Image src="/logo.png" alt="" width={32} height={32} className="h-7 w-auto object-contain" />
          <span className="text-base font-semibold tracking-tight text-zinc-900">{siteConfig.brand.name}</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navegação">
          <Link href="/" className="rounded-full px-4 py-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-50 hover:text-zinc-900">
            Início
          </Link>
          <Link
            href="/portfolio"
            aria-current="page"
            className="rounded-full bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-900"
          >
            Portfólio
          </Link>
          <Link href="/orcamento" className="rounded-full px-4 py-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-50 hover:text-zinc-900">
            Orçamento
          </Link>
        </nav>

        <a
          href={waLink("Oi Lucas! Vi seu portfólio e quero conversar sobre um site.")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-10 items-center gap-2 rounded-full bg-(color:--color-n3-accent) px-4 text-sm font-semibold text-white transition-opacity hover:opacity-90 sm:px-5"
        >
          <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </header>
  );
}
