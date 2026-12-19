import { ITENS_MENU, SITE } from "@/utilitarios/site";
import { LinkNavegacao } from "./LinkNavegacao";

export function Rodape() {
  return (
    <footer className="border-t border-outline-variant bg-surface-container-low">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-gutter-lg px-page-margin py-gutter-xl md:flex-row md:items-center">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-headline text-title-md text-on-surface">{SITE.autor}</span>
          <p className="text-body-md text-on-surface-variant">{SITE.notaRodape}</p>
        </div>

        <nav aria-label="Links do rodapé" className="flex flex-wrap items-center gap-gutter-md">
          {ITENS_MENU.map((item) => (
            <LinkNavegacao key={item.href} href={item.href} variante="rodape">
              {item.rotuloRodape}
            </LinkNavegacao>
          ))}
        </nav>
      </div>
    </footer>
  );
}