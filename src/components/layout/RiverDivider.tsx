import React from 'react';

interface RiverDividerProps {
  bgClass?: string;
}

export const RiverDivider: React.FC<RiverDividerProps> = ({ bgClass = 'bg-surface-ice' }) => {
  return (
    <div className={`relative h-12 ${bgClass} overflow-hidden`} aria-hidden="true">
      <svg className="w-full h-full" viewBox="0 0 1440 48" fill="none" preserveAspectRatio="none">
        <path
          d="M-20 28 C 340 4, 620 44, 980 20 C 1200 6, 1340 32, 1460 18"
          stroke="#7DD3FC"
          strokeOpacity="0.45"
          strokeWidth="2"
        />
        <path
          d="M-20 34 C 360 12, 660 48, 1020 26 C 1220 14, 1360 36, 1460 24"
          stroke="#00BCE4"
          strokeOpacity="0.3"
          strokeWidth="1.25"
        />
      </svg>
    </div>
  );
};
