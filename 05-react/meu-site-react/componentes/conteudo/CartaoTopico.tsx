import { ArrowRight, type LucideIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Cartao } from "@/componentes/interface/Cartao";
import { Icone } from "@/componentes/interface/Icone";
import { Selo } from "@/componentes/interface/Selo";
import { TEXTO_DO_TOM, type Tom } from "@/componentes/interface/tons";
import { juntarClasses } from "@/utilitarios/classes";

type CartaoTopicoProps = {
  selo: string;
  titulo: string;
  icone: LucideIcon;
  href: string;
  tom: Tom;
  children: ReactNode;
};

export function CartaoTopico({ selo, titulo, icone, href, tom, children }: CartaoTopicoProps) {
  return (
    <Cartao className="flex h-full flex-col justify-between gap-gutter-md">
      <div className="flex flex-col gap-gutter-md">
        <header className="flex items-start justify-between gap-gutter-sm">
          <div className="flex flex-col items-start gap-gutter-xs">
            <Selo tom={tom}>{selo}</Selo>
            <h3 className="font-headline text-title-lg text-on-surface">{titulo}</h3>
          </div>
          <Icone icone={icone} className={juntarClasses("size-5", TEXTO_DO_TOM[tom])} />
        </header>
        <p className="text-body-md text-on-surface-variant">{children}</p>
      </div>

      <footer className="flex items-center justify-between border-t border-outline-variant pt-gutter-md">
        <Link
          href={href}
          className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-primary transition-colors duration-120 ease-out hover:text-primary-container"
        >
          Acessar {href}
          <Icone icone={ArrowRight} />
        </Link>
      </footer>
    </Cartao>
  );
}