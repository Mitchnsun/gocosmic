import type { CaseStudySlug } from '@/components/CaseStudy';
import type { LocalizedHref } from '@/components/CaseStudy/CaseStudy.types';
import type { STUDIO_APPS } from '@/data/projects';

/** A studio app listed with the projects, with a page of its own instead of a case study. */
type StudioAppSlug = (typeof STUDIO_APPS)[number]['slug'];

/** What was built — drives the filter pills and the badge on each card. */
export type ProjectKind = 'site' | 'webapp' | 'mobile';

/** Visual of a card, 16/10: a logo or an icon laid on a solid background. */
export interface ProjectCover {
  src: string;
  width: number;
  height: number;
  /** `logo` sits small in the frame; `icon` gets rounded corners like on a phone. */
  fit: 'logo' | 'icon';
  /** CSS background behind the visual. */
  background: string;
}

/** Everything a card renders, already translated. */
export interface ProjectCardContent {
  slug: CaseStudySlug | StudioAppSlug;
  href: LocalizedHref;
  kind: ProjectKind;
  kindLabel: string;
  title: string;
  /** Year of the latest update, or of the first release when the project has none. */
  year: number;
  client: string;
  description: string;
  tags: string[];
  cover?: ProjectCover & { alt: string };
  /** Photo filling the visual, the logo then sitting small in its top-right corner. */
  illustration?: { src: string; alt: string };
  linkLabel: string;
}
