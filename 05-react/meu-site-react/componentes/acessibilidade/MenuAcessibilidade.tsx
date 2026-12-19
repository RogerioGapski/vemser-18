"use client";

import { Accessibility, Contrast, Moon, Palette, Sun, type LucideIcon } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { Icone } from "@/componentes/interface/Icone";
import { ESCALA } from "@/utilitarios/acessibilidade";
import { useAcessibilidade } from "./ProvedorAcessibilidade";

type LinhaAlternavelProps = {
  icone: LucideIcon;
  rotulo: string;
  ligado: boolean;
  textoLigado?: string;
  textoDesligado?: string;
  aoClicar: () => void;
};

function LinhaAlternavel({
  icone,
  rotulo,
  ligado,
  textoLigado = "Ligado",
  textoDesligado = "Desligado",
  aoClicar,
}: LinhaAlternavelProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={ligado}
      onClick={aoClicar}
      className="flex w-full items-center justify-between gap-gutter-sm rounded-sm border border-outline-variant bg-surface-container-low px-gutter-sm py-gutter-sm text-on-surface transition-colors duration-120 ease-out hover:bg-surface-container"
    >
      <span className="inline-flex items-center gap-gutter-xs font-label text-label-sm">
        <Icone icone={icone} />
        {rotulo}
      </span>
      <span className="font-code text-label-sm text-on-surface-variant">
        {ligado ? textoLigado : textoDesligado}
      </span>
    </button>
  );
}

const BOTAO_ESCALA =
  "rounded-sm border border-outline-variant bg-surface-container-low px-gutter-sm py-gutter-xs font-label text-label-sm text-on-surface hover:bg-surface-container disabled:cursor-not-allowed disabled:opacity-50";

export function MenuAcessibilidade() {
  const [aberto, setAberto] = useState(false);
  const idMenu = useId();
  const refContainer = useRef<HTMLDivElement>(null);
  const refBotao = useRef<HTMLButtonElement>(null);
  const { estado, alterarEscala, alternar, restaurar } = useAcessibilidade();

  useEffect(() => {
    if (!aberto) return;

    const aoClicarFora = (evento: PointerEvent) => {
      if (!refContainer.current?.contains(evento.target as Node)) setAberto(false);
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
    <div ref={refContainer} className="relative">
      <button
        ref={refBotao}
        type="button"
        aria-expanded={aberto}
        aria-controls={idMenu}
        onClick={() => setAberto((valor) => !valor)}
        className="inline-flex items-center gap-gutter-xs rounded-base border border-outline-variant bg-surface-container-low px-gutter-sm py-gutter-xs font-label text-label-lg text-on-surface transition-colors duration-120 ease-out hover:bg-surface-container sm:px-gutter-md sm:py-gutter-sm"
      >
        <Icone icone={Accessibility} />
        Acessibilidade
      </button>

      {aberto && (
        <div
          id={idMenu}
          role="region"
          aria-label="Opções de acessibilidade"
          className="absolute right-0 z-40 mt-gutter-sm flex w-72 max-w-[calc(100vw-2rem)] flex-col gap-gutter-md rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-md"
        >
          <div className="flex items-center justify-between border-b border-outline-variant pb-gutter-sm">
            <span className="font-headline text-title-md text-on-surface">Acessibilidade</span>
            <button
              type="button"
              onClick={restaurar}
              className="font-label text-label-sm text-primary hover:underline"
            >
              Restaurar
            </button>
          </div>

          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-label text-label-sm text-on-surface-variant">Tamanho</span>
            <div className="inline-flex items-center gap-gutter-xs">
              <button
                type="button"
                aria-label="Diminuir tamanho da página"
                disabled={estado.escala <= ESCALA.minima}
                onClick={() => alterarEscala(-1)}
                className={BOTAO_ESCALA}
              >
                A-
              </button>
              <span
                aria-live="polite"
                className="w-12 text-center font-code text-label-sm text-on-surface"
              >
                {estado.escala}%
              </span>
              <button
                type="button"
                aria-label="Aumentar tamanho da página"
                disabled={estado.escala >= ESCALA.maxima}
                onClick={() => alterarEscala(1)}
                className={BOTAO_ESCALA}
              >
                A+
              </button>
            </div>
          </div>

          <LinhaAlternavel
            icone={Palette}
            rotulo="Preto e branco"
            ligado={estado.pretoEBranco}
            aoClicar={() => alternar("pretoEBranco")}
          />
          <LinhaAlternavel
            icone={estado.escuro ? Sun : Moon}
            rotulo="Tema escuro"
            ligado={estado.escuro}
            textoLigado="Escuro"
            textoDesligado="Claro"
            aoClicar={() => alternar("escuro")}
          />
          <LinhaAlternavel
            icone={Contrast}
            rotulo="Alto contraste"
            ligado={estado.contraste}
            aoClicar={() => alternar("contraste")}
          />
        </div>
      )}
    </div>
  );
}