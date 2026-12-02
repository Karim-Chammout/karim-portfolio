import { css } from '@emotion/react';
import styled from '@emotion/styled';

import { ThemeType } from '../../theme';

export const Wrapper = styled('div')(
  ({ theme }: { theme?: ThemeType }) => css`
    position: fixed;
    inset: 0;
    display: flex;
    box-sizing: border-box;
    overflow-y: auto;
    padding: 2.5rem 1.25rem;
    background-color: ${theme?.body};
    color: ${theme?.text};
    font-family:
      'iA Writer Quattro', ui-monospace, SFMono-Regular, Menlo, Consolas, 'Liberation Mono',
      monospace;
    font-size: clamp(1rem, 0.96rem + 0.2vw, 1.0625rem);
    line-height: 1.7;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-rendering: optimizeLegibility;
  `
);

export const Content = styled('div')(
  ({ theme }: { theme?: ThemeType }) => css`
    width: 100%;
    max-width: ${theme?.maxWidth ?? '46rem'};
    margin: auto;
  `
);

export const Label = styled('p')(
  ({ theme }: { theme?: ThemeType }) => css`
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: ${theme?.muted};
    margin-bottom: 0.75rem;

    &::before {
      content: '';
      width: 0.5rem;
      height: 0.5rem;
      background-color: ${theme?.highlight};
      border-radius: 2px;
    }
  `
);

export const Title = styled('h1')(
  ({ theme }: { theme?: ThemeType }) => css`
    font-size: clamp(1.8rem, 5vw, 2.4rem);
    font-weight: 700;
    line-height: 1.3;
    letter-spacing: -0.01em;
    margin: 0;
    color: ${theme?.text};
  `
);

export const Text = styled('p')(
  ({ theme }: { theme?: ThemeType }) => css`
    color: ${theme?.muted};
    margin: 0.75rem 0 1.75rem;
  `
);

export const Actions = styled('div')(css`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.5rem;
`);

const actionStyles = ({ theme }: { theme?: ThemeType }) => css`
  padding: 0;
  font: inherit;
  color: ${theme?.text};
  text-decoration: underline;
  text-decoration-color: ${theme?.highlight};
  text-decoration-thickness: 2px;
  text-underline-offset: 3px;
  background: none;
  border: 0;
  cursor: pointer;

  &:hover {
    text-decoration-color: ${theme?.text};
  }

  &:focus-visible {
    outline: 2px solid ${theme?.focusRing};
    outline-offset: 3px;
    border-radius: 2px;
  }
`;

export const ReloadButton = styled('button')(actionStyles);

export const HomeLink = styled('a')(actionStyles);
