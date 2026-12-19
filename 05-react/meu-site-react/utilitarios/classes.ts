import { clsx, type ClassValue } from "clsx";

export function juntarClasses(...valores: ClassValue[]): string {
  return clsx(valores);
}