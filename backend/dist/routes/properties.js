"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const PropertyController_1 = __importDefault(require("../controllers/PropertyController"));
const validation_1 = require("../middleware/validation");
const router = (0, express_1.Router)();
const propertyController = new PropertyController_1.default();
router.get('/search', validation_1.validatePropertySearch, propertyController.searchProperties.bind(propertyController));
router.get('/:id/nearby-amenities', validation_1.validateNearbyAmenities, propertyController.getNearbyAmenities.bind(propertyController));
router.get('/:id', async (req, res) => {
    try {
        const Property = require('../models/Property').default;
        const property = await Property.findById(req.params.id);
        if (!property) {
            return res.status(404).json({ error: 'Property not found' });
        }
        return res.json(property);
    }
    catch (error) {
        return res.status(500).json({ error: 'Server error' });
    }
});
exports.default = router;
//# sourceMappingURL=properties.js.map