import { createTranslator } from 'next-intl';

import type { LegalParagraph } from '@/components/LegalDocument';
import {
  ABOUT_SECTIONS,
  buildAboutSections,
  buildArchivedTermsDates,
  buildArchivedTermsSections,
  buildLegalNoticeSections,
  buildLegalPointer,
  buildPrivacySections,
  buildReleaseNotices,
  buildTermsSections,
  buildTermsVersions,
  formatDocumentDate,
  isArchivedTermsVersion,
  LEGAL_NOTICE_SECTIONS,
  PRIVACY_SECTIONS,
  TERMS_SECTIONS,
} from '@/components/MoiPresident';
import type { Translator } from '@/components/MoiPresident/MoiPresident.utils';

import enLegal from '../../../messages/en/moi-president-legal.json';
import frLegal from '../../../messages/fr/moi-president-legal.json';
import { RELEASES } from '../../moi-president-fixtures';

// Untyped, as the pages get them from the server: the keys are built at runtime.
const legal = (locale: 'fr' | 'en') =>
  createTranslator({
    locale,
    messages: locale === 'fr' ? frLegal : enLegal,
    namespace: 'moiPresidentLegal',
  }) as unknown as Translator;
const textOf = (paragraph: LegalParagraph | undefined) =>
  typeof paragraph === 'string' ? paragraph : paragraph && 'text' in paragraph ? paragraph.text : '';

describe('about sections', () => {
  it("follows the app's « À propos du jeu », without its costings", () => {
    const sections = buildAboutSections(legal('fr'));

    expect(sections.map(({ id }) => id)).toEqual([...ABOUT_SECTIONS]);
    expect(sections.map(({ title }) => title)).toEqual([
      'Le jeu',
      'Les chiffres',
      'Notice de la simulation',
      'Les partis pris du modèle',
      'Les sources et leurs dates',
      'Crédits et licences',
    ]);
    expect(sections[0]?.body[0]).toEqual({
      lead: 'Jeu de simulation politique.',
      text: expect.stringMatching(/^Moi Président est une œuvre de fiction/),
    });
  });

  it("copies the app's notice of the simulation, with the figures the app shows", () => {
    const notice = buildAboutSections(legal('fr')).find(({ id }) => id === 'notice');

    expect(notice?.body).toHaveLength(7);
    expect(textOf(notice?.body[1])).toMatch(/à partir de 23 sondages d'intentions de vote/);
    expect(textOf(notice?.body[2])).toMatch(/n'entre pas dans le champ de cette loi/);
    expect(textOf(notice?.body[4])).toMatch(/«\u00a0Les partis pris du modèle\u00a0»/);
    expect(textOf(notice?.body[5])).toMatch(/«\u00a0Liste officielle\u00a0»/);
    expect(textOf(notice?.body[6])).toBe('Les données sont figées dans la version 1.1.0 du jeu.');
    expect(notice?.links).toEqual([
      { label: 'commission-des-sondages.fr', href: 'https://www.commission-des-sondages.fr' },
    ]);
  });

  it("copies the app's « Les partis pris du modèle », each asymmetry with its sources (Mitchnsun/moi-president#692)", () => {
    const model = buildAboutSections(legal('fr')).find(({ id }) => id === 'model');

    const leadOf = (paragraph: LegalParagraph) =>
      typeof paragraph !== 'string' && 'lead' in paragraph ? paragraph.lead : undefined;
    expect(model?.body.map(leadOf)).toEqual([
      'Des asymétries assumées.',
      'Les médias.',
      'La probité.',
      'Le front républicain.',
      'Le regard de Paris.',
    ]);
    expect(model?.links).toHaveLength(12);
    expect(model?.links?.every(({ href }) => href.startsWith('https://'))).toBe(true);
  });

  it("points to the app's own page for the full list of licences", () => {
    const credits = buildAboutSections(legal('fr')).find(({ id }) => id === 'credits');

    expect(textOf(credits?.body.at(-1))).toMatch(/La liste complète est dans «\u00a0Licences\u00a0»/);
  });
});

describe('legal notice sections', () => {
  it('holds art. 1-1 of the LCEN, as the app does: publisher, director, hosts, distribution, right of reply', () => {
    const sections = buildLegalNoticeSections(legal('fr'));

    expect(sections.map(({ id }) => id)).toEqual([...LEGAL_NOTICE_SECTIONS]);
    expect(sections.map(({ title }) => title)).toEqual([
      'Éditeur',
      'Direction de la publication',
      'Hébergeurs',
      'Distribution',
      'Droit de réponse et signalement',
    ]);
    expect(textOf(sections[2]?.body[0])).toMatch(/^Vercel Inc\., 440 N Barranca Avenue #4133, Covina/);
    expect(sections.at(-1)?.links).toEqual([
      { label: 'Écrire à support@gocosmic.dev', href: 'mailto:support@gocosmic.dev' },
    ]);
  });
});

describe('terms sections', () => {
  it('numbers the fourteen articles after the preamble, which states the version in force', () => {
    const sections = buildTermsSections(legal('fr'), { version: 2, date: '4 décembre 2026' });

    expect(sections.map(({ id }) => id)).toEqual([...TERMS_SECTIONS]);
    expect(sections[0]?.title).toBe('Préambule');
    expect(sections[1]?.title).toBe('1. Objet et nature du jeu');
    expect(sections[5]?.title).toBe('5. Achats intégrés');
    expect(sections.at(-1)?.title).toBe('14. Contrat de licence des magasins');
    expect(textOf(sections[0]?.body[0])).toMatch(/version 2, en vigueur depuis le 4 décembre 2026\.$/);
    expect(sections.at(-1)?.links?.map(({ href }) => href)).toEqual([
      'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/',
    ]);
  });
});

describe('privacy sections', () => {
  it("follows the app's policy, with GitHub's statement and the authorities", () => {
    const sections = buildPrivacySections(legal('en'));

    expect(sections.map(({ id }) => id)).toEqual([...PRIVACY_SECTIONS]);
    expect(sections[0]?.title).toBe('In short');
    expect(sections.find(({ id }) => id === 'kit')?.links?.map(({ href }) => href)).toEqual([
      'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement',
    ]);
    expect(sections.at(-1)?.links?.map(({ href }) => href)).toEqual([
      'mailto:support@gocosmic.dev',
      'https://www.edoeb.admin.ch',
      'https://www.cnil.fr',
    ]);
  });
});

describe('legal pointer and dates', () => {
  it("points to the game's other legal pages, in the app's order", () => {
    expect(buildLegalPointer(legal('fr'), 'privacy')).toEqual({
      prefix: 'Les autres documents de Moi Président\u00a0:',
      links: [
        { label: 'Mentions légales', href: '/apps/moi-president/legal-notice' },
        { label: "Conditions générales d'utilisation", href: '/apps/moi-president/terms' },
        { label: 'À propos du jeu', href: '/apps/moi-president/about' },
      ],
    });
  });

  it('lists every version of the terms, the one in force first and said so, and links the frozen ones', () => {
    const { current, section, archived } = buildTermsVersions(legal('en'), 'en', [
      { version: 3, effective: '2027-03-01' },
      { version: 2, effective: '2026-12-04' },
      { version: 1, effective: '2026-11-25' },
    ]);

    expect(current).toEqual({ version: 3, date: '1 March 2027' });
    expect(section.body).toEqual([
      'Version 3, in force since 1 March 2027 (version in force)',
      'Version 2, in force since 4 December 2026',
      'Version 1, in force since 25 November 2026',
    ]);
    // Every version but the one in force links its frozen page
    expect(archived).toEqual([
      { label: 'Read version 2', href: '/apps/moi-president/terms/v2' },
      { label: 'Read version 1', href: '/apps/moi-president/terms/v1' },
    ]);
  });

  it('frames a frozen version between the day it applied and the day the next one replaced it', () => {
    expect(buildArchivedTermsDates(1, 'fr')).toEqual({
      version: 1,
      date: '25 novembre 2026',
      replacedOn: '4 décembre 2026',
      replacedBy: 2,
    });
    expect(() => buildArchivedTermsDates(1, 'fr', [{ version: 1, effective: '2026-11-25' }])).toThrow();
    expect(buildArchivedTermsDates(2, 'fr')).toEqual({
      version: 2,
      date: '4 décembre 2026',
      replacedOn: '17 décembre 2026',
      replacedBy: 3,
    });
    expect(isArchivedTermsVersion(1)).toBe(true);
    expect(isArchivedTermsVersion(2)).toBe(true);
    expect(isArchivedTermsVersion(3)).toBe(false);
  });

  it('keeps the text of version 1 word for word, its thirteen articles numbered as they were', () => {
    const sections = buildArchivedTermsSections(legal('fr'), 1, { version: 1, date: '25 novembre 2026' });

    expect(sections).toHaveLength(14);
    expect(sections.at(-1)?.title).toBe('13. Contrat de licence des magasins');
    expect(sections.map(({ id }) => id)).not.toContain('purchases');
    expect(textOf(sections.find(({ id }) => id === 'access')?.body[0])).toBe(
      "Le jeu est gratuit et s'utilise sans compte."
    );
    expect(textOf(sections[0]?.body[0])).toMatch(/version 1, en vigueur depuis le 25 novembre 2026\.$/);
  });

  it('dates a document as the app does', () => {
    expect(formatDocumentDate(legal('en'), 'privacy', '2026-11-25', 'en')).toBe('Updated on 25 November 2026');
  });
});

describe('release notices', () => {
  it('dates each published version and lists the mentions of the polls it starts from', () => {
    const [latest, first] = buildReleaseNotices(legal('fr'), 'fr', RELEASES);

    expect(latest).toMatchObject({
      id: 'version-1.1.0',
      heading: 'Version 1.1.0, publiée le 2 mars 2027',
      frozen: 'Données figées dans la version 1.1.0 du jeu.',
      pollsLabel: "Sondages d'origine",
    });
    expect(latest?.polls[0]?.rows).toEqual([
      { label: 'Institut', value: 'Institut A' },
      { label: 'Commanditaire', value: 'Journal B, Radio C' },
      { label: 'Dates du terrain', value: 'du 12 janvier 2027 au 14 janvier 2027' },
      { label: 'Personnes interrogées', value: '1 000 inscrits, sur 1 100 personnes', lang: 'fr' },
      { label: 'Question posée', value: RELEASES[0]?.polls[0]?.question, lang: 'fr' },
      { label: "Marges d'erreur", value: 'Entre 1,4 et 3,1 points', lang: 'fr' },
    ]);
    expect(first).toMatchObject({ heading: 'Version 1.0.0, publiée le 10 février 2027', polls: [] });
  });

  it('shows the versions published on the App Store, the latest first', () => {
    const notices = buildReleaseNotices(legal('en'), 'en');

    expect(notices.map(({ id }) => id)).toEqual(['version-0.4.0', 'version-0.3.2', 'version-0.3.1', 'version-0.3.0']);
    expect(notices[0]?.heading).toBe('Version 0.4.0, published on 19 December 2026');
    expect(notices[0]?.polls).toHaveLength(8);
  });
});
