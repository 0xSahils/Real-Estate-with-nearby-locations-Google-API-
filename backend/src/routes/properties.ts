import { Router } from 'express';
import PropertyController from '../controllers/PropertyController';
import { validatePropertySearch, validateNearbyAmenities } from '../middleware/validation';

const router = Router();
const propertyController = new PropertyController();

// Search properties
router.get('/search', validatePropertySearch, propertyController.searchProperties.bind(propertyController));

// Get nearby amenities
router.get('/:id/nearby-amenities', validateNearbyAmenities, propertyController.getNearbyAmenities.bind(propertyController));

// Get single property
router.get('/:id', async (req, res) => {
  try {
    const Property = require('../models/Property').default;
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({ error: 'Property not found' });
    }

    return res.json(property);
  } catch (error) {
    return res.status(500).json({ error: 'Server error' });
  }
});

export default router;
