/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/',
        destination: '/city-portfolio.html',
      },
      {
        source: '/tax-calculator',
        destination: '/tax-calculator.html',
      },
      {
        source: '/patterns',
        destination: '/leetcode-patterns.html',
      },
    ];
  },
}

module.exports = nextConfig
