import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fixed public QR identifiers. Destinations remain editable in Mercury's
  // server-side QR resolver; temporary redirects prevent stale destinations.
  async redirects() {
    return ["ri-back", "ri-sleeve", "aadish-back", "aadish-run", "merch01"].map((slug) => ({
      source: `/q/${slug}`,
      destination: `https://hocgsyllkmsmwgirjdqi.supabase.co/functions/v1/mercury-qr/${slug}`,
      permanent: false,
    }));
  },
};

export default nextConfig;
