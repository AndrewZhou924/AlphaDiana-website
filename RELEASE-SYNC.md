# Release website: P layout

The main homepage uses the approved P layout: a split title/code hero, restrained brand color, original SVG logo, and rounded content panels. A is a separate typography proposal for review, not the default homepage.

Content and unchanged figures follow the pinned public release README recorded in release-sync.json. Relative documentation links resolve against that exact revision. Existing website documentation remains clearly archived; this is not a full migration of all old guides. No model experiments were run.

The layout reuses the existing project-owned Docusaurus paired template. It is not a new framework or an imported third-party theme. Homepage content lives in src/data/release.json; shared presentation lives in src/components/ReleaseIdentity. Keep the official SVG assets and their provenance.

Validation: npm run typecheck and npm run build; browser review checks code blocks against README, image loading/enlargement, no runtime errors, and 390/760/1440 px layouts. Preview-only routes and local comparison controls are excluded from publication.