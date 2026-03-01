import type { Photo } from './types';

export const mockPhotos: Photo[] = [
  {
    id: '1',
    url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb',
    title: 'Beautiful Yosemite',
    location: 'Yosemite',
    date: '2023-05-15',
  },
  {
    id: '2',
    url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05',
    title: 'Lush Forest',
    location: 'Nature Reserve',
    date: '2022-11-20',
  },
  {
    id: '3',
    url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e',
    title: 'Sunlight in the Trees',
    location: 'Nature Reserve',
    date: '2023-08-01',
  },
  {
    id: '4',
    url: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470',
    title: 'Mountain Lake',
    location: 'Swiss Alps',
    date: '2021-07-10',
  },
  {
    id: '5',
    url: 'https://images.unsplash.com/photo-1472396961695-1ad2037f345c',
    title: 'Stunning Coastline',
    location: 'California',
    date: '2023-12-05',
  },
  // Add more photos if needed for senior level performance testing
];
