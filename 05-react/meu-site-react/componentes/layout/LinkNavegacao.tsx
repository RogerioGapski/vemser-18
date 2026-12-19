"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { juntarClasses } from "@/utilitarios/classes";

type LinkNavegacaoProps = {
  href: string;
  variante: "cabecalho" | "rodape";
  aoClicar?: () => void;
  children: ReactNode;
};

const ESTILOS = {
  cabecalho: {
    base: "rounded-base px-gutter-md py-gutter-sm font-label text-label-lg transition-colors duration-120 ease-out",
    ativo: "border border-outline-variant bg-primary-soft text-on-primary-soft",
    inativo:
      "border border-transparent text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface",
  },
  rodape: {
    base: "font-label text-label-sm",
    ativo: "text-primary hover:underline",
    inativo: "text-on-surface-variant hover:text-primary",
  },
} as const;

export function LinkNavegacao({ href, variante, aoClicar, children }: LinkNavegacaoProps) {
  const caminhoAtual = usePathname();
  const ativo = caminhoAtual === href;
  const estilos = ESTILOS[variante];

  return (
    <Link
      href={href}
      onClick={aoClicar}
      aria-current={ativo ? "page" : undefined}
      className={juntarClasses(estilos.base, ativo ? estilos.ativo : estilos.inativo)}
    >
      {children}
    </Link>
  );
}