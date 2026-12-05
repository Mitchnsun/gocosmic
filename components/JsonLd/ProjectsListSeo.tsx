import { useLocale, useTranslations } from 'next-intl';

import { PROJECTS, STUDIO_APPS } from '@/data/projects';
import { getCanonicalUrl } from '@/i18n/canonical';

import { JsonLd } from './JsonLd';

/** The projects page as an ordered list of its cards, the studio's apps then the case studies, in display order. */
export default function ProjectsListSeo() {
  const locale = useLocale();
  const t = useTranslations('projectsList');

  return (
    <JsonLd
      scriptKey="projects-list-json-ld"
      data={{
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        itemListElement: [...STUDIO_APPS, ...PROJECTS].map((project, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: t(`items.${project.i18nKey}.title`),
          url: getCanonicalUrl(locale, project.href),
        })),
      }}
    />
  );
}
