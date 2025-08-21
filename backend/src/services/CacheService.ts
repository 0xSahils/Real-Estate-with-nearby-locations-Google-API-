import { redisClient } from '../config/redis';
import { CacheEntry, NearbyAmenity, AmenityType } from '../types';
import logger from '../utils/logger';

export class CacheService {
  private defaultTTL: number;
  private amenityTTL: number;

  constructor() {
    this.defaultTTL = parseInt(process.env.CACHE_TTL_SECONDS || '3600'); // 1 hour
    this.amenityTTL = parseInt(process.env.AMENITY_CACHE_TTL_SECONDS || '7200'); // 2 hours
  }

  private generateKey(prefix: string, ...parts: string[]): string {
    return `${prefix}:${parts.join(':')}`;
  }

  async get<T>(key: string): Promise<T | null> {
    try {
      const cached = await redisClient.get(key);
      if (!cached) {
        return null;
      }

      const entry: CacheEntry<T> = JSON.parse(cached);
      
      // Check if cache entry has expired
      const now = new Date();
      const cacheTime = new Date(entry.timestamp);
      const ageInSeconds = (now.getTime() - cacheTime.getTime()) / 1000;

      if (ageInSeconds > entry.ttl) {
        await redisClient.del(key);
        return null;
      }

      logger.debug('Cache hit', { key, age: ageInSeconds });
      return entry.data;

    } catch (error) {
      logger.error('Cache get error', { key, error });
      return null;
    }
  }

  async set<T>(key: string, data: T, ttlSeconds?: number): Promise<boolean> {
    try {
      const ttl = ttlSeconds || this.defaultTTL;
      const entry: CacheEntry<T> = {
        data,
        timestamp: new Date(),
        ttl,
      };

      const success = await redisClient.set(key, JSON.stringify(entry), ttl);
      
      if (success) {
        logger.debug('Cache set', { key, ttl });
      }

      return success;

    } catch (error) {
      logger.error('Cache set error', { key, error });
      return false;
    }
  }

  async del(key: string): Promise<boolean> {
    try {
      const success = await redisClient.del(key);
      logger.debug('Cache delete', { key });
      return success;
    } catch (error) {
      logger.error('Cache delete error', { key, error });
      return false;
    }
  }

  async exists(key: string): Promise<boolean> {
    try {
      return await redisClient.exists(key);
    } catch (error) {
      logger.error('Cache exists error', { key, error });
      return false;
    }
  }

  // Property search cache methods
  async getSearchResults(searchKey: string): Promise<any | null> {
    const key = this.generateKey('search', searchKey);
    return this.get(key);
  }

  async setSearchResults(searchKey: string, results: any): Promise<boolean> {
    const key = this.generateKey('search', searchKey);
    return this.set(key, results, this.defaultTTL);
  }

  // Amenity cache methods
  async getAmenities(propertyId: string, amenityType: AmenityType): Promise<NearbyAmenity[] | null> {
    const key = this.generateKey('amenities', propertyId, amenityType);
    return this.get<NearbyAmenity[]>(key);
  }

  async setAmenities(
    propertyId: string, 
    amenityType: AmenityType, 
    amenities: NearbyAmenity[]
  ): Promise<boolean> {
    const key = this.generateKey('amenities', propertyId, amenityType);
    return this.set(key, amenities, this.amenityTTL);
  }

  async getAllAmenities(propertyId: string): Promise<{ [key in AmenityType]?: NearbyAmenity[] } | null> {
    const key = this.generateKey('amenities', propertyId, 'all');
    return this.get(key);
  }

  async setAllAmenities(
    propertyId: string, 
    amenities: { [key in AmenityType]?: NearbyAmenity[] }
  ): Promise<boolean> {
    const key = this.generateKey('amenities', propertyId, 'all');
    return this.set(key, amenities, this.amenityTTL);
  }

  // Property details cache
  async getProperty(propertyId: string): Promise<any | null> {
    const key = this.generateKey('property', propertyId);
    return this.get(key);
  }

  async setProperty(propertyId: string, property: any): Promise<boolean> {
    const key = this.generateKey('property', propertyId);
    return this.set(key, property, this.defaultTTL);
  }

  // Geocoding cache
  async getGeocode(address: string): Promise<{ lat: number; lng: number } | null> {
    const key = this.generateKey('geocode', Buffer.from(address).toString('base64'));
    return this.get(key);
  }

  async setGeocode(address: string, coordinates: { lat: number; lng: number }): Promise<boolean> {
    const key = this.generateKey('geocode', Buffer.from(address).toString('base64'));
    // Geocoding results are relatively stable, cache for longer
    return this.set(key, coordinates, 86400); // 24 hours
  }

  // Utility methods
  async invalidatePropertyCache(propertyId: string): Promise<void> {
    try {
      const patterns = [
        this.generateKey('property', propertyId),
        this.generateKey('amenities', propertyId, '*'),
      ];

      for (const pattern of patterns) {
        if (pattern.includes('*')) {
          // For patterns with wildcards, we need to get all matching keys first
          // This is a simplified approach - in production, consider using SCAN
          const amenityTypes: AmenityType[] = [
            'school', 'hospital', 'restaurant', 'shopping_mall', 'bank', 'atm',
            'gas_station', 'pharmacy', 'gym', 'park', 'bus_station', 'subway_station', 'airport'
          ];
          
          for (const type of amenityTypes) {
            await this.del(this.generateKey('amenities', propertyId, type));
          }
          await this.del(this.generateKey('amenities', propertyId, 'all'));
        } else {
          await this.del(pattern);
        }
      }

      logger.info('Property cache invalidated', { propertyId });
    } catch (error) {
      logger.error('Error invalidating property cache', { propertyId, error });
    }
  }

  async invalidateSearchCache(): Promise<void> {
    try {
      // In a production environment, you might want to use SCAN to find all search keys
      // For now, we'll just log that search cache should be invalidated
      logger.info('Search cache invalidation requested');
      
      // You could implement a more sophisticated cache invalidation strategy here
      // such as maintaining a list of active search keys or using cache tags
    } catch (error) {
      logger.error('Error invalidating search cache', { error });
    }
  }

  async getStats(): Promise<{ hits: number; misses: number; hitRate: number } | null> {
    try {
      // This is a simplified stats implementation
      // In production, you might want to use Redis INFO command or maintain counters
      return {
        hits: 0,
        misses: 0,
        hitRate: 0,
      };
    } catch (error) {
      logger.error('Error getting cache stats', { error });
      return null;
    }
  }

  async clear(): Promise<boolean> {
    try {
      return await redisClient.flushAll();
    } catch (error) {
      logger.error('Error clearing cache', { error });
      return false;
    }
  }
}

export const cacheService = new CacheService();
export default cacheService;
