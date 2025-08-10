import type { NextConfig } from "next";

const nextConfig: NextConfig = {
 experimental: {
    serverActions: {
      bodySizeLimit: '2mb',
    },
  },
  images: {
    domains: ['ppgeuqehwcstafhrtoul.supabase.co'],
  },
};

export default nextConfig;
