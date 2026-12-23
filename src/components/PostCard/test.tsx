import { screen } from '@testing-library/react';
import { renderTheme } from '../../styles/render-theme';
import { PostCard } from '.';
import mock from './mock';

describe('<PostCard />', () => {
  it('should render heading, cover, excerpt and links correctly', () => {
    renderTheme(<PostCard {...mock} />);

    // 1. Valida se o título (h2) está presente
    expect(
      screen.getByRole('heading', { name: mock.title }),
    ).toBeInTheDocument();

    // 2. Valida a imagem de capa e seu atributo src
    const coverImg = screen.getByRole('img', { name: mock.title });
    expect(coverImg).toBeInTheDocument();
    expect(coverImg).toHaveAttribute('src', mock.cover.url);

    // 3. Valida o resumo (excerpt)
    expect(screen.getByText(mock.excerpt)).toBeInTheDocument();

    // 4. Valida se exatamente 2 links apontam para a URL do post (imagem e título)
    const links = screen.getAllByRole('link', { name: mock.title });
    expect(links).toHaveLength(2);
    expect(links[0]).toHaveAttribute('href', `/post/${mock.slug}`);
    expect(links[1]).toHaveAttribute('href', `/post/${mock.slug}`);
  });

  it('should match snapshot', () => {
    const { container } = renderTheme(<PostCard {...mock} />);
    expect(container).toMatchSnapshot();
  });
});
