import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The only optimized image is the logo; skip the Cloudflare Images binding.
  images: { unoptimized: true },
};

export default nextConfig;

// Lets `next dev` use Cloudflare bindings (getCloudflareContext).
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
initOpenNextCloudflareForDev();
