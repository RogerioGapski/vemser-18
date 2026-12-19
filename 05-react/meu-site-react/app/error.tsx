"use client";

import { useEffect } from "react";

type ErroProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function Erro({ error, reset }: ErroProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-start gap-gutter-md">
      <h1 className="font-headline text-headline-lg text-on-surface">Algo deu errado</h1>
      <p className="max-w-prose text-body-lg text-on-surface-variant">
        Ocorreu um erro inesperado ao carregar esta página.
      </p>
      <button
        type="button"
        onClick={reset}
        className="rounded-base bg-primary px-gutter-lg py-gutter-sm font-label text-label-lg text-on-primary transition-colors duration-120 ease-out hover:bg-primary-container"
      >
        Tentar novamente
      </button>
    </div>
  );
}