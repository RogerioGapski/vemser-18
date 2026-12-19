import type { ReactNode } from "react";
import { juntarClasses } from "@/utilitarios/classes";

type CartaoProps = {
  className?: string;
  children: ReactNode;
};

export function Cartao({ className, children }: CartaoProps) {
  return (
    <div
      className={juntarClasses(
        "rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-lg",
        className,
      )}
    >
      {children}
    </div>
  );
}