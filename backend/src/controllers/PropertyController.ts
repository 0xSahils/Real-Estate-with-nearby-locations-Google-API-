import { Request, Response } from 'express';
import Property from '../models/Property';
import GoogleMapsService from '../services/GoogleMapsService';
import { AmenityType } from '../types';

export class PropertyController {
  private googleMapsService: GoogleMapsService;

  constructor() {
    const apiKey = process.env.GOOGLE_MAPS_API_KEY || 'demo_key';
    this.googleMapsService = new GoogleMapsService(apiKey);
  }

  async searchProperties(req: Request, res: Response): Promise<void> {
    try {
      const {
        city,
        minPrice,
        maxPrice,
        propertyType,
        minBedrooms,
        sortBy = 'listedDate',
        sortOrder = 'desc',
        page = 1,
        limit = 12
      } = req.query;

      // Build query
      const query: any = { status: 'available' };

      if (city) query['location.city'] = new RegExp(city as string, 'i');
      if (minPrice) query.price = { ...query.price, $gte: Number(minPrice) };
      if (maxPrice) query.price = { ...query.price, $lte: Number(maxPrice) };
      if (propertyType) query.propertyType = propertyType;
      if (minBedrooms) query.bedrooms = { $gte: Number(minBedrooms) };

      // Sort
      const sort: any = {};
      sort[sortBy as string] = sortOrder === 'desc' ? -1 : 1;

      // Pagination
      const skip = (Number(page) - 1) * Number(limit);

      const [properties, total] = await Promise.all([
        Property.find(query).sort(sort).skip(skip).limit(Number(limit)),
        Property.countDocuments(query)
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

    } catch (error) {
      res.status(500).json({ error: 'Search failed' });
    }
  }

  async getNearbyAmenities(req: Request, res: Response): Promise<void> {
    try {
      const propertyId = req.params.id;
      const types = req.query.types ? (req.query.types as string).split(',') as AmenityType[] : ['school', 'hospital', 'restaurant'];
      const radius = req.query.radius ? Number(req.query.radius) : 5000;

      const property = await Property.findById(propertyId);
      if (!property) {
        res.status(404).json({ error: 'Property not found' });
        return;
      }

      const amenities: any = {};

      for (const type of types) {
        try {
          console.log(`Fetching ${type} amenities for property:`, property.title);
          console.log('Property coordinates:', property.location.coordinates);

          const results = await this.googleMapsService.searchNearbyPlaces(
            property.location.coordinates,
            type as AmenityType,
            radius
          );

          console.log(`Found ${results.length} ${type} results`);
          amenities[type] = results.slice(0, 10);
        } catch (error) {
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

    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch amenities' });
    }
  }


}

export default PropertyController;
