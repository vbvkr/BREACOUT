/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/BREACOUT',
  images: {
    unoptimized: true,
    domains: ['images.prismic.io']
  }
};

export default nextConfig;