import { ArrowLeft, ArrowRight, type LucideIcon } from "lucide-react";
import { BotaoLink } from "@/componentes/interface/BotaoLink";

type LinkRota = { href: string; rotulo: string };

type NavegacaoRotasProps = {
  anterior: LinkRota;
  proxima: LinkRota & { icone?: LucideIcon };
};

export function NavegacaoRotas({ anterior, proxima }: NavegacaoRotasProps) {
  return (
    <nav
      aria-label="Navegação entre tópicos"
      className="flex flex-wrap items-center justify-between gap-gutter-md border-t border-outline-variant pt-gutter-lg"
    >
      <BotaoLink href={anterior.href} variante="contorno" iconeInicio={ArrowLeft}>
        {anterior.rotulo}
      </BotaoLink>
      <BotaoLink href={proxima.href} iconeFim={proxima.icone ?? ArrowRight}>
        {proxima.rotulo}
      </BotaoLink>
    </nav>
  );
}