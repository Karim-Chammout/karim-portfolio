import { css } from '@emotion/react';
import styled from '@emotion/styled';
import { NavLink } from 'react-router-dom';

import { ThemeType } from '../../theme';

export const NavSurface = styled('div')(
  ({ theme }: { theme?: ThemeType }) => css`
    position: sticky;
    top: 0;
    z-index: 100;
    background-color: ${theme?.headerBg ?? theme?.body};
    backdrop-filter: saturate(180%) blur(12px);
    border-bottom: 1px solid ${theme?.border};
  `
);

export const Nav = styled('nav')(
  ({ theme }: { theme?: ThemeType }) => css`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    max-width: ${theme?.maxWidth ?? '46rem'};
    margin: 0 auto;
    padding: 1rem 1.25rem;

    @media (max-width: 480px) {
      padding: 0.9rem 1rem;
    }
  `
);

export const ClockLink = styled(NavLink)(
  ({ theme }: { theme?: ThemeType }) => css`
    font-size: 0.95rem;
    font-variant-numeric: tabular-nums;
    color: ${theme?.text};
    text-decoration: none;
    white-space: nowrap;

    &:hover {
      text-decoration: underline;
      text-decoration-color: ${theme?.highlight};
      text-underline-offset: 4px;
    }
  `
);

export const Right = styled('div')(css`
  display: flex;
  align-items: center;
  gap: 1.25rem;
`);

export const PostsLink = styled(NavLink)(
  ({ theme }: { theme?: ThemeType }) => css`
    font-size: 0.95rem;
    color: ${theme?.muted};
    text-decoration: none;

    &:hover {
      color: ${theme?.text};
    }

    &.active {
      color: ${theme?.text};
      text-decoration: underline;
      text-decoration-color: ${theme?.highlight};
      text-underline-offset: 4px;
    }
  `
);

export const ToggleButton = styled('button')(
  ({ theme }: { theme?: ThemeType }) => css`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 2.25rem;
    height: 2.25rem;
    padding: 0;
    color: ${theme?.muted};
    background: transparent;
    border: 0;
    border-radius: ${theme?.radiusSm ?? '6px'};
    cursor: pointer;
    transition:
      color 0.18s ease,
      background-color 0.18s ease;

    &:hover {
      color: ${theme?.text};
      background-color: ${theme?.surfaceMuted};
    }
  `
);
