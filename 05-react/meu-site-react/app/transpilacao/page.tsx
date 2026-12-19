import { Eraser, FileOutput, ListChecks } from "lucide-react";
import type { Metadata } from "next";
import { CabecalhoPagina } from "@/componentes/conteudo/CabecalhoPagina";
import { NavegacaoRotas } from "@/componentes/conteudo/NavegacaoRotas";
import { Abas, type ItemAba } from "@/componentes/interface/Abas";
import { Cartao } from "@/componentes/interface/Cartao";
import { CodigoInline } from "@/componentes/interface/CodigoInline";
import { Icone } from "@/componentes/interface/Icone";
import { PainelCodigo } from "@/componentes/interface/PainelCodigo";
import { TituloSecao } from "@/componentes/interface/TituloSecao";
import { FONTE_TYPESCRIPT, SAIDA_JAVASCRIPT } from "@/dados/trechos-de-codigo";
import { ROTAS } from "@/utilitarios/site";

export const metadata: Metadata = {
  title: "Transpilação TS Para JS",
};

const ETAPAS = [
  {
    titulo: "1. Análise & Checagem",
    icone: ListChecks,
    conteudo: (
      <>
        O <CodigoInline>tsc</CodigoInline> constrói a AST (Árvore Sintática Abstrata) e valida
        contratos de <CodigoInline>interface</CodigoInline>, <CodigoInline>type</CodigoInline> e
        props em tempo de desenvolvimento.
      </>
    ),
  },
  {
    titulo: "2. Type Erasure",
    icone: Eraser,
    conteudo: (
      <>
        Ferramentas rápidas como <strong>SWC</strong> (Next.js) e <strong>esbuild</strong> (Vite)
        removem todas as anotações de tipo sem custo em runtime.
      </>
    ),
  },
  {
    titulo: "3. Emissão JS + JSX",
    icone: FileOutput,
    conteudo: (
      <>
        Tags JSX são convertidas em chamadas <CodigoInline>jsx()</CodigoInline> e o código final é
        emitido para o target configurado no <CodigoInline>tsconfig.json</CodigoInline>.
      </>
    ),
  },
];

const ABAS_COMPARACAO: ItemAba[] = [
  {
    id: "ts",
    rotulo: "Entrada: TypeScript (.tsx)",
    conteudo: <PainelCodigo codigo={FONTE_TYPESCRIPT} />,
  },
  {
    id: "js",
    rotulo: "Saída: JavaScript (.js)",
    conteudo: <PainelCodigo codigo={SAIDA_JAVASCRIPT} />,
  },
];

export default function PaginaTranspilacao() {
  return (
    <div className="flex flex-col gap-section">
      <CabecalhoPagina
        rota={ROTAS.transpilacao}
        tom="primario"
        titulo="Transpilação de TypeScript para JavaScript"
      >
        Motores de navegador (V8, SpiderMonkey, JavaScriptCore) executam apenas JavaScript. A
        transpilação converte arquivos <CodigoInline tom="primario">.ts</CodigoInline> e{" "}
        <CodigoInline tom="primario">.tsx</CodigoInline> em{" "}
        <CodigoInline tom="primario">.js</CodigoInline> válido antes da execução, removendo tipos
        estáticos e transformando sintaxe JSX.
      </CabecalhoPagina>

      <section className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-3">
        {ETAPAS.map((etapa) => (
          <Cartao key={etapa.titulo} className="flex h-full flex-col gap-gutter-sm">
            <header className="flex items-center justify-between">
              <h2 className="font-headline text-title-lg text-on-surface">{etapa.titulo}</h2>
              <Icone icone={etapa.icone} className="size-5 text-primary" />
            </header>
            <p className="text-body-md text-on-surface-variant">{etapa.conteudo}</p>
          </Cartao>
        ))}
      </section>

      <section className="flex flex-col gap-gutter-md">
        <TituloSecao titulo="Comparação Prática: Componente com Passagem de Props">
          Alterne entre o código fonte em TypeScript (
          <CodigoInline tom="primario">.tsx</CodigoInline>) e o JavaScript transpilado (
          <CodigoInline tom="primario">.js</CodigoInline>).
        </TituloSecao>
        <Abas descricao="Comparação TypeScript e JavaScript" itens={ABAS_COMPARACAO} />
      </section>

      <NavegacaoRotas
        anterior={{ href: ROTAS.inicio, rotulo: `Voltar para Início (${ROTAS.inicio})` }}
        proxima={{
          href: ROTAS.reactVite,
          rotulo: `Próximo: React em Vite (${ROTAS.reactVite})`,
        }}
      />
    </div>
  );
}