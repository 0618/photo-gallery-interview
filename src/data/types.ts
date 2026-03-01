export interface Photo {
  id: string;
  url: string;
  title: string;
  location: string;
  date: string; // ISO string format
}

export type FilterType = 'location' | 'date' | 'none';
