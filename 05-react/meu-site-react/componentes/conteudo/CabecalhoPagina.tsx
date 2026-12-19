import type { ReactNode } from "react";
import { Selo } from "@/componentes/interface/Selo";
import type { Tom } from "@/componentes/interface/tons";

type CabecalhoPaginaProps = {
  rota: string;
  tom: Tom;
  titulo: string;
  children: ReactNode;
};

export function CabecalhoPagina({ rota, tom, titulo, children }: CabecalhoPaginaProps) {
  return (
    <section className="flex flex-col gap-gutter-md">
      <Selo tom={tom} pilula className="self-start">
        Rota: {rota}
      </Selo>
      <h1 className="font-headline text-headline-lg text-balance text-on-surface">{titulo}</h1>
      <p className="max-w-prose text-body-lg text-pretty text-on-surface-variant">{children}</p>
    </section>
  );
}