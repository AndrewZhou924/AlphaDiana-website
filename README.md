# AlphaDiana website

Public website and documentation for [AlphaDiana](https://alphadiana.org/), built with Docusaurus 3.9.2 and React 19. The evaluation runtime lives in the [AlphaDiana repository](https://github.com/tmlr-group/AlphaDiana).

## Content and sources

| Content | Source record |
| --- | --- |
| Homepage wording, setup examples and release figures | [Public AlphaDiana release at `9eaeaf6`](https://github.com/tmlr-group/AlphaDiana/tree/9eaeaf639e9a77db56d2ca398fabeaa47046cdba), recorded in `release-sync.json` |
| Imported documentation | [AlphaDiana-dev at `5721533`](https://github.com/AndrewZhou924/AlphaDiana-dev/tree/5721533be9c1d66a2e37c6dadc99b0c6ce284c90), with page hashes and editorial changes in `docs-sync.json` |
| Published paper scores and findings | [arXiv:2610.20675v1](https://arxiv.org/abs/2610.20675v1), with figure and citation references in [PAPER-CONTENT-AUDIT.md](PAPER-CONTENT-AUDIT.md) |

Use each page's recorded source revision when updating its commands and API examples. The homepage supports OpenCode CLI and Python workflows; the documentation also includes the DirectLLM baseline.

- `src/components/OptimizedHome/` contains the homepage and interactive guides.
- `src/data/publication.ts` stores the shared paper links and citation, with author order from the arXiv v1 title page.
- `docs/paper.mdx` presents the paper's results, including 72 answer-based scores from Figure 5.
- `static/img/release/`, `static/img/readme/` and `static/img/paper/` retain the source figures.
- `/p-preview/` and `/paper-preview` provide alternative page presentations.

Preserve source-specific scores, protocols, prerequisites and attribution when updating content. Validation records identify their checked revision and date.

## Local development

Use Node.js 20 or newer:

```bash
npm ci
npm run start
```

Validate and preview the production build:

```bash
npm run typecheck
npm run build
npm run serve
```

The production build is written to `build/`.

## Deployment

Cloudflare Pages builds `main` for [alphadiana.org](https://alphadiana.org/). The Pages project is `alphadiana`.

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Build command | `npm run build` |
| Build output directory | `build` |
| Root directory | `/` |
| Environment variable | `NODE_VERSION=20` |

Response headers are maintained in `static/_headers` and copied into the production build.

## Publication boundary

Keep this repository limited to the files required to build the public site.
Do not commit `.env` files, API keys, local run outputs, datasets, experiment
artifacts, paper-review material, or backend services. Values shown in command
examples must remain environment-variable placeholders rather than credentials.
