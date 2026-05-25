/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '**.vinted.net' },
      { protocol: 'https', hostname: '**.vinted.com' },
      { protocol: 'https', hostname: 'images1.vinted.net' },
      { protocol: 'https', hostname: 'images2.vinted.net' },
    ],
  },
};

export default nextConfig;
