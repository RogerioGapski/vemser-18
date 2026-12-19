import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Cartao } from "@/componentes/interface/Cartao";
import { Icone } from "@/componentes/interface/Icone";

type CartaoInfoProps = {
  titulo: string;
  icone: LucideIcon;
  destaque: string;
  grande?: boolean;
  children: ReactNode;
};

export function CartaoInfo({ titulo, icone, destaque, grande = false, children }: CartaoInfoProps) {
  return (
    <Cartao className="flex h-full flex-col gap-gutter-sm">
      <header className="flex items-center justify-between">
        <h3 className="font-headline text-title-lg text-on-surface">{titulo}</h3>
        <Icone icone={icone} className="size-5 text-primary" />
      </header>
      <p
        className={
          grande
            ? "font-headline text-headline-md text-primary"
            : "font-title text-title-md text-on-surface"
        }
      >
        {destaque}
      </p>
      <p className="text-body-md text-on-surface-variant">{children}</p>
    </Cartao>
  );
}