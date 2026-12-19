import { Code } from "lucide-react";
import Link from "next/link";
import { MenuAcessibilidade } from "@/componentes/acessibilidade/MenuAcessibilidade";
import { Icone } from "@/componentes/interface/Icone";
import { ITENS_MENU, ROTAS, SITE } from "@/utilitarios/site";
import { LinkNavegacao } from "./LinkNavegacao";
import { MenuMobile } from "./MenuMobile";

export function Cabecalho() {
  return (
    <header className="sticky top-0 z-30 border-b border-outline-variant bg-surface-container-lowest">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-gutter-sm px-gutter-md py-gutter-md md:gap-gutter-lg md:px-page-margin">
        <Link href={ROTAS.inicio} className="flex min-w-0 items-center gap-gutter-sm">
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-base bg-primary text-on-primary">
            <Icone icone={Code} />
          </span>
          <span className="truncate font-headline text-title-md text-on-surface">{SITE.autor}</span>
        </Link>

        <div className="flex shrink-0 items-center gap-gutter-sm md:gap-gutter-md">
          <nav aria-label="Navegação principal" className="hidden items-center gap-gutter-xs md:flex">
            {ITENS_MENU.map((item) => (
              <LinkNavegacao key={item.href} href={item.href} variante="cabecalho">
                {item.rotulo}
              </LinkNavegacao>
            ))}
          </nav>

          <MenuAcessibilidade />
          <MenuMobile itens={ITENS_MENU} />
        </div>
      </div>
    </header>
  );
}