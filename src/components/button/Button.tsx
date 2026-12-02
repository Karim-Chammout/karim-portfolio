import { ButtonVariant, LinkButton, StyledButton } from './Button.style';

const Button = ({
  text,
  href,
  newTab,
  onClick,
  disabled = false,
  variant = 'primary',
  type = 'button',
}: {
  text: string;
  href?: string;
  newTab?: boolean;
  onClick?: (() => Promise<void>) | (() => void);
  disabled?: boolean;
  variant?: ButtonVariant;
  type?: 'button' | 'submit';
}) => {
  if (href) {
    return (
      <LinkButton href={href} target={newTab ? '_blank' : '_self'} variant={variant}>
        {text}
      </LinkButton>
    );
  }

  return (
    <StyledButton disabled={disabled} onClick={onClick} variant={variant} type={type}>
      {text}
    </StyledButton>
  );
};

export default Button;
