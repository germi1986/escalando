import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // La demo ahora vive en la portada.
      { source: "/demo", destination: "/#demo", permanent: true },
    ];
  },
};

export default nextConfig;
