import type { Metadata } from "next";
import { PortfolioHeader } from "@/components/portfolio/portfolio-header";
import { PortfolioFooter } from "@/components/portfolio/portfolio-footer";
import { PortfolioView } from "@/components/portfolio/portfolio-view";

export const metadata: Metadata = {
  title: "Portfólio de sites | oLucasWEB",
  description: "Sites e landing pages desenvolvidos por Lucas Casemiro para empresas de vários segmentos.",
  robots: { index: false, follow: false },
};

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-(color:--color-n3-page) text-(color:--color-n3-ink)">
      <PortfolioHeader />
      <main>
        <PortfolioView />
      </main>
      <PortfolioFooter />
    </div>
  );
}
