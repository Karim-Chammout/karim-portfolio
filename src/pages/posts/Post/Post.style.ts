import { css } from '@emotion/react';
import styled from '@emotion/styled';

import { ThemeType } from '../../../theme';

export const Article = styled('article')(css`
  padding-bottom: 4rem;
`);

export const Header = styled('header')(css`
  margin-bottom: 1.5rem;
`);

export const Title = styled('h1')(
  ({ theme }: { theme?: ThemeType }) => css`
    font-size: clamp(1.8rem, 5vw, 2.4rem);
    color: ${theme?.text};
  `
);

export const Meta = styled('div')(
  ({ theme }: { theme?: ThemeType }) => css`
    display: flex;
    flex-direction: column;
    color: ${theme?.muted};
    font-size: 0.9rem;
    margin-top: 0.75rem;

    time {
      font-variant-numeric: tabular-nums;
    }
  `
);

export const Tags = styled('div')(
  ({ theme }: { theme?: ThemeType }) => css`
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
    margin-top: 0.6rem;
    font-size: 0.8rem;
    color: ${theme?.muted};
  `
);

export const Description = styled('p')(
  ({ theme }: { theme?: ThemeType }) => css`
    color: ${theme?.secondaryText};
    font-size: 1.05em;
    margin: 1.25rem 0;
  `
);

export const Image = styled('img')(
  ({ theme }: { theme?: ThemeType }) => css`
    display: block;
    width: 100%;
    height: auto;
    margin: 2rem 0;
    background-color: ${theme?.surfaceMuted};
    border-radius: ${theme?.radiusMd ?? '10px'};
  `
);

export const Prose = styled('div')(
  ({ theme }: { theme?: ThemeType }) => css`
    color: ${theme?.text};

    & > p {
      margin: 0 0 1.1rem;
    }

    & > h2 {
      font-size: 1.35rem;
      margin: 2.25rem 0 0.75rem;
    }

    & > h3 {
      font-size: 1.15rem;
      margin: 1.75rem 0 0.5rem;
    }

    & > ul,
    & > ol {
      margin: 0 0 1.1rem;
      padding-left: 1.4rem;
    }

    & li {
      margin-bottom: 0.4rem;
    }

    & a {
      text-decoration: underline;
      text-decoration-color: ${theme?.highlight};
      text-decoration-thickness: 2px;
      text-underline-offset: 3px;

      &:hover {
        text-decoration-color: ${theme?.text};
      }
    }

    & blockquote {
      margin: 1.5rem 0;
      padding-left: 1rem;
      border-left: 3px solid ${theme?.highlight};
      color: ${theme?.muted};
    }

    & img {
      height: auto;
      border-radius: ${theme?.radiusMd ?? '10px'};
    }

    & pre {
      margin: 1.5rem 0;
    }

    & :not(pre) > code {
      background-color: ${theme?.surfaceMuted};
      padding: 0.1em 0.35em;
      border-radius: 4px;
      font-size: 0.9em;
    }

    .unknown__pt__mark__highlight {
      background-color: ${theme?.highlight};
      color: ${theme?.accentContrast};
    }
  `
);

export const Link = styled('a')(
  ({ theme }: { theme?: ThemeType }) => css`
    color: ${theme?.text};
    text-decoration: underline;
    text-decoration-color: ${theme?.highlight};
    text-underline-offset: 3px;

    &:hover {
      text-decoration-color: ${theme?.text};
    }
  `
);

export const HighlightedText = styled('mark')(
  ({ theme }: { theme?: ThemeType }) => css`
    padding: 0 3px;
    color: ${theme?.accentContrast};
    background-color: ${theme?.highlight};
    border-radius: 3px;
  `
);

export const Divider = styled('hr')(
  ({ theme }: { theme?: ThemeType }) => css`
    margin: 3rem 0;
    border: 0;
    border-top: 1px solid ${theme?.border};
  `
);

export const CommentsHeading = styled('h2')(
  ({ theme }: { theme?: ThemeType }) => css`
    font-size: 1.15rem;
    color: ${theme?.text};
  `
);

export const CommentsIntro = styled('p')(
  ({ theme }: { theme?: ThemeType }) => css`
    color: ${theme?.muted};
    margin: 0.4rem 0 1.5rem;
  `
);

export const Form = styled('form')(css`
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  max-width: 32rem;
`);

export const Label = styled('label')(
  ({ theme }: { theme?: ThemeType }) => css`
    display: flex;
    flex-direction: column;
    gap: 0.3rem;
    font-size: 0.9rem;
    color: ${theme?.muted};
  `
);

const fieldStyles = ({ theme }: { theme?: ThemeType }) => css`
  width: 100%;
  padding: 0.55rem 0.7rem;
  font: inherit;
  color: ${theme?.text};
  background-color: ${theme?.surface};
  border: 1px solid ${theme?.border};
  border-radius: ${theme?.radiusSm ?? '6px'};

  &:focus {
    border-color: ${theme?.text};
    outline: none;
  }

  &:focus-visible {
    outline: 2px solid ${theme?.focusRing};
    outline-offset: 1px;
  }

  &[data-invalid] {
    border-color: #d04545;
  }
`;

export const Input = styled('input')(fieldStyles);

export const TextArea = styled('textarea')(
  ({ theme }: { theme?: ThemeType }) => css`
    ${fieldStyles({ theme })}
    resize: vertical;
  `
);

export const ButtonWrapper = styled('div')(css`
  margin-top: 0.25rem;
`);

export const Success = styled('div')(
  ({ theme }: { theme?: ThemeType }) => css`
    padding: 1rem 1.25rem;
    margin-bottom: 1.5rem;
    background-color: ${theme?.surfaceMuted};
    border: 1px solid ${theme?.border};
    border-radius: ${theme?.radiusSm ?? '6px'};

    h3 {
      font-size: 1.05rem;
      margin-bottom: 0.3rem;
    }

    p {
      color: ${theme?.muted};
    }
  `
);

export const CommentItem = styled('article')(
  ({ theme }: { theme?: ThemeType }) => css`
    padding: 1.25rem 0;
    border-top: 1px solid ${theme?.border};
  `
);

export const CommentHeader = styled('div')(css`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.35rem;
`);

export const CommentName = styled('p')(css`
  font-weight: 700;
  text-transform: capitalize;
`);

export const CommentDate = styled('p')(
  ({ theme }: { theme?: ThemeType }) => css`
    color: ${theme?.muted};
    font-size: 0.9rem;
    font-variant-numeric: tabular-nums;
  `
);

export const CommentText = styled('p')(css`
  overflow-wrap: break-word;
`);
