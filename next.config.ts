import type { NextConfig } from 'next'

// The site is exported as plain static files, which Cloudflare Pages serves directly.
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
}

export default nextConfig
