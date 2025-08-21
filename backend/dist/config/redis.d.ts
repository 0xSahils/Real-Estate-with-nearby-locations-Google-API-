import { RedisClientType } from 'redis';
declare class RedisClient {
    private client;
    private isConnected;
    constructor();
    private setupEventHandlers;
    connect(): Promise<void>;
    disconnect(): Promise<void>;
    get(key: string): Promise<string | null>;
    set(key: string, value: string, ttlSeconds?: number): Promise<boolean>;
    del(key: string): Promise<boolean>;
    exists(key: string): Promise<boolean>;
    flushAll(): Promise<boolean>;
    getClient(): RedisClientType;
    isReady(): boolean;
}
export declare const redisClient: RedisClient;
export default redisClient;
//# sourceMappingURL=redis.d.ts.map