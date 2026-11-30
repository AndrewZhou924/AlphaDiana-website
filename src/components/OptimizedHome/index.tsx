import React, {useEffect, useRef} from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import content from './metadata.json';
import markup from './markup';
import initializeHomepage from './interactions';
import './styles.css';

export default function OptimizedHome() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => initializeHomepage(root.current!), []);
  return <Layout title={content.title} description={content.description} noFooter>
    <Head>
      <body className="optimized-home-page"/>
      <link rel="preconnect" href="https://fonts.googleapis.com"/>
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/>
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400&display=swap" rel="stylesheet"/>
    </Head>
    <div ref={root} className="optimized-home" data-project="diana" dangerouslySetInnerHTML={{__html: markup}}/>
  </Layout>;
}
