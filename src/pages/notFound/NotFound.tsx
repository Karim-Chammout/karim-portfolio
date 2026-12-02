import { Seo } from 'components';
import { notFound, site } from 'content/siteContent';

import { BackLink, H1, Text, Wrapper } from './NotFound.style';

const NotFound = () => {
  return (
    <>
      <Seo title={`${notFound.title} · ${site.name}`} description={notFound.description} noIndex />
      <Wrapper>
        <H1>{notFound.title}</H1>
        <Text>{notFound.description}</Text>
        <BackLink to={notFound.cta.href}>{notFound.cta.label}</BackLink>
      </Wrapper>
    </>
  );
};

export default NotFound;
