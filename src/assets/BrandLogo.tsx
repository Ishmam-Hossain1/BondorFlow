import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md';
  showTagline?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 'md', showTagline = false }) => {
  const iconSize = size === 'sm' ? 'w-8 h-8' : 'w-9 h-9';
  return (
    <div className="flex items-center gap-3">
      <svg
        className={`${iconSize} shrink-0`}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="36" height="36" rx="6" fill="#103B56" />
        <path
          d="M7 21L13 13H25L29 21H7Z"
          stroke="#2DD4BF"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M13 13V9H20V13"
          stroke="#F8FAFC"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M5 25C8 23.5 11 26.5 14 25C17 23.5 20 26.5 23 25C26 23.5 29 26.5 31 25"
          stroke="#0891B2"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <circle cx="24" cy="17" r="1.5" fill="#2DD4BF" />
        <circle cx="17" cy="17" r="1.5" fill="#F8FAFC" />
      </svg>
      <div className="flex flex-col">
        <span className="font-headline text-title-lg text-industrial-white tracking-tight leading-none">
          BondorFlow
        </span>
        {showTagline && (
          <span className="font-label text-[10px] uppercase tracking-widest text-turquoise-accent mt-1">
            Prototype Workspace
          </span>
        )}
      </div>
    </div>
  );
};
