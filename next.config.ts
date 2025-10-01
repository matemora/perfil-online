import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'euwhdrvjnkchbkjsdgec.supabase.co', // Replace with your actual Supabase project reference
        pathname: '/storage/v1/object/public/**',
      },
    ],
  },
};

export default nextConfig;
