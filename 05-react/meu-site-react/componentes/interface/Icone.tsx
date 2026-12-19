import type { LucideIcon } from "lucide-react";
import { juntarClasses } from "@/utilitarios/classes";

type IconeProps = {
  icone: LucideIcon;
  className?: string;
};

export function Icone({ icone: Componente, className = "size-4" }: IconeProps) {
  return <Componente aria-hidden="true" className={juntarClasses("shrink-0", className)} />;
}