import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { TranslateService } from '@ngx-translate/core';
import { DiagnosisService, DiagnosisResult, MedicalAdvice } from '../../services/diagnosis.service';
import { PatientService } from '../../services/patient.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-diagnosis',
  templateUrl: './diagnosis.component.html',
  styleUrls: ['./diagnosis.component.scss']
})
export class DiagnosisComponent implements OnInit {
  selectedSymptoms: string[] = [];
  private _diagnosisResult: DiagnosisResult | null = null;
  diagnosisResult: DiagnosisResult | null = null;
  medicalAdvice: MedicalAdvice[] = [];
  loading = false;
  saving = false;
  now = new Date();
  savedDiagnoses: any[] = [];

  private symptomCategories: { [key: string]: string[] } = {
    'General': ['fever', 'fatigue', 'weightLoss', 'weightGain', 'nightSweats', 'chills', 'lossOfAppetite', 'weakness', 'insomnia', 'excessiveSleepiness'],
    'Respiratory': ['cough', 'shortnessOfBreath', 'wheezing', 'chestPain', 'soreThroat', 'runnyNose', 'stuffyNose', 'sneezing', 'hoarseness', 'difficultySwallowing'],
    'Cardiovascular': ['palpitations', 'irregularHeartbeat', 'highBloodPressure', 'chestDiscomfort', 'dizziness', 'fainting', 'swellingInLegs', 'coldHandsAndFeet', 'fatigueWithExertion'],
    'Gastrointestinal': ['nausea', 'vomiting', 'diarrhea', 'constipation', 'abdominalPain', 'heartburn', 'bloating', 'gas', 'bloodInStool', 'difficultySwallowing'],
    'Neurological': ['headache', 'dizziness', 'confusion', 'memoryProblems', 'numbness', 'tingling', 'tremors', 'seizures', 'balanceProblems', 'slurredSpeech'],
    'Skin': ['rash', 'itching', 'drySkin', 'hives', 'changesInSkinColor', 'bruising', 'slowHealingWounds', 'acne', 'eczema', 'psoriasis'],
    'Eye': ['blurredVision', 'doubleVision', 'eyePain', 'redEyes', 'sensitivityToLight', 'dryEyes', 'excessiveTearing', 'floaters', 'lossOfPeripheralVision'],
    'Ear': ['earPain', 'hearingLoss', 'ringingInEars', 'earDischarge', 'dizziness', 'feelingOfFullnessInEar', 'itchyEars', 'earInfection'],
    'Urinary': ['frequentUrination', 'painfulUrination', 'bloodInUrine', 'incontinence', 'urgency', 'nocturia', 'difficultyStartingUrination', 'weakUrineStream'],
    'Reproductive': ['irregularPeriods', 'heavyPeriods', 'painfulPeriods', 'pelvicPain', 'vaginalDischarge', 'painDuringIntercourse', 'erectileDysfunction', 'lowLibido']
  };

  private symptomCategoryKeys: { [key: string]: string } = {
    'General': 'general',
    'Respiratory': 'respiratory',
    'Cardiovascular': 'cardiovascular',
    'Gastrointestinal': 'gastrointestinal',
    'Neurological': 'neurological',
    'Skin': 'skin',
    'Eye': 'eye',
    'Ear': 'ear',
    'Urinary': 'urinary',
    'Reproductive': 'reproductive'
  };

  private symptomIcons: { [key: string]: string } = {
    'fever': '🌡️', 'fatigue': '😴', 'weightLoss': '⚖️', 'weightGain': '🍽️', 'nightSweats': '💦', 'chills': '🥶', 'lossOfAppetite': '🍴', 'weakness': '💪', 'insomnia': '🌙', 'excessiveSleepiness': '😵',
    'cough': '🫁', 'shortnessOfBreath': '😮‍💨', 'wheezing': '💨', 'chestPain': '🫀', 'soreThroat': '🗣️', 'runnyNose': '💧', 'stuffyNose': '👃', 'sneezing': '🤧', 'hoarseness': '🎤', 'difficultySwallowing': '😣',
    'palpitations': '💓', 'irregularHeartbeat': '💟', 'highBloodPressure': '📈', 'chestDiscomfort': '🫀', 'dizziness': '😵‍💫', 'fainting': '😵', 'swellingInLegs': '🦵', 'coldHandsAndFeet': '❄️', 'fatigueWithExertion': '🏃',
    'nausea': '🤢', 'vomiting': '🤮', 'diarrhea': '💩', 'constipation': '🚽', 'abdominalPain': '😖', 'heartburn': '🔥', 'bloating': '🎈', 'gas': '💨', 'bloodInStool': '🩸',
    'headache': '🤕', 'confusion': '😕', 'memoryProblems': '🧠', 'numbness': '🪡', 'tingling': '🪡', 'tremors': '〰️', 'seizures': '⚡', 'balanceProblems': '⚖️', 'slurredSpeech': '🗣️',
    'rash': '🔴', 'itching': '🦟', 'drySkin': '🏜️', 'hives': '🫓', 'changesInSkinColor': '🎨', 'bruising': '🩹', 'slowHealingWounds': '🩹', 'acne': '🔺', 'eczema': '🔴', 'psoriasis': '🧩',
    'blurredVision': '👓', 'doubleVision': '👀👀', 'eyePain': '😫', 'redEyes': '🔴', 'sensitivityToLight': '☀️', 'dryEyes': '🥀', 'excessiveTearing': '💧', 'floaters': '🫧', 'lossOfPeripheralVision': '👁️',
    'earPain': '👂', 'hearingLoss': '🦻', 'ringingInEars': '🔔', 'earDischarge': '💧', 'feelingOfFullnessInEar': '👂', 'itchyEars': '🦻', 'earInfection': '🦠',
    'frequentUrination': '🚽', 'painfulUrination': '😣', 'bloodInUrine': '🩸', 'incontinence': '💦', 'urgency': '⚡', 'nocturia': '🌙', 'difficultyStartingUrination': '🚶', 'weakUrineStream': '💧',
    'irregularPeriods': '📅', 'heavyPeriods': '🩸', 'painfulPeriods': '😫', 'pelvicPain': '🦴', 'vaginalDischarge': '💧', 'painDuringIntercourse': '😣', 'erectileDysfunction': '⚠️', 'lowLibido': '💔'
  };

  constructor(
    private diagnosisService: DiagnosisService,
    private patientService: PatientService,
    private authService: AuthService,
    private http: HttpClient,
    private translate: TranslateService
  ) {}

  private readonly API_URL = 'http://localhost:5000/api';

  ngOnInit(): void {}

  getSymptomsByCategory(category: string): string[] {
    return this.symptomCategories[category] || [];
  }

  getTranslationKey(symptomKey: string): string {
    const categoryKey = this.getCategoryKeyForSymptom(symptomKey);
    if (categoryKey) {
      return `diagnosis.symptoms.${categoryKey}.${symptomKey}`;
    }
    return symptomKey;
  }

  private getCategoryKeyForSymptom(symptomKey: string): string | null {
    for (const [category, symptoms] of Object.entries(this.symptomCategories)) {
      if (symptoms.includes(symptomKey)) {
        return this.symptomCategoryKeys[category];
      }
    }
    return null;
  }

  toggleSymptom(symptom: string, event: Event): void {
    const checkbox = event.target as HTMLInputElement;
    if (checkbox.checked) {
      if (!this.selectedSymptoms.includes(symptom)) {
        this.selectedSymptoms.push(symptom);
      }
    } else {
      this.selectedSymptoms = this.selectedSymptoms.filter(s => s !== symptom);
    }
  }

  getSymptomIcon(symptom: string): string {
    return this.symptomIcons[symptom] || '📋';
  }

  removeSymptom(symptom: string): void {
    this.selectedSymptoms = this.selectedSymptoms.filter(s => s !== symptom);
  }

  clearAllSymptoms(): void {
    this.selectedSymptoms = [];
  }

  getDiagnosis(): void {
    if (this.selectedSymptoms.length === 0) return;
    
    this.loading = true;
    
    this.patientService.getProfile().subscribe({
      next: (profile: any) => {
        this.performDiagnosis(profile.age || 30, profile.gender || 'unknown');
      },
      error: (error: Error) => {
        console.warn('Profile fetch failed, using default values:', error.message);
        this.performDiagnosis(30, 'unknown');
      }
    });
  }

  private performDiagnosis(age: number, gender: string): void {
    const requestPayload = {
      symptoms: this.selectedSymptoms,
      age: age,
      gender: gender
    };
    console.log('=== DIAGNOSIS REQUEST ===');
    console.log('Request payload:', JSON.stringify(requestPayload, null, 2));
    
    this.diagnosisService.getDiagnosis(this.selectedSymptoms, age, gender).subscribe({
      next: (result: DiagnosisResult) => {
        console.log('=== DIAGNOSIS RESPONSE ===');
        console.log('API Response:', JSON.stringify(result, null, 2));
        
        this.diagnosisResult = result as DiagnosisResult;
        console.log('diagnosisResult assigned:', this.diagnosisResult);
        this.loading = false;
        this.generateAdvice();
      },
      error: (error: Error) => {
        console.error('=== DIAGNOSIS ERROR ===');
        console.error('Diagnosis error:', error);
        this.loading = false;
      }
    });
  }

  generateAdvice(): void {
    if (!this.diagnosisResult) return;
    
    this.medicalAdvice = [];
    this.diagnosisResult.conditions.forEach(condition => {
      if (condition.severity === 'high' || condition.severity === 'critical') {
        this.medicalAdvice.push({
          type: 'Urgent',
          priority: condition.severity === 'critical' ? 'high' : 'medium',
          message: `The detected condition "${condition.name}" requires immediate medical attention. Please consult a healthcare professional.`
        });
      }
    });
  }

  saveDiagnosis(): void {
    if (!this.diagnosisResult) return;
    
    this.saving = true;
    const user = this.authService.currentUserValue;
    
    if (user && user.id) {
      const diagnosisData = {
        symptoms: this.selectedSymptoms,
        diagnosis: {
          conditions: this.diagnosisResult.conditions.map(c => ({
            name: c.name || 'Unknown Condition',
            probability: c.probability || 0,
            description: c.description || 'No description available',
            severity: c.severity || 'low',
            recommendations: c.recommendations || []
          })),
          severity: this.overallRisk,
          confidence: this.diagnosisResult.confidence || 'medium',
          recommendations: this.diagnosisResult.recommendations || []
        }
      };
      
      console.log('Saving diagnosis with data:', JSON.stringify(diagnosisData, null, 2));
      
      this.http.post(`${this.API_URL}/patients/diagnoses`, diagnosisData).subscribe({
        next: (response: any) => {
          this.saving = false;
          console.log('Save response:', response);
          if (response.success && response.data) {
            this.savedDiagnoses.unshift(response.data);
            this.showToast('Diagnosis saved to medical history!', 'success');
          }
        },
        error: (error: Error) => {
          console.error('Save error:', error);
          this.saving = false;
          this.showToast('Failed to save diagnosis', 'error');
        }
      });
    } else {
      this.saving = false;
      this.showToast('Please login to save diagnosis', 'error');
    }
  }

  private showToast(message: string, type: string): void {
    const toast = document.createElement('div');
    toast.className = `toast-notification ${type}`;
    toast.innerHTML = `
      <span class="toast-icon">${type === 'success' ? '✓' : '✕'}</span>
      <span class="toast-message">${message}</span>
    `;
    toast.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 16px 24px;
      border-radius: 12px;
      color: white;
      font-weight: 600;
      z-index: 9999;
      display: flex;
      align-items: center;
      gap: 12px;
      box-shadow: 0 10px 40px rgba(0,0,0,0.2);
      animation: slideIn 0.3s ease;
      background: ${type === 'success' ? 'linear-gradient(135deg, #10B981, #059669)' : 'linear-gradient(135deg, #EF4444, #DC2626)'};
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
      toast.style.animation = 'slideOut 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  copySummary(): void {
    if (!this.diagnosisResult) return;
    
    const summary = `AI Medical Diagnosis Report
=========================
Date: ${this.now.toLocaleDateString()}
Symptoms Analyzed: ${this.selectedSymptoms.length}

Conditions Found:
${this.diagnosisResult.conditions.map(c => `- ${c.name} (${c.probability}% probability, ${c.severity} risk)`).join('\n')}

Disclaimer: This is an AI-assisted analysis and should not replace professional medical advice.`;

    navigator.clipboard.writeText(summary).then(() => {
      alert('Clinical summary copied to clipboard!');
    }).catch(err => {
      console.error('Copy failed:', err);
    });
  }

  resetDiagnosis(): void {
    this.diagnosisResult = null;
    this.medicalAdvice = [];
    this.selectedSymptoms = [];
    this.now = new Date();
  }

  get overallRisk(): string {
    if (!this.diagnosisResult) return 'unknown';
    
    const severities = this.diagnosisResult.conditions.map(c => c.severity);
    if (severities.includes('critical')) return 'critical';
    if (severities.includes('high')) return 'high';
    if (severities.includes('medium')) return 'medium';
    return 'low';
  }

  getRiskIcon(): string {
    switch (this.overallRisk) {
      case 'Critical': return 'error';
      case 'High': return 'warning';
      case 'Medium': return 'info';
      default: return 'check_circle';
    }
  }

  getConfidencePercent(): number {
    if (!this.diagnosisResult || this.diagnosisResult.conditions.length === 0) return 0;
    
    const avgProbability = this.diagnosisResult.conditions.reduce((sum, c) => sum + c.probability, 0) / this.diagnosisResult.conditions.length;
    return Math.round(avgProbability);
  }
}
