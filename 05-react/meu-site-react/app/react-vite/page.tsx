import { Building2, Route, Tag } from "lucide-react";
import type { Metadata } from "next";
import { CabecalhoPagina } from "@/componentes/conteudo/CabecalhoPagina";
import { NavegacaoRotas } from "@/componentes/conteudo/NavegacaoRotas";
import { Cartao } from "@/componentes/interface/Cartao";
import { CodigoInline } from "@/componentes/interface/CodigoInline";
import { PainelCodigo } from "@/componentes/interface/PainelCodigo";
import { Selo } from "@/componentes/interface/Selo";
import { TituloSecao } from "@/componentes/interface/TituloSecao";
import { ARVORE_VITE, PRINCIPAL_VITE } from "@/dados/trechos-de-codigo";
import { ROTAS } from "@/utilitarios/site";
import { CartaoInfo } from "./componentes/CartaoInfo";

export const metadata: Metadata = {
  title: "React em Vite",
};

export default function PaginaReactVite() {
  return (
    <div className="flex flex-col gap-section">
      <CabecalhoPagina
        rota={ROTAS.reactVite}
        tom="sucesso"
        titulo="Estrutura do React Puro em Vite"
      >
        Em uma aplicação React pura criada com Vite, todo o código roda como SPA (Single Page
        Application) no navegador. O Vite serve módulos ES nativos durante o desenvolvimento e usa
        Rollup no build de produção.
      </CabecalhoPagina>

      <section className="grid grid-cols-1 items-stretch gap-gutter-xl lg:grid-cols-12">
        <PainelCodigo
          className="lg:col-span-5"
          titulo="Estrutura Vite + React"
          selo={
            <Selo tom="sucesso" variante="solido">
              SPA
            </Selo>
          }
          codigo={ARVORE_VITE}
        />

        <Cartao className="flex flex-col justify-between gap-gutter-md lg:col-span-7">
          <div className="flex flex-col gap-gutter-sm">
            <header className="flex items-center justify-between">
              <h2 className="font-headline text-headline-md text-on-surface">React DOM</h2>
              <Selo tom="primario">react-dom/client</Selo>
            </header>
            <p className="text-body-md text-on-surface-variant">
              O <strong>React DOM</strong> é a ponte entre a biblioteca React (que gerencia estado
              e Virtual DOM) e o DOM real do navegador. A partir do React 18/19, ele utiliza{" "}
              <CodigoInline tom="primario">createRoot()</CodigoInline> para habilitar renderização
              concorrente no elemento <CodigoInline tom="primario">#root</CodigoInline>.
            </p>
          </div>
          <PainelCodigo compacto codigo={PRINCIPAL_VITE} />
        </Cartao>
      </section>

      <section className="flex flex-col gap-gutter-lg">
        <TituloSecao titulo="React Router: Versão, Aplicação e Fabricante">
          Como o React puro não possui roteador embutido, o React Router é a solução padrão para
          navegação declarativa.
        </TituloSecao>

        <div className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-3">
          <CartaoInfo titulo="Versão Atual" icone={Tag} destaque="v7 / v8" grande>
            A versão 7 unificou o Remix v2 no chamado <em>Framework Mode</em>. A versão 8 (2026)
            trouxe ESM-only, React 19.2+, Vite 7+ e suporte a Server Components.
          </CartaoInfo>

          <CartaoInfo titulo="Aplicação" icone={Route} destaque="SPA Client-Side & Full-Stack">
            Gerencia rotas no navegador sem recarregar a página via{" "}
            <CodigoInline tom="primario">{"<BrowserRouter>"}</CodigoInline>,{" "}
            <CodigoInline tom="primario">{"<Routes>"}</CodigoInline> e{" "}
            <CodigoInline tom="primario">{"<Link>"}</CodigoInline>, além de loaders e actions no
            modo framework.
          </CartaoInfo>

          <CartaoInfo titulo="Fabricante" icone={Building2} destaque="Shopify & Time Remix">
            Criado por Ryan Florence e Michael Jackson (Remix Software) e mantido pela{" "}
            <strong>Shopify</strong> (que adquiriu o time em 2022) junto à comunidade open-source.
          </CartaoInfo>
        </div>
      </section>

      <NavegacaoRotas
        anterior={{
          href: ROTAS.transpilacao,
          rotulo: `Anterior: Transpilação TS (${ROTAS.transpilacao})`,
        }}
        proxima={{
          href: ROTAS.nextjs,
          rotulo: `Próximo: Estrutura Next.js (${ROTAS.nextjs})`,
        }}
      />
    </div>
  );
}