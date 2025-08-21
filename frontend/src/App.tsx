import React, { useState, useEffect } from 'react';
import SearchForm from './components/SearchForm';
import PropertyGrid from './components/PropertyGrid';
import Pagination from './components/Pagination';
import { searchProperties, getNearbyAmenities } from './services/api';
import { Property, SearchFilters, SearchResponse, AmenitiesResponse } from './types';
import './App.css';

function App() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalCount: 0,
    hasNext: false,
    hasPrev: false
  });
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [amenities, setAmenities] = useState<AmenitiesResponse | null>(null);
  const [showAmenities, setShowAmenities] = useState(false);

  // Load initial properties
  useEffect(() => {
    handleSearch({});
  }, []);

  const handleSearch = async (filters: SearchFilters) => {
    setLoading(true);
    setError(null);
    
    try {
      const response: SearchResponse = await searchProperties(filters);
      setProperties(response.properties);
      setPagination(response.pagination);
    } catch (err) {
      setError('Failed to search properties');
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (page: number) => {
    // You would typically store the current filters and include the page
    handleSearch({ page });
  };

  const handlePropertyClick = (id: string) => {
    const property = properties.find(p => p._id === id);
    setSelectedProperty(property || null);
  };

  const handleShowAmenities = async (id: string) => {
    try {
      setLoading(true);
      const amenitiesData = await getNearbyAmenities(id, ['school', 'hospital', 'restaurant']);
      setAmenities(amenitiesData);
      setShowAmenities(true);
    } catch (err) {
      setError('Failed to load amenities');
      console.error('Amenities error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>BhuExpert Property Search</h1>
        <p>Find your perfect property with nearby amenities</p>
      </header>

      <main className="app-main">
        <SearchForm onSearch={handleSearch} loading={loading} />
        
        <div className="results-section">
          <div className="results-header">
            <h2>Properties ({pagination.totalCount} found)</h2>
          </div>
          
          <PropertyGrid
            properties={properties}
            loading={loading}
            error={error}
            onPropertyClick={handlePropertyClick}
            onShowAmenities={handleShowAmenities}
          />
          
          <Pagination
            currentPage={pagination.currentPage}
            totalPages={pagination.totalPages}
            onPageChange={handlePageChange}
            hasNext={pagination.hasNext}
            hasPrev={pagination.hasPrev}
          />
        </div>
      </main>

      {/* Property Details Modal */}
      {selectedProperty && (
        <div className="modal-overlay" onClick={() => setSelectedProperty(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedProperty(null)}>×</button>
            <h2>{selectedProperty.title}</h2>
            <p><strong>Location:</strong> {selectedProperty.location.address}</p>
            <p><strong>Price:</strong> ₹{selectedProperty.price.toLocaleString()}</p>
            <p><strong>Area:</strong> {selectedProperty.area} sq ft</p>
            <p><strong>Bedrooms:</strong> {selectedProperty.bedrooms}</p>
            <p><strong>Bathrooms:</strong> {selectedProperty.bathrooms}</p>
            <p><strong>Description:</strong> {selectedProperty.description}</p>
            <div className="amenities-list">
              <strong>Amenities:</strong>
              {selectedProperty.amenities.map((amenity, index) => (
                <span key={index} className="amenity-tag">{amenity}</span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Amenities Modal */}
      {showAmenities && amenities && (
        <div className="modal-overlay" onClick={() => setShowAmenities(false)}>
          <div className="modal-content amenities-modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowAmenities(false)}>×</button>
            <h2>Nearby Amenities - {amenities.property.title}</h2>
            
            {Object.entries(amenities.amenities).map(([type, places]) => (
              <div key={type} className="amenity-section">
                <h3>{type.charAt(0).toUpperCase() + type.slice(1)}s</h3>
                {places.length > 0 ? (
                  <ul className="amenity-list">
                    {places.map((place, index) => (
                      <li key={index} className="amenity-item">
                        <strong>{place.name}</strong>
                        <p>{place.address}</p>
                        <p>Distance: {(place.distance / 1000).toFixed(1)} km</p>
                        {place.rating && <p>Rating: {place.rating}/5</p>}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>No {type}s found nearby</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
