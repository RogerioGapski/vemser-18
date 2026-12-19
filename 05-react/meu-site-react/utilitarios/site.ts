export const SITE = {
  autor: "Rogério Gapski",
  descricao:
    "Fundamentos de React, Vite e Next.js: transpilação de TypeScript, estrutura de projetos Vite e App Router do Next.js.",
  notaRodape: "Task 05 - React - Vem Ser",
} as const;

export const ROTAS = {
  inicio: "/",
  transpilacao: "/transpilacao",
  reactVite: "/react-vite",
  nextjs: "/nextjs",
} as const;

export type ItemMenu = {
  href: string;
  rotulo: string;
  rotuloRodape: string;
};

export const ITENS_MENU: readonly ItemMenu[] = [
  { href: ROTAS.inicio, rotulo: "Início", rotuloRodape: "/ (Início)" },
  { href: ROTAS.transpilacao, rotulo: "Transpilação TS", rotuloRodape: ROTAS.transpilacao },
  { href: ROTAS.reactVite, rotulo: "React em Vite", rotuloRodape: ROTAS.reactVite },
  { href: ROTAS.nextjs, rotulo: "Next.js", rotuloRodape: ROTAS.nextjs },
];