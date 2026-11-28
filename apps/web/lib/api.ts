const apiOrigin = (
  process.env.NEXT_PUBLIC_API_URL?.trim() || "http://localhost:8787"
).replace(/\/+$/, "");

export function apiUrl(path: string): string {
  return `${apiOrigin}${path.startsWith("/") ? path : `/${path}`}`;
}
