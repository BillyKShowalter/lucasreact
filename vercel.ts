import type { VercelConfig } from "@vercel/config/v1";

// Typed mirror of vercel.json for IDE support and documentation purposes.
// Vercel reads vercel.json directly; this file is not consumed by the Vercel CLI.
export const config: VercelConfig = {
    buildCommand: "npm run build",
};
