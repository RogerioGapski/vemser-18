export type Tom = "primario" | "sucesso" | "secundario";

export const ESTILOS_SELO = {
  suave: {
    primario: "bg-primary-soft text-on-primary-soft",
    sucesso: "bg-success-soft text-on-success-soft",
    secundario: "bg-secondary-soft text-on-secondary-soft",
  },
  solido: {
    primario: "bg-primary-container text-on-primary-container",
    sucesso: "bg-success text-on-success",
    secundario: "bg-secondary text-on-secondary",
  },
} as const;

export const TEXTO_DO_TOM: Record<Tom, string> = {
  primario: "text-primary",
  sucesso: "text-success",
  secundario: "text-secondary",
};