import { ArrowRight, ArrowRightLeft, Layers, Zap } from "lucide-react";
import { CartaoTopico } from "@/componentes/conteudo/CartaoTopico";
import { BotaoLink } from "@/componentes/interface/BotaoLink";
import { CodigoInline } from "@/componentes/interface/CodigoInline";
import { PainelCodigo } from "@/componentes/interface/PainelCodigo";
import { Selo } from "@/componentes/interface/Selo";
import { ARVORE_DE_ROTAS } from "@/dados/trechos-de-codigo";
import { ITENS_MENU, ROTAS } from "@/utilitarios/site";

export default function PaginaInicial() {
  return (
    <div className="flex flex-col gap-section">
      <section className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12">
        <div className="flex flex-col gap-gutter-md lg:col-span-7">
          <p className="self-start rounded-full border border-outline-variant bg-surface-container px-gutter-md py-gutter-xs font-code text-label-sm text-primary">
            Rota Inicial: {ROTAS.inicio}
          </p>

          <h1 className="font-headline text-display-lg-mobile text-balance text-on-surface md:text-display-lg">
            Fundamentos de React, Vite e Next.js
          </h1>

          <div className="pt-gutter-sm">
            <BotaoLink href={ROTAS.transpilacao} iconeFim={ArrowRight}>
              Explorar Transpilação TS → JS
            </BotaoLink>
          </div>
        </div>

        <PainelCodigo
          className="lg:col-span-5"
          titulo="Estrutura de Rotas (App Router)"
          selo={
            <Selo tom="primario" variante="solido">
              {ITENS_MENU.length} rotas
            </Selo>
          }
          codigo={ARVORE_DE_ROTAS}
        />
      </section>

      <section aria-labelledby="topicos" className="flex flex-col gap-gutter-lg">
        <h2 id="topicos" className="font-headline text-headline-md text-on-surface">
          Tópicos
        </h2>

        <div className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-3">
          <CartaoTopico
            selo="Compilação"
            titulo="Transpilação TS → JS"
            icone={ArrowRightLeft}
            href={ROTAS.transpilacao}
            tom="primario"
          >
            Como o compilador remove anotações de tipo, interfaces e generics do TypeScript para
            emitir JavaScript executável no navegador.
          </CartaoTopico>

          <CartaoTopico
            selo="Vite"
            titulo="React Puro em Vite"
            icone={Zap}
            href={ROTAS.reactVite}
            tom="sucesso"
          >
            Estrutura de pastas no Vite, papel do <CodigoInline>React DOM</CodigoInline> na
            montagem da árvore e detalhes do <CodigoInline>React Router</CodigoInline> (versão,
            uso e fabricante).
          </CartaoTopico>

          <CartaoTopico
            selo="Full-Stack"
            titulo="Estrutura do Next.js"
            icone={Layers}
            href={ROTAS.nextjs}
            tom="secundario"
          >
            Diferenças práticas entre App Router e Page Router, além do modelo mental de Server
            Components e Client Components.
          </CartaoTopico>
        </div>
      </section>
    </div>
  );
}