import type { ReactNode } from "react";
import { juntarClasses } from "@/utilitarios/classes";

type CodigoInlineProps = {
  tom?: "padrao" | "primario" | "secundario" | "herdar";
  children: ReactNode;
};

const TONS = {
  padrao: "text-on-surface",
  primario: "text-primary",
  secundario: "text-secondary",
  herdar: "",
} as const;

export function CodigoInline({ tom = "padrao", children }: CodigoInlineProps) {
  return <code className={juntarClasses("font-code text-code-md", TONS[tom])}>{children}</code>;
}