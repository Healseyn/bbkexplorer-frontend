import NextLink from 'next/link';
import type { ComponentProps } from 'react';

/**
 * next/link with prefetch off by default. Use this instead of next/link.
 *
 * Every prefetch is a Cloudflare Worker request. The lists render many links
 * and refresh every 15s, so prefetching multiplied each page view by ~17 and
 * used up the daily request limit when bots crawled the explorer.
 */
export default function Link({ prefetch = false, ...props }: ComponentProps<typeof NextLink>) {
  return <NextLink prefetch={prefetch} {...props} />;
}
