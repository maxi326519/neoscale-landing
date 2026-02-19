import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function extractTextFromHTML(html: string): string {
  const div = document.createElement("div");
  div.innerHTML = html;
  return div.textContent || div.innerText || "";
}

/**
 * Limpia un string HTML escapado:
 * - Elimina todas las barras invertidas `\`
 * - Elimina comillas dobles al principio y final si están presentes
 */
export function cleanEscapedHtml(html: string): string {
  // Eliminar todas las barras invertidas (escapes innecesarios)
  let cleaned = html//.replace(/\\/g, "")//.replace(/<p[^>]*>\s*<\/p>/g, "<br />");

  // Eliminar comillas dobles al principio y final, solo si ambas existen
  if (cleaned.startsWith('"') && cleaned.endsWith('"')) {
    cleaned = cleaned.slice(1, -1);
  }

  return cleaned;
}
