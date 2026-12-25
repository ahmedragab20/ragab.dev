/** The sawt mark (the letter Sad, never with a dot above it) and its Arabic line. */
export function SawtMark() {
  return (
    <figure className="ragab-sawt-mark">
      <svg
        viewBox="0 18 120 96"
        role="img"
        aria-label="The sawt mark, the Arabic letter Sad"
        fill="none"
        stroke="currentColor"
        strokeWidth="13"
        strokeLinejoin="round"
      >
        <path d="M 62 45 A 15 15 0 0 1 77 30 H 95 A 15 15 0 0 1 110 45 A 15 15 0 0 1 95 60 H 62 Z" />
        <path d="M 62 60 V 66 A 36 36 0 0 1 26 102 A 17 17 0 0 1 9 85 V 68" strokeLinecap="round" />
      </svg>
      <figcaption lang="ar" dir="rtl">
        صوتك،
        <br />
        مكتوب.
      </figcaption>
    </figure>
  );
}
