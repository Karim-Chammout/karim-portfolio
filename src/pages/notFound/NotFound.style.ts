import { css } from '@emotion/react';
import styled from '@emotion/styled';
import { Link } from 'react-router-dom';

import { ThemeType } from '../../theme';

export const Wrapper = styled('div')(css`
  min-height: 45vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  padding: 2rem 0 4rem;
`);

export const H1 = styled('h1')(
  ({ theme }: { theme?: ThemeType }) => css`
    font-size: clamp(1.6rem, 4vw, 2rem);
    color: ${theme?.text};
  `
);

export const Text = styled('p')(
  ({ theme }: { theme?: ThemeType }) => css`
    color: ${theme?.muted};
    margin: 0.75rem 0 1.5rem;
  `
);

export const BackLink = styled(Link)(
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
