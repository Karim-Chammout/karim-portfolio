import { ReactNode, Suspense } from 'react';

import { Container, Footer, Navbar, ScrollToTop, TopButton } from '../../components';
import { Loader } from '../../components/Loader';
import { Main, SkipLink } from './PageTemplate.style';

const PageTemplate = ({ children }: { children: ReactNode }) => {
  return (
    <>
      <ScrollToTop />
      <SkipLink href="#main-content">Skip to content</SkipLink>
      <Navbar />
      <Container>
        <Suspense fallback={<Loader />}>
          <Main id="main-content" tabIndex={-1}>
            {children}
          </Main>
        </Suspense>
        <Footer />
      </Container>
      <TopButton />
    </>
  );
};

export default PageTemplate;
