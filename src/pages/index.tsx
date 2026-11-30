import React from 'react';
import OptimizedHome from '../components/OptimizedHome';

// Preserve the historical paper-preview entry point.
export function ResearchHome({paperLayout = false}: {paperLayout?: boolean}) {
  return <OptimizedHome/>;
}
export default ResearchHome;
