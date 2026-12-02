import { ThemeProvider } from '@emotion/react';
import { errorPage, site } from 'content/siteContent';
import { ThemeContext } from 'globals/context';
import { Component, ReactNode, useContext, useEffect } from 'react';

import { darkTheme, lightTheme } from '../../theme';
import {
  Actions,
  Content,
  HomeLink,
  Label,
  ReloadButton,
  Text,
  Title,
  Wrapper,
} from './ErrorBoundary.style';

const ErrorFallback = () => {
  const { selectedTheme } = useContext(ThemeContext);
  const theme = selectedTheme === 'light' ? lightTheme : darkTheme;

  useEffect(() => {
    const { body, documentElement } = document;
    const previousBodyOverflow = body.style.overflow;
    const previousRootOverflow = documentElement.style.overflow;
    const previousTitle = document.title;

    body.style.overflow = 'hidden';
    documentElement.style.overflow = 'hidden';
    document.title = `${errorPage.title} · ${site.name}`;

    return () => {
      body.style.overflow = previousBodyOverflow;
      documentElement.style.overflow = previousRootOverflow;
      document.title = previousTitle;
    };
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <Wrapper>
        <Content>
          <Label>{errorPage.label}</Label>
          <Title>{errorPage.title}</Title>
          <Text>{errorPage.description}</Text>
          <Actions>
            <ReloadButton type="button" onClick={() => window.location.reload()}>
              {errorPage.reload}
            </ReloadButton>
            <HomeLink href="/">{errorPage.home}</HomeLink>
          </Actions>
        </Content>
      </Wrapper>
    </ThemeProvider>
  );
};

interface ErrorBoundaryState {
  hasError: boolean;
}

interface ErrorBoundaryProps {
  children: ReactNode;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    const { hasError } = this.state;
    const { children } = this.props;

    if (hasError) {
      return <ErrorFallback />;
    }

    return children;
  }
}

export default ErrorBoundary;
