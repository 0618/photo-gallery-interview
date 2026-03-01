import { useState, useMemo } from 'react';
import type { Photo, FilterType } from '../data/types';

export const usePhotoGallery = (photos: Photo[]) => {
  const [filterType, setFilterType] = useState<FilterType>('none');
  const [selectedFilterValue, setSelectedFilterValue] = useState<string>('all');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  // TODO: Implement filtering logic
  const filteredPhotos = useMemo(() => {
    return photos;
  }, [photos]);

  // TODO: Implement unique filter options logic
  const filterOptions = useMemo(() => {
    return [];
  }, [photos, filterType]);

  const toggleSortOrder = () => setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');

  return {
    filteredPhotos,
    filterType,
    setFilterType,
    selectedFilterValue,
    setSelectedFilterValue,
    sortOrder,
    toggleSortOrder,
    filterOptions
  };
};
