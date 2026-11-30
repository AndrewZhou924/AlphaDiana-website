# A layout proposal

Main retains the approved P layout. This branch proposes A as the homepage: a centered official logo/title, Newsreader body text and syntax-highlighted code. The current release README content, original figures, commands, citation and documentation policy are unchanged.

Compare / (A) and /p-preview/ (P) in this PR preview. The comparison route is marked noindex. Both layouts share the same content object and presentation component; no second content snapshot is introduced. Keep this PR open until design review.

Validation: npm run typecheck, npm run build, and Edge browser checks at 390/760/1440 px for both layouts; verify original code blocks, image loading/enlargement, page anchors and runtime errors. No model runs or new deployment configuration.