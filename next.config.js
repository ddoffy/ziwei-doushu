/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['lunar-javascript'],
  experimental: {
    agentUpgrade: 'security',
  },
};

module.exports = nextConfig;
