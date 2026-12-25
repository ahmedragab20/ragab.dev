import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { loadPostList } from "../lib/content";
import { site } from "../data/site";
import { bioSummary } from "../lib/seo";

export async function GET(context: APIContext) {
  const posts = await loadPostList();

  return rss({
    title: `${site.name} — ${site.role}`,
    description: bioSummary(site),
    site: context.site ?? "https://ragab.dev",
    items: posts.map((post) => ({
      title: post.title,
      pubDate: new Date(post.date),
      description: post.excerpt,
      link: post.href,
    })),
    customData: "<language>en-us</language>",
  });
}
