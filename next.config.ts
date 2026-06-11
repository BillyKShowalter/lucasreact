import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    reactStrictMode: true,
    // Allowed preview hosts for the Next dev server (useful for device/network previews).
    // Keep any existing hosts and add common local variants so localhost previews work.
    allowedDevOrigins: [
        "http://192.168.6.81", // existing preview host (your network preview)
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    images: {
        formats: ["image/avif", "image/webp"],
        qualities: [100, 75],
        minimumCacheTTL: 60,
    },
    compress: true,
    async headers() {
        return [
            {
                source: "/api/contact",
                headers: [
                    {
                        key: "Cache-Control",
                        value: "no-store",
                    },
                    {
                        key: "X-Frame-Options",
                        value: "DENY",
                    },
                    {
                        key: "X-Content-Type-Options",
                        value: "nosniff",
                    },
                    {
                        key: "Referrer-Policy",
                        value: "strict-origin-when-cross-origin",
                    },
                ],
            },
            {
                source: "/:path*\\.(avif|webp|png|jpg|jpeg|svg|css|js|json)",
                headers: [
                    {
                        key: "Cache-Control",
                        value: "public, max-age=31536000, immutable",
                    },
                ],
            },
            {
                source: "/(.*)",
                headers: [
                    {
                        key: "Content-Security-Policy",
                        value:
                            "default-src 'self'; " +
                            "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://va.vercel-scripts.com https://vercel.live; " +
                            "style-src 'self' 'unsafe-inline'; " +
                            "img-src 'self' data: https:; " +
                            "connect-src 'self' https://api.web3forms.com https://api.resend.com https://vitals.vercel-insights.com https://vercel.live; " +
                            "font-src 'self' data:; " +
                            "frame-ancestors 'none'; " +
                            "base-uri 'self'; " +
                            "form-action 'self';",
                    },
                    {
                        key: "X-Frame-Options",
                        value: "DENY",
                    },
                    {
                        key: "X-Content-Type-Options",
                        value: "nosniff",
                    },
                    {
                        key: "Referrer-Policy",
                        value: "strict-origin-when-cross-origin",
                    },
                    {
                        key: "Permissions-Policy",
                        value: "geolocation=(), microphone=(), camera=()",
                    },
                ],
            },
        ];
    },
};

export default nextConfig;
