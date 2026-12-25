import { getCollection, type CollectionEntry } from "astro:content";
import type { ContentItem } from "../components/TerminalApp";

/** Published posts, newest first. */
export async function publishedPosts(): Promise<CollectionEntry<"blog">[]> {
  return (await getCollection("blog"))
    .filter((e) => !e.data.draft)
    .toSorted((a, b) => b.data.date.localeCompare(a.data.date));
}

export function toPost(entry: CollectionEntry<"blog">) {
  const slug = entry.id.replace(/\.(md|mdx)$/, "");
  return {
    slug,
    href: `/blog/${slug}`,
    title: entry.data.title,
    date: entry.data.date,
    updated: entry.data.updated,
    excerpt: entry.data.excerpt ?? entry.data.description,
    tags: entry.data.tags ?? [],
  };
}

/** Post metadata, no bodies. */
export async function loadPostList() {
  return (await publishedPosts()).map(toPost);
}

/** Everything the terminal can print, bodies included. */
export async function loadTerminalContent(): Promise<{
  blogs: ContentItem[];
  announcements: ContentItem[];
}> {
  const blogs = (await publishedPosts()).map((entry) =>
    Object.assign(toPost(entry), { body: entry.body ?? "" }),
  );

  const announcements = (await getCollection("announcements"))
    .filter((e) => !e.data.draft)
    .toSorted((a, b) => b.data.date.localeCompare(a.data.date))
    .map((entry) => ({
      slug: entry.id.replace(/\.(md|mdx)$/, ""),
      title: entry.data.title,
      date: entry.data.date,
      pinned: entry.data.pinned ?? false,
      body: entry.body ?? "",
    }));

  return { blogs, announcements };
}
