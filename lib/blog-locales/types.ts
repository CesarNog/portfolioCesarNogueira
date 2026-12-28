import type { BlogPost } from "@/lib/blog-posts";

/** Keyed by slug. `body` must keep one entry per English paragraph. */
export type BlogTranslations = Record<string, Pick<BlogPost, "domainLabel" | "title" | "dek" | "body">>;
