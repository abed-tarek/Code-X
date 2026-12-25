import { Highlight, type PrismTheme } from 'prism-react-renderer';
import { RichText } from './RichText';

export const codeTheme: PrismTheme = {
  plain: { color: 'var(--code-ink)' },
  styles: [
    { types: ['tag', 'keyword', 'selector'], style: { color: 'var(--code-coral)' } },
    { types: ['string', 'attr-value'], style: { color: 'var(--code-sun)' } },
    { types: ['function', 'attr-name', 'property'], style: { color: 'var(--code-aqua)' } },
    { types: ['number', 'boolean'], style: { color: 'var(--code-pink)' } },
    { types: ['punctuation', 'operator', 'comment'], style: { color: 'var(--code-dim)' } },
  ],
};

export function CodeBlock({ code, language, caption }: { code: string; language: string; caption?: string }) {
  return (
    <figure className="code">
      <Highlight code={code} language={language} theme={codeTheme}>
        {({ tokens, getLineProps, getTokenProps }) => (
          <pre dir="ltr" tabIndex={0}>
            {tokens.map((line, i) => (
              <div key={i} {...getLineProps({ line })}>
                {tokens.length > 1 && <span className="line-number" aria-hidden="true">{i + 1}</span>}
                {line.map((token, j) => (
                  <span key={j} {...getTokenProps({ token })} />
                ))}
              </div>
            ))}
          </pre>
        )}
      </Highlight>
      {caption && <figcaption><RichText text={caption} /></figcaption>}
    </figure>
  );
}
