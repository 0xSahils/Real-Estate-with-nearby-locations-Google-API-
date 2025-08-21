import { NearbyAmenity, AmenityType, GoogleMapsPlace, DistanceMatrixElement } from '../types';
export declare class GoogleMapsService {
    private apiKey;
    private client;
    private baseUrl;
    constructor(apiKey: string);
    searchNearbyPlaces(location: {
        lat: number;
        lng: number;
    }, type: AmenityType, radius?: number): Promise<NearbyAmenity[]>;
    calculateDistance(origin: {
        lat: number;
        lng: number;
    }, destinations: {
        lat: number;
        lng: number;
    }[]): Promise<DistanceMatrixElement[]>;
    getPlaceDetails(placeId: string): Promise<GoogleMapsPlace | null>;
    private mapAmenityTypeToGoogleType;
    geocodeAddress(address: string): Promise<{
        lat: number;
        lng: number;
    } | null>;
    reverseGeocode(lat: number, lng: number): Promise<string | null>;
}
export default GoogleMapsService;
//# sourceMappingURL=GoogleMapsService.d.ts.map