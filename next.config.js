/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Never use Vercel image transformations (Hobby quota). WordPress images go through
    // WPImage, which uses the sizes WordPress generates.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cms.sepybaghaei.co.uk',
        port: '',
        pathname: '/wp-content/uploads/**',
      },
      {
        protocol: 'https',
        hostname: 'secure.gravatar.com',
        port: '',
        pathname: '/avatar/**',
      },
    ],
  },
  trailingSlash: true,
}

module.exports = nextConfig;