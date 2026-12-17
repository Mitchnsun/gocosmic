import { createTranslator } from 'next-intl';
import { vi } from 'vitest';

import MoiPresidentAboutPage, { generateMetadata as aboutMetadata } from '@/app/[locale]/apps/moi-president/about/page';
import MoiPresidentKitLicencesPage, {
  generateMetadata as kitLicencesMetadata,
} from '@/app/[locale]/apps/moi-president/kit-licences/page';
import MoiPresidentLegalNoticePage, {
  generateMetadata as legalNoticeMetadata,
} from '@/app/[locale]/apps/moi-president/legal-notice/page';
import MoiPresidentPage, { generateMetadata as presentationMetadata } from '@/app/[locale]/apps/moi-president/page';
import MoiPresidentPrivacyPage, {
  generateMetadata as privacyMetadata,
} from '@/app/[locale]/apps/moi-president/privacy/page';
import MoiPresidentTermsPage, { generateMetadata as termsMetadata } from '@/app/[locale]/apps/moi-president/terms/page';
import MoiPresidentTermsV1Page, {
  generateMetadata as termsV1Metadata,
} from '@/app/[locale]/apps/moi-president/terms/v1/page';
import MoiPresidentTermsV2Page, {
  generateMetadata as termsV2Metadata,
} from '@/app/[locale]/apps/moi-president/terms/v2/page';
import { formatReleaseDate } from '@/components/CaseStudy/CaseStudy.utils';
import { type AppRelease, MOI_PRESIDENT_LEGAL_DATES } from '@/data/moi-president';
import { redirect } from '@/i18n/navigation';

import { RELEASES } from '../moi-president-fixtures';
import { render, within } from '../test-utils';

const state = vi.hoisted(() => ({
  locale: 'en',
  releases: [] as AppRelease[],
}));

vi.mock('next-intl/server', () => ({
  setRequestLocale: (locale: string) => {
    state.locale = locale;
  },
  getTranslations: async (options: string | { locale: string; namespace: string }) => {
    const { locale, namespace } = typeof options === 'string' ? { locale: state.locale, namespace: options } : options;
    const { MOI_PRESIDENT_MESSAGES } = await import('../moi-president-messages');
    const { getLanguage } = await import('@/i18n/locales');
    return createTranslator({ locale, messages: MOI_PRESIDENT_MESSAGES[getLanguage(locale)], namespace });
  },
}));

// No version is published yet: the tests stand in their own.
vi.mock('@/data/moi-president', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/data/moi-president')>()),
  get MOI_PRESIDENT_RELEASES() {
    return state.releases;
  },
}));

const params = (locale: string) => ({ params: Promise.resolve({ locale }) });

afterEach(() => {
  state.releases = [];
  vi.mocked(redirect).mockReset();
});

describe('Moi Président presentation page', () => {
  it('presents the game, its genres, its App Store page and the store to come, then its support', async () => {
    const { getByRole, getByText, queryByRole } = render(await MoiPresidentPage(params('fr')));

    expect(getByRole('heading', { level: 1, name: 'Moi Président' })).toBeInTheDocument();
    expect(getByText(/^Jeu de simulation politique\. Les personnages et les partis sont fictifs/)).toBeInTheDocument();
    expect(getByText('Jeu de rôle')).toBeInTheDocument();
    expect(
      getByRole('link', { name: "Télécharger dans l'App Store (ouvre l'App Store dans un nouvel onglet)" })
    ).toHaveAttribute('href', 'https://apps.apple.com/fr/app/moi-pr%C3%A9sident/id6834089674');
    expect(getByText('Bientôt sur Google Play')).toBeInTheDocument();
    const support = getByRole('region', { name: 'Une question sur le jeu ?' });
    expect(within(support).getByRole('link', { name: 'Écrire à support@gocosmic.dev' })).toHaveAttribute(
      'href',
      'mailto:support@gocosmic.dev'
    );
    expect(within(support).getByRole('link', { name: 'Mentions légales' })).toHaveAttribute(
      'href',
      '/apps/moi-president/legal-notice'
    );
    expect(within(support).getByRole('link', { name: 'Politique de confidentialité' })).not.toHaveAttribute('hreflang');
    expect(within(support).getByRole('link', { name: "Conditions générales d'utilisation" })).toHaveAttribute(
      'href',
      '/apps/moi-president/terms'
    );
    expect(within(support).getByRole('link', { name: 'À propos du jeu' })).toHaveAttribute(
      'href',
      '/apps/moi-president/about'
    );
    expect(queryByRole('region', { name: 'Mise au point' })).not.toBeInTheDocument();
  });

  it('links the English legal pages from the other languages, in the same region', async () => {
    const { getByRole } = render(await MoiPresidentPage(params('it-CH')));

    expect(getByRole('heading', { level: 1, name: 'Moi Président' })).toBeInTheDocument();
    expect(getByRole('link', { name: 'Note legali (in inglese)' })).toHaveAttribute('hreflang', 'en-CH');
    expect(getByRole('link', { name: 'Informativa sulla privacy (in inglese)' })).toHaveAttribute('locale', 'en-CH');
    expect(getByRole('link', { name: /^Scarica su App Store/ })).toHaveAttribute(
      'href',
      'https://apps.apple.com/ch/app/moi-pr%C3%A9sident/id6834089674?l=it'
    );
  });

  it('is indexed, with its own canonical URL in every language', async () => {
    const metadata = await presentationMetadata(params('fr'));

    expect(metadata.title).toBe('Moi Président, jeu de simulation politique | Cosmic Studio');
    expect(metadata.robots).toBeUndefined();
    expect(metadata.alternates?.canonical).toBe('https://www.gocosmic.dev/fr/applications/moi-president');
    expect(Object.keys(metadata.alternates?.languages ?? {})).toHaveLength(11);
  });
});

describe('Moi Président privacy policy', () => {
  it("shows the app's policy, its date, then points to the other legal pages", async () => {
    const { getByRole, getAllByRole, getByText } = render(await MoiPresidentPrivacyPage(params('en')));

    expect(getByRole('heading', { level: 1, name: 'Privacy policy' })).toBeInTheDocument();
    // The date of the copy, read from its constant: it changes with every change of the policy
    expect(getByText(`Updated on ${formatReleaseDate(MOI_PRESIDENT_LEGAL_DATES.privacy, 'en')}`)).toBeInTheDocument();
    const headings = getAllByRole('heading', { level: 2 }).map((heading) => heading.textContent);
    expect(headings).toHaveLength(15);
    expect(headings).toContain('In-app purchases');
    expect(headings[0]).toBe('In short');
    expect(headings).toContain('Your rights');
    expect(getByRole('link', { name: 'Legal notice' })).toHaveAttribute('href', '/apps/moi-president/legal-notice');
    expect(getByRole('link', { name: 'Terms of use' })).toHaveAttribute('href', '/apps/moi-president/terms');
  });

  it('stays out of search results', async () => {
    const metadata = await privacyMetadata(params('fr-CH'));

    expect(metadata.robots).toEqual({ index: false, follow: true });
    expect(metadata.alternates?.canonical).toBe(
      'https://www.gocosmic.dev/fr-ch/applications/moi-president/confidentialite'
    );
  });
});

describe('Moi Président legal notice', () => {
  it('shows art. 1-1 of the LCEN, then points to the other legal pages', async () => {
    const { getByRole, getAllByRole, queryByRole } = render(await MoiPresidentLegalNoticePage(params('fr')));

    expect(getByRole('heading', { level: 1, name: 'Mentions légales' })).toBeInTheDocument();
    expect(getAllByRole('heading', { level: 2 })).toHaveLength(5);
    expect(queryByRole('heading', { level: 2, name: 'Notice de la simulation' })).not.toBeInTheDocument();
    expect(getByRole('link', { name: 'Politique de confidentialité' })).toHaveAttribute(
      'href',
      '/apps/moi-president/privacy'
    );
    expect(getByRole('link', { name: 'À propos du jeu' })).toHaveAttribute('href', '/apps/moi-president/about');
  });

  it('stays out of search results', async () => {
    const metadata = await legalNoticeMetadata(params('en'));

    expect(metadata.title).toBe('Moi Président legal notice | Cosmic Studio');
    expect(metadata.robots).toEqual({ index: false, follow: true });
  });
});

describe('Moi Président terms of use', () => {
  it('shows the preamble and the fourteen articles of the version in force, then the list of versions', async () => {
    const { getByRole, getAllByRole, getByText } = render(await MoiPresidentTermsPage(params('fr')));

    expect(getByRole('heading', { level: 1, name: "Conditions générales d'utilisation" })).toBeInTheDocument();
    expect(getByText('Version 3, en vigueur depuis le 17 décembre 2026')).toBeInTheDocument();
    expect(getByText(/^Moi Président est un jeu de simulation politique/)).toBeInTheDocument();
    const headings = getAllByRole('heading', { level: 2 }).map((heading) => heading.textContent);
    expect(headings).toHaveLength(16);
    expect(headings.slice(0, 2)).toEqual(['Préambule', '1. Objet et nature du jeu']);
    expect(headings).toContain('5. Achats intégrés');
    expect(headings.at(-1)).toBe('Versions de ces conditions');
    expect(getByText('Version 3, en vigueur depuis le 17 décembre 2026 (version en vigueur)')).toBeInTheDocument();
    expect(getByText('Version 2, en vigueur depuis le 4 décembre 2026')).toBeInTheDocument();
    expect(getByText('Version 1, en vigueur depuis le 25 novembre 2026')).toBeInTheDocument();
    expect(getByRole('link', { name: 'Lire la version 2' })).toHaveAttribute('href', '/apps/moi-president/terms/v2');
    expect(getByRole('link', { name: 'Lire la version 1' })).toHaveAttribute('href', '/apps/moi-president/terms/v1');
    expect(getByRole('link', { name: "Le contrat de licence standard d'Apple" })).toHaveAttribute(
      'href',
      'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/'
    );
  });

  it('stays out of search results, with its own French slug', async () => {
    const metadata = await termsMetadata(params('fr'));

    expect(metadata.robots).toEqual({ index: false, follow: true });
    expect(metadata.alternates?.canonical).toBe(
      'https://www.gocosmic.dev/fr/applications/moi-president/conditions-utilisation'
    );
  });
});

describe('Moi Président terms of use, version 1', () => {
  it('shows the frozen text of version 1 under a notice that points to the version in force', async () => {
    const { getByRole, getAllByRole, getByText } = render(await MoiPresidentTermsV1Page(params('fr')));

    expect(getByRole('heading', { level: 1, name: "Conditions générales d'utilisation" })).toBeInTheDocument();
    expect(getByText('Version 1, en vigueur du 25 novembre 2026 au 4 décembre 2026')).toBeInTheDocument();
    expect(getByText(/la version 2 l'a remplacée le 4 décembre 2026/)).toBeInTheDocument();
    expect(getByRole('link', { name: 'Lire la version en vigueur' })).toHaveAttribute(
      'href',
      '/apps/moi-president/terms'
    );
    const headings = getAllByRole('heading', { level: 2 }).map((heading) => heading.textContent);
    expect(headings).toHaveLength(14);
    expect(headings.at(-1)).toBe('13. Contrat de licence des magasins');
    expect(getByText("Le jeu est gratuit et s'utilise sans compte.")).toBeInTheDocument();
  });

  it('stays out of search results, with its own French slug, in English too', async () => {
    const metadata = await termsV1Metadata(params('fr'));

    expect(metadata.robots).toEqual({ index: false, follow: true });
    expect(metadata.alternates?.canonical).toBe(
      'https://www.gocosmic.dev/fr/applications/moi-president/conditions-utilisation/v1'
    );
    const { getByText } = render(await MoiPresidentTermsV1Page(params('en')));
    expect(getByText('Version 1, in force from 25 November 2026 to 4 December 2026')).toBeInTheDocument();
  });
});

describe('Moi Président terms of use, version 2', () => {
  it('shows the frozen text of version 2 under a notice that points to the version in force', async () => {
    const { getByRole, getAllByRole, getByText } = render(await MoiPresidentTermsV2Page(params('fr')));

    expect(getByText('Version 2, en vigueur du 4 décembre 2026 au 17 décembre 2026')).toBeInTheDocument();
    expect(getByText(/la version 3 l'a remplacée le 17 décembre 2026/)).toBeInTheDocument();
    expect(getByRole('link', { name: 'Lire la version en vigueur' })).toHaveAttribute(
      'href',
      '/apps/moi-president/terms'
    );
    const headings = getAllByRole('heading', { level: 2 }).map((heading) => heading.textContent);
    expect(headings).toHaveLength(15);
    expect(headings).toContain('5. Achats intégrés');
    expect(getByText(/^Moi Président est un jeu de simulation satirique/)).toBeInTheDocument();
  });

  it('stays out of search results, with its own French slug, in English too', async () => {
    const metadata = await termsV2Metadata(params('fr'));

    expect(metadata.robots).toEqual({ index: false, follow: true });
    expect(metadata.alternates?.canonical).toBe(
      'https://www.gocosmic.dev/fr/applications/moi-president/conditions-utilisation/v2'
    );
    const { getByText } = render(await MoiPresidentTermsV2Page(params('en')));
    expect(getByText('Version 2, in force from 4 December 2026 to 17 December 2026')).toBeInTheDocument();
  });
});

describe('Moi Président, about the game', () => {
  it("shows the game's sections out of the legal notice", async () => {
    const { getByRole, getAllByRole } = render(await MoiPresidentAboutPage(params('fr')));

    expect(getByRole('heading', { level: 1, name: 'À propos du jeu' })).toBeInTheDocument();
    expect(getAllByRole('heading', { level: 2 }).map((heading) => heading.textContent)).toEqual([
      'Le jeu',
      'Les chiffres',
      'Notice de la simulation',
      'Les partis pris du modèle',
      'Les sources et leurs dates',
      'Crédits et licences',
    ]);
    expect(getByRole('link', { name: 'Mentions légales' })).toHaveAttribute('href', '/apps/moi-president/legal-notice');
  });

  it('adds a section per published version to the notice of the simulation', async () => {
    state.releases = RELEASES;
    const { container } = render(await MoiPresidentAboutPage(params('en')));
    const notice = container.querySelector<HTMLElement>('section#notice')!;

    expect(
      within(notice)
        .getAllByRole('heading', { level: 3 })
        .map((heading) => heading.textContent)
    ).toEqual(['Version 1.1.0, published on 2 March 2027', 'Version 1.0.0, published on 10 February 2027']);
    expect(within(notice).queryByRole('link', { name: 'The notice of this simulation' })).not.toBeInTheDocument();
  });

  it('stays out of search results, with its own French slug', async () => {
    const metadata = await aboutMetadata(params('fr'));

    expect(metadata.robots).toEqual({ index: false, follow: true });
    expect(metadata.alternates?.canonical).toBe('https://www.gocosmic.dev/fr/applications/moi-president/a-propos');
  });
});

describe('Moi Président campaign kit licences', () => {
  it("shows the kit repository's licence, its repository named, with its lists and links", async () => {
    const { getByRole, getAllByRole, getByText } = render(await MoiPresidentKitLicencesPage(params('fr')));

    expect(
      getByRole('heading', { level: 1, name: /^Kit de campagne de Moi Président\s:\slicences$/ })
    ).toBeInTheDocument();
    expect(getByText(/^Éditeur : Matthieu Compérat, sous le nom commercial Cosmic Studio/)).toHaveTextContent(
      'Le dépôt du kit (github.com/Mitchnsun/kit-de-campagne) et ses Releases portent'
    );
    // The French text keeps non-breaking spaces around its guillemets and before its colons.
    expect(getAllByRole('heading', { level: 2 }).map((heading) => heading.textContent.replace(/\s/g, ' '))).toEqual([
      '1. Données des Dossiers (partie « briefings »)',
      '2. Illustrations (partie « illustrations »)',
      '3. Prompts (dossier prompts/)',
    ]);
    expect(getAllByRole('listitem')).toHaveLength(4);
    expect(getByText(/édition de <mois> <année>/)).toBeInTheDocument();
    expect(getAllByRole('link', { name: 'https://www.data.gouv.fr/pages/legal/licences/etalab-2.0' })).toHaveLength(2);
  });

  it('is in English too, and stays out of search results', async () => {
    const { getByRole, getByText } = render(await MoiPresidentKitLicencesPage(params('en-CH')));
    const metadata = await kitLicencesMetadata(params('en'));

    expect(getByRole('heading', { level: 1, name: 'Moi Président campaign kit: licences' })).toBeInTheDocument();
    expect(
      getByText(/The kit repository \(github\.com\/Mitchnsun\/kit-de-campagne\) grants no licence/)
    ).toBeInTheDocument();
    expect(metadata.robots).toEqual({ index: false, follow: true });
    expect(metadata.alternates?.canonical).toBe('https://www.gocosmic.dev/en/apps/moi-president/kit-licences');
  });
});

describe("Moi Président's legal pages in another language", () => {
  beforeEach(() => {
    vi.mocked(redirect).mockImplementation(() => {
      throw new Error('NEXT_REDIRECT');
    });
  });

  it('redirect the page and its metadata to the English version, in the same region', async () => {
    await expect(MoiPresidentLegalNoticePage(params('de'))).rejects.toThrow('NEXT_REDIRECT');
    await expect(privacyMetadata(params('es-CH'))).rejects.toThrow('NEXT_REDIRECT');
    await expect(MoiPresidentKitLicencesPage(params('it'))).rejects.toThrow('NEXT_REDIRECT');

    expect(redirect).toHaveBeenNthCalledWith(1, { href: '/apps/moi-president/legal-notice', locale: 'en' });
    expect(redirect).toHaveBeenNthCalledWith(2, { href: '/apps/moi-president/privacy', locale: 'en-CH' });
    expect(redirect).toHaveBeenNthCalledWith(3, { href: '/apps/moi-president/kit-licences', locale: 'en' });
  });
});
