export type ProjetoPortfolio = {
  slug: string;
  nome: string;
  nicho: string;
  resumo: string;
  entregas: string[];
  /** Cor da marca do cliente, usada só como fundo suave do card. */
  cor: string;
  /** Usado só para exibir o site dentro do pop-up. Nunca vira link. */
  embed: string;
};

export const PROJETOS: ProjetoPortfolio[] = [
  {
    slug: "grupoza",
    nome: "Grupo ZA",
    nicho: "Dedetização e serviços para condomínios",
    resumo:
      "Site institucional de uma empresa com 40 anos de mercado. As linhas de serviço ficam organizadas para o síndico achar rápido o que precisa.",
    entregas: ["Páginas por serviço", "Botão de emergência", "WhatsApp", "Blog"],
    cor: "#e9b400",
    embed: "https://grupoza.com.br/",
  },
  {
    slug: "focustax",
    nome: "Focus Tax",
    nicho: "Consultoria tributária",
    resumo:
      "Presença digital para uma consultoria B2B, com visual sóbrio, soluções bem separadas e uma área para captar parceiros.",
    entregas: ["Página de soluções", "Captação de parceiros", "Artigos"],
    cor: "#1c3557",
    embed: "https://focustax.com.br/",
  },
  {
    slug: "faturamax",
    nome: "Faturamax",
    nicho: "Gestão e faturamento para a saúde",
    resumo:
      "Site para uma assessoria que atende clínicas e consultórios, com destaque para cada frente de serviço e contato direto com especialista.",
    entregas: ["Banner de soluções", "WhatsApp", "Artigos"],
    cor: "#7a2530",
    embed: "https://faturamax.com.br/",
  },
  {
    slug: "jaqueline",
    nome: "Dra. Jaqueline Neves",
    nicho: "Ginecologia e reprodução humana",
    resumo:
      "Site médico com tom acolhedor, conteúdo por especialidade e contato por telefone e WhatsApp sempre à mão no celular.",
    entregas: ["Páginas por especialidade", "Contato fixo no mobile", "Artigos"],
    cor: "#b89b78",
    embed: "https://drajaquelineginecologia.com.br/",
  },
  {
    slug: "icc",
    nome: "ICC Escadas",
    nicho: "Arquitetura e escadas sob medida",
    resumo:
      "Site com estética premium para valorizar o produto, com galeria de obras e chamada direta para orçamento.",
    entregas: ["Galeria de projetos", "Visual premium", "WhatsApp"],
    cor: "#6b6b6b",
    embed: "https://iccescadas.com.br/",
  },
];
