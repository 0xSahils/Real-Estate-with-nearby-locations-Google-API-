import React, { useState } from 'react';
import { SearchFilters } from '../types';

interface SearchFormProps {
  onSearch: (filters: SearchFilters) => void;
  loading?: boolean;
}

const SearchForm: React.FC<SearchFormProps> = ({ onSearch, loading }) => {
  const [filters, setFilters] = useState<SearchFilters>({
    city: '',
    sortBy: 'listedDate',
    sortOrder: 'desc'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(filters);
  };

  const handleChange = (field: keyof SearchFilters, value: any) => {
    setFilters(prev => ({
      ...prev,
      [field]: value === '' ? undefined : value
    }));
  };

  return (
    <div className="search-form">
      <form onSubmit={handleSubmit} className="form">
        <div className="form-row">
          <div className="form-group">
            <label>City</label>
            <input
              type="text"
              value={filters.city || ''}
              onChange={(e) => handleChange('city', e.target.value)}
              placeholder="Enter city name"
            />
          </div>

          <div className="form-group">
            <label>Property Type</label>
            <select
              value={filters.propertyType || ''}
              onChange={(e) => handleChange('propertyType', e.target.value)}
            >
              <option value="">All Types</option>
              <option value="apartment">Apartment</option>
              <option value="house">House</option>
              <option value="villa">Villa</option>
              <option value="plot">Plot</option>
              <option value="commercial">Commercial</option>
            </select>
          </div>

          <div className="form-group">
            <label>Min Bedrooms</label>
            <select
              value={filters.minBedrooms || ''}
              onChange={(e) => handleChange('minBedrooms', e.target.value ? Number(e.target.value) : undefined)}
            >
              <option value="">Any</option>
              <option value="1">1+</option>
              <option value="2">2+</option>
              <option value="3">3+</option>
              <option value="4">4+</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Min Price (₹)</label>
            <input
              type="number"
              value={filters.minPrice || ''}
              onChange={(e) => handleChange('minPrice', e.target.value ? Number(e.target.value) : undefined)}
              placeholder="Minimum price"
            />
          </div>

          <div className="form-group">
            <label>Max Price (₹)</label>
            <input
              type="number"
              value={filters.maxPrice || ''}
              onChange={(e) => handleChange('maxPrice', e.target.value ? Number(e.target.value) : undefined)}
              placeholder="Maximum price"
            />
          </div>

          <div className="form-group">
            <label>Sort By</label>
            <select
              value={filters.sortBy || 'listedDate'}
              onChange={(e) => handleChange('sortBy', e.target.value)}
            >
              <option value="listedDate">Date Listed</option>
              <option value="price">Price</option>
              <option value="area">Area</option>
            </select>
          </div>

          <div className="form-group">
            <label>Order</label>
            <select
              value={filters.sortOrder || 'desc'}
              onChange={(e) => handleChange('sortOrder', e.target.value)}
            >
              <option value="desc">High to Low</option>
              <option value="asc">Low to High</option>
            </select>
          </div>
        </div>

        <button type="submit" disabled={loading} className="search-button">
          {loading ? 'Searching...' : 'Search Properties'}
        </button>
      </form>
    </div>
  );
};

export default SearchForm;
