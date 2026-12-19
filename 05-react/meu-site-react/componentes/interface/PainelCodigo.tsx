import type { ReactNode } from "react";
import { juntarClasses } from "@/utilitarios/classes";

type PainelCodigoProps = {
  codigo: string;
  titulo?: string;
  selo?: ReactNode;
  compacto?: boolean;
  className?: string;
};

export function PainelCodigo({
  codigo,
  titulo,
  selo,
  compacto = false,
  className,
}: PainelCodigoProps) {
  return (
    <div
      className={juntarClasses(
        "flex flex-col gap-gutter-md bg-code-surface text-on-code-surface",
        compacto
          ? "rounded-base p-gutter-md"
          : "rounded-md border border-outline-variant p-gutter-lg",
        className,
      )}
    >
      {(titulo || selo) && (
        <div className="flex items-center justify-between border-b border-outline pb-gutter-sm">
          <span className="font-code text-label-sm text-code-muted">{titulo}</span>
          {selo}
        </div>
      )}
      {}
      <pre tabIndex={0} className="overflow-x-auto font-code text-code-md leading-relaxed">
        <code>{codigo}</code>
      </pre>
    </div>
  );
}