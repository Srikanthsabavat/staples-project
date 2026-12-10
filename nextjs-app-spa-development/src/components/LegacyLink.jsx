import Link from 'next/link';
import React from 'react';

export default function LegacyLink(props) {
  // everything you pass in, plus legacyBehavior
  return <Link legacyBehavior {...props} />;
}