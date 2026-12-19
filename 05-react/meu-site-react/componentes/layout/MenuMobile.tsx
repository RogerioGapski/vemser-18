"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { Icone } from "@/componentes/interface/Icone";
import type { ItemMenu } from "@/utilitarios/site";
import { LinkNavegacao } from "./LinkNavegacao";

export function MenuMobile({ itens }: { itens: readonly ItemMenu[] }) {
  const [aberto, setAberto] = useState(false);
  const idPainel = useId();
  const refBotao = useRef<HTMLButtonElement>(null);
  const refPainel = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!aberto) return;

    const aoClicarFora = (evento: PointerEvent) => {
      const alvo = evento.target as Node;
      if (refPainel.current?.contains(alvo) || refBotao.current?.contains(alvo)) return;
      setAberto(false);
    };
    const aoPressionarTecla = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") {
        setAberto(false);
        refBotao.current?.focus();
      }
    };

    document.addEventListener("pointerdown", aoClicarFora);
    document.addEventListener("keydown", aoPressionarTecla);
    return () => {
      document.removeEventListener("pointerdown", aoClicarFora);
      document.removeEventListener("keydown", aoPressionarTecla);
    };
  }, [aberto]);

  return (
    <>
      <button
        ref={refBotao}
        type="button"
        aria-expanded={aberto}
        aria-controls={idPainel}
        aria-label={aberto ? "Fechar menu de navegação" : "Abrir menu de navegação"}
        onClick={() => setAberto((valor) => !valor)}
        className="inline-flex items-center justify-center rounded-base border border-outline-variant bg-surface-container-low p-gutter-xs text-on-surface transition-colors duration-120 ease-out hover:bg-surface-container md:hidden"
      >
        <Icone icone={aberto ? X : Menu} />
      </button>

      {aberto && (
        <nav
          ref={refPainel}
          id={idPainel}
          aria-label="Navegação mobile"
          className="absolute inset-x-0 top-full flex flex-col gap-gutter-xs border-b border-t border-outline-variant bg-surface-container-lowest px-page-margin py-gutter-sm md:hidden"
        >
          {itens.map((item) => (
            <LinkNavegacao
              key={item.href}
              href={item.href}
              variante="cabecalho"
              aoClicar={() => setAberto(false)}
            >
              {item.rotulo}
            </LinkNavegacao>
          ))}
        </nav>
      )}
    </>
  );
}