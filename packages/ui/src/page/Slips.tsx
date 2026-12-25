import type { ReactNode } from "react";

export type SlipProps = { children: ReactNode };

/** Words said by mistake. Struck through until the reader takes the slips out. */
export function Slip({ children }: SlipProps) {
  return <s className="ragab-slip">{children}</s>;
}

export type SlipsNoteProps = {
  /** Shown while the slips are on the page. */
  before: ReactNode;
  /** Shown once they've been taken out. */
  after: ReactNode;
};

/** Words that change with the slips. Works inside a sentence. */
export function SlipsNote({ before, after }: SlipsNoteProps) {
  return (
    <>
      <span className="ragab-slips__in">{before}</span>
      <span className="ragab-slips__out">{after}</span>
    </>
  );
}
