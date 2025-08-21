import React from 'react';
import { Property } from '../types';

interface PropertyCardProps {
  property: Property;
  onClick: (id: string) => void;
  onShowAmenities: (id: string) => void;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property, onClick, onShowAmenities }) => {
  const formatPrice = (price: number) => {
    if (price >= 10000000) {
      return `₹${(price / 10000000).toFixed(1)} Cr`;
    } else if (price >= 100000) {
      return `₹${(price / 100000).toFixed(1)} L`;
    }
    return `₹${price.toLocaleString()}`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <div className="property-card">
      <div className="property-image">
        {property.images && property.images.length > 0 ? (
          <img src={property.images[0]} alt={property.title} />
        ) : (
          <div className="no-image">No Image</div>
        )}
        <div className="property-type">{property.propertyType}</div>
      </div>

      <div className="property-content">
        <h3 className="property-title">{property.title}</h3>
        <p className="property-location">
          {property.location.city}, {property.location.state}
        </p>
        
        <div className="property-details">
          <span>{property.bedrooms} BHK</span>
          <span>{property.bathrooms} Bath</span>
          <span>{property.area} sq ft</span>
        </div>

        <div className="property-price">
          {formatPrice(property.price)}
        </div>

        <div className="property-amenities">
          {property.amenities.slice(0, 3).map((amenity, index) => (
            <span key={index} className="amenity-tag">{amenity}</span>
          ))}
          {property.amenities.length > 3 && (
            <span className="amenity-tag">+{property.amenities.length - 3} more</span>
          )}
        </div>

        <div className="property-features">
          {property.features?.parking && <span className="feature">🅿️ Parking</span>}
          {property.features?.furnished && <span className="feature">🏠 Furnished</span>}
          {property.features?.garden && <span className="feature">🌳 Garden</span>}
        </div>

        <div className="property-actions">
          <button 
            onClick={() => onClick(property._id)}
            className="btn-primary"
          >
            View Details
          </button>
          <button 
            onClick={() => onShowAmenities(property._id)}
            className="btn-secondary"
          >
            Nearby Places
          </button>
        </div>

        <div className="property-date">
          Listed: {formatDate(property.listedDate)}
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
