import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination:
          "https://repomind-backend-fwuq.onrender.com/api/:path*",
      },
      {
        source: "/oauth2/:path*",
        destination:
          "https://repomind-backend-fwuq.onrender.com/oauth2/:path*",
      },
      {
        source: "/login/oauth2/:path*",
        destination:
          "https://repomind-backend-fwuq.onrender.com/login/oauth2/:path*",
      },
    ];
  },
};

export default nextConfig;