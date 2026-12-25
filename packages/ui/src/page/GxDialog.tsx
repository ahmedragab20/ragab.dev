export type GxDialogProps = {
  title: string;
  body: string;
  cancel: string;
  confirm: string;
  lang?: "en" | "ar";
};

/** A picture of a gx-ui dialog, not a working one. Wrap it in something aria-hidden. */
export function GxDialog({ title, body, cancel, confirm, lang = "en" }: GxDialogProps) {
  return (
    <div className="ragab-gx-dialog" lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}>
      <span className="ragab-gx-dialog__icon">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M10.3 4.3 2.7 17.5a2 2 0 0 0 1.7 3h15.2a2 2 0 0 0 1.7-3L13.7 4.3a2 2 0 0 0-3.4 0z" />
          <path d="M12 9.5v4" />
          <path d="M12 16.8v.1" />
        </svg>
      </span>
      <div className="ragab-gx-dialog__text">
        <span className="ragab-gx-dialog__title">{title}</span>
        <span className="ragab-gx-dialog__body">{body}</span>
      </div>
      <div className="ragab-gx-dialog__actions">
        <span className="ragab-gx-dialog__btn">{cancel}</span>
        <span className="ragab-gx-dialog__btn ragab-gx-dialog__btn--danger">{confirm}</span>
      </div>
    </div>
  );
}
