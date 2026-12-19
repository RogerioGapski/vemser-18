import type { ReactNode } from "react";
import { Cartao } from "@/componentes/interface/Cartao";
import { PainelCodigo } from "@/componentes/interface/PainelCodigo";
import { Selo } from "@/componentes/interface/Selo";
import type { Tom } from "@/componentes/interface/tons";

type ExemploProps = {
  tom: Tom;
  selo: string;
  titulo: string;
  codigo: string;
  children: ReactNode;
};

export function Exemplo({ tom, selo, titulo, codigo, children }: ExemploProps) {
  return (
    <div className="grid grid-cols-1 items-stretch gap-gutter-lg lg:grid-cols-12">
      <Cartao className="flex flex-col items-start gap-gutter-sm lg:col-span-5">
        <Selo tom={tom}>{selo}</Selo>
        <h3 className="font-headline text-title-lg text-on-surface">{titulo}</h3>
        <p className="text-body-md text-on-surface-variant">{children}</p>
      </Cartao>
      <PainelCodigo className="lg:col-span-7" codigo={codigo} />
    </div>
  );
}