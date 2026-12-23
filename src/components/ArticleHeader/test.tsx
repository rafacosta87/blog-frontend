/* eslint-disable prettier/prettier */
import { screen } from '@testing-library/react';
import { renderTheme } from '../../styles/render-theme';
import { ArticleHeader } from '.';

import mock from './mock';
import { formatDate } from '../../utils/format-date';

const props = mock;

describe('<ArticleHeader />', () => {
  it('should render heading, excerpt, cover img and meta', () => {
    const { container } = renderTheme(<ArticleHeader {...props} />);

    expect(
      screen.getByRole('heading', { name: props.title }),
    ).toBeInTheDocument();
    expect(screen.getByRole('img', { name: props.title })).toBeInTheDocument();
    expect(screen.getByText(props.excerpt)).toBeInTheDocument();
    expect(screen.getByText(formatDate(props.createdAt))).toBeInTheDocument();
    expect(screen.getByRole('img')).toHaveAttribute('src', props.cover.url);
    expect(screen.getByRole('img')).toHaveAttribute('alt', props.title);
    expect(container).toMatchSnapshot();
  });

  it('should render cover with empty src if cover url is empty', () => {
    renderTheme(
      <ArticleHeader {...props} cover={{ ...props.cover, url: '' }} />,
    );

    expect(screen.getByRole('img')).toHaveAttribute('src', '');
  });
});
