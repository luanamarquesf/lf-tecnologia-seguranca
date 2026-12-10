import { defineCloudflareConfig } from "@opennextjs/cloudflare";

export default {
  ...defineCloudflareConfig(),
  // Cloudflare runs `npm run build`. That script is the OpenNext build, so the
  // inner Next.js build must be invoked directly to avoid calling itself.
  buildCommand: "next build",
};
