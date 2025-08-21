import React from 'react';
import { Property } from '../types';
import PropertyCard from './PropertyCard';

interface PropertyGridProps {
  properties: Property[];
  loading: boolean;
  error: string | null;
  onPropertyClick: (id: string) => void;
  onShowAmenities: (id: string) => void;
}

const PropertyGrid: React.FC<PropertyGridProps> = ({
  properties,
  loading,
  error,
  onPropertyClick,
  onShowAmenities
}) => {
  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading properties...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <p className="error-message">Error: {error}</p>
        <button onClick={() => window.location.reload()}>Try Again</button>
      </div>
    );
  }

  if (properties.length === 0) {
    return (
      <div className="no-results">
        <h3>No properties found</h3>
        <p>Try adjusting your search criteria</p>
      </div>
    );
  }

  return (
    <div className="property-grid">
      {properties.map((property) => (
        <PropertyCard
          key={property._id}
          property={property}
          onClick={onPropertyClick}
          onShowAmenities={onShowAmenities}
        />
      ))}
    </div>
  );
};

export default PropertyGrid;
