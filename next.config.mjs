/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { hostname: "assets.ccbp.in" },
      { hostname: "i.ytimg.com" },
    ],
  },
};

export default nextConfig;
