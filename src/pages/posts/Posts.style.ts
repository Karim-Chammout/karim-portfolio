import { css } from '@emotion/react';
import styled from '@emotion/styled';
import { Link } from 'react-router-dom';

import { ThemeType } from '../../theme';

export const Page = styled('div')(css`
  padding-bottom: 4rem;
`);

export const H1 = styled('h1')(
  ({ theme }: { theme?: ThemeType }) => css`
    font-size: clamp(1.9rem, 5vw, 2.5rem);
    color: ${theme?.text};
  `
);

export const Description = styled('p')(
  ({ theme }: { theme?: ThemeType }) => css`
    color: ${theme?.muted};
    margin-top: 0.75rem;
    max-width: 55ch;
  `
);

export const SearchWrapper = styled('div')(css`
  margin-top: 2rem;
`);

export const SearchInput = styled('input')(
  ({ theme }: { theme?: ThemeType }) => css`
    width: 100%;
    padding: 0.6rem 0.75rem;
    font: inherit;
    color: ${theme?.text};
    background-color: ${theme?.surfaceMuted};
    border: 1px solid ${theme?.border};
    border-radius: ${theme?.radiusSm ?? '6px'};

    &::placeholder {
      color: ${theme?.muted};
    }

    &:focus {
      outline: none;
      border-color: ${theme?.text};
      background-color: ${theme?.surface};
    }

    &:focus-visible {
      outline: 2px solid ${theme?.focusRing};
      outline-offset: 2px;
    }
  `
);

export const TagFilter = styled('section')(css`
  margin-top: 1.5rem;
`);

export const TagFilterLabel = styled('h2')(
  ({ theme }: { theme?: ThemeType }) => css`
    font-size: 0.8rem;
    font-weight: 700;
    letter-spacing: 0.02em;
    text-transform: uppercase;
    color: ${theme?.muted};
    margin-bottom: 0.6rem;
  `
);

export const TagList = styled('div')(css`
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
`);

export const TagCount = styled('span')(css`
  color: inherit;
  opacity: 0.6;
  font-variant-numeric: tabular-nums;
`);

export const List = styled('div')(css`
  margin-top: 2.5rem;
`);

export const YearGroup = styled('section')(
  ({ theme }: { theme?: ThemeType }) => css`
    & + & {
      margin-top: 2rem;
    }

    ul {
      margin: 0;
      padding: 0;
      list-style: none;
      border-top: 1px solid ${theme?.border};
    }
  `
);

export const YearHeading = styled('h2')(
  ({ theme }: { theme?: ThemeType }) => css`
    font-size: 0.9rem;
    font-weight: 700;
    color: ${theme?.muted};
    font-variant-numeric: tabular-nums;
    margin-bottom: 0.5rem;
  `
);

export const Row = styled('div')(
  ({ theme }: { theme?: ThemeType }) => css`
    display: grid;
    grid-template-columns: 4.5rem minmax(0, 1fr) auto;
    align-items: baseline;
    gap: 1rem;
    padding: 0.8rem 0;
    border-bottom: 1px solid ${theme?.border};

    &:hover [data-title],
    &:focus-within [data-title] {
      text-decoration: underline;
      text-decoration-color: ${theme?.highlight};
      text-decoration-thickness: 2px;
      text-underline-offset: 3px;
    }

    @media (max-width: 700px) {
      grid-template-columns: minmax(0, 1fr);
      gap: 0.3rem;
      padding: 0.85rem 0;
    }
  `
);

export const DateText = styled('time')(
  ({ theme }: { theme?: ThemeType }) => css`
    font-size: 0.85rem;
    color: ${theme?.muted};
    font-variant-numeric: tabular-nums;
  `
);

export const RowTitle = styled(Link)(
  ({ theme }: { theme?: ThemeType }) => css`
    font-size: 1.05rem;
    font-weight: 700;
    line-height: 1.4;
    color: ${theme?.text};
    text-decoration: none;
    overflow-wrap: break-word;
  `
);

export const RowTags = styled('div')(css`
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 0.35rem;

  button {
    font-size: 0.75rem;
    padding: 0.1rem 0.5rem;
  }

  @media (max-width: 700px) {
    justify-content: flex-start;
    margin-top: 0.2rem;
  }
`);

export const Empty = styled('p')(
  ({ theme }: { theme?: ThemeType }) => css`
    color: ${theme?.muted};
    margin-top: 2.5rem;
  `
);
