/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'raw.githubusercontent.com',
        port: '',
        pathname: '/cosmos/chain-registry/master/**',
      },
    ],
  },
  async rewrites() {
    return [
      {
        source: '/.well-known/cosmos-registry.json',
        destination: '/api/cosmos-registry',
      },
    ];
  },
};

export default nextConfig;
