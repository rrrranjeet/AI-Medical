import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';

export interface Patient {
  id: string;
  name: string;
  email: string;
  age: number;
  gender: string;
  phone?: string;
  medicalHistory?: string[];
  allergies?: string[];
  currentMedications?: string[];
  diagnoses?: any[];
  isDoctor: boolean;
  createdAt: string;
  lastLogin: string;
}

@Injectable({
  providedIn: 'root'
})
export class PatientService {
  private readonly API_URL = 'http://localhost:5000/api';
  
  // BehaviorSubject for real-time diagnosis updates
  private diagnosesSubject = new BehaviorSubject<any[]>([]);
  diagnoses$ = this.diagnosesSubject.asObservable();

  constructor(private http: HttpClient) {}

  getProfile(): Observable<Patient> {
    return this.http.get<Patient>(`${this.API_URL}/patients/profile`);
  }

  updateProfile(profileData: Partial<Patient>): Observable<Patient> {
    return this.http.put<Patient>(`${this.API_URL}/patients/profile`, profileData);
  }

  getDiagnoses(): Observable<any[]> {
    return this.http.get<any[]>(`${this.API_URL}/patients/diagnoses`).pipe(
      tap(diagnoses => {
        // Update the BehaviorSubject when diagnoses are loaded
        this.diagnosesSubject.next(diagnoses || []);
      })
    );
  }

  // Force refresh diagnoses from server and update BehaviorSubject
  refreshDiagnoses(): void {
    this.http.get<any[]>(`${this.API_URL}/patients/diagnoses`).subscribe({
      next: (diagnoses) => {
        console.log('Diagnoses refreshed:', diagnoses);
        this.diagnosesSubject.next(diagnoses || []);
      },
      error: (error) => {
        console.error('Error refreshing diagnoses:', error);
      }
    });
  }

  // Get cached diagnoses from BehaviorSubject
  getCachedDiagnoses(): any[] {
    return this.diagnosesSubject.getValue();
  }

  // Check if diagnosis with same symptoms already exists in cache
  isDiagnosisDuplicate(symptoms: string[]): boolean {
    const cachedDiagnoses = this.getCachedDiagnoses();
    if (!cachedDiagnoses || cachedDiagnoses.length === 0) {
      return false;
    }
    
    // Normalize symptoms for comparison
    const normalizedSymptoms = [...symptoms].sort().join(',');
    
    return cachedDiagnoses.some(d => {
      const existingSymptoms = Array.isArray(d.symptoms) ? [...d.symptoms].sort().join(',') : '';
      return existingSymptoms === normalizedSymptoms;
    });
  }

  // Track locally saved diagnosis to prevent duplicate API calls
  private lastSavedSymptoms: string | null = null;
  
  // Mark diagnosis as saved locally
  markDiagnosisAsSaved(symptoms: string[]): void {
    this.lastSavedSymptoms = [...symptoms].sort().join(',');
  }

  // Check if this diagnosis was just saved (prevent rapid duplicate saves)
  wasJustSaved(symptoms: string[]): boolean {
    if (!this.lastSavedSymptoms) return false;
    const currentSymptoms = [...symptoms].sort().join(',');
    return this.lastSavedSymptoms === currentSymptoms;
  }

  getAllPatients(): Observable<Patient[]> {
    return this.http.get<Patient[]>(`${this.API_URL}/patients/all-patients`);
  }

  getPatientById(id: string): Observable<Patient> {
    return this.http.get<Patient>(`${this.API_URL}/patients/patient/${id}`);
  }
}
