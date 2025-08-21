"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.redisClient = void 0;
const redis_1 = require("redis");
const logger_1 = __importDefault(require("../utils/logger"));
const config = {
    url: process.env.REDIS_URL || 'redis://localhost:6379',
    password: process.env.REDIS_PASSWORD,
    db: parseInt(process.env.REDIS_DB || '0'),
    retryDelayOnFailover: 100,
    maxRetriesPerRequest: 3,
};
class RedisClient {
    constructor() {
        this.isConnected = false;
        this.client = (0, redis_1.createClient)({
            url: config.url,
            password: config.password,
            database: config.db,
            socket: {
                reconnectStrategy: (retries) => {
                    if (retries > 10) {
                        logger_1.default.error('Redis reconnection failed after 10 attempts');
                        return new Error('Redis reconnection failed');
                    }
                    return Math.min(retries * 50, 500);
                },
            },
        });
        this.setupEventHandlers();
    }
    setupEventHandlers() {
        this.client.on('connect', () => {
            logger_1.default.info('Redis client connected');
        });
        this.client.on('ready', () => {
            this.isConnected = true;
            logger_1.default.info('Redis client ready');
        });
        this.client.on('error', (error) => {
            logger_1.default.error('Redis client error:', error);
            this.isConnected = false;
        });
        this.client.on('end', () => {
            this.isConnected = false;
            logger_1.default.warn('Redis client disconnected');
        });
        this.client.on('reconnecting', () => {
            logger_1.default.info('Redis client reconnecting...');
        });
    }
    async connect() {
        try {
            await this.client.connect();
            logger_1.default.info('Redis connected successfully');
        }
        catch (error) {
            logger_1.default.error('Failed to connect to Redis:', error);
            throw error;
        }
    }
    async disconnect() {
        try {
            await this.client.disconnect();
            this.isConnected = false;
            logger_1.default.info('Redis disconnected successfully');
        }
        catch (error) {
            logger_1.default.error('Error disconnecting from Redis:', error);
        }
    }
    async get(key) {
        if (!this.isConnected) {
            logger_1.default.warn('Redis not connected, skipping get operation');
            return null;
        }
        try {
            return await this.client.get(key);
        }
        catch (error) {
            logger_1.default.error(`Redis GET error for key ${key}:`, error);
            return null;
        }
    }
    async set(key, value, ttlSeconds) {
        if (!this.isConnected) {
            logger_1.default.warn('Redis not connected, skipping set operation');
            return false;
        }
        try {
            if (ttlSeconds) {
                await this.client.setEx(key, ttlSeconds, value);
            }
            else {
                await this.client.set(key, value);
            }
            return true;
        }
        catch (error) {
            logger_1.default.error(`Redis SET error for key ${key}:`, error);
            return false;
        }
    }
    async del(key) {
        if (!this.isConnected) {
            logger_1.default.warn('Redis not connected, skipping delete operation');
            return false;
        }
        try {
            await this.client.del(key);
            return true;
        }
        catch (error) {
            logger_1.default.error(`Redis DEL error for key ${key}:`, error);
            return false;
        }
    }
    async exists(key) {
        if (!this.isConnected) {
            return false;
        }
        try {
            const result = await this.client.exists(key);
            return result === 1;
        }
        catch (error) {
            logger_1.default.error(`Redis EXISTS error for key ${key}:`, error);
            return false;
        }
    }
    async flushAll() {
        if (!this.isConnected) {
            return false;
        }
        try {
            await this.client.flushAll();
            return true;
        }
        catch (error) {
            logger_1.default.error('Redis FLUSHALL error:', error);
            return false;
        }
    }
    getClient() {
        return this.client;
    }
    isReady() {
        return this.isConnected;
    }
}
exports.redisClient = new RedisClient();
exports.default = exports.redisClient;
//# sourceMappingURL=redis.js.map