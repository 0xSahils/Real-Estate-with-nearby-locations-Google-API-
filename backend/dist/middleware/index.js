"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.apiVersion = exports.requestTimeout = exports.compressionMiddleware = exports.healthCheck = exports.notFoundHandler = exports.errorHandler = exports.requestId = exports.requestLogger = exports.securityHeaders = exports.corsOptions = exports.createRateLimit = void 0;
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
const helmet_1 = __importDefault(require("helmet"));
const compression_1 = __importDefault(require("compression"));
const morgan_1 = __importDefault(require("morgan"));
const logger_1 = require("../utils/logger");
const logger_2 = __importDefault(require("../utils/logger"));
const createRateLimit = (windowMs = 15 * 60 * 1000, max = 100) => {
    return (0, express_rate_limit_1.default)({
        windowMs,
        max,
        message: {
            success: false,
            error: {
                message: 'Too many requests from this IP, please try again later',
                code: 'RATE_LIMIT_EXCEEDED',
            },
        },
        standardHeaders: true,
        legacyHeaders: false,
        handler: (req, res) => {
            logger_2.default.warn('Rate limit exceeded', {
                ip: req.ip,
                userAgent: req.get('User-Agent'),
                path: req.path,
            });
            res.status(429).json({
                success: false,
                error: {
                    message: 'Too many requests from this IP, please try again later',
                    code: 'RATE_LIMIT_EXCEEDED',
                },
            });
        },
    });
};
exports.createRateLimit = createRateLimit;
exports.corsOptions = {
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
    credentials: true,
    optionsSuccessStatus: 200,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Request-ID'],
};
exports.securityHeaders = (0, helmet_1.default)({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            styleSrc: ["'self'", "'unsafe-inline'"],
            scriptSrc: ["'self'"],
            imgSrc: ["'self'", "data:", "https:"],
            connectSrc: ["'self'", "https://maps.googleapis.com"],
        },
    },
    crossOriginEmbedderPolicy: false,
});
exports.requestLogger = (0, morgan_1.default)(':remote-addr - :remote-user [:date[clf]] ":method :url HTTP/:http-version" :status :res[content-length] ":referrer" ":user-agent" :response-time ms', { stream: logger_1.logStream });
const requestId = (req, res, next) => {
    const requestId = req.headers['x-request-id'] ||
        `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    req.headers['x-request-id'] = requestId;
    res.setHeader('X-Request-ID', requestId);
    next();
};
exports.requestId = requestId;
const errorHandler = (error, req, res, next) => {
    logger_2.default.error('Unhandled error', {
        error: error.message,
        stack: error.stack,
        path: req.path,
        method: req.method,
        requestId: req.headers['x-request-id'],
    });
    const isDevelopment = process.env.NODE_ENV === 'development';
    res.status(500).json({
        success: false,
        error: {
            message: isDevelopment ? error.message : 'Internal server error',
            code: 'INTERNAL_ERROR',
            ...(isDevelopment && { stack: error.stack }),
        },
        meta: {
            timestamp: new Date(),
            requestId: req.headers['x-request-id'],
            version: '1.0.0',
        },
    });
};
exports.errorHandler = errorHandler;
const notFoundHandler = (req, res) => {
    logger_2.default.warn('Route not found', {
        path: req.path,
        method: req.method,
        requestId: req.headers['x-request-id'],
    });
    res.status(404).json({
        success: false,
        error: {
            message: `Route ${req.method} ${req.path} not found`,
            code: 'ROUTE_NOT_FOUND',
        },
        meta: {
            timestamp: new Date(),
            requestId: req.headers['x-request-id'],
            version: '1.0.0',
        },
    });
};
exports.notFoundHandler = notFoundHandler;
const healthCheck = (req, res) => {
    res.json({
        success: true,
        data: {
            status: 'healthy',
            timestamp: new Date(),
            uptime: process.uptime(),
            version: process.env.npm_package_version || '1.0.0',
            environment: process.env.NODE_ENV || 'development',
        },
    });
};
exports.healthCheck = healthCheck;
exports.compressionMiddleware = (0, compression_1.default)({
    filter: (req, res) => {
        if (req.headers['x-no-compression']) {
            return false;
        }
        return compression_1.default.filter(req, res);
    },
    threshold: 1024,
});
const requestTimeout = (timeoutMs = 30000) => {
    return (req, res, next) => {
        const timeout = setTimeout(() => {
            if (!res.headersSent) {
                logger_2.default.warn('Request timeout', {
                    path: req.path,
                    method: req.method,
                    timeout: timeoutMs,
                    requestId: req.headers['x-request-id'],
                });
                res.status(408).json({
                    success: false,
                    error: {
                        message: 'Request timeout',
                        code: 'REQUEST_TIMEOUT',
                    },
                    meta: {
                        timestamp: new Date(),
                        requestId: req.headers['x-request-id'],
                        version: '1.0.0',
                    },
                });
            }
        }, timeoutMs);
        res.on('finish', () => {
            clearTimeout(timeout);
        });
        res.on('close', () => {
            clearTimeout(timeout);
        });
        next();
    };
};
exports.requestTimeout = requestTimeout;
const apiVersion = (version = 'v1') => {
    return (req, res, next) => {
        res.setHeader('API-Version', version);
        next();
    };
};
exports.apiVersion = apiVersion;
exports.default = {
    createRateLimit: exports.createRateLimit,
    corsOptions: exports.corsOptions,
    securityHeaders: exports.securityHeaders,
    requestLogger: exports.requestLogger,
    requestId: exports.requestId,
    errorHandler: exports.errorHandler,
    notFoundHandler: exports.notFoundHandler,
    healthCheck: exports.healthCheck,
    compressionMiddleware: exports.compressionMiddleware,
    requestTimeout: exports.requestTimeout,
    apiVersion: exports.apiVersion,
};
//# sourceMappingURL=index.js.map