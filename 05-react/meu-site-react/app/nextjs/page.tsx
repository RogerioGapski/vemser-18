import { House, MonitorSmartphone, Server } from "lucide-react";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { CabecalhoPagina } from "@/componentes/conteudo/CabecalhoPagina";
import { NavegacaoRotas } from "@/componentes/conteudo/NavegacaoRotas";
import { Abas, type ItemAba } from "@/componentes/interface/Abas";
import { CodigoInline } from "@/componentes/interface/CodigoInline";
import { Icone } from "@/componentes/interface/Icone";
import { TituloSecao } from "@/componentes/interface/TituloSecao";
import {
  EXEMPLO_COMPONENTE_CLIENTE,
  EXEMPLO_COMPONENTE_SERVIDOR,
} from "@/dados/trechos-de-codigo";
import { ROTAS } from "@/utilitarios/site";
import { Exemplo } from "./componentes/Exemplo";

export const metadata: Metadata = {
  title: "Estrutura do NextJS",
};

const LINHAS_COMPARACAO: { aspecto: string; appRouter: ReactNode; pageRouter: ReactNode }[] = [
  {
    aspecto: "Definição de Rotas",
    appRouter: (
      <>
        Pastas com <CodigoInline tom="primario">page.tsx</CodigoInline> e{" "}
        <CodigoInline tom="primario">layout.tsx</CodigoInline>
      </>
    ),
    pageRouter: (
      <>
        Cada arquivo em <CodigoInline tom="herdar">pages/*.tsx</CodigoInline> vira uma rota
      </>
    ),
  },
  {
    aspecto: "Modelo de Componentes",
    appRouter: "React Server Components por padrão (zero JS extra)",
    pageRouter: "Todos os componentes são hidratados no cliente",
  },
  {
    aspecto: "Busca de Dados",
    appRouter: (
      <>
        <CodigoInline tom="primario">async/await</CodigoInline> direto no componente + Server
        Actions
      </>
    ),
    pageRouter: (
      <>
        <CodigoInline tom="herdar">getServerSideProps</CodigoInline> /{" "}
        <CodigoInline tom="herdar">getStaticProps</CodigoInline>
      </>
    ),
  },
  {
    aspecto: "Layouts Aninhados",
    appRouter: "Nativos por segmento sem remontar estado",
    pageRouter: (
      <>
        Apenas <CodigoInline tom="herdar">_app.tsx</CodigoInline> global ou padrão manual
      </>
    ),
  },
];

const ABAS_COMPONENTES: ItemAba[] = [
  {
    id: "servidor",
    rotulo: "Server Component (Padrão)",
    icone: <Icone icone={Server} />,
    conteudo: (
      <Exemplo
        tom="primario"
        selo="Executa no Servidor"
        titulo="Zero JavaScript no Cliente"
        codigo={EXEMPLO_COMPONENTE_SERVIDOR}
      >
        Ideal para buscar dados no banco, ler variáveis de ambiente seguras e renderizar HTML
        estático ou via streaming. Pode passar <strong>props</strong> serializáveis para um Client
        Component filho.
      </Exemplo>
    ),
  },
  {
    id: "cliente",
    rotulo: 'Client Component ("use client")',
    icone: <Icone icone={MonitorSmartphone} />,
    conteudo: (
      <Exemplo
        tom="secundario"
        selo='Diretiva "use client"'
        titulo="Interatividade & Hooks"
        codigo={EXEMPLO_COMPONENTE_CLIENTE}
      >
        Necessário quando o componente usa <CodigoInline tom="secundario">useState</CodigoInline>,{" "}
        <CodigoInline tom="secundario">useEffect</CodigoInline>, eventos como{" "}
        <CodigoInline tom="secundario">onClick</CodigoInline> ou APIs do navegador como{" "}
        <CodigoInline tom="secundario">usePathname()</CodigoInline>.
      </Exemplo>
    ),
  },
];

export default function PaginaNextJs() {
  return (
    <div className="flex flex-col gap-section">
      <CabecalhoPagina
        rota={ROTAS.nextjs}
        tom="secundario"
        titulo="Estrutura do Framework Next.js"
      >
        O Next.js organiza rotas pelo sistema de arquivos e combina renderização no servidor e no
        cliente. Veja como o moderno <strong>App Router</strong> evoluiu em relação ao{" "}
        <strong>Page Router</strong> e como funciona a fronteira entre Server e Client Components.
      </CabecalhoPagina>

      <section className="flex flex-col gap-gutter-md">
        <h2 className="font-headline text-headline-md text-on-surface">App Router vs Page Router</h2>

        <div
          tabIndex={0}
          className="w-full overflow-x-auto rounded-md border border-outline-variant bg-surface-container-lowest"
        >
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">Comparação entre App Router e Page Router</caption>
            <thead className="border-b border-outline-variant bg-surface-container-low">
              <tr className="font-label text-label-sm uppercase">
                <th scope="col" className="px-gutter-lg py-gutter-md text-on-surface-variant">
                  Aspecto
                </th>
                <th scope="col" className="px-gutter-lg py-gutter-md text-primary">
                  App Router (app/) — Recomendado
                </th>
                <th scope="col" className="px-gutter-lg py-gutter-md text-on-surface-variant">
                  Page Router (pages/) — Legado
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {LINHAS_COMPARACAO.map((linha) => (
                <tr key={linha.aspecto}>
                  <th
                    scope="row"
                    className="px-gutter-lg py-gutter-md font-label text-label-lg text-on-surface"
                  >
                    {linha.aspecto}
                  </th>
                  <td className="px-gutter-lg py-gutter-md text-body-md text-on-surface">
                    {linha.appRouter}
                  </td>
                  <td className="px-gutter-lg py-gutter-md text-body-md text-on-surface-variant">
                    {linha.pageRouter}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="flex flex-col gap-gutter-md">
        <TituloSecao titulo="Server Component vs Client Component">
          No App Router, todo componente começa no servidor. Use{" "}
          <CodigoInline tom="secundario">{'"use client"'}</CodigoInline> apenas quando precisar de
          interatividade no navegador.
        </TituloSecao>
        <Abas descricao="Server e Client Components" itens={ABAS_COMPONENTES} />
      </section>

      <NavegacaoRotas
        anterior={{
          href: ROTAS.reactVite,
          rotulo: `Anterior: React em Vite (${ROTAS.reactVite})`,
        }}
        proxima={{
          href: ROTAS.inicio,
          rotulo: `Voltar à Rota Inicial (${ROTAS.inicio})`,
          icone: House,
        }}
      />
    </div>
  );
}