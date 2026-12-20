import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  images: {
    loader: "custom",
    loaderFile: "./src/lib/sanity/image-loader.ts",
  },
};

const withNextIntl = createNextIntlPlugin();

export default withNextIntl(nextConfig);
