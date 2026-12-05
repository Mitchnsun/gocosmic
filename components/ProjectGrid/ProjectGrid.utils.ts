import { PROJECTS, STUDIO_APPS } from '@/data/projects';

import { PROJECT_FILTERS } from './ProjectGrid.constants';
import type { ProjectCardContent, ProjectKind } from './ProjectGrid.types';

/** Translator scoped to the `projectsList` messages. */
interface ProjectsTranslator {
  (key: string): string;
  raw: (key: string) => unknown;
}

/**
 * Translated cards for the studio's apps that have their own page, then every registered case study, in the order of
 * `data/projects.ts`.
 */
export function buildProjectCards(t: ProjectsTranslator): ProjectCardContent[] {
  return [...STUDIO_APPS, ...PROJECTS].map(({ slug, href, kind, year, cover, i18nKey, ...project }) => ({
    slug,
    href,
    kind,
    kindLabel: t(`kinds.${kind}`),
    title: t(`items.${i18nKey}.title`),
    // A project that keeps being updated is dated by its latest update.
    year: 'latestRelease' in project ? Number(project.latestRelease.date.slice(0, 4)) : year,
    client: t(`items.${i18nKey}.client`),
    description: t(`items.${i18nKey}.description`),
    tags: t.raw(`items.${i18nKey}.tags`) as string[],
    cover: cover && { ...cover, alt: t(`items.${i18nKey}.cover_alt`) },
    illustration:
      'illustration' in project
        ? { src: project.illustration, alt: t(`items.${i18nKey}.illustration_alt`) }
        : undefined,
    linkLabel: t('view_project'),
  }));
}

export type ProjectFilter = ProjectKind | 'all';

export const filterProjects = (cards: ProjectCardContent[], filter: ProjectFilter) =>
  filter === 'all' ? cards : cards.filter((card) => card.kind === filter);

/** Reads a `?type=` value, ignoring anything that is not a known filter. */
export const parseProjectFilter = (value: string | null | undefined): ProjectFilter =>
  PROJECT_FILTERS.find((filter) => filter === value) ?? 'all';
