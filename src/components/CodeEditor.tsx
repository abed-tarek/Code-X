import { Highlight } from 'prism-react-renderer';
import type { KeyboardEvent } from 'react';
import { codeTheme } from './CodeBlock';

type Language = 'javascript' | 'markup' | 'css' | 'text';

/** A line that ends like this has something inside it on the next line. */
const opens: Record<Language, RegExp> = {
  javascript: /[{[(]\s*$/,
  css: /\{\s*$/,
  text: /(?!)/,
  markup: /<(?!br\b|hr\b|img\b|input\b|link\b|meta\b)[a-z][^<>]*>\s*$/i,
};

/** Keeps the new line as far in as the last one, and goes further in where something opens. */
function indentNewLine(event: KeyboardEvent<HTMLTextAreaElement>, language: Language) {
  if (event.key !== 'Enter' || event.nativeEvent.isComposing || event.ctrlKey || event.metaKey) return;
  const { value, selectionStart } = event.currentTarget;
  const line = value.slice(value.lastIndexOf('\n', selectionStart - 1) + 1, selectionStart);
  const indent = /^ */.exec(line)![0] + (opens[language].test(line) ? '  ' : '');
  // Unlike setting the value, this keeps the browser's undo history. It is
  // marked as outdated, but nothing has replaced it.
  if (indent && document.execCommand('insertText', false, `\n${indent}`)) event.preventDefault();
}

/** A text box with colored code drawn behind its transparent letters. */
export function CodeEditor({ value, onChange, onRun, label, language = 'javascript', problemLine }: {
  value: string;
  onChange: (value: string) => void;
  /** Ctrl or Cmd with Enter. */
  onRun?: () => void;
  label: string;
  /** Long lines of HTML and CSS wrap. Those of JavaScript stay whole, as they are read in columns more often. */
  language?: Language;
  problemLine?: number;
}) {
  return (
    <div className={language === 'javascript' ? 'code-editor' : 'code-editor wraps'} dir="ltr">
      <div>
        <Highlight code={value} language={language} theme={codeTheme}>
          {({ tokens, getTokenProps }) => (
            <pre aria-hidden="true">
              {tokens.map((line, i) => (
                <div key={i} className={i + 1 === problemLine ? 'problem' : undefined}>
                  <span className="line-number">{i + 1}</span>
                  {line.map((token, j) => (
                    <span key={j} {...getTokenProps({ token })} />
                  ))}
                </div>
              ))}
            </pre>
          )}
        </Highlight>
        <textarea
          value={value}
          aria-label={label}
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          wrap={language === 'javascript' ? 'off' : 'soft'}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
              event.preventDefault();
              onRun?.();
            } else indentNewLine(event, language);
          }}
        />
      </div>
    </div>
  );
}
