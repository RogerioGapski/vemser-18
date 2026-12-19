import type { ReactNode } from "react";
import { juntarClasses } from "@/utilitarios/classes";
import { ESTILOS_SELO, type Tom } from "./tons";

type SeloProps = {
  tom?: Tom;
  variante?: "suave" | "solido";
  pilula?: boolean;
  className?: string;
  children: ReactNode;
};

export function Selo({
  tom = "primario",
  variante = "suave",
  pilula = false,
  className,
  children,
}: SeloProps) {
  return (
    <span
      className={juntarClasses(
        "font-code text-label-sm",
        pilula
          ? "rounded-full border border-outline-variant px-gutter-md py-gutter-xs"
          : "rounded-sm px-gutter-sm py-gutter-xs",
        ESTILOS_SELO[variante][tom],
        className,
      )}
    >
      {children}
    </span>
  );
}