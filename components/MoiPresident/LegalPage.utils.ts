import { formatReleaseDate } from '@/components/CaseStudy/CaseStudy.utils';
import type { LegalSection } from '@/components/LegalDocument';
import {
  type ArchivedTermsVersion,
  MOI_PRESIDENT_ARCHIVED_TERMS,
  MOI_PRESIDENT_TERMS_VERSIONS,
  type TermsVersion,
} from '@/data/moi-president';
import type { RouteKey } from '@/i18n/routing';

import type { MoiPresidentLegalPage, MoiPresidentLegalRoute } from './MoiPresident.types';
import { LEGAL_PAGES, type Translator } from './MoiPresident.utils';

/** A legal page's closing note: a sentence, then the game's other legal pages. */
export interface LegalPointer {
  prefix: string;
  links: { label: string; href: MoiPresidentLegalRoute }[];
}

/** The links of a legal page's closing note: the game's other legal pages, in the app's order. */
export function buildLegalPointer(t: Translator, current: MoiPresidentLegalPage): LegalPointer {
  return {
    prefix: t('documents'),
    links: LEGAL_PAGES.filter(({ page }) => page !== current).map(({ page, route }) => ({
      label: t(`${page}.title`),
      href: route,
    })),
  };
}

/** The date line of a page, as the app writes it: « Mise à jour le 25 novembre 2026 ». */
export function formatDocumentDate(t: Translator, page: MoiPresidentLegalPage, iso: string, locale: string): string {
  return t(`${page}.version`, { date: formatReleaseDate(iso, locale) });
}

/** A link to the frozen page of a version no longer in force. */
export interface ArchivedTermsLink {
  label: string;
  href: RouteKey;
}

/**
 * The terms in force, the section listing every version, the one in force first and said so, and a link to the
 * frozen text of each previous one (art. 10 of the terms: the previous versions stay readable).
 */
export function buildTermsVersions(
  t: Translator,
  locale: string,
  versions: readonly [TermsVersion, ...TermsVersion[]] = MOI_PRESIDENT_TERMS_VERSIONS
): { current: { version: number; date: string }; section: LegalSection; archived: ArchivedTermsLink[] } {
  const dated = versions.map(({ version, effective }) => ({ version, date: formatReleaseDate(effective, locale) }));
  return {
    current: dated[0] as { version: number; date: string },
    archived: versions
      .slice(1)
      .flatMap(({ version }) =>
        isArchivedTermsVersion(version)
          ? [{ label: t('terms.versions.read', { version }), href: MOI_PRESIDENT_ARCHIVED_TERMS[version].route }]
          : []
      ),
    section: {
      id: 'versions',
      title: t('terms.versions.title'),
      body: dated.map((version, index) =>
        index === 0
          ? `${t('terms.versions.item', version)} (${t('terms.versions.current')})`
          : t('terms.versions.item', version)
      ),
    },
  };
}

/** Whether a version no longer in force has its frozen page. */
export function isArchivedTermsVersion(version: number): version is ArchivedTermsVersion {
  return Object.hasOwn(MOI_PRESIDENT_ARCHIVED_TERMS, version);
}

/**
 * What the frozen page of a previous version states: its own version and the day it applied from (its preamble),
 * the day the next version replaced it, and that next version.
 */
export function buildArchivedTermsDates(
  version: ArchivedTermsVersion,
  locale: string,
  versions: readonly TermsVersion[] = MOI_PRESIDENT_TERMS_VERSIONS
): { version: number; date: string; replacedOn: string; replacedBy: number } {
  const index = versions.findIndex((entry) => entry.version === version);
  const own = versions[index];
  const next = versions[index - 1];
  if (!own || !next) throw new Error(`Terms version ${version} is not a previous version`);
  return {
    version,
    date: formatReleaseDate(own.effective, locale),
    replacedOn: formatReleaseDate(next.effective, locale),
    replacedBy: next.version,
  };
}
