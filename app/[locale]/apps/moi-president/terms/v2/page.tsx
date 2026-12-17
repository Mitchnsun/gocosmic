import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { LegalDocument } from '@/components/LegalDocument';
import {
  ArchivedTermsNotice,
  buildArchivedTermsDates,
  buildArchivedTermsSections,
  buildLegalPointer,
  LegalPagePointer,
} from '@/components/MoiPresident';
import { assertRouteLocale, buildPageMetadata } from '@/lib/seo';

const ROUTE = '/apps/moi-president/terms/v2';
const VERSION = 2;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  assertRouteLocale(locale, ROUTE);
  const t = await getTranslations({ locale, namespace: 'moiPresidentLegal' });

  return buildPageMetadata({
    locale,
    routeKey: ROUTE,
    title: t('termsArchive.meta.title', { version: VERSION }),
    description: t('termsArchive.meta.description', { version: VERSION }),
    // Legal pages stay reachable but out of search results and the sitemap.
    robots: { index: false, follow: true },
  });
}

/**
 * Version 2 of Moi Président's terms of use, no longer in force since version 3, which calls the game a political
 * simulation rather than a satire: its text frozen word for word, as art. 10 of the terms promises, under a notice that
 * points to the version in force.
 */
export default async function MoiPresidentTermsV2Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  assertRouteLocale(locale, ROUTE);
  setRequestLocale(locale);
  const t = await getTranslations('moiPresidentLegal');
  const { version, date, replacedOn, replacedBy } = buildArchivedTermsDates(VERSION, locale);

  return (
    <LegalDocument
      eyebrow={t('eyebrow')}
      title={t('terms.title')}
      updated={t('termsArchive.version', { version, from: date, to: replacedOn })}
      banner={
        <ArchivedTermsNotice
          text={t('termsArchive.notice', { current: replacedBy, date: replacedOn })}
          currentLabel={t('termsArchive.current')}
        />
      }
      sections={buildArchivedTermsSections(t, VERSION, { version, date })}>
      <LegalPagePointer {...buildLegalPointer(t, 'terms')} />
    </LegalDocument>
  );
}
