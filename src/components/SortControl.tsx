import React from 'react';
import './SortControl.css';

type SortDirection = 'asc' | 'desc';

interface SortControlProps {
  direction: SortDirection;
  onToggle: () => void;
}

export const SortControl: React.FC<SortControlProps> = ({
  direction,
  onToggle,
}) => {
  return (
    <div className="sort-control">
      <button
        className="sort-button"
        onClick={onToggle}
        aria-label={`Sort by popularity ${direction === 'desc' ? 'ascending' : 'descending'}`}
      >
        Sort by Popularity: {direction === 'desc' ? '↓ High to Low' : '↑ Low to High'}
      </button>
    </div>
  );
};

