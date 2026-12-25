export const site = {
  name: "Ahmed Ragab",
  email: "ahmed@ragab.dev",
  title: "Ahmed Ragab, the senior engineer for your live product",
  description:
    "Your product is live and people depend on it. I fix what breaks, keep it safe, and build what comes next.",
} as const;

/** An email that is already started, and quotes the visitor's problem when they picked one. */
export function emailLink(quote?: string): string {
  const lines = ["Hi Ahmed,", quote, "Our product is at: "].filter(Boolean);
  const subject = encodeURIComponent("About our product");
  return `mailto:${site.email}?subject=${subject}&body=${encodeURIComponent(lines.join("\n\n"))}`;
}
