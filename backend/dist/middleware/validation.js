"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateNearbyAmenities = exports.validatePropertySearch = void 0;
const validatePropertySearch = (req, res, next) => {
    const { minPrice, maxPrice, minBedrooms, page, limit } = req.query;
    if (minPrice && isNaN(Number(minPrice))) {
        res.status(400).json({ error: 'minPrice must be a number' });
        return;
    }
    if (maxPrice && isNaN(Number(maxPrice))) {
        res.status(400).json({ error: 'maxPrice must be a number' });
        return;
    }
    if (minBedrooms && isNaN(Number(minBedrooms))) {
        res.status(400).json({ error: 'minBedrooms must be a number' });
        return;
    }
    if (page && (isNaN(Number(page)) || Number(page) < 1)) {
        res.status(400).json({ error: 'page must be a positive number' });
        return;
    }
    if (limit && (isNaN(Number(limit)) || Number(limit) < 1 || Number(limit) > 100)) {
        res.status(400).json({ error: 'limit must be between 1 and 100' });
        return;
    }
    next();
};
exports.validatePropertySearch = validatePropertySearch;
const validateNearbyAmenities = (req, res, next) => {
    const { id } = req.params;
    const { radius, limit } = req.query;
    if (!id || !id.match(/^[0-9a-fA-F]{24}$/)) {
        res.status(400).json({ error: 'Invalid property ID' });
        return;
    }
    if (radius && (isNaN(Number(radius)) || Number(radius) < 100 || Number(radius) > 50000)) {
        res.status(400).json({ error: 'radius must be between 100 and 50000 meters' });
        return;
    }
    if (limit && (isNaN(Number(limit)) || Number(limit) < 1 || Number(limit) > 50)) {
        res.status(400).json({ error: 'limit must be between 1 and 50' });
        return;
    }
    next();
};
exports.validateNearbyAmenities = validateNearbyAmenities;
//# sourceMappingURL=validation.js.map