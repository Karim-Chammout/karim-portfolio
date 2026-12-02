import { css } from '@emotion/react';

import { darkTheme, lightTheme } from '../theme';

export const globalStyles = (selectedTheme: string) => {
  const theme = selectedTheme === 'light' ? lightTheme : darkTheme;

  return css`
    *,
    *::after,
    *::before {
      box-sizing: border-box;
    }

    :root {
      color-scheme: ${selectedTheme === 'light' ? 'light' : 'dark'};
    }

    html,
    body {
      scroll-behavior: smooth;
    }

    html::-webkit-scrollbar {
      width: 0.5rem;
    }

    html::-webkit-scrollbar-thumb {
      background-color: darkgray;
      border-radius: 999px;
    }

    body {
      margin: 0;
      background-color: ${theme.body};
      color: ${theme.text};
      display: block;
      transition:
        background-color 0.2s linear,
        color 0.2s linear;
      font-family:
        'iA Writer Quattro', ui-monospace, SFMono-Regular, Menlo, Consolas, 'Liberation Mono',
        monospace;
      font-size: clamp(1rem, 0.96rem + 0.2vw, 1.0625rem);
      line-height: 1.7;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      text-rendering: optimizeLegibility;
    }

    h1,
    h2,
    h3,
    h4,
    h5,
    h6 {
      font-weight: 700;
      line-height: 1.3;
      letter-spacing: -0.01em;
      margin: 0;
    }

    p {
      margin: 0;
    }

    a {
      color: inherit;
      text-decoration-thickness: 1px;
      text-underline-offset: 3px;
    }

    img,
    svg {
      max-width: 100%;
    }

    ::selection {
      background-color: ${theme.highlight};
      color: ${theme.accentContrast};
    }

    :focus-visible {
      outline: 3px solid ${theme.focusRing};
      outline-offset: 2px;
      border-radius: 4px;
    }

    #main-content:focus {
      outline: none;
    }

    @media (prefers-reduced-motion: reduce) {
      html,
      body {
        scroll-behavior: auto;
      }

      *,
      *::after,
      *::before {
        animation-duration: 0.001ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.001ms !important;
        scroll-behavior: auto !important;
      }
    }
  `;
};
