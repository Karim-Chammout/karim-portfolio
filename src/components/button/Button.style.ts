import { css } from '@emotion/react';
import styled from '@emotion/styled';

import { ThemeType } from '../../theme';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';

const baseStyles = ({ theme }: { theme?: ThemeType }) => css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: max-content;
  padding: 0.75rem 1.6rem;
  border-radius: ${theme?.radiusSm ?? '6px'};
  border: 1px solid transparent;
  cursor: pointer;
  text-align: center;
  text-decoration: none;
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  line-height: 1.2;
  transition:
    background-color 0.18s ease,
    color 0.18s ease,
    border-color 0.18s ease,
    transform 0.18s ease;

  &:active {
    transform: translateY(1px);
  }

  @media (max-width: 768px) {
    font-size: 0.95rem;
    padding: 0.7rem 1.25rem;
  }

  @media (max-width: 320px) {
    font-size: 0.8rem;
  }
`;

const variantStyles = ({ theme, variant }: { theme?: ThemeType; variant: ButtonVariant }) => {
  switch (variant) {
    case 'secondary':
      return css`
        background-color: transparent;
        border-color: ${theme?.border};
        color: ${theme?.text};

        &:hover {
          border-color: ${theme?.highlight};
          color: ${theme?.highlight};
        }
      `;
    case 'ghost':
      return css`
        background-color: transparent;
        border-color: transparent;
        color: ${theme?.text};
        padding-inline: 0.5rem;

        &:hover {
          color: ${theme?.highlight};
        }
      `;
    case 'primary':
    default:
      return css`
        background-color: ${theme?.text};
        border-color: ${theme?.text};
        color: ${theme?.body};

        &:hover {
          background-color: ${theme?.highlight};
          border-color: ${theme?.highlight};
          color: ${theme?.accentContrast};
        }
      `;
  }
};

const disabledStyles = ({ theme }: { theme?: ThemeType }) => css`
  background-color: ${theme?.secondaryText};
  border-color: ${theme?.secondaryText};
  color: ${theme?.body};
  pointer-events: none;
  opacity: 0.7;
`;

export const StyledButton = styled('button')(
  ({
    theme,
    variant = 'primary',
    disabled,
  }: {
    theme?: ThemeType;
    variant?: ButtonVariant;
    disabled?: boolean;
  }) => css`
    ${baseStyles({ theme })}
    ${variantStyles({ theme, variant })}
    ${disabled && disabledStyles({ theme })}
  `
);

export const LinkButton = styled('a')(
  ({ theme, variant = 'primary' }: { theme?: ThemeType; variant?: ButtonVariant }) => css`
    ${baseStyles({ theme })}
    ${variantStyles({ theme, variant })}
  `
);
