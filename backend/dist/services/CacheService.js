"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.cacheService = exports.CacheService = void 0;
const redis_1 = require("../config/redis");
const logger_1 = __importDefault(require("../utils/logger"));
class CacheService {
    constructor() {
        this.defaultTTL = parseInt(process.env.CACHE_TTL_SECONDS || '3600');
        this.amenityTTL = parseInt(process.env.AMENITY_CACHE_TTL_SECONDS || '7200');
    }
    generateKey(prefix, ...parts) {
        return `${prefix}:${parts.join(':')}`;
    }
    async get(key) {
        try {
            const cached = await redis_1.redisClient.get(key);
            if (!cached) {
                return null;
            }
            const entry = JSON.parse(cached);
            const now = new Date();
            const cacheTime = new Date(entry.timestamp);
            const ageInSeconds = (now.getTime() - cacheTime.getTime()) / 1000;
            if (ageInSeconds > entry.ttl) {
                await redis_1.redisClient.del(key);
                return null;
            }
            logger_1.default.debug('Cache hit', { key, age: ageInSeconds });
            return entry.data;
        }
        catch (error) {
            logger_1.default.error('Cache get error', { key, error });
            return null;
        }
    }
    async set(key, data, ttlSeconds) {
        try {
            const ttl = ttlSeconds || this.defaultTTL;
            const entry = {
                data,
                timestamp: new Date(),
                ttl,
            };
            const success = await redis_1.redisClient.set(key, JSON.stringify(entry), ttl);
            if (success) {
                logger_1.default.debug('Cache set', { key, ttl });
            }
            return success;
        }
        catch (error) {
            logger_1.default.error('Cache set error', { key, error });
            return false;
        }
    }
    async del(key) {
        try {
            const success = await redis_1.redisClient.del(key);
            logger_1.default.debug('Cache delete', { key });
            return success;
        }
        catch (error) {
            logger_1.default.error('Cache delete error', { key, error });
            return false;
        }
    }
    async exists(key) {
        try {
            return await redis_1.redisClient.exists(key);
        }
        catch (error) {
            logger_1.default.error('Cache exists error', { key, error });
            return false;
        }
    }
    async getSearchResults(searchKey) {
        const key = this.generateKey('search', searchKey);
        return this.get(key);
    }
    async setSearchResults(searchKey, results) {
        const key = this.generateKey('search', searchKey);
        return this.set(key, results, this.defaultTTL);
    }
    async getAmenities(propertyId, amenityType) {
        const key = this.generateKey('amenities', propertyId, amenityType);
        return this.get(key);
    }
    async setAmenities(propertyId, amenityType, amenities) {
        const key = this.generateKey('amenities', propertyId, amenityType);
        return this.set(key, amenities, this.amenityTTL);
    }
    async getAllAmenities(propertyId) {
        const key = this.generateKey('amenities', propertyId, 'all');
        return this.get(key);
    }
    async setAllAmenities(propertyId, amenities) {
        const key = this.generateKey('amenities', propertyId, 'all');
        return this.set(key, amenities, this.amenityTTL);
    }
    async getProperty(propertyId) {
        const key = this.generateKey('property', propertyId);
        return this.get(key);
    }
    async setProperty(propertyId, property) {
        const key = this.generateKey('property', propertyId);
        return this.set(key, property, this.defaultTTL);
    }
    async getGeocode(address) {
        const key = this.generateKey('geocode', Buffer.from(address).toString('base64'));
        return this.get(key);
    }
    async setGeocode(address, coordinates) {
        const key = this.generateKey('geocode', Buffer.from(address).toString('base64'));
        return this.set(key, coordinates, 86400);
    }
    async invalidatePropertyCache(propertyId) {
        try {
            const patterns = [
                this.generateKey('property', propertyId),
                this.generateKey('amenities', propertyId, '*'),
            ];
            for (const pattern of patterns) {
                if (pattern.includes('*')) {
                    const amenityTypes = [
                        'school', 'hospital', 'restaurant', 'shopping_mall', 'bank', 'atm',
                        'gas_station', 'pharmacy', 'gym', 'park', 'bus_station', 'subway_station', 'airport'
                    ];
                    for (const type of amenityTypes) {
                        await this.del(this.generateKey('amenities', propertyId, type));
                    }
                    await this.del(this.generateKey('amenities', propertyId, 'all'));
                }
                else {
                    await this.del(pattern);
                }
            }
            logger_1.default.info('Property cache invalidated', { propertyId });
        }
        catch (error) {
            logger_1.default.error('Error invalidating property cache', { propertyId, error });
        }
    }
    async invalidateSearchCache() {
        try {
            logger_1.default.info('Search cache invalidation requested');
        }
        catch (error) {
            logger_1.default.error('Error invalidating search cache', { error });
        }
    }
    async getStats() {
        try {
            return {
                hits: 0,
                misses: 0,
                hitRate: 0,
            };
        }
        catch (error) {
            logger_1.default.error('Error getting cache stats', { error });
            return null;
        }
    }
    async clear() {
        try {
            return await redis_1.redisClient.flushAll();
        }
        catch (error) {
            logger_1.default.error('Error clearing cache', { error });
            return false;
        }
    }
}
exports.CacheService = CacheService;
exports.cacheService = new CacheService();
exports.default = exports.cacheService;
//# sourceMappingURL=CacheService.js.map