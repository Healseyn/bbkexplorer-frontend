import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// The explorer fetches all chain data in the browser, so it has no ISR or
// revalidation. Prerendered pages are served straight from Workers static
// assets: no R2 bucket or KV namespace is needed.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
