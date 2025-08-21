import mongoose, { Schema, Document } from 'mongoose';
import { Property as IProperty } from '../types';

export interface PropertyDocument extends Omit<IProperty, '_id'>, Document {}

const coordinatesSchema = new Schema({
  lat: {
    type: Number,
    required: true,
    min: -90,
    max: 90,
  },
  lng: {
    type: Number,
    required: true,
    min: -180,
    max: 180,
  },
}, { _id: false });

const locationSchema = new Schema({
  city: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100,
  },
  state: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100,
  },
  pincode: {
    type: String,
    required: true,
    trim: true,
    match: /^[0-9]{6}$/,
  },
  coordinates: {
    type: coordinatesSchema,
    required: true,
  },
  address: {
    type: String,
    required: true,
    trim: true,
    maxlength: 500,
  },
}, { _id: false });

const agentSchema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100,
  },
  phone: {
    type: String,
    required: true,
    trim: true,
    match: /^[+]?[0-9]{10,15}$/,
  },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  },
}, { _id: false });

const featuresSchema = new Schema({
  parking: {
    type: Boolean,
    default: false,
  },
  furnished: {
    type: Boolean,
    default: false,
  },
  petFriendly: {
    type: Boolean,
    default: false,
  },
  balcony: {
    type: Boolean,
    default: false,
  },
  garden: {
    type: Boolean,
    default: false,
  },
}, { _id: false });

const propertySchema = new Schema<PropertyDocument>({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200,
    index: true,
  },
  description: {
    type: String,
    required: true,
    trim: true,
    maxlength: 2000,
  },
  price: {
    type: Number,
    required: true,
    min: 0,
    index: true,
  },
  location: {
    type: locationSchema,
    required: true,
  },
  propertyType: {
    type: String,
    required: true,
    enum: ['apartment', 'house', 'villa', 'plot', 'commercial'],
    index: true,
  },
  bedrooms: {
    type: Number,
    required: true,
    min: 0,
    max: 20,
    index: true,
  },
  bathrooms: {
    type: Number,
    required: true,
    min: 0,
    max: 20,
    index: true,
  },
  area: {
    type: Number,
    required: true,
    min: 1,
    index: true,
  },
  amenities: [{
    type: String,
    trim: true,
    maxlength: 100,
  }],
  images: [{
    type: String,
    trim: true,
    maxlength: 500,
  }],
  listedDate: {
    type: Date,
    default: Date.now,
    index: true,
  },
  status: {
    type: String,
    required: true,
    enum: ['available', 'sold', 'rented', 'under_offer'],
    default: 'available',
    index: true,
  },
  agent: {
    type: agentSchema,
    required: false,
  },
  features: {
    type: featuresSchema,
    required: false,
  },
}, {
  timestamps: true,
  toJSON: {
    transform: function(doc: any, ret: any) {
      ret._id = ret._id.toString();
      return ret;
    }
  }
});

// Indexes for efficient querying
propertySchema.index({ 'location.city': 1, price: 1 });
propertySchema.index({ 'location.city': 1, propertyType: 1 });
propertySchema.index({ 'location.city': 1, bedrooms: 1 });
propertySchema.index({ 'location.coordinates': '2dsphere' });
propertySchema.index({ price: 1, bedrooms: 1 });
propertySchema.index({ listedDate: -1 });
propertySchema.index({ status: 1, listedDate: -1 });

// Text index for search functionality
propertySchema.index({
  title: 'text',
  description: 'text',
  'location.city': 'text',
  'location.address': 'text',
  amenities: 'text'
});

export const Property = mongoose.model<PropertyDocument>('Property', propertySchema);
export default Property;
