export const SITE = "https://freecad.online";

export function absoluteUrl(path: string): string {
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE}${normalized === "/" ? "/" : normalized}`;
}

export function pathWithoutQuery(asPath: string): string {
  return asPath.split(/[?#]/, 1)[0] || "/";
}
