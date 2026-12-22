// @ts-check
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwind from "@astrojs/tailwind";
import { defineConfig } from "astro/config";
import rehypeKatex from "rehype-katex";
import remarkMath from "remark-math";
import icon from "astro-icon";
import { SITE_URL,LANGUAGES } from "./src/config";
import remarkBreaks from 'remark-breaks'
// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  trailingSlash: "never",
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "viewport",
  },
  i18n: {
    locales: LANGUAGES,
    defaultLocale: "en",
  },
  // Pages that moved. Their old addresses keep working.
  redirects: {
    "/films": "/",
    "/photography": "/",
    "/posts": "/en/posts",
    "/me": "/en/me",
  },
  integrations: [
    mdx({
      syntaxHighlight: "shiki",
      shikiConfig: {
        theme: "dark-plus",
      },
      remarkPlugins: [remarkMath,remarkBreaks],
      rehypePlugins: [rehypeKatex],
    }),
    sitemap(),
    tailwind(),
    icon({}),
  ],
  output: "static",
  markdown: { remarkPlugins: [remarkBreaks]}
});
