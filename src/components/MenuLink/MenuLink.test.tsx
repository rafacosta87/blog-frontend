import { screen } from '@testing-library/react';
import { renderTheme } from '../../styles/render-theme';
import { MenuLink } from '.';

describe('<MenuLink />', () => {
  it('should render a link with correct href', () => {
    renderTheme(<MenuLink link="/post/react">Children</MenuLink>);

    const link = screen.getByRole('link', { name: 'Children' });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', '/post/react');
  });

  it('should match snapshot', () => {
    const { container } = renderTheme(
      <MenuLink link="/post/react">Children</MenuLink>,
    );
    expect(container.firstChild).toMatchSnapshot();
  });
});
