import type { MetadataRoute } from "next";

import { SITE } from "@/lib/site";

/** Crawlers that fetch pages for AI search, assistants and training. All are welcome. */
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Amazonbot",
  "Bytespider",
  "CCBot",
  "cohere-ai",
  "DuckAssistBot",
  "MistralAI-User",
];

const RULE = { allow: "/", disallow: "/api/" };

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", ...RULE },
      // Listed explicitly so the policy for AI agents is unambiguous.
      { userAgent: AI_CRAWLERS, ...RULE },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
