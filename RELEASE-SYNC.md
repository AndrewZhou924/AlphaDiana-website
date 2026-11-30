# Website content and presentation

The default homepage now integrates the user-authored HTML in `src/components/OptimizedHome/`. `markup.ts` contains its readable HTML/SVG; `styles.css` isolates the supplied styling; `interactions.ts` manages browser behavior and route cleanup. See `A-REVIEW.md` and `provenance.json` for the source and scope.

`src/data/release.json` and `release-sync.json` retain the original pinned release snapshot used by `/p-preview/`. P is a historical comparison, while the optimized homepage includes the user's revised explanations and interactive diagrams. Existing archived guides and original source figures remain available.

No model experiments or hosting configuration changes are included. Keep this proposal in its review PR until design review is complete.
