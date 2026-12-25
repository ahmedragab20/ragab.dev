import type { ReactNode } from "react";

export type PageLink = { label: string; href: string };

export type PageHeaderProps = {
  links: PageLink[];
  /** The filled button at the end, for the one link that has to be found. */
  action?: PageLink;
};

export function PageHeader({ links, action }: PageHeaderProps) {
  return (
    <header className="ragab-page__wrap ragab-page-header">
      <a className="ragab-page-header__home" href="/">
        ragab.dev
      </a>
      <nav className="ragab-page-header__nav" aria-label="Main">
        {links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
        {action ? (
          <a className="ragab-page-header__action" href={action.href}>
            {action.label}
          </a>
        ) : null}
      </nav>
    </header>
  );
}

export type PageFooterProps = { email: string; links: PageLink[]; children?: ReactNode };

export function PageFooter({ email, links, children }: PageFooterProps) {
  return (
    <footer className="ragab-page__wrap ragab-page-footer" id="contact">
      <div>
        <h2 className="ragab-big">
          <a href={`mailto:${email}`}>{email}</a>
        </h2>
        {children ? <p className="ragab-page-footer__note">{children}</p> : null}
      </div>
      <div className="ragab-page-footer__links">
        {links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </div>
    </footer>
  );
}
