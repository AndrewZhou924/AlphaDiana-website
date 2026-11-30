import React from 'react';
import ReleaseIdentity from '../components/ReleaseIdentity';
import release from '../data/release.json';
// Keep the historical paper-preview route working with the current release.
export function ResearchHome({paperLayout = false}: {paperLayout?: boolean}) {
  return <ReleaseIdentity release={release} project="diana" variant="A"/>;
}
export default ResearchHome;
