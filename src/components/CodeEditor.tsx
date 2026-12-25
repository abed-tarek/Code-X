import { Highlight } from 'prism-react-renderer';
import type { KeyboardEvent } from 'react';
import { codeTheme } from './CodeBlock';

/** Keeps the new line as far in as the last one, and goes further in after "{" or "[". */
function indentNewLine(event: KeyboardEvent<HTMLTextAreaElement>) {
  if (event.key !== 'Enter' || event.nativeEvent.isComposing || event.ctrlKey || event.metaKey) return;
  const { value, selectionStart } = event.currentTarget;
  const line = value.slice(value.lastIndexOf('\n', selectionStart - 1) + 1, selectionStart);
  const indent = /^ */.exec(line)![0] + (/[{[(]\s*$/.test(line) ? '  ' : '');
  // Unlike setting the value, this keeps the browser's undo history. It is
  // marked as outdated, but nothing has replaced it.
  if (indent && document.execCommand('insertText', false, `\n${indent}`)) event.preventDefault();
}

/** A text box with colored code drawn behind its transparent letters. */
export function CodeEditor({ value, onChange, onRun, label, problemLine }: { value: string; onChange: (value: string) => void; onRun: () => void; label: string; problemLine?: number }) {
  return (
    <div className="code-editor" dir="ltr">
      <div>
        <Highlight code={value} language="javascript" theme={codeTheme}>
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
          wrap="off"
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
              event.preventDefault();
              onRun();
            } else indentNewLine(event);
          }}
        />
      </div>
    </div>
  );
}
