import { Link } from '@/i18n/navigation';

interface ArchivedTermsNoticeProps {
  /** « Cette version n'est plus en vigueur… ». */
  text: string;
  /** « Lire la version en vigueur ». */
  currentLabel: string;
}

/**
 * The top of the frozen page of terms no longer in force: they are not the ones in force, and a link to those. A
 * neutral frame, not the orange one of a correction.
 */
export function ArchivedTermsNotice({ text, currentLabel }: ArchivedTermsNoticeProps) {
  return (
    <aside aria-label={currentLabel} className="border-line-2 flex flex-col gap-3 rounded-2xl border p-5">
      <p className="text-fg leading-relaxed">{text}</p>
      <p>
        <Link
          href="/apps/moi-president/terms"
          className="text-fg hover:text-aerospace-ink underline underline-offset-4 transition-colors">
          {currentLabel}
        </Link>
      </p>
    </aside>
  );
}
