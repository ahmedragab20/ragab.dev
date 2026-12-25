import { toggleSlips } from "./bind-slips";

const WORD_MS = 230;

const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.isContentEditable || target.matches("input, textarea, select"));
const onOption = (target: EventTarget | null) =>
  target instanceof Element && target.closest("[data-talk-key]") !== null;
const isPress = (event: KeyboardEvent) => event.key === " " || event.key === "Enter";

/** No long-press menu, and no stray tap if the page moved under the finger. */
const prevent = (event: Event) => event.preventDefault();

/**
 * Runs the home page's keyboard, from its own keys and from the reader's.
 *
 * - a letter with a panel shows that panel
 * - Delete takes the slips out, or puts them back
 * - Return follows its link, when it has one
 * - holding Option says a sentence word by word; letting go shows what sawt types
 *
 * Everything on the screen is already in the HTML. This only sets attributes.
 */
export function bindKeyboard(root: HTMLElement): () => void {
  const found = root.querySelector<HTMLElement>("[data-screen]");
  if (!found) return () => {};
  const screen = found;
  const doc = root.ownerDocument;
  const win = doc.defaultView ?? window;

  const panels = [...screen.querySelectorAll<HTMLElement>("[data-panel]")];
  const letters = [...root.querySelectorAll<HTMLElement>("[data-press]")];
  const options = [...root.querySelectorAll<HTMLElement>("[data-talk-key]")];
  const enter = root.querySelector<HTMLElement>("[data-enter-key]");
  const words = [...screen.querySelectorAll<HTMLElement>("[data-word]")];

  let on = panels.find((panel) => "on" in panel.dataset)?.dataset.panel;
  let talk: "said" | "typed" | "short" | undefined;
  let held = false;
  let said = 0;
  let timer: ReturnType<typeof setInterval> | undefined;

  const has = (letter: string) => panels.some((panel) => panel.dataset.panel === letter);

  function paint() {
    for (const panel of panels) panel.toggleAttribute("data-on", panel.dataset.panel === on);
    for (const key of letters) {
      if (!talk && key.dataset.press === on) key.setAttribute("aria-current", "true");
      else key.removeAttribute("aria-current");
    }
    for (const key of options) key.toggleAttribute("data-down", held);
    words.forEach((word, i) => word.toggleAttribute("data-said", i < said));
    if (talk) screen.dataset.talk = talk;
    else delete screen.dataset.talk;
    // Wait for the whole sentence before a screen reader reads it out
    screen.setAttribute("aria-busy", String(held));
  }

  function reveal() {
    screen.scrollIntoView({ block: "nearest" });
  }

  function stop() {
    clearInterval(timer);
    held = false;
  }

  function show(letter: string) {
    stop();
    talk = undefined;
    on = letter;
    paint();
    reveal();
  }

  /** `alone` finishes by itself, for a click that can't be held. */
  function start(alone = false) {
    if (held) return;
    clearInterval(timer);
    held = true;
    talk = "said";
    said = 1;
    paint();
    reveal();
    timer = setInterval(() => {
      if (said < words.length) said += 1;
      else if (alone) return finish();
      paint();
    }, WORD_MS);
  }

  function finish() {
    if (!held) return;
    stop();
    talk = said >= words.length ? "typed" : "short";
    paint();
  }

  /** Option turned out to be part of something else, such as a shortcut. */
  function cancel() {
    if (!held) return;
    stop();
    talk = undefined;
    paint();
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.defaultPrevented || isTyping(event.target)) return;
    const { key, code } = event;
    const alone = !event.ctrlKey && !event.metaKey && !event.shiftKey;

    if ((key === "Alt" && alone) || (isPress(event) && onOption(event.target))) {
      event.preventDefault();
      if (!event.repeat) start();
      return;
    }
    if (held) {
      cancel();
      return;
    }
    if (!alone || event.altKey || event.repeat) return;

    if (key === "Backspace" || key === "Delete") {
      event.preventDefault();
      toggleSlips(root);
      return;
    }
    // Only when nothing has focus, or it would hijack the link that does
    if (key === "Enter" && doc.activeElement === doc.body) {
      enter?.click();
      return;
    }
    // On an Arabic layout the S key types س, so fall back to where the key sits
    const letter = /^[a-z]$/i.test(key)
      ? key.toLowerCase()
      : code.replace(/^Key/, "").toLowerCase();
    if (has(letter)) show(letter);
  }

  function onKeyUp(event: KeyboardEvent) {
    const press = isPress(event) && onOption(event.target);
    if (event.key !== "Alt" && !press) return;
    if (held || press) event.preventDefault();
    finish();
  }

  function onClick(event: MouseEvent) {
    if (!(event.target instanceof Element)) return;
    // A click with no pointer behind it: screen readers and switch controls
    if (onOption(event.target)) {
      if (event.detail === 0) start(true);
      return;
    }
    const letter = event.target.closest<HTMLElement>("[data-press]")?.dataset.press;
    if (!letter || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    show(letter);
  }

  function onPointerDown(event: PointerEvent) {
    if (event.button !== 0) return;
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
    start();
  }

  function onHash() {
    const panel = panels.find((item) => `#${item.id}` === win.location.hash);
    if (panel?.dataset.panel) show(panel.dataset.panel);
  }

  doc.addEventListener("keydown", onKeyDown);
  doc.addEventListener("keyup", onKeyUp);
  root.addEventListener("click", onClick);
  win.addEventListener("blur", cancel);
  win.addEventListener("hashchange", onHash);
  for (const key of options) {
    key.addEventListener("pointerdown", onPointerDown);
    key.addEventListener("lostpointercapture", finish);
    key.addEventListener("contextmenu", prevent);
    key.addEventListener("touchstart", prevent, { passive: false });
  }

  screen.dataset.live = "";
  paint();
  onHash();

  return () => {
    stop();
    doc.removeEventListener("keydown", onKeyDown);
    doc.removeEventListener("keyup", onKeyUp);
    root.removeEventListener("click", onClick);
    win.removeEventListener("blur", cancel);
    win.removeEventListener("hashchange", onHash);
    for (const key of options) {
      key.removeEventListener("pointerdown", onPointerDown);
      key.removeEventListener("lostpointercapture", finish);
      key.removeEventListener("contextmenu", prevent);
      key.removeEventListener("touchstart", prevent);
    }
  };
}
