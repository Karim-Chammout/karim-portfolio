import { css } from '@emotion/react';
import styled from '@emotion/styled';
import { Link } from 'react-router-dom';

import { ThemeType } from '../../theme';

export const Page = styled('div')(css`
  padding-bottom: 4rem;
`);

export const Intro = styled('div')(css`
  margin-bottom: 1.5rem;
`);

export const IntroText = styled('div')(css`
  min-width: 0;
`);

export const PortraitFrame = styled('div')(
  ({ theme }: { theme?: ThemeType }) => css`
    width: 16rem;
    max-width: 100%;
    margin: 1.5rem auto;
    border-radius: ${theme?.radiusMd ?? '10px'};
    box-shadow: 8px 8px 0 ${theme?.highlight};

    @media (max-width: 600px) {
      width: 12rem;
    }
  `
);

export const Portrait = styled('img')(
  ({ theme }: { theme?: ThemeType }) => css`
    display: block;
    width: 100%;
    height: auto;
    border-radius: inherit;
    background-color: ${theme?.surfaceMuted};
  `
);

export const H1 = styled('h1')(
  ({ theme }: { theme?: ThemeType }) => css`
    font-size: clamp(1.9rem, 5vw, 2.5rem);
    color: ${theme?.text};
    margin-bottom: 1rem;
    text-align: center;

    @media (min-width: 600px) {
      text-align: left;
    }
  `
);

export const Text = styled('p')(
  ({ theme }: { theme?: ThemeType }) => css`
    color: ${theme?.text};
    margin-bottom: 1.1rem;
    text-align: center;

    @media (min-width: 600px) {
      text-align: left;
    }
  `
);

export const PostsLink = styled(Link)(
  ({ theme }: { theme?: ThemeType }) => css`
    display: inline-block;
    margin-top: 0.5rem;
    color: ${theme?.text};
    text-decoration: underline;
    text-decoration-color: ${theme?.highlight};
    text-decoration-thickness: 2px;
    text-underline-offset: 4px;

    &:hover {
      text-decoration-color: ${theme?.text};
    }
  `
);

export const Building = styled('section')(
  ({ theme }: { theme?: ThemeType }) => css`
    margin: 2.5rem 0 0;
    padding-top: 1.25rem;
    border-top: 1px solid ${theme?.border};
  `
);

export const BuildingLabel = styled('p')(
  ({ theme }: { theme?: ThemeType }) => css`
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: ${theme?.muted};
    margin-bottom: 0.5rem;

    &::before {
      content: '';
      width: 0.5rem;
      height: 0.5rem;
      background-color: ${theme?.highlight};
      border-radius: 2px;
    }
  `
);

export const BuildingText = styled('p')(
  ({ theme }: { theme?: ThemeType }) => css`
    color: ${theme?.text};
  `
);

export const BuildingLinks = styled('div')(css`
  display: flex;
  flex-wrap: wrap;
  gap: 1.25rem;
  margin-top: 0.7rem;
`);

export const BuildingLink = styled('a')(
  ({ theme }: { theme?: ThemeType }) => css`
    color: ${theme?.text};
    text-decoration: underline;
    text-decoration-color: ${theme?.highlight};
    text-decoration-thickness: 2px;
    text-underline-offset: 3px;

    &:hover {
      text-decoration-color: ${theme?.text};
    }
  `
);

export const Contact = styled('section')(css`
  margin-top: 3.5rem;
`);

export const H2 = styled('h2')(
  ({ theme }: { theme?: ThemeType }) => css`
    font-size: 1.1rem;
    color: ${theme?.text};
    margin-bottom: 0.75rem;
  `
);

export const EmailLink = styled('a')(
  ({ theme }: { theme?: ThemeType }) => css`
    color: ${theme?.text};
    text-decoration: underline;
    text-decoration-color: ${theme?.highlight};
    text-decoration-thickness: 2px;
    text-underline-offset: 3px;

    &:hover {
      text-decoration-color: ${theme?.text};
    }
  `
);

export const SocialLinks = styled('div')(css`
  display: flex;
  flex-wrap: wrap;
  gap: 1.25rem;
  margin-top: 1rem;
`);

export const SocialLink = styled('a')(
  ({ theme }: { theme?: ThemeType }) => css`
    color: ${theme?.muted};
    text-decoration: none;

    &:hover {
      color: ${theme?.text};
      text-decoration: underline;
      text-decoration-color: ${theme?.highlight};
      text-underline-offset: 4px;
    }
  `
);
