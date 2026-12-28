import { siteConfig } from "@/lib/site-config";

// Next replaces `openGraph`/`twitter` wholesale instead of merging them with the
// layout's, so every page that sets its own must repeat these.
export const ogDefaults = { siteName: siteConfig.name, locale: "en_US" };
export const twitterDefaults = { site: "@cesarnog_eu", creator: "@cesarnog_eu" };
