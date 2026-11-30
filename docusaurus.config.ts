import { productTagline, paperUrl, codeUrl } from './src/data/publication';
import type * as Preset from '@docusaurus/preset-classic';
import type { Config } from '@docusaurus/types';
import { themes as prismThemes } from 'prism-react-renderer';

const config: Config = {
  title: 'AlphaDiana',
  tagline: productTagline,
  favicon: 'img/brand/blue-arrow-logo-transparent.png',

  future: {
    v4: true,
  },

  // Canonical production origin used for metadata and generated absolute URLs.
  url: 'https://alphadiana.org',
  baseUrl: '/',

  organizationName: 'tmlr-group',
  projectName: 'AlphaDiana',

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          lastVersion: 'current',
          versions: {
            current: {
              label: 'Latest',
              path: '',
            },
          },
          // Edit links stay disabled until these docs are published in a
          // publicly editable source repository.
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themes: ['@docusaurus/theme-mermaid'],

  markdown: {
    mermaid: true,
  },

  themeConfig: {
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'AlphaDiana',
      logo: {
        alt: 'AlphaDiana Logo',
        src: 'img/brand/blue-arrow-logo.svg',
      },
      items: [
        { href: 'https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/README.md', label: 'Docs', position: 'left' },
        { href: paperUrl, label: 'Paper', position: 'left' },
        { href: codeUrl, label: 'GitHub', position: 'right' },
      ],
    },
    footer: {
      style: 'dark',
      copyright: `Copyright © ${new Date().getFullYear()} AlphaDiana. Built with Docusaurus. All rights reserved. For technical questions and discussions, please open an issue on <a href="https://github.com/tmlr-group/AlphaDiana/issues" target="_blank" rel="noopener noreferrer">GitHub</a>.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['python', 'bash', 'yaml', 'toml', 'json', 'diff'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
