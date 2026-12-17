import { defineRouting } from 'next-intl/routing';

// Relative import: `next.config.ts` loads this module before path aliases exist.
import { DEFAULT_LANGUAGE, getLanguage, type Language, type Locale, LOCALE_PREFIXES, LOCALES } from './locales';

/** A page's slug in every locale, from its slug in each language: a Swiss locale shares its language's slug. */
function localized(slugs: Record<Language, string>): Record<Locale, string> {
  return Object.fromEntries(LOCALES.map((locale) => [locale, slugs[getLanguage(locale)]])) as Record<Locale, string>;
}

export const routing = defineRouting({
  // Every language, then its Swiss variant (see `i18n/locales.ts`)
  locales: LOCALES,

  // Used when no locale matches
  defaultLocale: DEFAULT_LANGUAGE,

  // Swiss locales show in URLs in lowercase: `/fr-ch/a-propos`
  localePrefix: { mode: 'always', prefixes: LOCALE_PREFIXES },

  // hreflang links come from each page's metadata and the sitemap; the middleware's `Link` header
  // pointed x-default to an unprefixed URL that redirects, so it is turned off.
  alternateLinks: false,

  pathnames: {
    // Home page
    '/': '/',

    // About page
    '/about': localized({
      en: '/about',
      fr: '/a-propos',
      es: '/acerca-de',
      de: '/ueber-uns',
      it: '/chi-siamo',
    }),

    // Story page: the founder's path and the studio's milestones, linked from the about page
    '/story': localized({
      en: '/story',
      fr: '/histoire',
      es: '/historia',
      de: '/geschichte',
      it: '/storia',
    }),

    // Services page
    '/services': localized({
      en: '/services',
      fr: '/services',
      es: '/servicios',
      de: '/dienstleistungen',
      it: '/servizi',
    }),

    // Pricing page: the subscription simulator
    '/pricing': localized({
      en: '/pricing',
      fr: '/tarifs',
      es: '/precios',
      de: '/preise',
      it: '/prezzi',
    }),

    // Projects - Daily Fortune
    '/projects/daily-fortune': localized({
      en: '/projects/daily-fortune',
      fr: '/projets/daily-fortune',
      es: '/proyectos/daily-fortune',
      de: '/projekte/daily-fortune',
      it: '/progetti/daily-fortune',
    }),

    // Projects - mcomperat
    '/projects/mcomperat': localized({
      en: '/projects/mcomperat',
      fr: '/projets/mcomperat',
      es: '/proyectos/mcomperat',
      de: '/projekte/mcomperat',
      it: '/progetti/mcomperat',
    }),

    // Projects - PSC Supersprint
    '/projects/psc-supersprint': localized({
      en: '/projects/psc-supersprint',
      fr: '/projets/psc-supersprint',
      es: '/proyectos/psc-supersprint',
      de: '/projekte/psc-supersprint',
      it: '/progetti/psc-supersprint',
    }),

    // Projects - Choeur des Pays du Mont Blanc
    '/projects/choeurdespaysdumontblanc': localized({
      en: '/projects/choeurdespaysdumontblanc',
      fr: '/projets/choeurdespaysdumontblanc',
      es: '/proyectos/choeurdespaysdumontblanc',
      de: '/projekte/choeurdespaysdumontblanc',
      it: '/progetti/choeurdespaysdumontblanc',
    }),

    // Projects - Coach'n Pulse
    '/projects/coachnpulse': localized({
      en: '/projects/coachnpulse',
      fr: '/projets/coachnpulse',
      es: '/proyectos/coachnpulse',
      de: '/projekte/coachnpulse',
      it: '/progetti/coachnpulse',
    }),

    // Contact page
    '/contact': localized({
      en: '/contact',
      fr: '/contact',
      es: '/contacto',
      de: '/kontakt',
      it: '/contatto',
    }),

    // Privacy policy
    '/privacy': localized({
      en: '/privacy',
      fr: '/confidentialite',
      es: '/privacidad',
      de: '/datenschutz',
      it: '/privacy',
    }),

    // Legal notice
    '/legal-notice': localized({
      en: '/legal-notice',
      fr: '/mentions-legales',
      es: '/aviso-legal',
      de: '/impressum',
      it: '/note-legali',
    }),

    // Terms of sale
    // Internal design system page: noindex, left out of the sitemap
    '/design-system': '/design-system',

    '/terms': localized({
      en: '/terms',
      fr: '/conditions-generales-de-vente',
      es: '/condiciones-generales',
      de: '/agb',
      it: '/condizioni-generali',
    }),

    // Local SEO page
    '/local': localized({
      en: '/website-design-geneva-annecy',
      fr: '/creation-site-internet-geneve-annecy',
      es: '/creacion-paginas-web-ginebra-annecy',
      de: '/website-erstellen-lassen-genf-annecy',
      it: '/creazione-siti-internet-ginevra-annecy',
    }),

    // Projects index page
    '/projects': localized({
      en: '/projects',
      fr: '/projets',
      es: '/proyectos',
      de: '/projekte',
      it: '/progetti',
    }),

    // Free mockup request page
    '/free-mockup': localized({
      en: '/free-mockup',
      fr: '/maquette-gratuite',
      es: '/maqueta-gratuita',
      de: '/kostenloses-mockup',
      it: '/mockup-gratuito',
    }),

    // Showcase website service page, in French only (see `ROUTE_LANGUAGES`)
    '/showcase-website': '/creation-site-vitrine',

    // App development service page, in French only (see `ROUTE_LANGUAGES`)
    '/app-development': '/creation-application',

    // Website redesign service page, in French only (see `ROUTE_LANGUAGES`)
    '/website-redesign': '/refonte-site-internet',

    // Website for associations and clubs, in French only (see `ROUTE_LANGUAGES`)
    '/website-for-associations': '/site-internet-association',

    // Website for tradespeople, in French only (see `ROUTE_LANGUAGES`)
    '/website-for-tradespeople': '/site-internet-artisan',

    // Website for freelancers and liberal professions, in French only (see `ROUTE_LANGUAGES`)
    '/website-for-freelancers': '/site-internet-independant',

    // Moi Président, the studio's mobile game: its presentation and support page, the App Store's support URL
    '/apps/moi-president': localized({
      en: '/apps/moi-president',
      fr: '/applications/moi-president',
      es: '/aplicaciones/moi-president',
      de: '/apps/moi-president',
      it: '/applicazioni/moi-president',
    }),

    // Moi Président's privacy policy, the privacy URL of both stores, in French and English (see `ROUTE_FALLBACK_LANGUAGES`)
    '/apps/moi-president/privacy': localized({
      en: '/apps/moi-president/privacy',
      fr: '/applications/moi-president/confidentialite',
      es: '/aplicaciones/moi-president/privacidad',
      de: '/apps/moi-president/datenschutz',
      it: '/applicazioni/moi-president/privacy',
    }),

    // Moi Président's legal notice, in French and English (see `ROUTE_FALLBACK_LANGUAGES`)
    '/apps/moi-president/legal-notice': localized({
      en: '/apps/moi-president/legal-notice',
      fr: '/applications/moi-president/mentions-legales',
      es: '/aplicaciones/moi-president/aviso-legal',
      de: '/apps/moi-president/impressum',
      it: '/applicazioni/moi-president/note-legali',
    }),

    // Moi Président's terms of use, in French and English (see `ROUTE_FALLBACK_LANGUAGES`); the other languages keep
    // the English last segment, since they redirect
    '/apps/moi-president/terms': localized({
      en: '/apps/moi-president/terms',
      fr: '/applications/moi-president/conditions-utilisation',
      es: '/aplicaciones/moi-president/terms',
      de: '/apps/moi-president/terms',
      it: '/applicazioni/moi-president/terms',
    }),

    // Version 1 of Moi Président's terms of use, no longer in force, its text frozen (art. 10 of the terms), in French
    // and English (see `ROUTE_FALLBACK_LANGUAGES`); the other languages keep the English last segments
    '/apps/moi-president/terms/v1': localized({
      en: '/apps/moi-president/terms/v1',
      fr: '/applications/moi-president/conditions-utilisation/v1',
      es: '/aplicaciones/moi-president/terms/v1',
      de: '/apps/moi-president/terms/v1',
      it: '/applicazioni/moi-president/terms/v1',
    }),

    // Version 2 of Moi Président's terms of use, frozen the same way
    '/apps/moi-president/terms/v2': localized({
      en: '/apps/moi-president/terms/v2',
      fr: '/applications/moi-president/conditions-utilisation/v2',
      es: '/aplicaciones/moi-president/terms/v2',
      de: '/apps/moi-president/terms/v2',
      it: '/applicazioni/moi-president/terms/v2',
    }),

    // « À propos du jeu », the sections that left Moi Président's legal notice, with the notice of its simulation, in
    // French and English (see `ROUTE_FALLBACK_LANGUAGES`); the other languages keep the English last segment
    '/apps/moi-president/about': localized({
      en: '/apps/moi-president/about',
      fr: '/applications/moi-president/a-propos',
      es: '/aplicaciones/moi-president/about',
      de: '/apps/moi-president/about',
      it: '/applicazioni/moi-president/about',
    }),

    // The licences of Moi Président's campaign kit, which the app opens from the kit page, in French and English
    // (see `ROUTE_FALLBACK_LANGUAGES`); the other languages keep the English last segment, since they redirect
    '/apps/moi-president/kit-licences': localized({
      en: '/apps/moi-president/kit-licences',
      fr: '/applications/moi-president/licences-du-kit',
      es: '/aplicaciones/moi-president/kit-licences',
      de: '/apps/moi-president/kit-licences',
      it: '/applicazioni/moi-president/kit-licences',
    }),
  },
});

export type RouteKey = keyof typeof routing.pathnames;

/**
 * Languages of the routes published in some languages only (`fr` covers `fr-CH` too); any other route exists in
 * every language. Elsewhere, such a route answers with a 404 and stays out of the sitemap, the hreflang links and
 * the language switchers (see `i18n/route-locales.ts`). Its slug is the same in every locale.
 */
export const ROUTE_LANGUAGES: Partial<Record<RouteKey, readonly Language[]>> = {
  '/showcase-website': ['fr'],
  '/app-development': ['fr'],
  '/website-redesign': ['fr'],
  '/website-for-associations': ['fr'],
  '/website-for-tradespeople': ['fr'],
  '/website-for-freelancers': ['fr'],
};

/**
 * Languages of the routes published in some languages only whose other languages redirect to the English page
 * instead of answering with a 404: Moi Président's legal pages, whose URLs go to the app stores and the app (gocosmic#176).
 * `fr` covers `fr-CH` too, and a Swiss locale redirects to `en-CH`, so the region stays (`getFallbackRedirects`,
 * a temporary 307). Each keeps a slug in every language, and stays out of the sitemap, the hreflang links and
 * the language switchers of the other languages, like `ROUTE_LANGUAGES`. English must be among them.
 */
export const ROUTE_FALLBACK_LANGUAGES: Partial<Record<RouteKey, readonly Language[]>> = {
  '/apps/moi-president/privacy': ['fr', 'en'],
  '/apps/moi-president/legal-notice': ['fr', 'en'],
  '/apps/moi-president/terms': ['fr', 'en'],
  '/apps/moi-president/terms/v1': ['fr', 'en'],
  '/apps/moi-president/terms/v2': ['fr', 'en'],
  '/apps/moi-president/about': ['fr', 'en'],
  '/apps/moi-president/kit-licences': ['fr', 'en'],
};
