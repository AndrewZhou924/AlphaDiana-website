import React from 'react';
import ReleaseIdentity from '../components/ReleaseIdentity';
import release from '../data/release.json';
export default function PComparison() { return <ReleaseIdentity release={release} project="diana" variant="P" preview/>; }
