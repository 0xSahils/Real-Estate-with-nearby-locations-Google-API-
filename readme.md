# BhuExpert Real Estate Property Search Platform(I implemented google API but dont have key)

## Overview
A comprehensive real estate property search application with Google Maps integration, built for BhuExpert Innovation Private Limited.

**Contact:** asehiseh@bhuexpert.in, ansh@bhuexpert.in

**Tech Stack:** React, Node.js, Express, MongoDB, TypeScript, Google Maps API

## Features
- 🔍 Advanced property search with filters (location, price, type, bedrooms)
- 📍 Google Maps integration for nearby amenities
- 📱 Responsive design for mobile and desktop
- ⚡ Fast search with pagination
- 🏠 Property details with images and amenities
- 📊 Nearby places (schools, hospitals, restaurants, etc.)

## Project Structure
```
bhuexpert-property-search/
├── backend/                 # Node.js Express API
│   ├── src/
│   │   ├── controllers/     # API controllers
│   │   ├── models/         # MongoDB models
│   │   ├── routes/         # API routes
│   │   ├── services/       # Business logic
│   │   ├── types/          # TypeScript interfaces
│   │   └── index.ts        # Server entry point
│   └── package.json
├── frontend/               # React application
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── services/       # API services
│   │   ├── types/          # TypeScript interfaces
│   │   └── App.tsx         # Main app component
│   └── package.json
└── package.json           # Root package.json
```
## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- MongoDB URI (local or cloud)
- Google Maps API key

### Installation

1. **Install dependencies**
```bash
# Install root dependencies
npm install

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

2. **Configure Backend**
Edit `backend/.env`:
```
PORT=3001
MONGODB_URI=your_mongodb_uri_here
GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
```

3. **Configure Frontend**
Edit `frontend/.env`:
```
REACT_APP_API_BASE_URL=http://localhost:3001/api
REACT_APP_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
```

4. **Seed Database (Optional)**
```bash
cd backend
npm run build
npm run seed
```

5. **Run Backend**
```bash
cd backend
npm run dev
```

6. **Run Frontend (in new terminal)**
```bash
cd frontend
npm start
```

**URLs:**
- Backend: http://localhost:3001
- Frontend: http://localhost:3000

## API Endpoints

### Properties
- `GET /api/properties/search` - Search properties with filters
- `GET /api/properties/:id` - Get single property
- `GET /api/properties/:id/nearby-amenities` - Get nearby amenities

### Search Parameters
- `city` - Filter by city name
- `minPrice` - Minimum price filter
- `maxPrice` - Maximum price filter
- `propertyType` - apartment, house, villa, plot, commercial
- `minBedrooms` - Minimum bedrooms
- `sortBy` - price, listedDate, area
- `sortOrder` - asc, desc
- `page` - Page number (default: 1)
- `limit` - Results per page (default: 12)

