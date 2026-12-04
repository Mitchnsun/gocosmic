import { ArrowTopRightOnSquareIcon } from '@heroicons/react/24/outline';
import Image from 'next/image';

import { SectionHeading } from '@/components/SectionHeading';
import { Chip } from '@/design-system/chip';
import { cn } from '@/design-system/lib/utils';
import { CONTAINER, PAGE_TOP, primaryPill, SECTION_Y } from '@/design-system/pill';
import { SignalDot } from '@/design-system/signal-dot';

interface MoiPresidentHeroProps {
  eyebrow: string;
  title: string;
  lead: string;
  /** The game's genres, as the App Store files it. */
  categories: string[];
  /** The game's page on the App Store, in the storefront of the page's locale; `newTab` is read by screen readers. */
  appStore: { label: string; href: string; newTab: string };
  /** The store the game is not in yet. */
  playSoon: string;
  icon: { src: string; alt: string };
}

/** Intro of the game's page: its icon, what it is, its genres and its stores. */
export function MoiPresidentHero({
  eyebrow,
  title,
  lead,
  categories,
  appStore,
  playSoon,
  icon,
}: MoiPresidentHeroProps) {
  return (
    <section aria-labelledby="moi-president-title" className={cn('bg-bg', SECTION_Y, PAGE_TOP)}>
      <div className={cn(CONTAINER, 'flex flex-col gap-10')}>
        <div className="grid items-start gap-8 md:grid-cols-[auto_1fr] md:gap-12">
          <Image
            src={icon.src}
            alt={icon.alt}
            width={128}
            height={128}
            priority
            className="size-24 rounded-[22px] md:size-32 md:rounded-[28px]"
          />
          <div className="flex flex-col gap-6">
            <SectionHeading level={1} eyebrow={eyebrow} title={title} titleId="moi-president-title" lead={lead} />
            <ul className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <li key={category}>
                  <Chip>{category}</Chip>
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8">
              <a href={appStore.href} target="_blank" rel="noopener noreferrer" className={primaryPill('w-fit gap-2')}>
                {appStore.label}
                <span className="sr-only">{` (${appStore.newTab})`}</span>
                <ArrowTopRightOnSquareIcon className="size-4" aria-hidden="true" />
              </a>
              <p className="text-fg-3 text-2xs flex items-center gap-2.5 font-mono tracking-[0.16em] uppercase">
                <SignalDot active={false} />
                {playSoon}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
