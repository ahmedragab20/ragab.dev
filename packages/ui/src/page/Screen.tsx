import type { ReactNode } from "react";
import type { PageLink } from "./PageChrome";
import { ScreenArt, type ScreenArtName } from "./ScreenArt";
import type { KeyTone } from "./Keyboard";

export type ScreenProps = { children: ReactNode };

/**
 * The screen above the keyboard. Every panel is in the HTML and one shows at a
 * time. `bindKeyboard` picks it; with no script, the keys are links to the panels.
 */
export function Screen({ children }: ScreenProps) {
  return (
    <div className="ragab-screen" data-screen="" aria-live="polite">
      {children}
    </div>
  );
}

export type ScreenPanelProps = {
  /** Where the key links to. Old links such as /#sawt still open the right panel. */
  id: string;
  /** The key that shows it. */
  letter: string;
  tone: KeyTone;
  title: string;
  links: PageLink[];
  art?: ScreenArtName;
  /** The one showing when the page loads. */
  first?: boolean;
  children: ReactNode;
};

export function ScreenPanel({
  id,
  letter,
  tone,
  title,
  links,
  art,
  first,
  children,
}: ScreenPanelProps) {
  return (
    <section
      id={id}
      className="ragab-panel"
      data-panel={letter}
      data-tone={tone}
      data-on={first ? "" : undefined}
    >
      <div className="ragab-panel__text">
        <h2 className="ragab-panel__title">{title}</h2>
        <p>{children}</p>
        <p className="ragab-panel__links">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </p>
      </div>
      {art ? <ScreenArt name={art} /> : null}
    </section>
  );
}

export type TalkPanelProps = {
  /** What gets said, one word at a time while Option is held. */
  said: string;
  /** What sawt types for it. */
  typed: string;
  notes: { said: string; typed: string; short: string };
};

const BARS = [30, 62, 44, 90, 70, 100, 58, 82, 36, 66, 28];

/** Holding Option: a sentence said, and what sawt types once it's let go. */
export function TalkPanel({ said, typed, notes }: TalkPanelProps) {
  return (
    <section className="ragab-panel ragab-talk" data-talk-panel="">
      <div className="ragab-panel__text">
        <h2 className="ragab-talk__line">
          <span data-when="said">
            {said.split(" ").map((word, i) => (
              <span key={i} data-word="">
                {word}{" "}
              </span>
            ))}
          </span>
          <span data-when="typed">{typed}</span>
          <span data-when="short">Too quick.</span>
        </h2>
        <p className="ragab-talk__note">
          <span data-when="said">{notes.said}</span>
          <span data-when="typed">{notes.typed}</span>
          <span data-when="short">{notes.short}</span>
        </p>
      </div>
      <div className="ragab-talk__wave" aria-hidden="true">
        {BARS.map((height, i) => (
          <i
            key={i}
            style={{ height: `${height}%`, animationDelay: `-${((i * 0.23) % 0.7).toFixed(2)}s` }}
          />
        ))}
      </div>
    </section>
  );
}
