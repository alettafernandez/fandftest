/** @type {import('next').NextConfig} */
const strapiUrlString = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1339';
let strapiProtocol = 'http';
let strapiHostname = 'localhost';
let strapiPort = '1339';

try {
  const parsedUrl = new URL(strapiUrlString);
  strapiProtocol = parsedUrl.protocol.replace(':', '');
  strapiHostname = parsedUrl.hostname;
  strapiPort = parsedUrl.port || undefined;
} catch (e) {
  console.error('Failed to parse NEXT_PUBLIC_STRAPI_URL:', e.message);
}

const nextConfig = {
  reactStrictMode: true,
  images: {
    dangerouslyAllowLocalIP: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      // Dynamic pattern from NEXT_PUBLIC_STRAPI_URL (covers any port configured in .env.local)
      {
        protocol: strapiProtocol,
        hostname: strapiHostname,
        port: strapiPort,
        pathname: '/**',
      },
      // localhost aliases — cover both common Strapi dev ports
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '1337',
        pathname: '/**',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '1338',
        pathname: '/**',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '1339',
        pathname: '/**',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '1340',
        pathname: '/**',
      },
      {
        protocol: 'http',
        hostname: '127.0.0.1',
        port: '1337',
        pathname: '/**',
      },
      {
        protocol: 'http',
        hostname: '127.0.0.1',
        port: '1338',
        pathname: '/**',
      },
      {
        protocol: 'http',
        hostname: '127.0.0.1',
        port: '1339',
        pathname: '/**',
      },
      {
        protocol: 'http',
        hostname: '127.0.0.1',
        port: '1340',
        pathname: '/**',
      },
    ],
  },
  async headers() {
    // Build a whitelist that includes the dynamic Strapi URL + the two common local aliases
    const dynamicOrigin = `${strapiProtocol}://${strapiHostname}${strapiPort ? ':' + strapiPort : ''}`;
    const strapiOrigins = [
      dynamicOrigin,
      'http://localhost:1337',
      'http://localhost:1338',
      'http://localhost:1339',
      'http://localhost:1340',
      'http://127.0.0.1:1337',
      'http://127.0.0.1:1338',
      'http://127.0.0.1:1339',
      'http://127.0.0.1:1340',
    ]
      .filter((v, i, a) => a.indexOf(v) === i) // dedupe
      .join(' ')

    const cspHeader = `
      default-src 'self';
      script-src 'self' 'unsafe-eval' 'unsafe-inline' https://www.google.com https://www.gstatic.com;
      style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
      img-src 'self' blob: data: https://images.unsplash.com https://www.google.com https://www.gstatic.com ${strapiOrigins};
      font-src 'self' data: https://fonts.gstatic.com;
      media-src 'self' ${strapiOrigins};
      object-src 'none';
      base-uri 'self';
      form-action 'self';
      frame-src 'self' https://www.google.com;
      frame-ancestors 'self';
      connect-src 'self' https://www.google.com https://www.gstatic.com ${strapiOrigins};
    `.replace(/\s{2,}/g, ' ').trim();

    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: cspHeader,
          },
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
          },
        ],
      },
    ]
  },
}

export default nextConfig
