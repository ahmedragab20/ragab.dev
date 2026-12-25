import type { CSSProperties, ReactNode } from "react";
import type { PageLink } from "./PageChrome";
import { SlipsNote } from "./Slips";

export type KeyTone = "white" | "red" | "orange" | "green" | "violet" | "pink" | "blue" | "coal";

export type LetterKey = PageLink & { letter: string; tone: KeyTone };

export type KeyboardProps = {
  /** The letters that do something. Each links to its panel on the Screen. */
  letters: LetterKey[];
  /** Printed on the space bar. */
  name: string;
  /** Makes Return a link. Without it, Return is a plain key. */
  enter?: PageLink;
};

/** Drawn, because fonts don't agree on these signs and some phones lack them. */
const SIGNS = {
  delete: "M8 5h13v14H8l-6-7zM11.5 9l6 6M17.5 9l-6 6",
  enter: "M20 5v8H5M9 8l-5 5 5 5",
  option: "M3 6h5l8 12h5M14 6h7",
  control: "M6 14l6-7 6 7",
  command:
    "M9 9h6v6H9zM9 9H6.5A2.5 2.5 0 1 1 9 6.5zM15 9V6.5A2.5 2.5 0 1 1 17.5 9zM15 15h2.5a2.5 2.5 0 1 1-2.5 2.5zM9 15v2.5A2.5 2.5 0 1 1 6.5 15z",
  left: "M20 12H4M10 6l-6 6 6 6",
  right: "M4 12h16M14 6l6 6-6 6",
  up: "M12 20V4M6 10l6-6 6 6",
  down: "M12 4v16M6 14l6 6 6-6",
};

function Sign({ name }: { name: keyof typeof SIGNS }) {
  return (
    <svg className="ragab-key__sign" viewBox="0 0 24 24" aria-hidden="true">
      <path d={SIGNS[name]} />
    </svg>
  );
}

/** How many of the 58 columns a key takes. A letter is 4, which is the default. */
const width = (span: number) => ({ "--span": span }) as CSSProperties;

/** A key that's only there because keyboards have it. */
function Plain({
  span = 4,
  mod,
  children,
}: {
  span?: number;
  mod?: "l" | "r";
  children: ReactNode;
}) {
  return (
    <span className="ragab-key" data-mod={mod} style={width(span)} aria-hidden="true">
      <span className="ragab-key__cap">{children}</span>
    </span>
  );
}

function OptionKey({ second }: { second?: boolean }) {
  return (
    <button
      type="button"
      className="ragab-key ragab-key--live ragab-key--option"
      data-tone="white"
      data-talk-key=""
      data-second={second ? "" : undefined}
      aria-label="Option: hold me to try sawt"
    >
      <span className="ragab-key__cap">
        <Sign name="option" />
        <span className="ragab-key__label">hold me</span>
      </span>
    </button>
  );
}

/**
 * A Mac keyboard where the coloured keys work, on the page and on the reader's own
 * keyboard. Needs `bindKeyboard` and `bindSlips` on an ancestor.
 */
export function Keyboard({ letters, name, enter }: KeyboardProps) {
  const live = new Map(letters.map((key) => [key.letter, key]));
  const row = (chars: string) =>
    Array.from(chars, (char) => {
      const key = live.get(char);
      if (!key) return <Plain key={char}>{char.toUpperCase()}</Plain>;
      return (
        <a
          key={char}
          className="ragab-key ragab-key--live"
          href={key.href}
          data-press={char}
          data-tone={key.tone}
        >
          <span className="ragab-key__cap">
            <b>{char.toUpperCase()}</b>
            <span className="ragab-key__label">{key.label}</span>
          </span>
        </a>
      );
    });

  return (
    <div className="ragab-keyboard" role="group" aria-label="Keyboard">
      <div className="ragab-keyboard__keys" data-enter={enter ? "" : undefined}>
        {row("`1234567890-=")}
        <button
          type="button"
          className="ragab-key ragab-key--live ragab-key--delete"
          data-tone="pink"
          data-slips-toggle=""
          style={width(6)}
        >
          <span className="ragab-key__cap">
            <Sign name="delete" />
            <span className="ragab-key__label">
              <span className="ragab-page__sr">Delete: </span>
              <SlipsNote before="slips out" after="slips back" />
            </span>
          </span>
        </button>

        <Plain span={6} mod="l">
          tab
        </Plain>
        {row("qwertyuiop[]\\")}

        <Plain span={7} mod="l">
          caps lock
        </Plain>
        {row("asdfghjkl;'")}
        {enter ? (
          <a
            className="ragab-key ragab-key--live ragab-key--enter"
            href={enter.href}
            data-enter-key=""
            data-tone="red"
            style={width(7)}
          >
            <span className="ragab-key__cap">
              <Sign name="enter" />
              <span className="ragab-key__label">{enter.label}</span>
            </span>
          </a>
        ) : (
          <Plain span={7} mod="r">
            return
          </Plain>
        )}

        <Plain span={9} mod="l">
          shift
        </Plain>
        {row("zxcvbnm,./")}
        <Plain span={9} mod="r">
          shift
        </Plain>

        <Plain mod="l">fn</Plain>
        <Plain mod="l">
          <Sign name="control" />
        </Plain>
        <OptionKey />
        <Plain span={5} mod="r">
          <Sign name="command" />
        </Plain>
        <span className="ragab-key ragab-key--space" style={width(20)} aria-hidden="true">
          <span className="ragab-key__cap">{name}</span>
        </span>
        <Plain span={5} mod="l">
          <Sign name="command" />
        </Plain>
        <OptionKey second />
        <Plain>
          <Sign name="left" />
        </Plain>
        <span className="ragab-key__pair">
          <Plain>
            <Sign name="up" />
          </Plain>
          <Plain>
            <Sign name="down" />
          </Plain>
        </span>
        <Plain>
          <Sign name="right" />
        </Plain>
      </div>
    </div>
  );
}
