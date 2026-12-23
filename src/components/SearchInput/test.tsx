import { screen, fireEvent } from '@testing-library/react';
import { renderTheme } from '../../styles/render-theme';
import { SearchInput } from '.';

// Mock do useRouter do Next.js
// eslint-disable-next-line @typescript-eslint/no-var-requires
const useRouter = jest.spyOn(require('next/router'), 'useRouter');
const pushMock = jest.fn().mockResolvedValue(true);

useRouter.mockImplementation(() => ({
  query: { q: '' },
  push: pushMock,
}));

describe('<SearchInput />', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render search input', () => {
    renderTheme(<SearchInput />);

    const input = screen.getByPlaceholderText('Encontre posts');
    const searchIcon = screen.getByLabelText('Pesquisar');

    expect(input).toBeInTheDocument();
    expect(searchIcon).toBeInTheDocument();
  });

  it('should change input value when typing', () => {
    renderTheme(<SearchInput />);

    const input = screen.getByPlaceholderText(
      'Encontre posts',
    ) as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'react' } });

    expect(input.value).toBe('react');
  });

  it('should call router.push when clicking search icon', async () => {
    renderTheme(<SearchInput />);

    const input = screen.getByPlaceholderText('Encontre posts');
    fireEvent.change(input, { target: { value: 'nextjs' } });

    const searchIcon = screen.getByLabelText('Pesquisar');
    await fireEvent.click(searchIcon);

    expect(pushMock).toHaveBeenCalledTimes(1);
    expect(pushMock).toHaveBeenCalledWith({
      pathname: '/search/',
      query: { q: 'nextjs' },
    });
  });

  it('should call router.push when pressing Enter key', async () => {
    renderTheme(<SearchInput />);

    const input = screen.getByPlaceholderText('Encontre posts');
    fireEvent.change(input, { target: { value: 'react' } });

    // Simula o acionamento da tecla Enter no input
    await fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });

    expect(pushMock).toHaveBeenCalledTimes(1);
    expect(pushMock).toHaveBeenCalledWith({
      pathname: '/search/',
      query: { q: 'react' },
    });
  });

  it('should clear input on Escape key', () => {
    renderTheme(<SearchInput />);

    const input = screen.getByPlaceholderText(
      'Encontre posts',
    ) as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'react' } });
    fireEvent.keyDown(input, { key: 'Escape', code: 'Escape' });

    expect(input.value).toBe('');
  });
});
