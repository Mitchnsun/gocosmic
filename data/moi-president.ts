/**
 * Moi Président, the studio's mobile game (Mitchnsun/moi-president): the data its pages read beside their
 * messages (gocosmic#176), and the files for AI agents too. The game's data is frozen in each version of the app,
 * so the notice of its simulation keeps one entry per version published in the stores, the latest first.
 */

import { getLanguage, isSwissLocale, type Language } from '@/i18n/locales';

/**
 * A poll the simulation starts from, with its mentions, each one copied from the poll's own notice at the Commission
 * des sondages, never guessed. The Commission found on 4/12/2026 that the game falls outside law no. 77-808
 * (Mitchnsun/moi-president#178): the list says where the figures come from, no filing rests on it.
 */
export interface SourcePoll {
  institute: string;
  /** Sponsors and buyers, as the poll's notice names them. */
  sponsors: readonly string[];
  /** Fieldwork dates, ISO (`2026-10-14`). */
  fieldwork: { from: string; to: string };
  /** Number of people interrogated, as the notice gives it (`1 553 inscrits, sur 1 701 personnes`). */
  sample: string;
  /** Full text of the question, in French, word for word from the notice. */
  question: string;
  /** The margins of error, as the notice gives them. */
  marginOfError: string;
  /** The poll's notice at the Commission des sondages. */
  noticeUrl: string;
}

/** A version of the app published in the stores, whose data is frozen. */
export interface AppRelease {
  /** Its number, `1.0.0`. */
  version: string;
  /** Day of its first publication in the stores, ISO. */
  publishedOn: string;
  /** The polls its data starts from. */
  polls: readonly SourcePoll[];
}

/**
 * The published versions, the latest first. None before the first store release (owner, 11/11/2026): the polls
 * of a version are listed with it, once their list has been checked against the engine's data.
 */
export const MOI_PRESIDENT_RELEASES: readonly AppRelease[] = [];

/** The sites the legal pages link to, as the app's legal notice does (`LEGAL_LINKS` in the app's `utils/legal.ts`). */
export const MOI_PRESIDENT_LINKS = {
  commission: 'https://www.commission-des-sondages.fr',
  cnil: 'https://www.cnil.fr',
  pfpdt: 'https://www.edoeb.admin.ch',
  email: 'mailto:support@gocosmic.dev',
  appleEula: 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/',
  githubPrivacy: 'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement',
  // The sources of « Les partis pris du modèle » (Mitchnsun/moi-president#692)
  senateMedia: 'https://www.senat.fr/rap/r21-593-1/r21-593-1.html',
  mediaAirtime: 'https://www.wiwi.uni-bonn.de/bgsepapers/boncrc/CRCTR224_2024_537.pdf',
  conseilEtatCnews:
    'https://conseil-etat.fr/actualites/pluralisme-et-independance-de-l-information-l-arcom-devra-se-prononcer-a-nouveau-sur-le-respect-par-cnews-de-ses-obligations',
  arcomCnews:
    'https://rsf.org/fr/contr%C3%B4le-du-pluralisme-en-france-une-d%C3%A9cision-sans-pr%C3%A9c%C3%A9dent-de-l-arcom-%C3%A0-l-encontre-de-cnews',
  ecologistsStatutes: 'https://lesecologistes.fr/document/2TLrNhG1CUsDXa42e7GfPw/statuts-les-ecologistes-1.pdf',
  confidenceLaw:
    'https://www.vie-publique.fr/loi/20774-moralisation-de-la-vie-publique-loi-retablissant-la-confiance-dans-lac',
  socialistEthics: 'https://parti-socialiste.fr/wp-content/uploads/2026/06/charte-ethique_2025.pdf',
  fillon2017:
    'https://www.publicsenat.fr/actualites/politique/francois-fillon-mis-en-examen-les-reactions-politiques-57242',
  instructions2022:
    'https://www.publicsenat.fr/actualites/politique/second-tour-de-la-presidentielle-qui-appelle-a-voter-pour-qui-201854',
  constitution:
    'https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/texte-integral-de-la-constitution-du-4-octobre-1958-en-vigueur',
  overseasVote2022:
    'https://www.publicsenat.fr/actualites/politique/presidentielle-battue-en-metropole-marine-le-pen-s-implante-en-outre-mer-203626',
} as const;

export type MoiPresidentLinkId = keyof typeof MOI_PRESIDENT_LINKS;

/** The game's page on the App Store, without its storefront. */
const APP_STORE_PATH = 'app/moi-pr%C3%A9sident/id6834089674';

/** The App Store storefront of each language of the site: the country whose store opens. */
const APP_STORE_STOREFRONTS: Record<Language, string> = { en: 'us', fr: 'fr', es: 'es', de: 'de', it: 'it' };

/**
 * The game's page on the App Store for a locale of the site: the storefront of its language (`/fr`, `/it`…), or the
 * Swiss one for a Swiss locale, in the page's language where the Swiss store offers it (`?l=fr`; German otherwise).
 */
export function getAppStoreUrl(locale: string): string {
  const language = getLanguage(locale);
  if (isSwissLocale(locale)) return `https://apps.apple.com/ch/${APP_STORE_PATH}?l=${language}`;
  return `https://apps.apple.com/${APP_STORE_STOREFRONTS[language]}/${APP_STORE_PATH}`;
}

/** A version of the game's terms of use and the day it applies from. */
export interface TermsVersion {
  version: number;
  effective: string;
}

/**
 * The versions of the game's terms of use, the one in force first, as the app's `TERMS_VERSIONS`
 * (Mitchnsun/moi-president#512). Never empty. The previous versions stay readable on the site (art. 10 of the
 * terms): each keeps its text, frozen, on a page of its own (`MOI_PRESIDENT_ARCHIVED_TERMS`). Version 2 brought the
 * in-app purchases (Mitchnsun/moi-president#431); version 3, a minor correction, calls the game a political simulation
 * rather than a satire.
 */
export const MOI_PRESIDENT_TERMS_VERSIONS: readonly [TermsVersion, ...TermsVersion[]] = [
  { version: 3, effective: '2026-12-17' },
  { version: 2, effective: '2026-12-04' },
  { version: 1, effective: '2026-11-25' },
];

/**
 * The page of each version no longer in force, its text frozen in `moiPresidentLegal.termsArchive.v<version>`, and
 * the articles of that text in order: a new version adds its predecessor here, with the sections it had.
 */
export const MOI_PRESIDENT_ARCHIVED_TERMS = {
  1: {
    route: '/apps/moi-president/terms/v1',
    sections: [
      'preamble',
      'object',
      'access',
      'licence',
      'usage',
      'property',
      'thirdParties',
      'data',
      'liability',
      'changes',
      'term',
      'law',
      'severability',
      'stores',
    ],
  },
  2: {
    route: '/apps/moi-president/terms/v2',
    sections: [
      'preamble',
      'object',
      'access',
      'licence',
      'usage',
      'purchases',
      'property',
      'thirdParties',
      'data',
      'liability',
      'changes',
      'term',
      'law',
      'severability',
      'stores',
    ],
  },
} as const satisfies Record<number, { route: string; sections: readonly string[] }>;

export type ArchivedTermsVersion = keyof typeof MOI_PRESIDENT_ARCHIVED_TERMS;

/**
 * The day each of the game's other legal pages last changed: the legal notice and the privacy policy as the app's
 * `LEGAL_NOTICE_UPDATED` and `PRIVACY_UPDATED`; « À propos du jeu », the app's sections copied on that day.
 */
export const MOI_PRESIDENT_LEGAL_DATES = {
  legalNotice: '2026-12-04',
  privacy: '2026-12-15',
  about: '2026-12-17',
} as const;
