import rss from "@astrojs/rss";
import { SITE_TITLE } from "../config";
import { posts, postUrl } from "../helpers";
import { t } from "../i18n/ui";

export async function GET(context: any) {
  return rss({
    title: SITE_TITLE,
    description: t().description,
    site: context.site,
    items: posts.map((post: any) => ({
      ...post.data,
      pubDate: new Date(post.data.date),
      link: postUrl(post),
    })),
  });
}
