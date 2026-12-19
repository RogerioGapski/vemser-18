import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { juntarClasses } from "@/utilitarios/classes";
import { Icone } from "./Icone";

type BotaoLinkProps = {
  href: string;
  variante?: "primario" | "contorno";
  iconeInicio?: LucideIcon;
  iconeFim?: LucideIcon;
  children: ReactNode;
};

const VARIANTES = {
  primario: "bg-primary text-on-primary hover:bg-primary-container",
  contorno:
    "border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low",
} as const;

export function BotaoLink({
  href,
  variante = "primario",
  iconeInicio,
  iconeFim,
  children,
}: BotaoLinkProps) {
  return (
    <Link
      href={href}
      className={juntarClasses(
        "inline-flex items-center justify-center gap-gutter-sm rounded-base px-gutter-lg py-gutter-sm font-label text-label-lg transition-colors duration-120 ease-out",
        VARIANTES[variante],
      )}
    >
      {iconeInicio && <Icone icone={iconeInicio} />}
      <span>{children}</span>
      {iconeFim && <Icone icone={iconeFim} />}
    </Link>
  );
}