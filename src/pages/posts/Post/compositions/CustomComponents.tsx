import { Highlight, Language, Prism, themes } from 'prism-react-renderer';
import { ReactNode } from 'react';

import { imgUrlFor } from '../../../../client';
import { Post } from '../../types';
import { HighlightedText, Link } from '../Post.style';
import IFramePreview from './IFramePreview';

// prism-react-renderer only ships a fixed set of grammars. Unknown languages
// fall back to plain markup so a post can never crash the page at render time.
const normalizeLanguage = (language?: string): Language => {
  const requested = (language || '').trim().toLowerCase();

  if (requested && requested in Prism.languages) {
    return requested as Language;
  }

  return 'markup' as Language;
};

const StyledImage = (value: NonNullable<Post['mainImage']>) => {
  const imgLink = imgUrlFor(value).url();

  return <img src={imgLink} alt="" loading="lazy" decoding="async" />;
};

const CustomCodeBlock = (language: string, code: string) => {
  return (
    <Highlight theme={themes.dracula} code={code.trim()} language={normalizeLanguage(language)}>
      {({ className, style, tokens, getLineProps, getTokenProps }) => (
        <pre
          className={className}
          style={{
            ...style,
            borderRadius: '8px',
            overflowX: 'auto',
            padding: '1rem',
          }}
        >
          {tokens.map((line, lineIndex) => (
            <div key={lineIndex} {...getLineProps({ line })}>
              {line.map((token, tokenIndex) => (
                <span key={tokenIndex} {...getTokenProps({ token })} />
              ))}
            </div>
          ))}
        </pre>
      )}
    </Highlight>
  );
};

const CustomLink = (children: ReactNode, href: string) => {
  return (
    <Link href={href} target="_blank" rel="noreferrer">
      {children}
    </Link>
  );
};

export default {
  types: {
    image: ({ value }: { value: NonNullable<Post['mainImage']> }) => StyledImage(value),
    code: ({ value: { language, code } }: { value: { language: string; code: string } }) =>
      CustomCodeBlock(language, code),
    iFrame: ({ value: { url } }: { value: { url: string } }) => IFramePreview(url),
  },
  marks: {
    link: ({ children, value: { href } }: { children: ReactNode; value: { href: string } }) =>
      CustomLink(children, href),
    highlight: ({ children }: { children: ReactNode }) => (
      <HighlightedText>{children}</HighlightedText>
    ),
  },
};
