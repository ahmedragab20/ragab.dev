import type { ReactNode } from "react";

export type SlipProps = { children: ReactNode };

/** Words said by mistake. Struck through until the reader takes the slips out. */
export function Slip({ children }: SlipProps) {
  return <s className="ragab-slip">{children}</s>;
}

export type SlipsToggleProps = {
  /** Shown while the slips are on the page. */
  noteIn: string;
  labelIn: string;
  /** Shown once they've been taken out. */
  noteOut: string;
  labelOut: string;
};

/** The button that takes every Slip out. Needs `bindSlips` on an ancestor. */
export function SlipsToggle({ noteIn, labelIn, noteOut, labelOut }: SlipsToggleProps) {
  return (
    <div className="ragab-slips">
      <p className="ragab-slips__note" role="status">
        <span className="ragab-slips__in">{noteIn}</span>
        <span className="ragab-slips__out">{noteOut}</span>
      </p>
      <button type="button" className="ragab-slips__btn" data-slips-toggle="">
        <span className="ragab-slips__in">{labelIn}</span>
        <span className="ragab-slips__out">{labelOut}</span>
      </button>
    </div>
  );
}
