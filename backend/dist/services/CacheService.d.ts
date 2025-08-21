import { NearbyAmenity, AmenityType } from '../types';
export declare class CacheService {
    private defaultTTL;
    private amenityTTL;
    constructor();
    private generateKey;
    get<T>(key: string): Promise<T | null>;
    set<T>(key: string, data: T, ttlSeconds?: number): Promise<boolean>;
    del(key: string): Promise<boolean>;
    exists(key: string): Promise<boolean>;
    getSearchResults(searchKey: string): Promise<any | null>;
    setSearchResults(searchKey: string, results: any): Promise<boolean>;
    getAmenities(propertyId: string, amenityType: AmenityType): Promise<NearbyAmenity[] | null>;
    setAmenities(propertyId: string, amenityType: AmenityType, amenities: NearbyAmenity[]): Promise<boolean>;
    getAllAmenities(propertyId: string): Promise<{
        [key in AmenityType]?: NearbyAmenity[];
    } | null>;
    setAllAmenities(propertyId: string, amenities: {
        [key in AmenityType]?: NearbyAmenity[];
    }): Promise<boolean>;
    getProperty(propertyId: string): Promise<any | null>;
    setProperty(propertyId: string, property: any): Promise<boolean>;
    getGeocode(address: string): Promise<{
        lat: number;
        lng: number;
    } | null>;
    setGeocode(address: string, coordinates: {
        lat: number;
        lng: number;
    }): Promise<boolean>;
    invalidatePropertyCache(propertyId: string): Promise<void>;
    invalidateSearchCache(): Promise<void>;
    getStats(): Promise<{
        hits: number;
        misses: number;
        hitRate: number;
    } | null>;
    clear(): Promise<boolean>;
}
export declare const cacheService: CacheService;
export default cacheService;
//# sourceMappingURL=CacheService.d.ts.map