import { css } from '@emotion/react';
import styled from '@emotion/styled';

import { ThemeType } from '../../theme';

export const Wrapper = styled('footer')(
  ({ theme }: { theme?: ThemeType }) => css`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem 1.5rem;
    margin-top: 4rem;
    padding: 2rem 0 5rem;
    border-top: 1px solid ${theme?.border};
    font-size: 0.9rem;
  `
);

export const Text = styled('p')(
  ({ theme }: { theme?: ThemeType }) => css`
    color: ${theme?.muted};
  `
);

export const Links = styled('div')(css`
  display: flex;
  flex-wrap: wrap;
  gap: 1.25rem;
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
