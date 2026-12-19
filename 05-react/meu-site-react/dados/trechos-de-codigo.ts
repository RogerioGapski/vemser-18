export const ARVORE_DE_ROTAS = `src/
├── componentes/
│   ├── layout/
│   ├── conteudo/
│   └── interface/
└── app/
    ├── layout.tsx
    ├── page.tsx
    ├── transpilacao/
    │   └── page.tsx
    ├── react-vite/
    │   └── page.tsx
    └── nextjs/
        └── page.tsx`;

export const FONTE_TYPESCRIPT = `import Link from "next/link";

interface TopicCardProps {
  titulo: string;
  rota: string;
  badge: string;
}

export function TopicCard({ titulo, rota, badge }: TopicCardProps) {
  return (
    <article className="rounded-md border p-6">
      <span>{badge}</span>
      <h3>{titulo}</h3>
      <Link href={rota}>Explorar</Link>
    </article>
  );
}`;

export const SAIDA_JAVASCRIPT = `import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import Link from "next/link";

export function TopicCard({ titulo, rota, badge }) {
  return _jsxs("article", {
    className: "rounded-md border p-6",
    children: [
      _jsx("span", { children: badge }),
      _jsx("h3", { children: titulo }),
      _jsx(Link, { href: rota, children: "Explorar" })
    ]
  });
}`;

export const ARVORE_VITE = `meu-app-vite/
├── index.html
├── package.json
├── vite.config.ts
└── src/
    ├── main.tsx
    ├── App.tsx
    └── components/`;

export const PRINCIPAL_VITE = `import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode><App /></StrictMode>
);`;

export const EXEMPLO_COMPONENTE_SERVIDOR = `import { Cabecalho } from "@/componentes/layout/Cabecalho";

export default async function PaginaNextJs() {
  const versao = "Next.js 16 (App Router)";

  return (
    <section>
      <Cabecalho titulo={versao} />
    </section>
  );
}`;

export const EXEMPLO_COMPONENTE_CLIENTE = `"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Cabecalho({ titulo }: { titulo: string }) {
  const caminho = usePathname();
  return (
    <header>
      <span>{titulo}</span>
      <Link href="/">Início ({caminho})</Link>
    </header>
  );
}`;