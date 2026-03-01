import { useState, useMemo } from 'react';
import type { Photo, FilterType } from '../data/types';

export const usePhotoGallery = (photos: Photo[]) => {
  const [filterType, setFilterType] = useState<FilterType>('none');
  const [selectedFilterValue, setSelectedFilterValue] = useState<string>('all');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  const filteredPhotos = useMemo(() => {
    let result = [...photos];

    if (filterType !== 'none' && selectedFilterValue !== 'all') {
      result = result.filter(photo => {
        if (filterType === 'location') return photo.location === selectedFilterValue;
        if (filterType === 'date') return photo.date === selectedFilterValue;
        return true;
      });
    }

    result.sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      return sortOrder === 'asc' ? dateA - dateB : dateB - dateA;
    });

    return result;
  }, [photos, filterType, selectedFilterValue, sortOrder]);

  const filterOptions = useMemo(() => {
    if (filterType === 'none') return [];
    const values = photos.map(p => filterType === 'location' ? p.location : p.date);
    return Array.from(new Set(values));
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
