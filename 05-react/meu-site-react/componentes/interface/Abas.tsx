"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { juntarClasses } from "@/utilitarios/classes";

export type ItemAba = {
  id: string;
  rotulo: string;
  icone?: ReactNode;
  conteudo: ReactNode;
};

type AbasProps = {
  itens: readonly ItemAba[];
  descricao: string;
};

export function Abas({ itens, descricao }: AbasProps) {
  const idBase = useId();
  const [idAtivo, setIdAtivo] = useState(itens[0].id);
  const referenciasAbas = useRef<Record<string, HTMLButtonElement | null>>({});

  function aoPressionarTecla(evento: KeyboardEvent<HTMLDivElement>) {
    const atual = itens.findIndex((item) => item.id === idAtivo);
    let proximo = atual;

    if (evento.key === "ArrowRight") proximo = (atual + 1) % itens.length;
    else if (evento.key === "ArrowLeft") proximo = (atual - 1 + itens.length) % itens.length;
    else if (evento.key === "Home") proximo = 0;
    else if (evento.key === "End") proximo = itens.length - 1;
    else return;

    evento.preventDefault();
    const proximoId = itens[proximo].id;
    setIdAtivo(proximoId);
    referenciasAbas.current[proximoId]?.focus();
  }

  return (
    <div className="w-full">
      <div
        role="tablist"
        aria-label={descricao}
        onKeyDown={aoPressionarTecla}
        className="mb-gutter-md inline-flex max-w-full items-center gap-gutter-xs overflow-x-auto rounded-base border border-outline-variant bg-surface-container p-gutter-xs"
      >
        {itens.map((item) => {
          const selecionada = item.id === idAtivo;
          return (
            <button
              key={item.id}
              ref={(elemento) => {
                referenciasAbas.current[item.id] = elemento;
              }}
              type="button"
              role="tab"
              id={`${idBase}-aba-${item.id}`}
              aria-selected={selecionada}
              aria-controls={`${idBase}-painel-${item.id}`}
              tabIndex={selecionada ? 0 : -1}
              onClick={() => setIdAtivo(item.id)}
              className={juntarClasses(
                "inline-flex items-center gap-gutter-xs whitespace-nowrap rounded-sm border px-gutter-md py-gutter-xs font-label text-label-lg transition-colors duration-120 ease-out",
                selecionada
                  ? "border-outline-variant bg-surface-container-lowest text-primary"
                  : "border-transparent text-on-surface-variant hover:text-on-surface",
              )}
            >
              {item.icone}
              {item.rotulo}
            </button>
          );
        })}
      </div>

      {itens.map((item) => (
        <div
          key={item.id}
          role="tabpanel"
          id={`${idBase}-painel-${item.id}`}
          aria-labelledby={`${idBase}-aba-${item.id}`}
          tabIndex={0}
          hidden={item.id !== idAtivo}
        >
          {item.conteudo}
        </div>
      ))}
    </div>
  );
}