import type { Metadata } from "next";
import { BotaoLink } from "@/componentes/interface/BotaoLink";
import { ROTAS } from "@/utilitarios/site";

export const metadata: Metadata = {
  title: "Página não encontrada",
};

export default function NaoEncontrada() {
  return (
    <div className="flex flex-col items-start gap-gutter-md">
      <p className="font-code text-label-sm text-primary">Erro 404</p>
      <h1 className="font-headline text-headline-lg text-on-surface">Página não encontrada</h1>
      <p className="max-w-prose text-body-lg text-on-surface-variant">
        O endereço que você tentou abrir não existe ou foi movido.
      </p>
      <BotaoLink href={ROTAS.inicio}>Voltar para o início</BotaoLink>
    </div>
  );
}