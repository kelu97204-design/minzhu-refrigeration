import React from 'react';
import { asset } from './assets.js';

// Original COOLMEIKE trademark extracted with transparent background.
export function BrandMark() {
  return (
    <span className="brand-emblem">
      <img src={asset('assets/coolmeike-logo.png')} alt="COOLMEIKE 库美克" />
    </span>
  );
}
