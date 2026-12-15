import React from 'react';
import { RealisticRiverCanvas } from '../shared/RealisticRiverCanvas';

interface RiverDividerProps {
  bgClass?: string;
}

export const RiverDivider: React.FC<RiverDividerProps> = ({ bgClass = 'bg-surface-ice' }) => {
  return (
    <div className={`relative h-14 ${bgClass} overflow-hidden`} aria-hidden="true">
      <RealisticRiverCanvas
        preset="divider-wave"
        speed={1.08}
        className="w-full h-full"
      />
    </div>
  );
};
