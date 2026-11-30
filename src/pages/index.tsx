import React from 'react';
import Layout from '@theme/Layout';
import Hero from '@site/src/components/Hero';
import CodeBlock from '@theme/CodeBlock';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import release from '../data/release.json';
import styles from './release.module.css';

// Compatibility export keeps the existing paper-preview route available.
export function ResearchHome({paperLayout = false}: {paperLayout?: boolean}) {
  return <Layout title={release.name} description={release.tagline}>
    <Hero title={release.name} description={release.tagline}
      primaryButtonText="Documentation" primaryButtonLink={release.docs}
      secondaryButtonText="GitHub" secondaryButtonLink={release.repo}
      paperButtonText="Paper" paperButtonLink={release.paper}/>
    <main className={styles.content}><ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]} components={{
      h2: ({children}) => <h2 id={String(children).toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-')}>{children}</h2>,
      img: ({src,alt}) => <img src={src} alt={alt ?? ''} loading="lazy"/>,
      pre: ({children}) => <>{children}</>,
      code: ({className,children}) => className?.startsWith('language-') ? <CodeBlock language={className.slice(9)}>{String(children).replace(/\n$/, '')}</CodeBlock> : <code>{children}</code>,
    }}>{release.body}</ReactMarkdown></main>
  </Layout>;
}
export default ResearchHome;
