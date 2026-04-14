/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath: "/achievers-site",
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
