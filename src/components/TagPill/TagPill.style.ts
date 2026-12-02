import { css } from '@emotion/react';
import styled from '@emotion/styled';

import { ThemeType } from '../../theme';

export const Wrapper = styled('button')(
  ({ theme }: { theme?: ThemeType }) => css`
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.2rem 0.65rem;
    font: inherit;
    font-size: 0.8rem;
    line-height: 1.5;
    color: ${theme?.text};
    background-color: ${theme?.surfaceMuted};
    border: 1px solid ${theme?.border};
    border-radius: ${theme?.radiusPill ?? '999px'};
    cursor: pointer;
    transition:
      color 0.15s ease,
      background-color 0.15s ease,
      border-color 0.15s ease;

    &:hover {
      border-color: ${theme?.text};
    }

    &:focus-visible {
      outline: 2px solid ${theme?.focusRing};
      outline-offset: 2px;
    }

    &[aria-pressed='true'] {
      color: ${theme?.accentContrast};
      background-color: ${theme?.highlight};
      border-color: ${theme?.highlight};
    }

    @media (prefers-reduced-motion: reduce) {
      transition: none;
    }
  `
);
