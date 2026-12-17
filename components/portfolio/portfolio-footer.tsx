import Image from "next/image";
import Link from "next/link";
import { siteConfig, waLink } from "@/lib/site";

const CLIENT_AREA = (process.env.NEXT_PUBLIC_HUB_URL || "https://cliente.olucasweb.com.br") + "/login";

export function PortfolioFooter() {
  return (
    <footer className="border-t border-(color:--color-n3-line) bg-white">
      <div className="n3-container max-w-6xl py-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Image src="/logo.png" alt="" width={32} height={32} className="h-7 w-auto object-contain" />
              <span className="text-lg font-semibold tracking-tight">{siteConfig.brand.name}</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-(color:--color-n3-grey)">
              Sites e automações para empresas que querem ser encontradas e contatadas com mais facilidade.
            </p>
          </div>

          <nav aria-label="Rodapé">
            <p className="text-xs font-semibold uppercase tracking-wider text-(color:--color-n3-grey)">Navegação</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href="/" className="hover:text-(color:--color-n3-accent)">Início</Link></li>
              <li><Link href="/portfolio" className="hover:text-(color:--color-n3-accent)">Portfólio</Link></li>
              <li><Link href="/orcamento" className="hover:text-(color:--color-n3-accent)">Orçamento</Link></li>
              <li><a href={CLIENT_AREA} className="hover:text-(color:--color-n3-accent)">Área do cliente</a></li>
            </ul>
          </nav>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-(color:--color-n3-grey)">Contato</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href={waLink("Oi Lucas! Vim pelo portfólio.")} target="_blank" rel="noopener noreferrer" className="hover:text-(color:--color-n3-accent)">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.contact.email}`} className="break-all hover:text-(color:--color-n3-accent)">
                  {siteConfig.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-(color:--color-n3-line) pt-6 text-xs text-(color:--color-n3-grey) sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.brand.name}. Todos os direitos reservados.</p>
          <Link href="/privacidade" className="hover:text-(color:--color-n3-ink)">Política de privacidade</Link>
        </div>
      </div>
    </footer>
  );
}
