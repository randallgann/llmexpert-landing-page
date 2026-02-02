/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable static export for nginx serving
  output: 'export',
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Trailing slashes for clean URLs with nginx
  trailingSlash: true,
}

export default nextConfig
