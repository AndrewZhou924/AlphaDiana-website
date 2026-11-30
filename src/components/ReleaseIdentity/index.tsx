import React, {useRef, useState} from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import PreviewCode from './PreviewCode';
import styles from './styles.module.css';
import prose from './release.module.css';

type Release = {name: string; tagline: string; repo: string; docs: string; paper: string; body: string};
const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-');
function BrandMark({project, className}: {project: 'apollo' | 'diana'; className: string}) {
  return <svg className={className} viewBox={project === 'diana' ? '198 168 905 890' : '50 148 1155 930'} aria-hidden="true" focusable="false">
    <image href={`/img/brand/${project === 'diana' ? 'blue-arrow-logo' : 'red-a-logo'}.svg`} width="1254" height="1254"/>
  </svg>;
}

export default function ReleaseIdentity({release, project, variant = 'A', preview = false}: {release: Release; project: 'apollo' | 'diana'; variant?: 'A' | 'P'; preview?: boolean}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [figure, setFigure] = useState({src: '', caption: ''});
  // Snapshot stays intact: only presentation is adapted to the approved identity layout.
  const sections = release.body.split(/\n(?=## )/);
  const headings = [...release.body.matchAll(/^## (.+)$/gm)].map(m => m[1]);
  const navigation = headings.filter(h => /domain|feature|quick start|^install$|documentation|citation/i.test(h)).slice(0, 4);
  const identity = variant === 'A';
  const blocks = [...release.body.matchAll(/^```(\w+)\n([\s\S]*?)^```/gm)];
  const heroCode = blocks.find(b => b[1] === (project === 'diana' ? 'python' : 'bash')) ?? blocks[0];
  const installHeading = headings.find(h => /quick start|^install$/i.test(h));
  const cards = headings.filter(h => /^(domains|results|install|positioning|scope at a glance|quick start)$/i.test(h)).slice(0, 3);
  const components = {
    h2: ({children}: any) => <div className={styles.sectionHeading}><h2 id={slug(String(children))}>{children}</h2></div>,
    pre: ({children}: any) => <>{children}</>,
    code: ({className, children}: any) => className?.startsWith('language-')
      ? <PreviewCode language={className.slice(9)} code={String(children).replace(/\n$/, '')}/>
      : <code>{children}</code>,
    img: ({src, alt}: any) => <img className={prose.figure} src={src} alt={alt ?? ''} loading="lazy"
      role="button" tabIndex={0} aria-label={`Enlarge ${alt || 'figure'}`}
      onClick={() => {setFigure({src, caption: alt ?? ''}); dialog.current?.showModal();}}
      onKeyDown={e => {if (e.key === 'Enter' || e.key === ' ') {e.preventDefault(); setFigure({src, caption: alt ?? ''}); dialog.current?.showModal();}}}/>,
    table: ({children}: any) => <div className={prose.tableScroll} tabIndex={0}><table>{children}</table></div>,
  };
  return <Layout title={release.tagline} description={release.tagline} noFooter>
    <Head><body className="celestial-preview"/>{preview && <meta name="robots" content="noindex, nofollow"/>}</Head>
    <main className={`${styles.site} ${styles.paired} ${identity ? styles.identity : ''}`} data-project={project} data-variant={variant}>
      <a className={styles.skip} href="#content">Skip to content</a>
      <header className={styles.header}>
        <a className={styles.wordmark} href="#overview" aria-label={`${release.name} home`}><BrandMark project={project} className={styles.navLogo}/>{!identity && <span>{release.name}</span>}</a>
        <nav aria-label="Page sections">{navigation.map(h => <a key={h} href={`#${slug(h)}`}>{/citation/i.test(h) ? 'Citation' : h}</a>)}</nav>
        <a className={styles.headerPaper} href={release.paper}>Paper</a>
      </header>
      <section className={styles.hero} id="overview">
        <div className={styles.heroCopy}>
          {identity ? <><div className={styles.brandLockup}><BrandMark project={project} className={styles.identityLogo}/><h1>{release.name}</h1></div>
          <h2 className={styles.identitySubtitle}>{release.tagline}</h2></> : <><BrandMark project={project} className={styles.heroLogo}/><h1>{release.tagline}</h1></>}
          <div className={styles.actions}><a className={styles.primary} href={release.paper}>Paper</a><a href={release.repo}>GitHub</a><a href={release.docs}>Documentation</a></div>
        </div>
        {!identity && heroCode && <div className={styles.heroTerminal}>
          <div className={styles.terminalTitle}>{heroCode[1] === 'python' ? 'Python API' : 'Installation'}</div>
          <PreviewCode language={heroCode[1]} code={heroCode[2].trimEnd()} showTitle={false}/>
          <a href={installHeading ? `#${slug(installHeading)}` : release.docs}>Installation and full example</a>
        </div>}
      </section>
      {!identity && <nav className={styles.componentCards} aria-label="Explore the project">{cards.map(h => <a key={h} href={`#${slug(h)}`}><h2>{h}</h2></a>)}</nav>}
      <div id="content" className={prose.content}>
        {sections.map((section, i) => <section className={`${styles.section} ${prose.section}`} key={i}>
          <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]} components={components}>{section}</ReactMarkdown>
        </section>)}
      </div>
      <footer className={styles.footer}><div className={styles.footerPair}>
        <a href="https://alphaapollo.org/">Apollo</a><a href="https://alphadiana.org/">Diana</a><a href="https://github.com/tmlr-group/AlphaHebe">Hebe</a>
      </div><div className={styles.footerLinks}><a href={release.repo}>GitHub</a><a href={release.docs}>Documentation</a><a href="#overview">Back to top</a></div></footer>
      <dialog ref={dialog} className={styles.dialog} aria-label="Expanded research figure" onClick={e => {if (e.target === e.currentTarget) dialog.current?.close();}}>
        <button type="button" className={styles.close} onClick={() => dialog.current?.close()}>Close ×</button>
        {figure.src && <img src={figure.src} alt={figure.caption}/>}<p>{figure.caption}</p>
      </dialog>
    </main>
  </Layout>;
}
