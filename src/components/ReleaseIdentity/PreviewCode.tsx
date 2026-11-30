import React from 'react';
import CodeBlock from '@theme/CodeBlock';
import {Prism} from 'prism-react-renderer';
import styles from './styles.module.css';

// Prism's bundled languages omit BibTeX. These display tokens cover our
// citation literals; this is not a BibTeX parser or content transformation.
Prism.languages.bibtex ??= {
  comment: /%.*/,
  keyword: /@[a-zA-Z]+/,
  property: /^[\t ]*[a-zA-Z][\w-]*(?=\s*=)/m,
  string: {pattern: /(=\s*)(?:\{(?:[^{}]|\{[^{}]*\})*\}|"(?:\\.|[^"\\])*")/, lookbehind: true, greedy: true},
  number: /\b\d+\b/,
  punctuation: /[{},=]/,
};

/** Docusaurus owns tokenization, escaping and copying; colors are preview-scoped. */
export default function PreviewCode({code, language, showTitle = true}: {code: string; language: string; showTitle?: boolean}) {
  const title = ({bash: 'Bash', python: 'Python', bibtex: 'BibTeX'} as Record<string, string>)[language] ?? language;
  return <div className={styles.editorCode}><CodeBlock language={language} title={showTitle ? title : undefined}>{code}</CodeBlock></div>;
}
