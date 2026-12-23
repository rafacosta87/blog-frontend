import { screen, fireEvent, act } from '@testing-library/react';
import { renderTheme } from '../../styles/render-theme';
import { GoTop } from '.';

describe('<GoTop />', () => {
  it('should not render go to top button when scrollY <= 300', () => {
    Object.defineProperty(window, 'scrollY', { value: 0, writable: true });
    renderTheme(<GoTop />);

    expect(
      screen.queryByRole('link', { name: 'Go to top' }),
    ).not.toBeInTheDocument();
  });

  it('should render a go to top button when scrollY > 300', () => {
    Object.defineProperty(window, 'scrollY', { value: 500, writable: true });
    const { container } = renderTheme(<GoTop />);

    act(() => {
      fireEvent.scroll(window);
    });

    expect(screen.getByRole('link', { name: 'Go to top' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Go to top' })).toHaveAttribute(
      'href',
      '#',
    );
    expect(container).toMatchInlineSnapshot(`
      .c0 {
        position: fixed;
        background: #000000;
        color: #FFFFFF;
        display: -webkit-box;
        display: -webkit-flex;
        display: -ms-flexbox;
        display: flex;
        -webkit-align-items: center;
        -webkit-box-align: center;
        -ms-flex-align: center;
        align-items: center;
        -webkit-box-pack: center;
        -webkit-justify-content: center;
        -ms-flex-pack: center;
        justify-content: center;
        width: 4rem;
        height: 4rem;
        bottom: 2rem;
        right: 2rem;
        z-index: 6;
        border-radius: 0.5rem;
      }

      .c1 {
        display: inline-block;
        vertical-align: middle;
        overflow: hidden;
      }

      <div>
        <a
          aria-label="Go to top"
          class="c0"
          href="#"
          title="Go to top"
        >
          <svg
            aria-hidden="true"
            class="c1"
            fill="currentColor"
            focusable="false"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M7.41 15.41 12 10.83l4.59 4.58L18 14l-6-6-6 6 1.41 1.41z"
            />
          </svg>
        </a>
      </div>
    `);
  });
});
