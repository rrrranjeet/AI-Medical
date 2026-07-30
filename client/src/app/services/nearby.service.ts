import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, from, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

export interface UserLocation {
  latitude: number;
  longitude: number;
  accuracy?: number;
}

export interface NearbyFacility {
  id: string;
  name: string;
  type: 'hospital' | 'clinic' | 'doctor';
  latitude: number;
  longitude: number;
  address?: string;
  phone?: string;
  website?: string;
  distance: number; // in meters
  emergency?: boolean;
  wheelchair?: boolean;
  opening_hours?: string;
  tags?: any;
}

@Injectable({
  providedIn: 'root'
})
export class NearbyService {
  private readonly API_URL = 'http://localhost:5000/api';

  constructor(private http: HttpClient) {}

  /**
   * Get user's current location using browser geolocation API
   */
  getCurrentLocation(): Observable<UserLocation> {
    return from(new Promise<GeolocationPosition>((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation is not supported by your browser'));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => resolve(position),
        (error) => {
          let errorMessage = 'Failed to get location';
          switch (error.code) {
            case error.PERMISSION_DENIED:
              errorMessage = 'Location access denied by user';
              break;
            case error.POSITION_UNAVAILABLE:
              errorMessage = 'Location information unavailable';
              break;
            case error.TIMEOUT:
              errorMessage = 'Location request timed out';
              break;
          }
          reject(new Error(errorMessage));
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 60000
        }
      );
    })).pipe(
      map((position: GeolocationPosition) => ({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        accuracy: position.coords.accuracy
      })),
      catchError((error) => throwError(() => error))
    );
  }

  /**
   * Fetch nearby medical facilities from backend
   */
  getNearbyFacilities(lat: number, lng: number, radius: number = 20000): Observable<NearbyFacility[]> {
    return this.http.post<any>(`${this.API_URL}/nearby`, {
      latitude: lat,
      longitude: lng,
      radius: radius
    }).pipe(
      map((response: any) => {
        if (response.success && response.data) {
          return response.data.map((facility: any) => ({
            ...facility,
            distance: this.calculateDistance(lat, lng, facility.latitude, facility.longitude)
          })).sort((a: NearbyFacility, b: NearbyFacility) => a.distance - b.distance);
        }
        return [];
      }),
      catchError((error) => {
        console.error('Error fetching nearby facilities:', error);
        return throwError(() => new Error('Failed to fetch nearby facilities'));
      })
    );
  }

  /**
   * Calculate distance between two coordinates using Haversine formula
   * Returns distance in meters
   */
  private calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 6371e3; // Earth's radius in meters
    const φ1 = this.toRadians(lat1);
    const φ2 = this.toRadians(lat2);
    const Δφ = this.toRadians(lat2 - lat1);
    const Δλ = this.toRadians(lon2 - lon1);

    const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
              Math.cos(φ1) * Math.cos(φ2) *
              Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return Math.round(R * c); // Distance in meters
  }

  private toRadians(degrees: number): number {
    return degrees * (Math.PI / 180);
  }

  /**
   * Format distance for display
   */
  formatDistance(meters: number): string {
    if (meters < 1000) {
      return `${meters}m`;
    } else {
      return `${(meters / 1000).toFixed(1)}km`;
    }
  }
}
