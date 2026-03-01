import React from 'react';
import type { Photo } from '../data/types';

interface PhotoCardProps {
  photo: Photo;
}

const PhotoCard: React.FC<PhotoCardProps> = ({ photo }) => {
  return (
    <div className="photo-card" style={{ border: '1px solid #ccc', padding: '10px', borderRadius: '8px' }}>
      <img
        src={photo.url}
        alt={photo.title}
        style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '4px' }}
      />
      <h3>{photo.title}</h3>
      <p><strong>Location:</strong> {photo.location}</p>
      <p><strong>Date:</strong> {new Date(photo.date).toLocaleDateString()}</p>
    </div>
  );
};

export default PhotoCard;
