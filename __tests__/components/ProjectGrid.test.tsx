import { act, fireEvent } from '@testing-library/react';
import { type AbstractIntlMessages, createTranslator } from 'next-intl';

import { buildProjectCards, FilterableProjectGrid, ProjectGrid } from '@/components/ProjectGrid';
import { filterProjects, parseProjectFilter } from '@/components/ProjectGrid/ProjectGrid.utils';

import projects from '../../messages/en/projects.json';
import { render } from '../test-utils';

const t = createTranslator({
  locale: 'en',
  messages: projects as unknown as AbstractIntlMessages,
  namespace: 'projectsList',
});
const cards = buildProjectCards(t);

describe('buildProjectCards', () => {
  it('builds one card per case study and studio app with its own page, the game second, in display order', () => {
    expect(cards.map((card) => card.slug)).toEqual([
      'coachnpulse',
      'moi-president',
      'psc-supersprint',
      'choeurdespaysdumontblanc',
      'daily-fortune',
      'mcomperat',
    ]);
    // The game links its own page, not a case study.
    expect(cards[1]).toMatchObject({
      kind: 'mobile',
      kindLabel: 'Mobile app',
      client: 'Studio game',
      href: '/apps/moi-president',
      year: 2026,
      cover: { alt: 'Moi Président app icon', fit: 'icon' },
      illustration: undefined,
    });
    expect(cards[0]).toMatchObject({
      kind: 'site',
      kindLabel: 'Website',
      client: 'Sports coach · Grenoble',
      href: '/projects/coachnpulse',
      year: 2026,
    });
    expect(cards[0]?.cover?.alt).toBe("Coach'n Pulse logo");
    expect(cards[0]?.illustration).toEqual({
      src: '/projects/coachnpulse/coachnpulse-illustration.jpg',
      alt: "Luc Nahon, coach at Coach'n Pulse",
    });
    expect(cards[3]?.cover?.alt).toBe('Chœur des Pays du Mont Blanc logo');
    // A project without a logo can still show its photo.
    expect(cards[5]).toMatchObject({ cover: undefined, illustration: { alt: 'Matthieu Compérat' } });
    // Projects that keep being updated are dated by their latest update, not their creation.
    expect(cards.map((card) => card.year)).toEqual([2026, 2026, 2026, 2026, 2026, 2026]);
    expect(cards[3]?.illustration).toBeUndefined();
    expect(cards[2]).toMatchObject({
      cover: { alt: 'Paris Sport Club logo' },
      illustration: { alt: 'PSC Supersprint illustration' },
    });
  });

  it('filters by kind and parses the query parameter defensively', () => {
    expect(filterProjects(cards, 'all')).toHaveLength(6);
    expect(filterProjects(cards, 'mobile').map((card) => card.slug)).toEqual(['moi-president', 'daily-fortune']);
    expect(parseProjectFilter('webapp')).toBe('webapp');
    expect(parseProjectFilter('<script>')).toBe('all');
    expect(parseProjectFilter(null)).toBe('all');
  });
});

describe('ProjectGrid', () => {
  it('renders each card with its badge, client line, tags and a link named after the project', () => {
    const { getByRole, getAllByRole, getByText } = render(<ProjectGrid projects={cards} />);

    expect(getAllByRole('article')).toHaveLength(6);
    expect(getByRole('link', { name: 'Moi Président' })).toHaveAttribute('href', '/apps/moi-president');
    expect(getByRole('link', { name: 'PSC Supersprint' })).toHaveAttribute('href', '/projects/psc-supersprint');
    expect(getByText('Triathlon club')).toBeInTheDocument();
    expect(getByRole('img', { name: 'Daily Fortune app icon' })).toBeInTheDocument();
    // A project with a photo shows it with its logo in the corner; the others keep their logo alone.
    expect(getByRole('img', { name: "Luc Nahon, coach at Coach'n Pulse" })).toBeInTheDocument();
    expect(getByRole('img', { name: "Coach'n Pulse logo" })).toHaveStyle({ background: '#000000' });
    expect(getByRole('img', { name: 'Matthieu Compérat' })).toBeInTheDocument();
    // Without a screenshot, the cover falls back to the project name.
    expect(getAllByRole('heading', { level: 3 })).toHaveLength(6);
    expect(getAllByRole('listitem').some((item) => item.textContent === 'Multilingual')).toBe(true);
  });
});

describe('ProjectCover', () => {
  it('falls back to the project name when no visual exists yet', () => {
    const choir = cards.find((card) => card.slug === 'choeurdespaysdumontblanc');
    const { queryByRole, getAllByText } = render(
      <ProjectGrid projects={choir ? [{ ...choir, cover: undefined }] : []} />
    );

    expect(queryByRole('img')).not.toBeInTheDocument();
    expect(getAllByText('Chœur des Pays du Mont Blanc')).toHaveLength(2);
  });
});

describe('FilterableProjectGrid', () => {
  beforeEach(() => {
    window.history.replaceState(null, '', '/projects');
  });

  it('filters the cards, marks the pressed pill and mirrors the choice in the URL', () => {
    const { getByRole, getAllByRole, getByText } = render(<FilterableProjectGrid projects={cards} />);

    expect(getByRole('group', { name: 'Filter by project type' })).toBeInTheDocument();
    expect(getByRole('button', { name: 'All' })).toHaveAttribute('aria-pressed', 'true');
    expect(getByText('6 projects')).toBeInTheDocument();

    act(() => {
      fireEvent.click(getByRole('button', { name: 'Mobile app' }));
    });

    expect(getByRole('button', { name: 'Mobile app' })).toHaveAttribute('aria-pressed', 'true');
    expect(getAllByRole('article')).toHaveLength(2);
    expect(getByText('2 projects')).toBeInTheDocument();
    expect(window.location.search).toBe('?type=mobile');

    act(() => {
      fireEvent.click(getByRole('button', { name: 'All' }));
    });
    expect(window.location.search).toBe('');
  });

  it('starts from the ?type= filter of a shared link', () => {
    window.history.replaceState(null, '', '/projects?type=webapp');
    const { getAllByRole, getByRole } = render(<FilterableProjectGrid projects={cards} />);

    expect(getByRole('button', { name: 'Web app' })).toHaveAttribute('aria-pressed', 'true');
    expect(getAllByRole('article')).toHaveLength(1);
  });
});
