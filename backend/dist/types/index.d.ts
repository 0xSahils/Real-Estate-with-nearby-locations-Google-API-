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
    listedDate: Date;
    status: 'available' | 'sold' | 'rented' | 'under_offer';
    agent?: {
        name: string;
        phone: string;
        email: string;
    };
    features?: {
        parking: boolean;
        furnished: boolean;
        petFriendly: boolean;
        balcony: boolean;
        garden: boolean;
    };
}
export interface NearbyAmenity {
    type: AmenityType;
    name: string;
    address: string;
    distance: number;
    duration: number;
    placeId: string;
    rating?: number;
    userRatingsTotal?: number;
    coordinates: {
        lat: number;
        lng: number;
    };
    priceLevel?: number;
    photos?: string[];
}
export type AmenityType = 'school' | 'hospital' | 'restaurant' | 'shopping_mall' | 'bank' | 'atm' | 'gas_station' | 'pharmacy' | 'gym' | 'park' | 'bus_station' | 'subway_station' | 'airport';
export interface SearchFilters {
    city?: string;
    minPrice?: number;
    maxPrice?: number;
    propertyType?: Property['propertyType'];
    minBedrooms?: number;
    maxBedrooms?: number;
    minBathrooms?: number;
    maxBathrooms?: number;
    minArea?: number;
    maxArea?: number;
    amenities?: string[];
    features?: Partial<Property['features']>;
    coordinates?: {
        lat: number;
        lng: number;
        radius: number;
    };
}
export interface SearchQuery extends SearchFilters {
    sortBy?: 'price' | 'listedDate' | 'area' | 'relevance';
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
    filters: SearchFilters;
    searchTime: number;
}
export interface NearbyAmenitiesResponse {
    property: {
        id: string;
        title: string;
        coordinates: {
            lat: number;
            lng: number;
        };
    };
    amenities: {
        [key in AmenityType]?: NearbyAmenity[];
    };
    searchRadius: number;
    timestamp: Date;
}
export interface ApiResponse<T = any> {
    success: boolean;
    data?: T;
    error?: {
        message: string;
        code: string;
        details?: any;
    };
    meta?: {
        timestamp: Date;
        requestId: string;
        version: string;
    };
}
export interface CacheEntry<T = any> {
    data: T;
    timestamp: Date;
    ttl: number;
}
export interface GoogleMapsPlace {
    place_id: string;
    name: string;
    formatted_address: string;
    geometry: {
        location: {
            lat: number;
            lng: number;
        };
    };
    rating?: number;
    user_ratings_total?: number;
    price_level?: number;
    photos?: Array<{
        photo_reference: string;
        height: number;
        width: number;
    }>;
    types: string[];
}
export interface DistanceMatrixElement {
    distance: {
        text: string;
        value: number;
    };
    duration: {
        text: string;
        value: number;
    };
    status: string;
}
export interface DatabaseConfig {
    uri: string;
    options: {
        maxPoolSize: number;
        serverSelectionTimeoutMS: number;
        socketTimeoutMS: number;
        bufferMaxEntries: number;
    };
}
export interface RedisConfig {
    url: string;
    password?: string;
    db: number;
    retryDelayOnFailover: number;
    maxRetriesPerRequest: number;
}
//# sourceMappingURL=index.d.ts.map