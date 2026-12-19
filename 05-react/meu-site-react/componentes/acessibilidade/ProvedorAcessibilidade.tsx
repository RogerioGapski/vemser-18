"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  ACESSIBILIDADE_PADRAO,
  CHAVE_ARMAZENAMENTO,
  ESCALA,
  type EstadoAcessibilidade,
} from "@/utilitarios/acessibilidade";

type ChaveAlternavel = "pretoEBranco" | "escuro" | "contraste";

type ValorContexto = {
  estado: EstadoAcessibilidade;
  alterarEscala: (direcao: 1 | -1) => void;
  alternar: (chave: ChaveAlternavel) => void;
  restaurar: () => void;
};

const EVENTO_MUDANCA = "acessibilidade:mudou";
const ContextoAcessibilidade = createContext<ValorContexto | null>(null);

function assinar(avisar: () => void) {
  window.addEventListener("storage", avisar);
  window.addEventListener(EVENTO_MUDANCA, avisar);
  return () => {
    window.removeEventListener("storage", avisar);
    window.removeEventListener(EVENTO_MUDANCA, avisar);
  };
}

function lerArmazenado(): string {
  try {
    return localStorage.getItem(CHAVE_ARMAZENAMENTO) ?? "";
  } catch {
    return "";
  }
}

const lerNoServidor = () => "";
const assinarNada = () => () => {};
const estaHidratado = () => true;
const naoEstaHidratado = () => false;

function converter(texto: string): EstadoAcessibilidade {
  try {
    const salvo: unknown = JSON.parse(texto);
    return salvo && typeof salvo === "object"
      ? { ...ACESSIBILIDADE_PADRAO, ...(salvo as Partial<EstadoAcessibilidade>) }
      : ACESSIBILIDADE_PADRAO;
  } catch {
    return ACESSIBILIDADE_PADRAO;
  }
}

export function ProvedorAcessibilidade({ children }: { children: ReactNode }) {
  const armazenado = useSyncExternalStore(assinar, lerArmazenado, lerNoServidor);
  const hidratado = useSyncExternalStore(assinarNada, estaHidratado, naoEstaHidratado);
  const estado = useMemo(() => converter(armazenado), [armazenado]);

  const salvar = useCallback((novo: EstadoAcessibilidade) => {
    try {
      localStorage.setItem(CHAVE_ARMAZENAMENTO, JSON.stringify(novo));
    } catch {}
    window.dispatchEvent(new Event(EVENTO_MUDANCA));
  }, []);

  useEffect(() => {
    if (!hidratado) return;
    const raiz = document.documentElement;
    raiz.style.setProperty("--escala-pagina", String(estado.escala / 100));
    raiz.classList.toggle("preto-e-branco", estado.pretoEBranco);
    raiz.classList.toggle("modo-escuro", estado.escuro);
    raiz.classList.toggle("alto-contraste", estado.contraste);
  }, [estado, hidratado]);

  const valor = useMemo<ValorContexto>(
    () => ({
      estado,
      alterarEscala: (direcao) =>
        salvar({
          ...estado,
          escala: Math.min(
            ESCALA.maxima,
            Math.max(ESCALA.minima, estado.escala + direcao * ESCALA.passo),
          ),
        }),
      alternar: (chave) => salvar({ ...estado, [chave]: !estado[chave] }),
      restaurar: () => salvar(ACESSIBILIDADE_PADRAO),
    }),
    [estado, salvar],
  );

  return <ContextoAcessibilidade.Provider value={valor}>{children}</ContextoAcessibilidade.Provider>;
}

export function useAcessibilidade(): ValorContexto {
  const contexto = useContext(ContextoAcessibilidade);
  if (!contexto) {
    throw new Error("useAcessibilidade deve ser usado dentro de <ProvedorAcessibilidade>");
  }
  return contexto;
}