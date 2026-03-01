import React from 'react';
import type { FilterType } from '../data/types';

interface FilterDropdownProps {
  onFilterChange: (filterType: FilterType) => void;
}

const FilterDropdown: React.FC<FilterDropdownProps> = ({ onFilterChange }) => {
  return (
    <div className="filter-dropdown" style={{ margin: '20px' }}>
      <label htmlFor="filter-select">Filter By: </label>
      <select
        id="filter-select"
        onChange={(e) => onFilterChange(e.target.value as FilterType)}
        style={{ padding: '8px', borderRadius: '4px' }}
      >
        <option value="none">None</option>
        <option value="location">Location</option>
        <option value="date">Date</option>
      </select>
    </div>
  );
};

export default FilterDropdown;
