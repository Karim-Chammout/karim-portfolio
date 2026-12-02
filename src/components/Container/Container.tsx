import { css } from '@emotion/react';
import styled from '@emotion/styled';

import { ThemeType } from '../../theme';

export const Container = styled('div')(
  ({ theme }: { theme?: ThemeType }) => css`
    width: 100%;
    margin: 0 auto;
    padding: 0 1.25rem;
    max-width: ${theme?.maxWidth ?? '1170px'};

    @media (max-width: 768px) {
      padding: 0 1rem;
    }
  `
);
