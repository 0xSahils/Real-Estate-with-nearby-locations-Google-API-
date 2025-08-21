"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.Property = void 0;
const mongoose_1 = __importStar(require("mongoose"));
const coordinatesSchema = new mongoose_1.Schema({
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
const locationSchema = new mongoose_1.Schema({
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
const agentSchema = new mongoose_1.Schema({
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
const featuresSchema = new mongoose_1.Schema({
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
const propertySchema = new mongoose_1.Schema({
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
        transform: function (doc, ret) {
            ret._id = ret._id.toString();
            return ret;
        }
    }
});
propertySchema.index({ 'location.city': 1, price: 1 });
propertySchema.index({ 'location.city': 1, propertyType: 1 });
propertySchema.index({ 'location.city': 1, bedrooms: 1 });
propertySchema.index({ 'location.coordinates': '2dsphere' });
propertySchema.index({ price: 1, bedrooms: 1 });
propertySchema.index({ listedDate: -1 });
propertySchema.index({ status: 1, listedDate: -1 });
propertySchema.index({
    title: 'text',
    description: 'text',
    'location.city': 'text',
    'location.address': 'text',
    amenities: 'text'
});
exports.Property = mongoose_1.default.model('Property', propertySchema);
exports.default = exports.Property;
//# sourceMappingURL=Property.js.map