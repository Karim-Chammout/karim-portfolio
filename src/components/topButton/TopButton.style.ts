import { css } from '@emotion/react';
import styled from '@emotion/styled';

import { ThemeType } from '../../theme';

export const Wrapper = styled('button')(
  ({ theme }: { theme?: ThemeType }) => css`
    position: fixed;
    bottom: 1.5rem;
    right: 1.5rem;
    z-index: 999;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 48px;
    height: 48px;
    padding: 0;
    color: ${theme?.text};
    background-color: ${theme?.surface};
    border: 1px solid ${theme?.border};
    border-radius: ${theme?.radiusPill ?? '999px'};
    box-shadow: ${theme?.shadowSm};
    cursor: pointer;
    opacity: 0.8;
    visibility: visible;
    transform: translateY(0);
    transition:
      opacity 0.2s ease,
      transform 0.2s ease,
      background-color 0.2s ease;
    transition:
      opacity 0.2s ease,
      transform 0.2s ease,
      visibility 0.2s ease,
      background-color 0.2s ease;

    &[data-visible='true'] {
      opacity: 1;
      visibility: visible;
      transform: translateY(0);
    }

    &:hover {
      opacity: 1;
      background-color: ${theme?.text};
      color: ${theme?.body};
      border-color: ${theme?.text};
      transform: scale(1.1);
    }

    @media (max-width: 480px) {
      bottom: 1rem;
      right: 1rem;
      width: 42px;
      height: 42px;
    }
  `
);
