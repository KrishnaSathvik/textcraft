import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@/test/utils';
import { Footer } from '../Footer';

describe('Footer related sites', () => {
  it('renders Also check chips for ByteToolBox and SecureTools', () => {
    render(<Footer />);

    const nav = screen.getByRole('navigation', { name: 'Related sites' });
    expect(within(nav).getByText('Also check')).toBeInTheDocument();
    expect(within(nav).getByRole('link', { name: /ByteToolBox/ })).toHaveAttribute(
      'href',
      'https://www.bytetoolbox.com/'
    );
    expect(within(nav).getByRole('link', { name: /SecureTools/ })).toHaveAttribute(
      'href',
      'https://www.securetools.dev/'
    );
  });
});
