/** @type {import('next').NextConfig} */

const activeProject = process.env.NEXT_PUBLIC_PROJECT || 'main'

const nextConfig = {

  typescript: {
    ignoreBuildErrors: true,
  },
  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion'],
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production' ? { exclude: ['error', 'warn'] } : false,
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 31536000,
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
  },

  // Project-based routing: serves the correct project based on NEXT_PUBLIC_PROJECT env var
  async rewrites() {
    if (activeProject === 'web') {
      return [
        // When deployed as "web" project: root serves the webinar page
        { source: '/', destination: '/web' },
        { source: '/admin', destination: '/web/admin' },
        { source: '/admin/:path*', destination: '/web/admin/:path*' },
        { source: '/thank-you', destination: '/web/thank-you' },
      ]
    }
    // When deployed as "main" project: normal routing, no rewrites needed
    return []
  },

  // Block routes that don't belong to the active project
  async redirects() {
    if (activeProject === 'web') {
      // Block main site routes when deployed as "web" project
      return [
        { source: '/gallery', destination: '/', permanent: false },
        { source: '/gallery/:path*', destination: '/', permanent: false },
        { source: '/services', destination: '/', permanent: false },
        { source: '/services/:path*', destination: '/', permanent: false },
        { source: '/contact', destination: '/', permanent: false },
        { source: '/blog', destination: '/', permanent: false },
        { source: '/blog/:path*', destination: '/', permanent: false },
        { source: '/careers', destination: '/', permanent: false },
      ]
    }
    // No redirects for "main" project
    return []
  },

  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
    ]
  },
};

module.exports = nextConfig;
