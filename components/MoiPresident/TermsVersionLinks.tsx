import { Link } from '@/i18n/navigation';

import type { ArchivedTermsLink } from './LegalPage.utils';

/** Under the list of the terms' versions, a link to the frozen text of each previous one. */
export function TermsVersionLinks({ links }: { links: readonly ArchivedTermsLink[] }) {
  if (links.length === 0) return null;
  return (
    <ul className="flex flex-col gap-2">
      {links.map(({ label, href }) => (
        <li key={href}>
          <Link
            href={href}
            className="text-fg hover:text-aerospace-ink focus-visible:ring-aerospace-ink inline-flex min-h-11 items-center rounded underline underline-offset-4 transition-colors focus-visible:ring-2 focus-visible:outline-none">
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
