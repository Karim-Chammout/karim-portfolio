import { Seo } from 'components';
import { home, seo, site } from 'content/siteContent';

import profileImg from '../../assets/images/profileImg.jpg';
import {
  Building,
  BuildingLabel,
  BuildingLink,
  BuildingLinks,
  BuildingText,
  Contact,
  EmailLink,
  H1,
  H2,
  Intro,
  IntroText,
  Page,
  Portrait,
  PortraitFrame,
  PostsLink,
  SocialLink,
  SocialLinks,
  Text,
} from './Home.style';

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    url: seo.siteUrl,
    image: `${seo.siteUrl}og.png`,
    jobTitle: site.role,
    description: home.intro,
    email: `mailto:${site.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.location.city,
      addressCountry: 'DE',
    },
    sameAs: site.socialLinks.map((link) => link.href),
    knowsAbout: [
      'TypeScript',
      'React',
      'Node.js',
      'GraphQL',
      'PostgreSQL',
      'PHP',
      'Laravel',
      'Docker',
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: site.name,
    url: seo.siteUrl,
  },
];

const Home = () => {
  return (
    <>
      <Seo path="/" jsonLd={jsonLd} />
      <Page>
        <Intro>
          <IntroText>
            <H1>{home.title}</H1>
            <Text>{home.intro}</Text>
          </IntroText>
          <PortraitFrame>
            <Portrait src={profileImg} alt={home.portraitAlt} loading="eager" decoding="async" />
          </PortraitFrame>
        </Intro>
        <Text>{home.body}</Text>
        <Text>{home.note}</Text>

        <PostsLink to={home.postsCta.href}>
          {home.postsCta.label} <span aria-hidden="true">→</span>
        </PostsLink>

        <Building>
          <BuildingLabel>{home.building.label}</BuildingLabel>
          <BuildingText>
            <strong>{home.building.name}</strong>: {home.building.description}
          </BuildingText>
          <BuildingLinks>
            <BuildingLink
              href={home.building.links.live.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {home.building.links.live.label} <span aria-hidden="true">↗</span>
            </BuildingLink>
            <BuildingLink
              href={home.building.links.frontend.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {home.building.links.frontend.label} <span aria-hidden="true">↗</span>
            </BuildingLink>
            <BuildingLink
              href={home.building.links.backend.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {home.building.links.backend.label} <span aria-hidden="true">↗</span>
            </BuildingLink>
          </BuildingLinks>
        </Building>

        <Contact id="contact">
          <H2>{home.contact.title}</H2>
          <Text>
            {home.contact.text} <EmailLink href={`mailto:${site.email}`}>{site.email}</EmailLink>.
          </Text>
          <SocialLinks>
            {site.socialLinks.map((link) => (
              <SocialLink
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.name}
              </SocialLink>
            ))}
          </SocialLinks>
        </Contact>
      </Page>
    </>
  );
};

export default Home;
