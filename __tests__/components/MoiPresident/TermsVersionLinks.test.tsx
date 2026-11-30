import { TermsVersionLinks } from '@/components/MoiPresident';

import { render } from '../../test-utils';

describe('TermsVersionLinks', () => {
  it('links the frozen text of each previous version', () => {
    const { getByRole } = render(
      <TermsVersionLinks links={[{ label: 'Read version 1', href: '/apps/moi-president/terms/v1' }]} />
    );

    expect(getByRole('link', { name: 'Read version 1' })).toHaveAttribute('href', '/apps/moi-president/terms/v1');
  });

  it('shows nothing before a first previous version', () => {
    const { container } = render(<TermsVersionLinks links={[]} />);

    expect(container).toBeEmptyDOMElement();
  });
});
