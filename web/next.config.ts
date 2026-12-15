import path from "node:path";
import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";

const root = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: false,
  outputFileTracingRoot: root,
  // Keep the build single-threaded — multi-worker spawn gets SIGKILL in this env.
  experimental: {
    cpus: 1,
    workerThreads: false,
  },
};

export default nextConfig;
