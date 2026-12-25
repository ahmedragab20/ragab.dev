export type FocusElOptions = {
  preventScroll?: boolean;
};

/** Focus an element; set tabindex=-1 when it is not already focusable via tabindex. */
export function focusEl(el: HTMLElement | null | undefined, opts?: FocusElOptions): void {
  if (!el) return;
  if (!el.hasAttribute("tabindex")) {
    el.setAttribute("tabindex", "-1");
  }
  el.focus({ preventScroll: opts?.preventScroll ?? true });
}
