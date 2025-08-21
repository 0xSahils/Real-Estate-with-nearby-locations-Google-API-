"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GoogleMapsService = void 0;
const axios_1 = __importDefault(require("axios"));
class GoogleMapsService {
    constructor(apiKey) {
        this.baseUrl = 'https://maps.googleapis.com/maps/api';
        this.apiKey = apiKey;
        console.log('GoogleMapsService initialized with API key:', apiKey ? 'Present' : 'Missing');
        this.client = axios_1.default.create({
            baseURL: this.baseUrl,
            timeout: 10000,
            params: {
                key: this.apiKey,
            },
        });
        this.client.interceptors.request.use((config) => {
            console.log('Google Maps API request:', config.url, config.params);
            return config;
        }, (error) => {
            console.error('Google Maps API request error:', error);
            return Promise.reject(error);
        });
        this.client.interceptors.response.use((response) => {
            console.log('Google Maps API response:', response.status, response.config.url);
            return response;
        }, (error) => {
            console.error('Google Maps API response error:', error.response?.status, error.message);
            return Promise.reject(error);
        });
    }
    async searchNearbyPlaces(location, type, radius = 5000) {
        try {
            console.log('Searching nearby places:', { location, type, radius });
            const googleType = this.mapAmenityTypeToGoogleType(type);
            console.log('Mapped type:', type, '->', googleType);
            const response = await this.client.get('/place/nearbysearch/json', {
                params: {
                    location: `${location.lat},${location.lng}`,
                    radius,
                    type: googleType,
                },
            });
            console.log('Google Places API response status:', response.data.status);
            console.log('Google Places API results count:', response.data.results?.length || 0);
            if (response.data.status !== 'OK' && response.data.status !== 'ZERO_RESULTS') {
                console.error('Google Places API error:', response.data.status, response.data.error_message);
                throw new Error(`Google Places API error: ${response.data.status} - ${response.data.error_message || 'Unknown error'}`);
            }
            const places = response.data.results || [];
            const distances = await this.calculateDistance(location, places.map(place => place.geometry.location));
            return places.map((place, index) => ({
                type,
                name: place.name,
                address: place.formatted_address,
                distance: distances[index]?.distance.value || 0,
                duration: distances[index]?.duration.value || 0,
                placeId: place.place_id,
                rating: place.rating,
                userRatingsTotal: place.user_ratings_total,
                coordinates: {
                    lat: place.geometry.location.lat,
                    lng: place.geometry.location.lng,
                },
                priceLevel: place.price_level,
                photos: place.photos?.map(photo => `${this.baseUrl}/place/photo?maxwidth=400&photoreference=${photo.photo_reference}&key=${this.apiKey}`),
            }));
        }
        catch (error) {
            console.error('Error searching nearby places:', {
                location,
                type,
                radius,
                error: error instanceof Error ? error.message : 'Unknown error',
            });
            if (axios_1.default.isAxiosError(error)) {
                if (error.response?.status === 429) {
                    throw new Error('Google Maps API quota exceeded. Please try again later.');
                }
                if (error.response?.status === 403) {
                    throw new Error('Google Maps API access denied. Please check your API key.');
                }
            }
            throw new Error('Failed to search nearby places');
        }
    }
    async calculateDistance(origin, destinations) {
        if (destinations.length === 0) {
            return [];
        }
        try {
            const destinationsStr = destinations
                .map(dest => `${dest.lat},${dest.lng}`)
                .join('|');
            const response = await this.client.get('/distancematrix/json', {
                params: {
                    origins: `${origin.lat},${origin.lng}`,
                    destinations: destinationsStr,
                    mode: 'driving',
                    units: 'metric',
                    avoid: 'tolls',
                },
            });
            if (response.data.status !== 'OK') {
                throw new Error(`Distance Matrix API error: ${response.data.status}`);
            }
            const elements = response.data.rows[0]?.elements || [];
            return elements.filter((element) => element.status === 'OK');
        }
        catch (error) {
            console.error('Error calculating distances:', {
                origin,
                destinationCount: destinations.length,
                error: error instanceof Error ? error.message : 'Unknown error',
            });
            return destinations.map(() => ({
                distance: { text: 'N/A', value: 0 },
                duration: { text: 'N/A', value: 0 },
                status: 'UNKNOWN_ERROR',
            }));
        }
    }
    async getPlaceDetails(placeId) {
        try {
            const response = await this.client.get('/place/details/json', {
                params: {
                    place_id: placeId,
                    fields: 'name,formatted_address,geometry,rating,user_ratings_total,price_level,photos,types',
                },
            });
            if (response.data.status !== 'OK') {
                throw new Error(`Place Details API error: ${response.data.status}`);
            }
            return response.data.result;
        }
        catch (error) {
            console.error('Error getting place details:', {
                placeId,
                error: error instanceof Error ? error.message : 'Unknown error',
            });
            return null;
        }
    }
    mapAmenityTypeToGoogleType(amenityType) {
        const mapping = {
            school: 'school',
            hospital: 'hospital',
            restaurant: 'restaurant',
            shopping_mall: 'shopping_mall',
            bank: 'bank',
            atm: 'atm',
            gas_station: 'gas_station',
            pharmacy: 'pharmacy',
            gym: 'gym',
            park: 'park',
            bus_station: 'bus_station',
            subway_station: 'subway_station',
            airport: 'airport',
        };
        return mapping[amenityType] || amenityType;
    }
    async geocodeAddress(address) {
        try {
            const response = await this.client.get('/geocode/json', {
                params: {
                    address,
                },
            });
            if (response.data.status !== 'OK' || !response.data.results.length) {
                return null;
            }
            const location = response.data.results[0].geometry.location;
            return {
                lat: location.lat,
                lng: location.lng,
            };
        }
        catch (error) {
            console.error('Error geocoding address:', {
                address,
                error: error instanceof Error ? error.message : 'Unknown error',
            });
            return null;
        }
    }
    async reverseGeocode(lat, lng) {
        try {
            const response = await this.client.get('/geocode/json', {
                params: {
                    latlng: `${lat},${lng}`,
                },
            });
            if (response.data.status !== 'OK' || !response.data.results.length) {
                return null;
            }
            return response.data.results[0].formatted_address;
        }
        catch (error) {
            console.error('Error reverse geocoding:', {
                lat,
                lng,
                error: error instanceof Error ? error.message : 'Unknown error',
            });
            return null;
        }
    }
}
exports.GoogleMapsService = GoogleMapsService;
exports.default = GoogleMapsService;
//# sourceMappingURL=GoogleMapsService.js.map