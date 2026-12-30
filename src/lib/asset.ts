export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function asset(source: string): string {
  return source.startsWith("/") && !source.startsWith("//") ? `${basePath}${source}` : source;
}
