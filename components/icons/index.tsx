
import React from 'react';

const iconProps = {
  className: "w-5 h-5",
  strokeWidth: "2",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
};

export const ChartIcon = () => (
  <svg {...iconProps} strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 3v18h18" />
    <path d="m19 9-5 5-4-4-3 3" />
  </svg>
);

export const BitcoinIcon = () => (
  <svg {...iconProps} strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.74 12.5h2.52a1.75 1.75 0 0 0 0-3.5h-2.52" />
    <path d="M10.74 16.5h2.52a1.75 1.75 0 0 0 0-3.5h-2.52" />
    <path d="M13.26 7.5v1.75" />
    <path d="M13.26 18.25v-1.75" />
    <path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z" />
  </svg>
);

export const BrainIcon = () => (
    <svg {...iconProps} strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2a3 3 0 0 0-3 3v1" />
      <path d="M12 21a3 3 0 0 0 3-3v-1" />
      <path d="M15 6a3 3 0 0 0-3-3" />
      <path d="M9 6a3 3 0 0 1 3-3" />
      <path d="M15 6a3 3 0 0 1-3 3" />
      <path d="M9 6a3 3 0 0 0 3 3" />
      <path d="M9 18a3 3 0 0 0 3 3" />
      <path d="M15 18a3 3 0 0 1-3 3" />
      <path d="M9 18a3 3 0 0 1 3-3" />
      <path d="M15 18a3 3 0 0 0-3-3" />
      <path d="M2 12a3 3 0 0 1 3-3" />
      <path d="M22 12a3 3 0 0 0-3-3" />
      <path d="M5 12a3 3 0 0 0 3 3" />
      <path d="M19 12a3 3 0 0 1-3 3" />
      <path d="M5 12a3 3 0 0 1-3-3" />
      <path d="M19 12a3 3 0 0 0 3-3" />
    </svg>
  );

export const FlashIcon = () => (
  <svg {...iconProps} strokeLinecap="round" strokeLinejoin="round">
    <path d="m13 2-3 9h9L7 22l3-9H3z" />
  </svg>
);

export const UploadIcon = () => (
  <svg className="mx-auto h-12 w-12 text-dark-text-secondary" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
