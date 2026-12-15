import path from "node:path";
import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";

const root = path.dirname(fileURLToPath(import.meta.url));
const singleThreadBuild =
  process.env.NEXT_CPU_LIMIT === "1" || process.env.CI === "true";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: false,
  outputFileTracingRoot: root,
  // Only pin to 1 CPU for CI / constrained build agents — local `next
  // dev` with cpus:1 races and drops manifests/chunks.
  ...(singleThreadBuild
    ? {
        experimental: {
          cpus: 1,
          workerThreads: false,
        },
      }
    : {}),
};

export default nextConfig;
