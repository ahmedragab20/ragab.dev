export type PostListItem = {
  href: string;
  title: string;
  /** YYYY-MM-DD */
  date: string;
  excerpt?: string;
};

export type PostListProps = { posts: PostListItem[] };

/** `2026-12-25` → `25 December 2026`. Anything unparseable is shown as written. */
export function formatPostDate(date: string): string {
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return date;
  return parsed.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function PostList({ posts }: PostListProps) {
  return (
    <ul className="ragab-posts">
      {posts.map((post) => (
        <li key={post.href}>
          <a href={post.href}>{post.title}</a>
          {post.excerpt ? <p>{post.excerpt}</p> : null}
          <p>
            <time dateTime={post.date}>{formatPostDate(post.date)}</time>
          </p>
        </li>
      ))}
    </ul>
  );
}
