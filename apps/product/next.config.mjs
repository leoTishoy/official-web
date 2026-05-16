import path from "path";
import { fileURLToPath } from "url";
import createNextIntlPlugin from "next-intl/plugin";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const monorepoRoot = path.join(__dirname, "../..");

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  transpilePackages: ["@ctlsite/shared", "@ctlsite/i18n"],
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      "@ctlsite/i18n": path.join(monorepoRoot, "packages/i18n/src"),
      "@ctlsite/shared": path.join(monorepoRoot, "packages/shared/src"),
    };
    return config;
  },
};

export default withNextIntl(nextConfig);
