/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '8080',
        pathname: '/**',
      },
      {
        protocol: 'http',
        hostname: 'assets-digiboard',
        port: '80',
        pathname: '/**',
      },
    ],
  },
}

module.exports = nextConfig
