/** @type {import('next').NextConfig} */
// eslint-disable-next-line no-unused-vars
import withPlaiceholder from "@plaiceholder/next";

void withPlaiceholder;
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
};

export default nextConfig;
