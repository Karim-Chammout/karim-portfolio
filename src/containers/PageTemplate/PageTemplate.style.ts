import { css } from '@emotion/react';
import styled from '@emotion/styled';

import { ThemeType } from '../../theme';

export const SkipLink = styled('a')(
  ({ theme }: { theme?: ThemeType }) => css`
    position: absolute;
    left: 1rem;
    top: -100px;
    z-index: 200;
    padding: 0.75rem 1.25rem;
    background-color: ${theme?.text};
    color: ${theme?.body};
    border-radius: ${theme?.radiusSm ?? '6px'};
    text-decoration: none;
    font-weight: 600;
    transition: top 0.15s ease;

    &:focus {
      top: 1rem;
    }
  `
);

export const Main = styled('main')(css`
  display: block;
  min-height: 60vh;
  padding-top: clamp(2.5rem, 6vw, 4rem);
`);
