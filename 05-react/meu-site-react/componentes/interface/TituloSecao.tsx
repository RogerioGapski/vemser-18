import type { ReactNode } from "react";

type TituloSecaoProps = {
  titulo: string;
  children?: ReactNode;
};

export function TituloSecao({ titulo, children }: TituloSecaoProps) {
  return (
    <div className="flex flex-col gap-gutter-xs">
      <h2 className="font-headline text-headline-md text-on-surface">{titulo}</h2>
      {children && <p className="text-body-md text-on-surface-variant">{children}</p>}
    </div>
  );
}