export type FoundersLinkProps = { href: string };

/** The way out for founders who land here from an email. */
export function FoundersLink({ href }: FoundersLinkProps) {
  return (
    <a className="ragab-founders" href={href}>
      <span className="ragab-founders__why">
        Running a company? I also look after live products, so you can get on with the rest.
      </span>
      <span className="ragab-founders__go">My site for founders →</span>
    </a>
  );
}
