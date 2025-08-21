"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const dotenv_1 = __importDefault(require("dotenv"));
const Property_1 = __importDefault(require("../models/Property"));
dotenv_1.default.config();
const sampleProperties = [
    {
        title: "Luxury 3BHK Apartment in Koramangala",
        description: "Beautiful spacious apartment with modern amenities, close to tech parks and shopping centers.",
        price: 8500000,
        location: {
            city: "Bangalore",
            state: "Karnataka",
            pincode: "560034",
            coordinates: { lat: 12.9352, lng: 77.6245 },
            address: "123 Koramangala 5th Block, Bangalore"
        },
        propertyType: "apartment",
        bedrooms: 3,
        bathrooms: 2,
        area: 1200,
        amenities: ["Swimming Pool", "Gym", "Parking", "Security"],
        images: ["https://example.com/image1.jpg"],
        status: "available",
        features: {
            parking: true,
            furnished: true,
            petFriendly: false,
            balcony: true,
            garden: false
        }
    },
    {
        title: "Modern 2BHK in Whitefield",
        description: "Contemporary apartment in IT hub with excellent connectivity.",
        price: 6200000,
        location: {
            city: "Bangalore",
            state: "Karnataka",
            pincode: "560066",
            coordinates: { lat: 12.9698, lng: 77.7500 },
            address: "456 Whitefield Main Road, Bangalore"
        },
        propertyType: "apartment",
        bedrooms: 2,
        bathrooms: 2,
        area: 950,
        amenities: ["Gym", "Parking", "Power Backup"],
        images: ["https://example.com/image2.jpg"],
        status: "available"
    },
    {
        title: "Spacious Villa in HSR Layout",
        description: "Independent villa with garden, perfect for families.",
        price: 15000000,
        location: {
            city: "Bangalore",
            state: "Karnataka",
            pincode: "560102",
            coordinates: { lat: 12.9116, lng: 77.6473 },
            address: "789 HSR Layout Sector 2, Bangalore"
        },
        propertyType: "villa",
        bedrooms: 4,
        bathrooms: 3,
        area: 2500,
        amenities: ["Garden", "Parking", "Security", "Power Backup"],
        images: ["https://example.com/image3.jpg"],
        status: "available",
        features: {
            parking: true,
            furnished: false,
            petFriendly: true,
            balcony: true,
            garden: true
        }
    },
    {
        title: "Affordable 1BHK in Electronic City",
        description: "Budget-friendly apartment for young professionals.",
        price: 3500000,
        location: {
            city: "Bangalore",
            state: "Karnataka",
            pincode: "560100",
            coordinates: { lat: 12.8456, lng: 77.6632 },
            address: "321 Electronic City Phase 1, Bangalore"
        },
        propertyType: "apartment",
        bedrooms: 1,
        bathrooms: 1,
        area: 600,
        amenities: ["Parking", "Security"],
        images: ["https://example.com/image4.jpg"],
        status: "available"
    },
    {
        title: "Premium 3BHK in Indiranagar",
        description: "Upscale apartment in prime location with all modern amenities.",
        price: 12000000,
        location: {
            city: "Bangalore",
            state: "Karnataka",
            pincode: "560038",
            coordinates: { lat: 12.9719, lng: 77.6412 },
            address: "567 Indiranagar 100 Feet Road, Bangalore"
        },
        propertyType: "apartment",
        bedrooms: 3,
        bathrooms: 3,
        area: 1800,
        amenities: ["Swimming Pool", "Gym", "Club House", "Parking", "Security"],
        images: ["https://example.com/image5.jpg"],
        status: "available",
        features: {
            parking: true,
            furnished: true,
            petFriendly: false,
            balcony: true,
            garden: false
        }
    },
    {
        title: "Sea View 2BHK in Bandra",
        description: "Beautiful apartment with sea view in prime Mumbai location.",
        price: 18000000,
        location: {
            city: "Mumbai",
            state: "Maharashtra",
            pincode: "400050",
            coordinates: { lat: 19.0596, lng: 72.8295 },
            address: "123 Bandra West, Mumbai"
        },
        propertyType: "apartment",
        bedrooms: 2,
        bathrooms: 2,
        area: 1100,
        amenities: ["Swimming Pool", "Gym", "Parking", "Security"],
        images: ["https://example.com/image6.jpg"],
        status: "available"
    },
    {
        title: "Luxury Penthouse in Powai",
        description: "Exclusive penthouse with panoramic city views.",
        price: 35000000,
        location: {
            city: "Mumbai",
            state: "Maharashtra",
            pincode: "400076",
            coordinates: { lat: 19.1176, lng: 72.9060 },
            address: "456 Powai Lake View, Mumbai"
        },
        propertyType: "apartment",
        bedrooms: 4,
        bathrooms: 4,
        area: 3000,
        amenities: ["Swimming Pool", "Gym", "Club House", "Parking", "Security", "Concierge"],
        images: ["https://example.com/image7.jpg"],
        status: "available",
        features: {
            parking: true,
            furnished: true,
            petFriendly: true,
            balcony: true,
            garden: false
        }
    }
];
const seedDatabase = async () => {
    try {
        await mongoose_1.default.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/bhuexpert_properties');
        await Property_1.default.deleteMany({});
        console.log('Cleared existing properties');
        await Property_1.default.insertMany(sampleProperties);
        console.log(`Inserted ${sampleProperties.length} sample properties`);
        console.log('Database seeded successfully!');
        process.exit(0);
    }
    catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};
seedDatabase();
//# sourceMappingURL=seedData.js.map