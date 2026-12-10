// The browser only talks to this site's own /api/*. Next.js forwards those requests to the backend,
// so the refresh-token cookie is first-party (works even when the two apps live on different domains).
// Server components also use this origin to read public blog data.
// Without API_PROXY_TARGET, use the backend named in NEXT_PUBLIC_API_URL (when that is a full URL).
const publicApi = process.env.NEXT_PUBLIC_API_URL;
const API_PROXY_TARGET = (
  process.env.API_PROXY_TARGET ||
  (publicApi?.startsWith('http') ? new URL(publicApi).origin : 'http://localhost:5000')
).replace(/\/+$/, '');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // The dev-only "N" badge sat on top of the dashboard's collapse/expand button.
  devIndicators: false,
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'res.cloudinary.com' }],
  },
  // The catalogue moved from /production to /products: old links and search results still work.
  async redirects() {
    return [
      { source: '/production', destination: '/products', permanent: true },
      { source: '/production/:slug', destination: '/products/:slug', permanent: true },
    ];
  },
  async rewrites() {
    return [{ source: '/api/:path*', destination: `${API_PROXY_TARGET}/api/:path*` }];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
};

export default nextConfig;
