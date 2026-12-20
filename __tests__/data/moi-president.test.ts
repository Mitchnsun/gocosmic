import { type AppRelease, getAppStoreUrl, MOI_PRESIDENT_LINKS, MOI_PRESIDENT_RELEASES } from '@/data/moi-president';
import { ROUTE_FALLBACK_LANGUAGES } from '@/i18n/routing';

import { RELEASES } from '../moi-president-fixtures';

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

/** The rules every published version must follow; checked on the real list and on the made-up one of the tests. */
function expectValidReleases(releases: readonly AppRelease[]) {
  const dates = releases.map(({ publishedOn }) => publishedOn);
  // The latest first, as the page shows them.
  expect(dates).toEqual([...dates].sort().reverse());
  expect(new Set(releases.map(({ version }) => version)).size).toBe(releases.length);

  for (const { version, publishedOn, polls } of releases) {
    expect(version).toMatch(/^\d+\.\d+\.\d+$/);
    expect(publishedOn).toMatch(ISO_DATE);
    for (const poll of polls) {
      // Every mention of the poll, copied from its own notice at the Commission.
      for (const value of [poll.institute, poll.sample, poll.question, poll.marginOfError])
        expect(value.trim()).not.toBe('');
      expect(poll.sponsors.length).toBeGreaterThan(0);
      expect(poll.fieldwork.from).toMatch(ISO_DATE);
      expect(poll.fieldwork.to >= poll.fieldwork.from).toBe(true);
      expect(poll.noticeUrl).toMatch(/^https:\/\/www\.commission-des-sondages\.fr\//);
    }
  }
}

describe("Moi Président's data", () => {
  it('lists the versions published on the App Store, each with the 8 polls of its data', () => {
    expect(MOI_PRESIDENT_RELEASES.map(({ version, publishedOn }) => [version, publishedOn])).toEqual([
      ['0.4.0', '2026-12-19'],
      ['0.3.2', '2026-12-11'],
      ['0.3.1', '2026-12-05'],
      ['0.3.0', '2026-12-04'],
    ]);
    for (const { polls } of MOI_PRESIDENT_RELEASES) expect(polls).toHaveLength(8);
  });

  it('keeps every published version complete, the latest first', () => {
    expectValidReleases(MOI_PRESIDENT_RELEASES);
    expectValidReleases(RELEASES);
  });

  it('links secure sites and the support address only', () => {
    for (const href of Object.values(MOI_PRESIDENT_LINKS)) expect(href).toMatch(/^(https:\/\/|mailto:)/);
  });

  it('publishes in English every page whose other languages fall back to it', () => {
    for (const languages of Object.values(ROUTE_FALLBACK_LANGUAGES)) expect(languages).toContain('en');
  });
});

describe("Moi Président's App Store page", () => {
  const page = 'app/moi-pr%C3%A9sident/id6834089674';

  it("opens the storefront of the page's language", () => {
    expect(getAppStoreUrl('fr')).toBe(`https://apps.apple.com/fr/${page}`);
    expect(getAppStoreUrl('it')).toBe(`https://apps.apple.com/it/${page}`);
    expect(getAppStoreUrl('de')).toBe(`https://apps.apple.com/de/${page}`);
    expect(getAppStoreUrl('es')).toBe(`https://apps.apple.com/es/${page}`);
    expect(getAppStoreUrl('en')).toBe(`https://apps.apple.com/us/${page}`);
  });

  it("opens the Swiss storefront for a Swiss locale, in the page's language", () => {
    expect(getAppStoreUrl('fr-CH')).toBe(`https://apps.apple.com/ch/${page}?l=fr`);
    expect(getAppStoreUrl('de-CH')).toBe(`https://apps.apple.com/ch/${page}?l=de`);
    expect(getAppStoreUrl('en-CH')).toBe(`https://apps.apple.com/ch/${page}?l=en`);
  });
});
