import { Component, OnInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { NearbyService, NearbyFacility, UserLocation } from '../../services/nearby.service';
import { TranslateService } from '@ngx-translate/core';
import { HttpErrorResponse } from '@angular/common/http';

// Leaflet types
declare const L: any;

@Component({
  selector: 'app-nearby',
  templateUrl: './nearby.component.html',
  styleUrls: ['./nearby.component.scss']
})
export class NearbyComponent implements OnInit, OnDestroy {
  @ViewChild('mapContainer', { static: false }) mapContainer!: ElementRef;

  // Map
  map: any;
  markers: any[] = [];
  userMarker: any = null;
  currentTileLayer: any = null;

  // Data
  facilities: NearbyFacility[] = [];
  filteredFacilities: NearbyFacility[] = [];
  userLocation: UserLocation | null = null;
  selectedRadius: number = 20000; // Default 20km

  // Filters
  selectedType: 'all' | 'hospital' | 'clinic' | 'doctor' = 'all';

  // Loading & Error states
  loading = false;
  error: string | null = null;
  locationError = false;

  // Radius options
  radiusOptions = [
    { value: 5000, label: '5 km' },
    { value: 10000, label: '10 km' },
    { value: 20000, label: '20 km' },
    { value: 30000, label: '30 km' },
    { value: 50000, label: '50 km' }
  ];

  // Map tile layers
  tileLayers = {
    default: {
      url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      attribution: '© OpenStreetMap contributors',
      name: 'Default'
    },
    satellite: {
      url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      attribution: '© Esri',
      name: 'Satellite'
    },
    terrain: {
      url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
      attribution: '© OpenTopoMap contributors',
      name: 'Terrain'
    }
  };

  currentMapType: 'default' | 'satellite' | 'terrain' = 'default';

  constructor(
    private nearbyService: NearbyService,
    private translate: TranslateService
  ) {}

  ngOnInit(): void {
    this.loadUserLocation();
  }

  ngOnDestroy(): void {
    if (this.map) {
      this.map.remove();
    }
  }

  /**
   * Load user location using geolocation API
   */
  loadUserLocation(): void {
    this.loading = true;
    this.error = null;
    this.locationError = false;

    this.nearbyService.getCurrentLocation().subscribe({
      next: (location: UserLocation) => {
        this.userLocation = location;
        this.loadNearbyFacilities();
      },
      error: (err: Error) => {
        console.error('Geolocation error:', err);
        this.locationError = true;
        this.error = 'Unable to get your location. Please enable location services.';
        this.loading = false;
        
        // Use default location (Mumbai)
        this.userLocation = {
          latitude: 19.0760,
          longitude: 72.8777,
          accuracy: 0
        };
        this.loadNearbyFacilities();
      }
    });
  }

  /**
   * Load nearby facilities from API
   */
  loadNearbyFacilities(): void {
    if (!this.userLocation) return;

    this.loading = true;
    this.error = null;

    this.nearbyService.getNearbyFacilities(
      this.userLocation.latitude,
      this.userLocation.longitude,
      this.selectedRadius
    ).subscribe({
      next: (facilities: NearbyFacility[]) => {
        this.facilities = facilities || [];
        this.applyFilters();
        this.loading = false;
        
        // Initialize map after data is loaded
        setTimeout(() => {
          this.initializeMap();
        }, 100);
      },
      error: (err: HttpErrorResponse) => {
        console.error('Error loading facilities:', err);
        this.error = 'Failed to load nearby facilities. Please try again.';
        this.loading = false;
      }
    });
  }

  /**
   * Initialize Leaflet map
   */
  initializeMap(): void {
    if (!this.mapContainer || !this.userLocation) return;

    // Remove existing map if any
    if (this.map) {
      this.map.remove();
    }

    // Create map
    this.map = L.map(this.mapContainer.nativeElement).setView(
      [this.userLocation.latitude, this.userLocation.longitude],
      13
    );

    // Add default tile layer
    this.setTileLayer('default');

    // Add user location marker (blue)
    const userIcon = L.divIcon({
      className: 'custom-marker user-marker',
      html: '<div class="marker-pin user"><span class="material-icons">my_location</span></div>',
      iconSize: [40, 40],
      iconAnchor: [20, 40]
    });

    this.userMarker = L.marker(
      [this.userLocation.latitude, this.userLocation.longitude],
      { icon: userIcon }
    ).addTo(this.map);

    this.userMarker.bindPopup('<b>Your Location</b>').openPopup();

    // Add facility markers
    this.addFacilityMarkers();
  }

  /**
   * Set map tile layer
   */
  setTileLayer(type: 'default' | 'satellite' | 'terrain'): void {
    this.currentMapType = type;

    if (this.currentTileLayer) {
      this.map.removeLayer(this.currentTileLayer);
    }

    const layer = this.tileLayers[type];
    this.currentTileLayer = L.tileLayer(layer.url, {
      attribution: layer.attribution,
      maxZoom: 19
    }).addTo(this.map);
  }

  /**
   * Switch map type
   */
  switchMapType(type: 'default' | 'satellite' | 'terrain'): void {
    this.setTileLayer(type);
  }

  /**
   * Add facility markers to map
   */
  addFacilityMarkers(): void {
    // Clear existing markers
    this.markers.forEach(marker => this.map.removeLayer(marker));
    this.markers = [];

    this.filteredFacilities.forEach(facility => {
      const iconClass = facility.type === 'hospital' ? 'hospital' : 
                       facility.type === 'clinic' ? 'clinic' : 'doctor';
      
      const icon = L.divIcon({
        className: 'custom-marker',
        html: `<div class="marker-pin ${iconClass}"><span class="material-icons">${this.getIconName(facility.type)}</span></div>`,
        iconSize: [40, 40],
        iconAnchor: [20, 40]
      });

      const marker = L.marker([facility.latitude, facility.longitude], { icon })
        .addTo(this.map);

      const popupContent = `
        <div class="map-popup">
          <h3>${facility.name}</h3>
          <p class="type"><span class="badge ${facility.type}">${facility.type}</span></p>
          <p class="distance">📍 ${this.formatDistance(facility.distance)}</p>
          ${facility.address ? `<p class="address">📌 ${facility.address}</p>` : ''}
          ${facility.phone ? `<p class="phone">📞 ${facility.phone}</p>` : ''}
          <a href="https://www.google.com/maps/dir/?api=1&destination=${facility.latitude},${facility.longitude}" 
             target="_blank" class="directions-btn">Get Directions</a>
        </div>
      `;

      marker.bindPopup(popupContent);
      this.markers.push(marker);
    });
  }

  /**
   * Apply filters to facilities
   */
  applyFilters(): void {
    if (this.selectedType === 'all') {
      this.filteredFacilities = this.facilities;
    } else {
      this.filteredFacilities = this.facilities.filter(f => f.type === this.selectedType);
    }

    // Sort by distance
    this.filteredFacilities.sort((a, b) => (a.distance || 0) - (b.distance || 0));

    // Update markers if map exists
    if (this.map) {
      this.addFacilityMarkers();
    }
  }

  /**
   * Filter by type
   */
  filterByType(type: 'all' | 'hospital' | 'clinic' | 'doctor'): void {
    this.selectedType = type;
    this.applyFilters();
  }

  /**
   * On radius change
   */
  onRadiusChange(radius: number): void {
    this.selectedRadius = radius;
    this.loadNearbyFacilities();
  }

  /**
   * Get icon name for facility type
   */
  getIconName(type: string): string {
    switch (type) {
      case 'hospital': return 'local_hospital';
      case 'clinic': return 'medical_services';
      case 'doctor': return 'person';
      default: return 'place';
    }
  }

  /**
   * Format distance for display
   */
  formatDistance(distance?: number): string {
    if (!distance) return 'Distance unknown';
    if (distance < 1000) {
      return `${Math.round(distance)} m`;
    }
    return `${(distance / 1000).toFixed(1)} km`;
  }

  /**
   * Retry loading location
   */
  retryLocation(): void {
    this.loadUserLocation();
  }

  /**
   * Retry (alias for template)
   */
  retry(): void {
    this.retryLocation();
  }

  /**
   * Select type (alias for template)
   */
  selectType(type: 'all' | 'hospital' | 'clinic' | 'doctor'): void {
    this.filterByType(type);
  }

  /**
   * Get facility icon for template
   */
  getFacilityIcon(type: string): string {
    switch (type) {
      case 'hospital': return '🏥';
      case 'clinic': return '🏥';
      case 'doctor': return '👨‍⚕️';
      default: return '📍';
    }
  }

  /**
   * Get facility color class for template
   */
  getFacilityColor(type: string): string {
    return type;
  }

  /**
   * Get count by type
   */
  getCountByType(type: 'hospital' | 'clinic' | 'doctor'): number {
    return this.facilities.filter(f => f.type === type).length;
  }

  /**
   * Center map on facility and open popup
   */
  centerOnFacility(facility: NearbyFacility): void {
    if (!this.map) return;

    // Center map on facility
    this.map.setView([facility.latitude, facility.longitude], 16);

    // Find and open the marker popup
    const marker = this.markers.find(m => {
      const latLng = m.getLatLng();
      return latLng.lat === facility.latitude && latLng.lng === facility.longitude;
    });

    if (marker) {
      marker.openPopup();
    }
  }
}
