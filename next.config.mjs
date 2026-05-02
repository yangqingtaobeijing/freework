/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  basePath: process.env.NODE_ENV === 'production' ? '/freework' : '',
  assetPrefix: process.env.NODE_ENV === 'production' ? '/freework/' : '',
};

export default nextConfig;
