import type { Metadata } from "next";
import { Geist, Space_Grotesk, Space_Mono } from "next/font/google";
import { ProvedorAcessibilidade } from "@/componentes/acessibilidade/ProvedorAcessibilidade";
import { Cabecalho } from "@/componentes/layout/Cabecalho";
import { Rodape } from "@/componentes/layout/Rodape";
import { SCRIPT_INICIAL } from "@/utilitarios/acessibilidade";
import { SITE } from "@/utilitarios/site";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: `Início`,
  description: SITE.descricao
  }

export default function LayoutRaiz({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_INICIAL }} />
      </head>
      <body
        className={`${spaceGrotesk.variable} ${geist.variable} ${spaceMono.variable} flex min-h-screen flex-col`}
      >
        <ProvedorAcessibilidade>
          <a
            href="#conteudo"
            className="sr-only rounded-base bg-primary px-gutter-md py-gutter-sm text-on-primary focus:not-sr-only focus:fixed focus:left-gutter-md focus:top-gutter-md focus:z-50"
          >
            Pular para o conteúdo
          </a>
          <Cabecalho />
          <main id="conteudo" className="mx-auto w-full max-w-6xl flex-1 px-page-margin py-section">
            {children}
          </main>
          <Rodape />
        </ProvedorAcessibilidade>
      </body>
    </html>
  );
}