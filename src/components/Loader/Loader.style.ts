import { css } from '@emotion/react';
import styled from '@emotion/styled';

import { ThemeType } from '../../theme';

export const Wrapper = styled('div')(css`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: clamp(18rem, 45vh, 28rem);
  padding: 2rem 0;
`);

export const Terminal = styled('div')(
  ({ theme }: { theme?: ThemeType }) => css`
    width: min(21rem, 100%);
    overflow: hidden;
    background-color: ${theme?.surface};
    border: 1px solid ${theme?.border};
    border-radius: ${theme?.radiusMd ?? '10px'};
    box-shadow: ${theme?.shadowMd};
  `
);

export const TitleBar = styled('div')(
  ({ theme }: { theme?: ThemeType }) => css`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    padding: 0.55rem 0.75rem;
    background-color: ${theme?.surfaceMuted};
    border-bottom: 1px solid ${theme?.border};
  `
);

export const Dots = styled('div')(css`
  display: flex;
  gap: 0.35rem;
`);

export const Dot = styled('span')(css`
  width: 0.55rem;
  height: 0.55rem;
  border-radius: 50%;
  opacity: 0.85;

  &:nth-of-type(1) {
    background-color: #ff5f57;
  }

  &:nth-of-type(2) {
    background-color: #febc2e;
  }

  &:nth-of-type(3) {
    background-color: #28c840;
  }
`);

export const WindowTitle = styled('span')(
  ({ theme }: { theme?: ThemeType }) => css`
    font-size: 0.72rem;
    color: ${theme?.muted};
    font-variant-numeric: tabular-nums;
  `
);

export const Body = styled('div')(
  ({ theme }: { theme?: ThemeType }) => css`
    padding: 0.85rem 1rem 1rem;
    font-size: 0.82rem;
    color: ${theme?.text};
  `
);

export const Line = styled('p')(css`
  display: flex;
  align-items: baseline;
  gap: 0.45rem;
  white-space: nowrap;
`);

export const Prompt = styled('span')(
  ({ theme }: { theme?: ThemeType }) => css`
    color: ${theme?.muted};
    font-weight: 700;
    user-select: none;
  `
);

export const Cursor = styled('span')(
  ({ theme }: { theme?: ThemeType }) => css`
    color: ${theme?.text};
    animation: loader-blink 1.1s steps(1, end) infinite;

    @keyframes loader-blink {
      50% {
        opacity: 0;
      }
    }
  `
);

export const Progress = styled('div')(
  ({ theme }: { theme?: ThemeType }) => css`
    height: 3px;
    margin-top: 0.9rem;
    overflow: hidden;
    background-color: ${theme?.surfaceMuted};
    border-radius: ${theme?.radiusPill ?? '999px'};

    span {
      display: block;
      width: 40%;
      height: 100%;
      background-color: ${theme?.highlight};
      border-radius: inherit;
      animation: loader-progress 1.3s ease-in-out infinite;
    }

    @keyframes loader-progress {
      0% {
        transform: translateX(-110%);
      }

      100% {
        transform: translateX(360%);
      }
    }
  `
);

export const SrOnly = styled('span')(css`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`);
