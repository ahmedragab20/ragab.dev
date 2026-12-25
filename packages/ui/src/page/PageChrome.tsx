export type PageLink = { label: string; href: string };

export type PageHeaderProps = { links: PageLink[] };

export function PageHeader({ links }: PageHeaderProps) {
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
      </nav>
    </header>
  );
}

export type PageFooterProps = { title: string; links: PageLink[] };

export function PageFooter({ title, links }: PageFooterProps) {
  return (
    <footer className="ragab-page-footer" id="contact">
      <div className="ragab-page__wrap ragab-page-footer__inner">
        <h2 className="ragab-page-footer__title">{title}</h2>
        <div className="ragab-page-footer__links">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
