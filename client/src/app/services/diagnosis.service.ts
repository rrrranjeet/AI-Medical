import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Symptom {
  name: string;
  category: string;
}

export interface DiagnosisCondition {
  name: string;
  probability: number;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  recommendations: string[];
}

export interface DiagnosisResult {
  conditions: DiagnosisCondition[];
  severity: 'low' | 'medium' | 'high' | 'critical';
  recommendations: string[];
  confidence: 'low' | 'medium' | 'high';
}

export interface MedicalAdvice {
  type: string;
  message: string;
  priority: 'low' | 'medium' | 'high';
}

@Injectable({
  providedIn: 'root'
})
export class DiagnosisService {
  private readonly API_URL = 'http://localhost:5000/api';

  constructor(private http: HttpClient) {}

  getSymptoms(): Observable<string[]> {
    return this.http.get<string[]>(`${this.API_URL}/diagnosis/symptoms`);
  }

  getConditions(): Observable<any[]> {
    return this.http.get<any[]>(`${this.API_URL}/diagnosis/conditions`);
  }

  getDiagnosis(symptoms: string[], age: number, gender: string): Observable<DiagnosisResult> {
    console.log('=== DIAGNOSIS SERVICE ===');
    console.log('Calling API:', `${this.API_URL}/ai-diagnosis`);
    console.log('Request body:', JSON.stringify({ symptoms, age, gender }, null, 2));
    
    return this.http.post<DiagnosisResult>(`${this.API_URL}/ai-diagnosis`, {
      symptoms,
      age,
      gender
    });
  }

  getMedicalAdvice(symptoms: string[], age: number, gender: string): Observable<{
    symptoms: string[];
    advice: MedicalAdvice[];
    timestamp: string;
  }> {
    return this.http.post<{
      symptoms: string[];
      advice: MedicalAdvice[];
      timestamp: string;
    }>(`${this.API_URL}/diagnosis/advice`, {
      symptoms,
      age,
      gender
    });
  }

  saveDiagnosis(symptoms: string[], diagnosis: DiagnosisResult): Observable<any> {
    console.log('Saving diagnosis:', { symptoms, diagnosis });
    return this.http.post(`${this.API_URL}/diagnosis/save`, {
      symptoms,
      diagnosis
    });
  }

  // Helper method to categorize symptoms
  categorizeSymptoms(symptoms: string[]): { [category: string]: string[] } {
    const categories: { [key: string]: string[] } = {
      'General': [],
      'Respiratory': [],
      'Cardiovascular': [],
      'Gastrointestinal': [],
      'Neurological': [],
      'Skin': [],
      'Eye': [],
      'Ear': [],
      'Urinary': [],
      'Reproductive': []
    };

    const symptomCategories: { [key: string]: string } = {
      // General symptoms
      'Fever': 'General',
      'Fatigue': 'General',
      'Headache': 'General',
      'Nausea': 'General',
      'Vomiting': 'General',
      'Dizziness': 'General',
      'Loss of appetite': 'General',
      'Weight loss': 'General',
      'Weight gain': 'General',
      'Sweating': 'General',
      
      // Respiratory symptoms
      'Cough': 'Respiratory',
      'Shortness of breath': 'Respiratory',
      'Chest pain': 'Respiratory',
      'Sore throat': 'Respiratory',
      'Runny nose': 'Respiratory',
      'Congestion': 'Respiratory',
      'Wheezing': 'Respiratory',
      
      // Cardiovascular symptoms
      'Chest tightness': 'Cardiovascular',
      'Palpitations': 'Cardiovascular',
      'Irregular heartbeat': 'Cardiovascular',
      'Swelling in legs': 'Cardiovascular',
      'High blood pressure': 'Cardiovascular',
      
      // Gastrointestinal symptoms
      'Abdominal pain': 'Gastrointestinal',
      'Diarrhea': 'Gastrointestinal',
      'Constipation': 'Gastrointestinal',
      'Bloating': 'Gastrointestinal',
      'Acid reflux': 'Gastrointestinal',
      'Heartburn': 'Gastrointestinal',
      
      // Neurological symptoms
      'Numbness': 'Neurological',
      'Tingling': 'Neurological',
      'Muscle weakness': 'Neurological',
      'Tremors': 'Neurological',
      'Seizures': 'Neurological',
      'Memory problems': 'Neurological',
      'Confusion': 'Neurological',
      
      // Skin symptoms
      'Rash': 'Skin',
      'Itching': 'Skin',
      'Redness': 'Skin',
      'Swelling': 'Skin',
      'Bruising': 'Skin',
      'Hair loss': 'Skin',
      'Nail changes': 'Skin',
      
      // Eye symptoms
      'Blurred vision': 'Eye',
      'Eye pain': 'Eye',
      'Eye redness': 'Eye',
      'Eye itching': 'Eye',
      'Sensitivity to light': 'Eye',
      'Double vision': 'Eye',
      
      // Ear symptoms
      'Ear pain': 'Ear',
      'Hearing loss': 'Ear',
      'Ringing in ears': 'Ear',
      
      // Urinary symptoms
      'Frequent urination': 'Urinary',
      'Painful urination': 'Urinary',
      'Blood in urine': 'Urinary',
      'Incontinence': 'Urinary',
      'Urgency': 'Urinary',
      
      // Reproductive symptoms
      'Irregular periods': 'Reproductive',
      'Heavy bleeding': 'Reproductive',
      'Pain during intercourse': 'Reproductive',
      'Erectile dysfunction': 'Reproductive',
      'Infertility': 'Reproductive'
    };

    symptoms.forEach(symptom => {
      const category = symptomCategories[symptom] || 'General';
      if (!categories[category].includes(symptom)) {
        categories[category].push(symptom);
      }
    });

    // Remove empty categories
    Object.keys(categories).forEach(category => {
      if (categories[category].length === 0) {
        delete categories[category];
      }
    });

    return categories;
  }
}

