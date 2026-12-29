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
 * The polls of 0.3.0, unchanged in 0.3.1, 0.3.2 and 0.4.0: the 8 of the app's `STARTING_POLLS` (`engine/startingPolls.ts`),
 * in its order, each mention read in the poll's notice on 17/12/2026. The sample is the registered voters asked the
 * voting intentions, then the whole sample. The margins are the notice's own sentence where it gives one (Elabe,
 * YouGov, and Toluna Harris Interactive on the page of the hypothesis the game keeps); otherwise the range of its table
 * for the base the kept intentions are computed on: the registered voters certain to vote (OpinionWay: 728, 660 and 632), the 1 078 of
 * them who gave an intention (Ifop-Fiducial, its 1 100 row) or the effective base of hypothesis 1 (Cluster17, 1 092).
 */
const POLLS_0_3: readonly SourcePoll[] = [
  {
    institute: 'OpinionWay',
    sponsors: ['Les Echos', 'Radio Classique'],
    fieldwork: { from: '2026-11-09', to: '2026-11-10' },
    sample: '982 inscrits, sur 1 017 personnes',
    question:
      'Si le premier tour de l’élection présidentielle avait lieu dimanche prochain, pour lequel des candidats suivants y aurait-il le plus de chance que vous votiez ?',
    marginOfError: 'Entre 1,6 et 3,6 points',
    noticeUrl:
      'https://www.commission-des-sondages.fr/files/notices/2026/novembre/10372-pres-presitrack-opinionway-13-novembre.pdf',
  },
  {
    institute: 'OpinionWay',
    sponsors: ['CNews'],
    fieldwork: { from: '2026-11-10', to: '2026-11-12' },
    sample: '964 inscrits, sur 1 001 personnes',
    question:
      'Si le premier tour de l’élection présidentielle avait lieu dimanche prochain, pour lequel des candidats suivants y aurait-il le plus de chance que vous votiez ?',
    marginOfError: 'Entre 1,7 et 3,8 points',
    noticeUrl:
      'https://www.commission-des-sondages.fr/files/notices/2026/novembre/10371-pres-iv-opinionway-cnews-12-novembre.pdf',
  },
  {
    institute: 'Elabe',
    sponsors: ['BFMTV', 'La Tribune Dimanche'],
    fieldwork: { from: '2026-11-12', to: '2026-11-13' },
    sample: '1 391 inscrits, sur 1 500 personnes',
    question:
      'Si le 1er tour de l’élection présidentielle avait lieu dimanche prochain, pour lequel des candidats suivants voteriez-vous ?',
    marginOfError: 'Entre 1,1 et 3,5 points',
    noticeUrl: 'https://www.commission-des-sondages.fr/files/notices/2026/novembre/10375-pres-iv-elabe-14-novembre.pdf',
  },
  {
    institute: 'Ifop-Fiducial',
    sponsors: ['TF1-LCI', 'Le Figaro', 'Sud Radio'],
    fieldwork: { from: '2026-11-13', to: '2026-11-16' },
    sample: '1 690 inscrits, sur 1 823 personnes',
    question:
      'Si dimanche prochain se déroulait le premier tour de l’élection présidentielle, pour lequel des candidats suivants y aurait-il le plus de chances que vous votiez ?',
    marginOfError: 'Entre 1,3 et 3,0 points',
    noticeUrl: 'https://www.commission-des-sondages.fr/files/notices/2026/novembre/10384-pres-iv-ifop-18-novembre.pdf',
  },
  {
    institute: 'YouGov',
    sponsors: ['Le HuffPost'],
    fieldwork: { from: '2026-11-12', to: '2026-11-17' },
    sample: '952 inscrits, sur 1 030 personnes',
    question:
      'Veuillez imaginer que le 18 avril 2027, le premier tour de l’élection présidentielle en France oppose les candidats suivants à la présidence de la République. Pour quel candidat voteriez-vous ?',
    marginOfError: 'Entre 1,4 et 3,1 points',
    noticeUrl:
      'https://www.commission-des-sondages.fr/files/notices/2026/novembre/10382-pres-iv-yougov-le-huffpost-19-novembre.pdf',
  },
  {
    institute: 'Toluna Harris Interactive',
    sponsors: ['M6', 'RTL', 'L’Express'],
    fieldwork: { from: '2026-11-18', to: '2026-11-19' },
    sample: '2 088 inscrits, sur 2 378 personnes',
    question:
      'Parmi les candidats suivants, pour lequel y aurait-il le plus de chances que vous votiez si le premier tour de l’élection présidentielle avait lieu dimanche prochain ?',
    marginOfError: 'Entre 1,4 et 2,9 points',
    noticeUrl:
      'https://www.commission-des-sondages.fr/files/notices/2026/novembre/10393-pres-iv-vague-10-toluna-harris-interactive-23-novembre.pdf',
  },
  {
    institute: 'OpinionWay',
    sponsors: ['CNews'],
    fieldwork: { from: '2026-11-25', to: '2026-11-26' },
    sample: '912 inscrits, sur 1 020 personnes',
    question:
      'Si le premier tour de l’élection présidentielle avait lieu dimanche prochain, pour lequel des candidats suivants y aurait-il le plus de chance que vous votiez ?',
    marginOfError: 'Entre 1,7 et 3,9 points',
    noticeUrl:
      'https://www.commission-des-sondages.fr/files/notices/2026/novembre/10400-pres-iv-vague-5-opinionway-26-novembre.pdf',
  },
  {
    institute: 'Cluster17',
    sponsors: ['Politico'],
    fieldwork: { from: '2026-11-24', to: '2026-11-26' },
    sample: '1 534 inscrits, sur 1 640 personnes',
    question:
      "Si le 1er tour de l'élection présidentielle avait lieu dimanche prochain, pour quelle candidature voteriez-vous ?",
    marginOfError: 'Entre 1,3 et 3,0 points',
    noticeUrl:
      'https://www.commission-des-sondages.fr/files/notices/2026/novembre/10404-pres-iv-cluster17-politico-30-novembre.pdf',
  },
];

/**
 * The published versions, the latest first, each on the day the App Store first served it (its version history). Google
 * Play first served the game on 29/12/2026, in version 1.0.0.
 */
export const MOI_PRESIDENT_RELEASES: readonly AppRelease[] = [
  { version: '0.4.0', publishedOn: '2026-12-19', polls: POLLS_0_3 },
  { version: '0.3.2', publishedOn: '2026-12-11', polls: POLLS_0_3 },
  { version: '0.3.1', publishedOn: '2026-12-05', polls: POLLS_0_3 },
  { version: '0.3.0', publishedOn: '2026-12-04', polls: POLLS_0_3 },
];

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
  hexagonAfp:
    'https://www.france24.com/fr/info-en-continu/20261203-bardella-en-guadeloupe-le-rn-fait-campagne-sur-l-eau-la-vie-ch%C3%A8re-et-l-ins%C3%A9curit%C3%A9',
  mayotteAfp:
    'https://rci.fm/deuxiles/infos/Politique/Si-cetait-pas-la-France-indignations-apres-les-propos-de-Macron-Mayotte',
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
  privacy: '2026-12-29',
  about: '2026-12-23',
} as const;
