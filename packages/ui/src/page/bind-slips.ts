/**
 * Slips are the struck-through words on the page. The state is one attribute on
 * `root` (data-slips="out" hides them) and CSS does the rest, so the static page
 * needs no React to run the button.
 */
export function toggleSlips(root: HTMLElement): void {
  root.dataset.slips = root.dataset.slips === "out" ? "in" : "out";
}

/** Runs any `data-slips-toggle` button inside `root`. */
export function bindSlips(root: HTMLElement): () => void {
  const onClick = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element) || !target.closest("[data-slips-toggle]")) return;
    toggleSlips(root);
  };
  root.addEventListener("click", onClick);
  return () => root.removeEventListener("click", onClick);
}
