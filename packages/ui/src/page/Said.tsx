export type SaidProps = {
  said: string;
  /** What gets typed. Line breaks are kept. */
  typed: string;
  why?: string;
};

/** What was said, and what sawt types for it. */
export function Said({ said, typed, why }: SaidProps) {
  return (
    <div className="ragab-said">
      <p className="ragab-said__said">I say “{said}”</p>
      <p className="ragab-said__typed">{typed}</p>
      {why ? <p className="ragab-said__why">{why}</p> : null}
    </div>
  );
}
