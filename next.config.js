/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    domains: ['localhost'], // Add your image domains here for production
  },
  reactStrictMode: true, // Enables React Strict Mode for better error reporting
  swcMinify: true, // Use SWC for faster minification
};

export default nextConfig;