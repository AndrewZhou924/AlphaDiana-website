# Optimized homepage integration

The local `diana` homepage integrates the user-supplied `alphadiana-website.html` from `alpha-three-websites.zip`, on PR head `ca8291270b441d03e85e13e0019305a9fa22ab47`. Layout, diagrams, examples and compressed figures follow that file. Input and image hashes are recorded in `src/components/OptimizedHome/provenance.json`.

The page remains part of the existing Docusaurus app. Markup is server-rendered from `markup.ts`; styles are scoped to the homepage, and interaction listeners/observers are removed when leaving it. No new runtime dependency is introduced. `/p-preview/` retains the original P implementation and content; it is a historical comparison, not a synchronized copy of the optimized homepage.

Restores the OpenCode Podman prerequisite, states the judge=True condition for action/failure annotations, and limits snapshots to supported verifiers. API diagram selection reveals the corresponding code tab. Clipboard controls report success only after copying succeeds and give an explicit failure message otherwise. No model experiments or deployment configuration changes are included.

Local validation (2026-11-30): `npm run typecheck`, `npm run build`, and `git diff --check` passed. Chrome checks cover 390/760/1024/1440 px, all interactive diagram nodes and code tabs, copy success/failure, figure dialogs where present, fragment links, duplicate IDs, and two SPA round trips through `/p-preview/`. No browser runtime errors or viewport overflow were observed. Desktop and phone screenshots were compared with the supplied HTML; the hero geometry and typography match. P remains noindex and its source is unchanged. Other browser engines and model execution were not tested. Validation preceded submission to the existing review PR. No merge or production deployment is included.

## Language, logic, results and navigation consistency review

Aligned macro/micro, native harness/sandbox/runner roles, offline comparisons, session reuse and output-token efficiency; retained paper-supported memory findings with a direct figure citation. Project navigation consistently uses the three website origins, while explicit GitHub links keep repository targets. Wrapped code-tab indicators follow the active tab geometry; the Apollo/Hebe mobile flow arrows retain their downward direction after selection. The current local typecheck, production build and browser regression checks passed. The initial input comparison above describes the original integration; later label/content changes are intentional and recorded in the consistency review. AlphaHebe HTTPS availability and the external Diana memory-documentation conflict remain external follow-ups. No remote publication was performed.

## Interface copy polish

Removed forced uppercase from the current homepage labels, headings, table headers and diagram controls. Labels now use sentence case with tighter letter spacing; project names, technical acronyms, literal commands and formal citation titles retain their spelling. Introductory copy and interactive descriptions use shorter, more natural sentences. Result datasets, figure structure, links, anchors, code blocks and copied citations are unchanged. Typecheck, production build, desktop/mobile screenshots and the existing interaction checks passed; no uppercase text-transform remains in the current homepage. The historical comparison page is retained. This revision is intended for the existing review PR; no merge or production deployment is included.

## Restore original Diana figures

Restored the four original release figures to their corresponding sections: positioning, execution and measurement (including the original benchmark result panels), system architecture, and the Python interface. The existing interactive guides remain alongside them and use separate, unnumbered labels. Captions, alternative text, intrinsic dimensions, lazy loading, and keyboard-accessible enlargement are included. The enlargement control sits below the image so it cannot cover plotted values. Expanded figures support horizontal scrolling on phones.

The four existing `static/img/release/` assets are reused byte-for-byte. Their pinned source revision, paths and SHA-256 hashes are recorded separately from the supplied HTML provenance. No images, data, examples, citations, link targets or historical-page content were changed.

Validation: TypeScript and the production build passed. Chrome at 390/760/1024/1440 px passed the existing interaction and navigation checks, including all 19 diagram nodes, five tabs, API/code synchronization, clipboard success/failure and SPA cleanup. All four original images loaded with their expected intrinsic dimensions and correct section placement. Enlargement passed keyboard opening, Escape/button closing, focus restoration and phone keyboard scrolling; scroll position resets between figures. No runtime errors or page overflow were observed. Code blocks and link targets match the merged homepage; source image bytes match the existing tracked files. Desktop and phone screenshots were reviewed.

PR #4 was already merged when this revision began. This follow-up starts from its merged main commit `1d4cba06b54665e79ae54fd17621e8e1739515dc` and is submitted for review without merging or changing deployment settings.
