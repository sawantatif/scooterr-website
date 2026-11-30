const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const apiBaseUrl =
  process.env.NEXT_PUBLIC_API_BASE_URL ??
  (process.env.NODE_ENV === "development" ? "http://localhost:8787" : "");

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://scooterr.in"
).replace(/\/$/, "");

export function withBasePath(path: string) {
  return `${basePath}${path}`;
}

export function apiUrl(path: string) {
  return `${apiBaseUrl}${path.startsWith("/") ? path : `/${path}`}`;
}
