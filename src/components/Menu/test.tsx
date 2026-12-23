import { fireEvent, screen } from '@testing-library/react';
import { renderTheme } from '../../styles/render-theme';
import { Menu, MenuProps } from '.';

import mock from './mock';

const props: MenuProps = mock;

describe('<Menu />', () => {
  it('should render open menu button', () => {
    renderTheme(<Menu {...props} />);

    const openButton = screen.getByRole('button', { name: 'Open menu' });
    expect(openButton).toBeInTheDocument();
  });

  it('should open and close menu when clicking close button', () => {
    renderTheme(<Menu {...props} />);

    const openButton = screen.getByRole('button', { name: 'Open menu' });
    fireEvent.click(openButton);

    const closeButton = screen.getByRole('button', { name: /Fechar Menu/i });
    expect(closeButton).toBeInTheDocument();
    expect(screen.getByRole('navigation')).toBeInTheDocument();
    expect(
      screen.getByRole('navigation').querySelectorAll('a:not([href="/"])'),
    ).toHaveLength(props.posts?.length || 0);

    fireEvent.click(closeButton);

    expect(
      screen.queryByRole('button', { name: /Fechar Menu/i }),
    ).not.toBeInTheDocument();
  });

  it('should close menu on Escape key press', () => {
    renderTheme(<Menu {...props} />);

    const openButton = screen.getByRole('button', { name: 'Open menu' });
    fireEvent.click(openButton);

    const closeButton = screen.getByRole('button', { name: /Fechar Menu/i });
    expect(closeButton).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });

    expect(
      screen.queryByRole('button', { name: /Fechar Menu/i }),
    ).not.toBeInTheDocument();
  });

  it('should close menu on outside click', () => {
    renderTheme(<Menu {...props} />);

    const openButton = screen.getByRole('button', { name: 'Open menu' });
    fireEvent.click(openButton);

    const closeButton = screen.getByRole('button', { name: /Fechar Menu/i });
    expect(closeButton).toBeInTheDocument();

    fireEvent.mouseDown(document.body);

    expect(
      screen.queryByRole('button', { name: /Fechar Menu/i }),
    ).not.toBeInTheDocument();
  });

  it('should match snapshot', () => {
    const { container } = renderTheme(<Menu {...props} />);
    expect(container).toMatchSnapshot();
  });
});
