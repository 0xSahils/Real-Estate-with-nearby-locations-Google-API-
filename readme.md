# BhuExpert Real Estate Property Search Platform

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

### Example API Calls
```bash
# Search properties in Bangalore
curl "http://localhost:3001/api/properties/search?city=Bangalore"

# Search with price range
curl "http://localhost:3001/api/properties/search?city=Mumbai&minPrice=5000000&maxPrice=20000000"

# Get nearby amenities
curl "http://localhost:3001/api/properties/PROPERTY_ID/nearby-amenities?types=school,hospital"
```
## Development Scripts

### Backend
```bash
cd backend
npm run dev          # Start development server
npm run build        # Build TypeScript
npm run start        # Start production server
npm test             # Run tests
```

### Frontend
```bash
cd frontend
npm start            # Start development server
npm run build        # Build for production
npm test             # Run tests
```

### Root
```bash
npm run dev          # Start both backend and frontend
npm run build        # Build both applications
npm test             # Run all tests
```

## Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **TypeScript** - Type safety
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **Google Maps API** - Location services
- **Redis** - Caching (optional)

### Frontend
- **React** - UI framework
- **TypeScript** - Type safety
- **Axios** - HTTP client
- **CSS3** - Styling

## Data Models

### Property Interface
```typescript
interface Property {
  _id: string;
  title: string;
  description: string;
  price: number;
  location: {
    city: string;
    state: string;
    pincode: string;
    coordinates: { lat: number; lng: number };
    address: string;
  };
  propertyType: 'apartment' | 'house' | 'villa' | 'plot' | 'commercial';
  bedrooms: number;
  bathrooms: number;
  area: number;
  amenities: string[];
  images: string[];
  listedDate: Date;
  status: 'available' | 'sold' | 'rented' | 'under_offer';
}
```

### Nearby Amenity Interface
```typescript
interface NearbyAmenity {
  type: string;
  name: string;
  address: string;
  distance: number;
  duration: number;
  placeId: string;
  rating?: number;
  coordinates: { lat: number; lng: number };
}
```
## Features Implemented

### Backend Features ✅
- Property search API with multiple filters
- Google Maps integration for nearby amenities
- MongoDB with proper indexing
- TypeScript for type safety
- Error handling and validation
- Pagination support
- Sorting options

### Frontend Features ✅
- Responsive search form
- Property grid with cards
- Pagination controls
- Property details modal
- Nearby amenities modal
- Loading and error states
- Mobile-friendly design

## Sample Data
The application includes sample properties in Bangalore and Mumbai with realistic data including:
- Luxury apartments in Koramangala, Indiranagar
- Budget-friendly options in Electronic City
- Villas in HSR Layout
- Premium properties in Bandra, Powai

## Google Maps Integration
The app integrates with Google Maps to show nearby:
- Schools
- Hospitals
- Restaurants
- Shopping malls
- Banks & ATMs
- Pharmacies
- Gyms
- Parks

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
```bash
# Make sure MongoDB is running
mongod

# Or use MongoDB Atlas cloud connection
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database
```

2. **Google Maps API Error**
```bash
# Make sure you have a valid API key
# Enable these APIs in Google Cloud Console:
# - Maps JavaScript API
# - Places API
# - Distance M5atrix API
```

3. **Port Already in Use**
```bash
# Kill process on port 3001
lsof -ti:3001 | xargs kill -9

# Or change port in backend/.env
PORT=3002
```

4. **CORS Issues**
```bash
# Make sure frontend URL is correct in backend
CORS_ORIGIN=http://localhost:3000
```

### Performance Tips
- Use MongoDB indexes for faster queries
- Implement Redis caching for frequent searches
- Optimize images and use CDN
- Enable gzip compression
## Testing

### Manual Testing
1. Start the application
2. Search for properties in "Bangalore"
3. Try different filters (price range, property type)
4. Click "View Details" on any property
5. Click "Nearby Places" to see amenities
6. Test pagination with different page sizes

### API Testing with curl
```bash
# Test property search
curl "http://localhost:3001/api/properties/search?city=Bangalore&limit=5"

# Test with filters
curl "http://localhost:3001/api/properties/search?city=Mumbai&minPrice=10000000&propertyType=apartment"

# Test nearby amenities (replace PROPERTY_ID with actual ID)
curl "http://localhost:3001/api/properties/PROPERTY_ID/nearby-amenities?types=school,hospital"
```

## Deployment

### Local Deployment
```bash
# Build both applications
npm run build

# Start production server
cd backend && npm start
```

### Production Considerations
- Use environment variables for all secrets
- Set up proper MongoDB indexes
- Configure Redis for caching
- Use HTTPS in production
- Set up proper logging
- Configure rate limiting
- Use a process manager like PM2

## Future Enhancements
- [ ] User authentication and saved searches
- [ ] Property comparison feature
- [ ] Interactive map with property markers
- [ ] Real-time notifications
- [ ] Advanced filters (amenities, features)
- [ ] Property recommendations
- [ ] Virtual property tours
- [ ] Agent contact system

## Contributing
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License
This project is licensed under the MIT License.

## Contact
For questions or support, contact:
- Email: asehiseh@bhuexpert.in, ansh@bhuexpert.in
- Company: BhuExpert Innovation Private Limited
3.	Implement	Google	Maps	API	Integration
```typescript
//	Services	to	implement:
class	GoogleMapsService	{
		constructor(private	apiKey:)	{}
		async	searchNearbyPlaces(
				location:	{	lat:;	lng:	},
				type:,
				radius:
		):	Promise<>
		async	calculateDistance(
				origin:	{	lat:;	lng:	},
				destinations:	{	lat:;	lng:	}[]
		):	Promise<>
		async	getPlaceDetails(
				placeId:
		):	Promise<>
}
//	Cache	implementation	for	API	rate	limiting
class	AmenityCache	{
		async	get(propertyId:,	amenityType:):	Promise<>
		async	set(propertyId:,	amenityType:,	data:,	ttl:):	Promise<>
}
```
4.	Implement	MongoDB	query
			- Build	dynamic	query	based	on	provided	filters
			- Implement	efficient	pagination
			- Add	appropriate	indexes
			- Store	frequently	accessed	amenity	data
5.	Add	validation	and	error	handling
			- Validate	input	parameters
			- Handle	Google	Maps	API	errors	and	rate	limits
			- Handle	database	errors	gracefully
			- Return	appropriate	HTTP	status	codes
###	Evaluation	Criteria:
- Query	optimization	and	performance	considerations
- Input	validation	and	security
- Error	handling
- Code	organization	and	TypeScript	usage
- API	design	best	practices
- Efficient	use	of	third-party	APIs	(rate	limiting,	caching)
- Distance	calculation	accuracy
Frontend	Challenge
1.	Create	Search	Component
```typescript
interface	SearchFilters	{
		city:
		minPrice:
		maxPrice:
		propertyType:
		minBedrooms:
}
interface	SearchProps	{
		onSearch:	(filters:)	=>
}
```
2.	Implement	Property	Grid	with	Map	Integration
```typescript
interface	PropertyCardProps	{
		property:
		onClick:	(id:)	=>
		onShowAmenities:	(id:)	=>
}
interface	PropertyGridProps	{
		properties:
		loading:
		error:
}
```
3.	Create	Interactive	Map	Component
```typescript
interface	PropertyMapProps	{
		properties:
		selectedProperty:
		nearbyAmenities:
		onPropertySelect:	(property:)	=>
		onAmenityTypeToggle:	(type:)	=>
		activeAmenityTypes:
}
//	Map	features	to	implement:
//	- Show	all	properties	as	markers
//	- Highlight	selected	property
//	- Display	nearby	amenities	with	different	colored	markers
//	- Show	distance/duration	info	on	amenity	click
//	- Draw	radius	circle	around	selected	property
//	- Implement	marker	clustering	for	better	performance
```
4.	Build	Amenity	Distance	Display	Component
```typescript
interface	AmenityListProps	{
		amenities:
		loading:
		propertyLocation:	{	lat:;	lng:	};
}
interface	AmenityCardProps	{
		amenity:
		onDirections:	()	=>
}
//	Features:
//	- Group	amenities	by	type
//	- Show	distance	and	driving	time
//	- Display	ratings	if	available
//	- Link	to	get	directions
//	- Sort	by	distance
```
5.	Add	Pagination	Component
```typescript
interface	PaginationProps	{
		currentPage:
		totalPages:
		onPageChange:	(page:)	=>
}
```
Requirements:
- Use	React	hooks	(useState,	useEffect,	useCallback)
- Implement	debouncing	for	price	inputs
- Make	the	grid	responsive	(mobile-first)
- Handle	loading	and	error	states	appropriately
- Use	TypeScript	for	type	safety
- Integrate	Google	Maps	JavaScript	API
- Implement	proper	map	controls	and	user	interactions
- Optimize	map	performance	with	marker	clustering
Google	Maps	Integration	Tasks:
```typescript
//	Custom	hooks	to	implement:
const	useGoogleMaps	=	(apiKey:)	=>	{
		//	Load	Google	Maps	script
		//	Return	maps	instance	and	loading	state
}
const	useNearbyAmenities	=	(propertyId:,	types:)	=>	{
		//	Fetch	nearby	amenities
		//	Handle	caching	and	updates
		//	Return	amenities,	loading,	and	error	states
}
const	useDistanceMatrix	=	(origin:,	destinations:)	=>	{
		//	Calculate	distances	using	Google	Distance	Matrix	API
		//	Return	distances	and	travel	times
}
```
Evaluation	Criteria:
- Component	structure	and	reusability
- State	management	approach
- Performance	optimizations	(memo,	callbacks)
- UI/UX	considerations
- TypeScript	proficiency
- Map	integration	and	performance
- Handling	of	API	rate	limits
- Mobile	responsiveness	of	map	interface
---
Bonus	Points
1.	Performance	Optimization
			- Implement	Redis	caching	for	search	results	and	amenity	data
			- Add	database	query	optimization
			- Implement	virtual	scrolling	for	large	result	sets
			- Use	Web	Workers	for	distance	calculations
			- Implement	progressive	loading	of	map	markers
2.	Advanced	Features
			- Add	geospatial	search	(properties	within	X	km	radius)
			- Implement	saved	searches	functionality
			- Add	real-time	updates	using	WebSockets
			- Create	amenity	score	algorithm	(walkability/livability	score)
			- Implement	route	planning	to	multiple	amenities
			- Add	Street	View	integration	for	properties
			- Create	heatmap	visualization	for	amenity	density
3.	Testing
			- Write	unit	tests	for	API	endpoints
			- Add	React	component	tests
			- Include	integration	tests
			- Mock	Google	Maps	API	calls	in	tests
			- Test	error	scenarios	and	API	failures
4.	Enhanced	Map	Features
			- Implement	custom	map	styles
			- Add	drawing	tools	for	area	selection
			- Create	commute	time	polygons	(isochrones)
			- Add	traffic	layer	toggle
			- Implement	property	comparison	mode	on	map
Submission	Guidelines
1.	Push	your	code	to	a	GitHub	repository
2.	Include	a	README	with:
			- Setup	instructions
			- API	documentation
			- Design	decisions	and	trade-offs
			- Future	improvements
3.	Deploy	the	application	Locally	:
			-Provide	the	steps	to	run	application	locally.
---
##	Debugging	&	Logging	Challenge	
###	Scenario
You've	been	called	to	investigate	a	production	issue	where	users	report	that	property	
searches	are	timing	out	intermittently,	and	some	amenity	searches	return	incomplete	data.	
You	have	access	to	various	logs	and	monitoring	tools.
1.	Server	Log	Analysis
Given	the	following	server	logs,	identify	the	issues:
```log
2024-01-20T10:15:23.456Z	[INFO]	Server	started	on	port	3000
2024-01-20T10:16:45.123Z	[INFO]	GET	
/api/properties/search?city=Bangalore&minPrice=5000000	- 200	OK	(245ms)
2024-01-20T10:17:02.789Z	[ERROR]	MongoNetworkError:	connection	timeout
				at	Socket.<anonymous>	(/app/node_modules/mongodb/lib/core/connection.js:123:45)
				at	Socket.emit	(events.js:314:20)
2024-01-20T10:17:15.234Z	[WARN]	MongoDB	connection	pool	exhausted,	current	size:	50,	
waitQueueSize:	150
2024-01-20T10:17:18.567Z	[ERROR]	GET	/api/properties/search?city=Mumbai	- 504	
Gateway	Timeout	(30012ms)
2024-01-20T10:17:25.890Z	[INFO]	Attempting	to	reconnect	to	MongoDB...
2024-01-20T10:17:26.123Z	[ERROR]	UnhandledPromiseRejectionWarning:	TypeError:	
Cannot	read	property	'coordinates'	of	undefined
				at	GoogleMapsService.searchNearbyPlaces	(/app/services/maps.service.js:45:30)
2024-01-20T10:17:30.456Z	[WARN]	Google	Maps	API	quota	exceeded:	429	Too	Many	
Requests
2024-01-20T10:17:35.789Z	[INFO]	Cache	hit	ratio:	12%	(expected:	>80%)
```
Questions:
1.	What	are	the	primary	issues	causing	the	timeouts?
2.	Why	might	the	cache	hit	ratio	be	so	low?
3.	What's	the	issue	with	the	Google	Maps	integration?
2.	API	Call	Trace	Analysis
Analyze	this	distributed	trace	for	a	property	search	with	amenities:
```json
{
		"traceId":	"abc123def456",
		"spans":	[
				{
						"spanId":	"1",
						"operationName":	"HTTP	GET	/api/properties/search",
						"startTime":	"10:20:00.000",
						"duration":	"5523ms",
						"tags":	{	"http.status_code":	200	}
				},
				{
						"spanId":	"2",
						"parentId":	"1",
						"operationName":	"MongoDB.find",
						"startTime":	"10:20:00.100",
						"duration":	"2500ms",
						"tags":	{	"db.statement":	"db.properties.find({city:'Bangalore'})"	}
				},
				{
						"spanId":	"3",
						"parentId":	"1",
						"operationName":	"Redis.get",
						"startTime":	"10:20:02.650",
						"duration":	"5ms",
						"tags":	{	"cache.hit":	false	}
				},
				{
						"spanId":	"4",
						"parentId":	"1",
						"operationName":	"GoogleMaps.nearbySearch",
						"startTime":	"10:20:02.700",
						"duration":	"2800ms",
						"error":	true,
						"tags":	{	"error.message":	"Request	timeout"	}
				}
		]
}
```
Questions:
1.	What's	the	bottleneck	in	this	request?
2.	Why	did	the	Google	Maps	call	fail?
3.	How	would	you	optimize	this	request	flow?
3.	Network	Log	Investigation
Review	these	HAR	(HTTP	Archive)	entries:
```json
{
		"log":	{
				"entries":	[
						{
								"request":	{
										"method":	"GET",
										"url":	"https://api.bhuexpert.com/properties/search?city=Delhi",
										"headers":	[
												{	"name":	"Authorization",	"value":	"Bearer	[REDACTED]"	}
										]
								},
								"response":	{
										"status":	200,
										"headers":	[
												{	"name":	"X-Response-Time",	"value":	"3542ms"	},
												{	"name":	"X-Cache",	"value":	"MISS"	}
										]
								},
								"time":	3542,
								"timings":	{
										"dns":	45,
										"connect":	123,
										"ssl":	89,
										"wait":	3200,
										"receive":	85
								}
						},
						{
								"request":	{
										"method":	"GET",
										"url":	"https://maps.googleapis.com/maps/api/place/nearbysearch/json",
										"queryString":	[
												{	"name":	"location",	"value":	"12.9352,77.6245"	},
												{	"name":	"radius",	"value":	"5000"	},
												{	"name":	"type",	"value":	"school"	}
										]
								},
								"response":	{
										"status":	429,
										"headers":	[
												{	"name":	"Retry-After",	"value":	"86400"	}
										]
								}
						}
				]
		}
}
```
Questions:
1.	What	does	the	timing	breakdown	tell	you	about	the	first	request?
2.	What's	the	issue	with	the	Google	Maps	request?
3.	How	long	before	the	API	can	be	called	again?
4.	Unix	Command	Knowledge	Test
Write	Unix	commands	to:
1.	Find	all	error	logs	in	the	last	hour
Answer:
2.	Monitor	real-time	API	calls	to	Google	Maps
Answer:
3.	Count	unique	IP	addresses	making	requests
Answer:
4.	Find	top	10	slowest	API	endpoints
Answer:
5.	Check	MongoDB	connection	count
Answer:
6.	Monitor	system	resources	during	high	load
Answer:
7.	Extract	all	5xx	errors	from	last	24	hours
Answer:
8.	Debug	Node.js	memory	usage
Answer:
5.	Application	Performance	Monitoring	(APM)
Given	these	metrics	from	your	APM	tool:
Service:	property-search-api
- P95	Response	Time:	4.2s	(SLA:	<2s)
- Error	Rate:	3.2%	(SLA:	<1%)
- Apdex	Score:	0.65	(Target:	>0.9)
Top	Errors:
1.	MongoTimeoutError	(45%)
2.	GoogleMapsQuotaExceeded	(30%)
3.	RedisConnectionError	(15%)
4.	UnhandledPromiseRejection	(10%)
Database	Metrics:
- Active	Connections:	48/50
- Slow	Query	Count:	234/hour
- Index	Hit	Ratio:	45%
```
Questions:
1.	What	are	the	three	most	critical	issues	to	address?
2.	What's	likely	causing	the	low	index	hit	ratio?
3.	How	would	you	investigate	the	slow	queries?
6.	Log	Aggregation	Query	Challenge
Write	log	queries	(using	Elasticsearch/Kibana	syntax)	to	find:
```elasticsearch
1.	All	timeout	errors	in	the	last	hour
GET	/logs-*/_search
{
		//	Your	query	here
}
2.	Average	response	time	by	endpoint
GET	/logs-*/_search
{
		//	Your	query	here
}
3.	Error	rate	by	service	over	time
GET	/logs-*/_search
{
		//	Your	query	here
}
```
7.	Production	Debugging	Scenario
You	receive	an	alert:	"Property	search	API	degraded	performance	- P95	latency	increased	
300%"
Your	debugging	checklist:
1.
2.
3.
4.
5.
6.
7.
8.
Write	a	bash	script	to	collect	diagnostic	information:
```bash
#!/bin/bash
#	diagnostic.sh	- Collect	system	diagnostics
echo	"===	System	Resources	==="
#	Your	commands	here
echo	"===	Database	Connections	==="
#	Your	commands	here
echo	"===	Recent	Errors	==="
#	Your	commands	here
echo	"===	API	Response	Times	==="
#	Your	commands	here
echo	"===	Redis	Status	==="
#	Your	commands	here
echo	"===	Process	List	==="
#	Your	commands	here
Good	luck!	Remember	to	think	out	loud	and	explain	your	approach	as	you	code.