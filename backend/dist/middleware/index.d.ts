import { Request, Response, NextFunction } from 'express';
export declare const createRateLimit: (windowMs?: number, max?: number) => import("express-rate-limit").RateLimitRequestHandler;
export declare const corsOptions: {
    origin: string;
    credentials: boolean;
    optionsSuccessStatus: number;
    methods: string[];
    allowedHeaders: string[];
};
export declare const securityHeaders: (req: import("http").IncomingMessage, res: import("http").ServerResponse, next: (err?: unknown) => void) => void;
export declare const requestLogger: (req: import("http").IncomingMessage, res: import("http").ServerResponse<import("http").IncomingMessage>, callback: (err?: Error) => void) => void;
export declare const requestId: (req: Request, res: Response, next: NextFunction) => void;
export declare const errorHandler: (error: Error, req: Request, res: Response, next: NextFunction) => void;
export declare const notFoundHandler: (req: Request, res: Response) => void;
export declare const healthCheck: (req: Request, res: Response) => void;
export declare const compressionMiddleware: import("express").RequestHandler<import("express-serve-static-core").ParamsDictionary, any, any, import("qs").ParsedQs, Record<string, any>>;
export declare const requestTimeout: (timeoutMs?: number) => (req: Request, res: Response, next: NextFunction) => void;
export declare const apiVersion: (version?: string) => (req: Request, res: Response, next: NextFunction) => void;
declare const _default: {
    createRateLimit: (windowMs?: number, max?: number) => import("express-rate-limit").RateLimitRequestHandler;
    corsOptions: {
        origin: string;
        credentials: boolean;
        optionsSuccessStatus: number;
        methods: string[];
        allowedHeaders: string[];
    };
    securityHeaders: (req: import("http").IncomingMessage, res: import("http").ServerResponse, next: (err?: unknown) => void) => void;
    requestLogger: (req: import("http").IncomingMessage, res: import("http").ServerResponse<import("http").IncomingMessage>, callback: (err?: Error) => void) => void;
    requestId: (req: Request, res: Response, next: NextFunction) => void;
    errorHandler: (error: Error, req: Request, res: Response, next: NextFunction) => void;
    notFoundHandler: (req: Request, res: Response) => void;
    healthCheck: (req: Request, res: Response) => void;
    compressionMiddleware: import("express").RequestHandler<import("express-serve-static-core").ParamsDictionary, any, any, import("qs").ParsedQs, Record<string, any>>;
    requestTimeout: (timeoutMs?: number) => (req: Request, res: Response, next: NextFunction) => void;
    apiVersion: (version?: string) => (req: Request, res: Response, next: NextFunction) => void;
};
export default _default;
//# sourceMappingURL=index.d.ts.map