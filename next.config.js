/** @type {import('next').NextConfig} */
const nextConfig = {
  // Removed 'output: export' to enable Vercel ISR and API routes
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    // Currently inert: next/image is not used anywhere. Kept for future use.
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'daroshi11260.imgix.net',
      },
    ],
    unoptimized: true, // For compatibility with Vercel's default behavior
  },
  // /bench was replaced by /star (Sept 2026); keep old links alive.
  // /School_Notes/* was the old GitHub Pages path for the notes site, now at
  // notes.roshan.codes (served from the root, so the prefix is dropped).
  async redirects() {
    return [
      { source: '/bench', destination: '/star', permanent: true },
      {
        source: '/School_Notes/:path*',
        destination: 'https://notes.roshan.codes/:path*',
        permanent: true,
      },
    ]
  },
  // Security headers
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
        ],
      },
    ]
  },
}

module.exports = nextConfig
