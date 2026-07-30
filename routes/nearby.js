const express = require('express');
const router = express.Router();
const https = require('https');

/**
 * POST /api/nearby
 * Get nearby hospitals, clinics, and doctors using Overpass API
 */
router.post('/', async (req, res) => {
  try {
    const { latitude, longitude, radius = 20000 } = req.body;

    // Validate input
    if (!latitude || !longitude) {
      return res.status(400).json({
        success: false,
        error: 'Latitude and longitude are required'
      });
    }

    // Try to fetch from Overpass API
    try {
      const overpassData = await fetchFromOverpassAPI(latitude, longitude, radius);
      
      // Calculate distances and format
      const facilities = overpassData.map((item, index) => {
        const distance = calculateDistance(
          latitude, 
          longitude, 
          item.lat, 
          item.lon
        );
        
        return {
          id: item.id || `facility-${index}`,
          name: item.tags.name || getDefaultName(item.tags.amenity, item.tags.healthcare),
          type: getFacilityType(item.tags),
          latitude: item.lat,
          longitude: item.lon,
          address: formatAddress(item.tags),
          phone: item.tags.phone || item.tags['contact:phone'] || null,
          website: item.tags.website || item.tags['contact:website'] || null,
          emergency: item.tags.emergency === 'yes' || false,
          wheelchair: item.tags.wheelchair === 'yes' || false,
          opening_hours: item.tags.opening_hours || null,
          distance: Math.round(distance)
        };
      });

      // Filter by radius, valid types, and sort by distance
      const filteredFacilities = facilities
        .filter(f => f.type !== null && f.distance <= radius)
        .sort((a, b) => a.distance - b.distance);

      res.json({
        success: true,
        data: filteredFacilities,
        count: filteredFacilities.length,
        source: 'overpass',
        query: {
          latitude,
          longitude,
          radius
        }
      });

    } catch (overpassError) {
      console.log('Overpass API failed, using fallback:', overpassError.message);
      
      // Fallback to mock data
      const mockData = generateMockData(latitude, longitude, radius);
      
      res.json({
        success: true,
        data: mockData,
        count: mockData.length,
        source: 'mock',
        query: {
          latitude,
          longitude,
          radius
        }
      });
    }

  } catch (error) {
    console.error('Nearby API Error:', error.message);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch nearby facilities'
    });
  }
});

/**
 * Fetch data from Overpass API
 */
function fetchFromOverpassAPI(lat, lng, radius) {
  return new Promise((resolve, reject) => {
    // Overpass API query for hospitals, clinics, and doctors
    const query = `
      [out:json][timeout:25];
      (
        node["amenity"="hospital"](around:${radius},${lat},${lng});
        way["amenity"="hospital"](around:${radius},${lat},${lng});
        relation["amenity"="hospital"](around:${radius},${lat},${lng});
        
        node["amenity"="clinic"](around:${radius},${lat},${lng});
        way["amenity"="clinic"](around:${radius},${lat},${lng});
        relation["amenity"="clinic"](around:${radius},${lat},${lng});
        
        node["healthcare"="doctor"](around:${radius},${lat},${lng});
        way["healthcare"="doctor"](around:${radius},${lat},${lng});
        relation["healthcare"="doctor"](around:${radius},${lat},${lng});
        
        node["amenity"="doctors"](around:${radius},${lat},${lng});
        way["amenity"="doctors"](around:${radius},${lat},${lng});
        relation["amenity"="doctors"](around:${radius},${lat},${lng});
      );
      out body center;
    `;

    const postData = `data=${encodeURIComponent(query)}`;
    
    const options = {
      hostname: 'overpass-api.de',
      path: '/api/interpreter',
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Content-Length': Buffer.byteLength(postData),
        'User-Agent': 'AI-Medical-Diagnosis-App/1.0'
      },
      timeout: 30000
    };

    const req = https.request(options, (res) => {
      let data = '';

      res.on('data', (chunk) => {
        data += chunk;
      });

      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          if (parsed.elements && Array.isArray(parsed.elements)) {
            // Filter valid elements with names
            const validElements = parsed.elements.filter(el => 
              el.tags && (el.tags.name || el.tags.amenity || el.tags.healthcare)
            );
            resolve(validElements);
          } else {
            reject(new Error('Invalid response format from Overpass API'));
          }
        } catch (e) {
          reject(new Error('Failed to parse Overpass API response: ' + e.message));
        }
      });
    });

    req.on('error', (error) => {
      reject(error);
    });

    req.on('timeout', () => {
      req.destroy();
      reject(new Error('Overpass API request timeout'));
    });

    req.write(postData);
    req.end();
  });
}

/**
 * Calculate distance between two points using Haversine formula
 */
function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371e3; // Earth radius in meters
  const φ1 = lat1 * Math.PI / 180;
  const φ2 = lat2 * Math.PI / 180;
  const Δφ = (lat2 - lat1) * Math.PI / 180;
  const Δλ = (lon2 - lon1) * Math.PI / 180;

  const a = Math.sin(Δφ/2) * Math.sin(Δφ/2) +
            Math.cos(φ1) * Math.cos(φ2) *
            Math.sin(Δλ/2) * Math.sin(Δλ/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));

  return R * c; // Distance in meters
}

/**
 * Get facility type from tags
 */
function getFacilityType(tags) {
  if (tags.amenity === 'hospital') return 'hospital';
  if (tags.amenity === 'clinic') return 'clinic';
  if (tags.healthcare === 'doctor' || tags.amenity === 'doctors') return 'doctor';
  return null; // Return null for unknown types
}

/**
 * Get default name based on type
 */
function getDefaultName(amenity, healthcare) {
  if (amenity === 'hospital') return 'Hospital';
  if (amenity === 'clinic') return 'Medical Clinic';
  if (healthcare === 'doctor' || amenity === 'doctors') return 'Doctor\'s Office';
  return 'Medical Facility';
}

/**
 * Format address from tags
 */
function formatAddress(tags) {
  const parts = [];
  if (tags['addr:full']) return tags['addr:full'];
  if (tags['addr:street']) parts.push(tags['addr:street']);
  if (tags['addr:housenumber']) parts.unshift(tags['addr:housenumber']);
  if (tags['addr:city']) parts.push(tags['addr:city']);
  if (tags['addr:district']) parts.push(tags['addr:district']);
  if (tags['addr:state']) parts.push(tags['addr:state']);
  if (tags['addr:postcode']) parts.push(tags['addr:postcode']);
  
  if (parts.length > 0) {
    return parts.join(', ');
  }
  
  return 'Address not available';
}

/**
 * Generate mock data as fallback
 */
function generateMockData(lat, lng, radius) {
  const facilities = [];
  
  const numHospitals = Math.floor(Math.random() * 3) + 1;
  const numClinics = Math.floor(Math.random() * 3) + 2;
  const numDoctors = Math.floor(Math.random() * 3) + 2;
  
  const streetNames = [
    'Main Road', 'Hospital Road', 'Clinic Street', 'Health Avenue',
    'Medical Lane', 'Care Road', 'Doctor Street', 'Wellness Avenue'
  ];
  
  const areas = [
    'Downtown', 'Uptown', 'Eastside', 'Westside', 
    'Northside', 'Southside', 'Central', 'Market Area'
  ];
  
  const random = (arr) => arr[Math.floor(Math.random() * arr.length)];
  
  const calculatePosition = (distance, bearing) => {
    const R = 6371e3;
    const d = distance;
    const brng = bearing * Math.PI / 180;
    const lat1 = lat * Math.PI / 180;
    const lng1 = lng * Math.PI / 180;
    
    const lat2 = Math.asin(Math.sin(lat1) * Math.cos(d/R) + 
      Math.cos(lat1) * Math.sin(d/R) * Math.cos(brng));
    const lng2 = lng1 + Math.atan2(Math.sin(brng) * Math.sin(d/R) * Math.cos(lat1),
      Math.cos(d/R) - Math.sin(lat1) * Math.sin(lat2));
    
    return {
      lat: lat2 * 180 / Math.PI,
      lng: lng2 * 180 / Math.PI
    };
  };
  
  for (let i = 0; i < numHospitals; i++) {
    const distance = Math.floor(Math.random() * radius * 0.8) + 500;
    const bearing = Math.random() * 360;
    const pos = calculatePosition(distance, bearing);
    
    facilities.push({
      id: `mock-hospital-${i}`,
      name: `Hospital ${i + 1}`,
      type: 'hospital',
      latitude: pos.lat,
      longitude: pos.lng,
      address: `${Math.floor(Math.random() * 100) + 1} ${random(streetNames)}, ${random(areas)}`,
      phone: `+91 ${Math.floor(Math.random() * 9000000000) + 1000000000}`,
      website: null,
      emergency: true,
      wheelchair: true,
      opening_hours: '24/7',
      distance: distance
    });
  }
  
  for (let i = 0; i < numClinics; i++) {
    const distance = Math.floor(Math.random() * radius * 0.6) + 200;
    const bearing = Math.random() * 360;
    const pos = calculatePosition(distance, bearing);
    
    facilities.push({
      id: `mock-clinic-${i}`,
      name: `Medical Clinic ${i + 1}`,
      type: 'clinic',
      latitude: pos.lat,
      longitude: pos.lng,
      address: `${Math.floor(Math.random() * 100) + 1} ${random(streetNames)}, ${random(areas)}`,
      phone: `+91 ${Math.floor(Math.random() * 9000000000) + 1000000000}`,
      website: null,
      emergency: false,
      wheelchair: Math.random() > 0.3,
      opening_hours: 'Mon-Sat: 9AM-8PM',
      distance: distance
    });
  }
  
  for (let i = 0; i < numDoctors; i++) {
    const distance = Math.floor(Math.random() * radius * 0.5) + 100;
    const bearing = Math.random() * 360;
    const pos = calculatePosition(distance, bearing);
    
    facilities.push({
      id: `mock-doctor-${i}`,
      name: `Doctor's Office ${i + 1}`,
      type: 'doctor',
      latitude: pos.lat,
      longitude: pos.lng,
      address: `${Math.floor(Math.random() * 100) + 1} ${random(streetNames)}, ${random(areas)}`,
      phone: `+91 ${Math.floor(Math.random() * 9000000000) + 1000000000}`,
      website: null,
      emergency: false,
      wheelchair: Math.random() > 0.5,
      opening_hours: 'Mon-Fri: 10AM-6PM',
      distance: distance
    });
  }
  
  return facilities.sort((a, b) => a.distance - b.distance);
}

module.exports = router;
