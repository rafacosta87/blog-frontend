import { screen } from '@testing-library/react';
import { renderTheme } from '../../styles/render-theme';
import { Loading } from '.';

describe('<Loading />', () => {
  it('should render loading spinner with accessibility role', () => {
    renderTheme(<Loading />);
    const loadingElement = screen.getByRole('status', {
      name: 'Carregando...',
    });
    expect(loadingElement).toBeInTheDocument();
    expect(loadingElement).toHaveStyle({
      position: 'fixed',
      background: 'rgba(0, 0, 0, 0.7)',
    });
  });

  it('should match snapshot', () => {
    const { container } = renderTheme(<Loading />);
    expect(container).toMatchSnapshot();
  });
});
