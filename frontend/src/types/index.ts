export interface Property {
  _id: string;
  title: string;
  description: string;
  price: number;
  location: {
    city: string;
    state: string;
    pincode: string;
    coordinates: {
      lat: number;
      lng: number;
    };
    address: string;
  };
  propertyType: 'apartment' | 'house' | 'villa' | 'plot' | 'commercial';
  bedrooms: number;
  bathrooms: number;
  area: number;
  amenities: string[];
  images: string[];
  listedDate: string;
  status: 'available' | 'sold' | 'rented' | 'under_offer';
  features?: {
    parking: boolean;
    furnished: boolean;
    petFriendly: boolean;
    balcony: boolean;
    garden: boolean;
  };
}

export interface SearchFilters {
  city?: string;
  minPrice?: number;
  maxPrice?: number;
  propertyType?: Property['propertyType'];
  minBedrooms?: number;
  sortBy?: 'price' | 'listedDate' | 'area';
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

export interface SearchResponse {
  properties: Property[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalCount: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

export interface NearbyAmenity {
  type: string;
  name: string;
  address: string;
  distance: number;
  duration: number;
  placeId: string;
  rating?: number;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface AmenitiesResponse {
  property: {
    id: string;
    title: string;
    coordinates: { lat: number; lng: number };
  };
  amenities: {
    [key: string]: NearbyAmenity[];
  };
  searchRadius: number;
}
