"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PropertyController = void 0;
const Property_1 = __importDefault(require("../models/Property"));
const GoogleMapsService_1 = __importDefault(require("../services/GoogleMapsService"));
class PropertyController {
    constructor() {
        const apiKey = process.env.GOOGLE_MAPS_API_KEY || 'demo_key';
        this.googleMapsService = new GoogleMapsService_1.default(apiKey);
    }
    async searchProperties(req, res) {
        try {
            const { city, minPrice, maxPrice, propertyType, minBedrooms, sortBy = 'listedDate', sortOrder = 'desc', page = 1, limit = 12 } = req.query;
            const query = { status: 'available' };
            if (city)
                query['location.city'] = new RegExp(city, 'i');
            if (minPrice)
                query.price = { ...query.price, $gte: Number(minPrice) };
            if (maxPrice)
                query.price = { ...query.price, $lte: Number(maxPrice) };
            if (propertyType)
                query.propertyType = propertyType;
            if (minBedrooms)
                query.bedrooms = { $gte: Number(minBedrooms) };
            const sort = {};
            sort[sortBy] = sortOrder === 'desc' ? -1 : 1;
            const skip = (Number(page) - 1) * Number(limit);
            const [properties, total] = await Promise.all([
                Property_1.default.find(query).sort(sort).skip(skip).limit(Number(limit)),
                Property_1.default.countDocuments(query)
            ]);
            res.json({
                properties,
                pagination: {
                    currentPage: Number(page),
                    totalPages: Math.ceil(total / Number(limit)),
                    totalCount: total,
                    hasNext: Number(page) < Math.ceil(total / Number(limit)),
                    hasPrev: Number(page) > 1
                }
            });
        }
        catch (error) {
            res.status(500).json({ error: 'Search failed' });
        }
    }
    async getNearbyAmenities(req, res) {
        try {
            const propertyId = req.params.id;
            const types = req.query.types ? req.query.types.split(',') : ['school', 'hospital', 'restaurant'];
            const radius = req.query.radius ? Number(req.query.radius) : 5000;
            const property = await Property_1.default.findById(propertyId);
            if (!property) {
                res.status(404).json({ error: 'Property not found' });
                return;
            }
            const amenities = {};
            for (const type of types) {
                try {
                    console.log(`Fetching ${type} amenities for property:`, property.title);
                    console.log('Property coordinates:', property.location.coordinates);
                    const results = await this.googleMapsService.searchNearbyPlaces(property.location.coordinates, type, radius);
                    console.log(`Found ${results.length} ${type} results`);
                    amenities[type] = results.slice(0, 10);
                }
                catch (error) {
                    console.error(`Error fetching ${type} amenities:`, error);
                    amenities[type] = [];
                }
            }
            res.json({
                property: {
                    id: propertyId,
                    title: property.title,
                    coordinates: property.location.coordinates
                },
                amenities,
                searchRadius: radius
            });
        }
        catch (error) {
            res.status(500).json({ error: 'Failed to fetch amenities' });
        }
    }
}
exports.PropertyController = PropertyController;
exports.default = PropertyController;
//# sourceMappingURL=PropertyController.js.map