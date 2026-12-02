import { footer, site } from 'content/siteContent';
import { Link } from 'react-router-dom';

import { Links, SocialLink, Text, Wrapper } from './Footer.style';

const Footer = () => {
  return (
    <Wrapper>
      <Text>
        <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
          {footer.copyright(new Date().getFullYear())}
        </Link>
      </Text>
      <Links>
        {site.socialLinks.map((link) => (
          <SocialLink key={link.name} href={link.href} target="_blank" rel="noopener noreferrer">
            {link.name}
          </SocialLink>
        ))}
      </Links>
    </Wrapper>
  );
};

export default Footer;
