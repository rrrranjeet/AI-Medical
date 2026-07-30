#!/usr/bin/env python3
import json
import sys

class MedicalDiagnosisModel:
    def __init__(self):
        self.diseases = {
            'Common Cold': {
                'symptoms': ['cough', 'runny nose', 'congestion', 'sore throat', 'fever'],
                'severity': 'low',
                'description': 'A viral infection of the upper respiratory tract',
                'recommendations': ['Rest and stay hydrated', 'Use over-the-counter medications']
            },
            'Influenza': {
                'symptoms': ['fever', 'fatigue', 'body aches', 'cough', 'headache'],
                'severity': 'medium',
                'description': 'A viral infection that attacks your respiratory system',
                'recommendations': ['Rest and stay hydrated', 'Consider antiviral medications']
            },
            'Migraine': {
                'symptoms': ['headache', 'nausea', 'sensitivity to light', 'dizziness'],
                'severity': 'medium',
                'description': 'A neurological condition characterized by severe headaches',
                'recommendations': ['Rest in a quiet, dark room', 'Consider pain medications']
            },
            'Hypertension': {
                'symptoms': ['high blood pressure', 'headache', 'dizziness', 'chest pain'],
                'severity': 'high',
                'description': 'High blood pressure that can lead to serious health problems',
                'recommendations': ['Monitor blood pressure', 'Follow a low-sodium diet']
            },
            'Diabetes': {
                'symptoms': ['frequent urination', 'increased thirst', 'fatigue', 'weight loss'],
                'severity': 'high',
                'description': 'A metabolic disorder affecting blood sugar regulation',
                'recommendations': ['Monitor blood sugar levels', 'Follow a balanced diet']
            }
        }
    
    def diagnose(self, symptoms, age=30, gender='unknown'):
        if not symptoms:
            return {'error': 'No symptoms provided'}
        
        normalized_symptoms = [s.lower().strip() for s in symptoms]
        diagnoses = []
        
        for disease_name, disease_info in self.diseases.items():
            matching_symptoms = sum(1 for symptom in normalized_symptoms 
                                  if symptom in disease_info['symptoms'])
            
            if matching_symptoms > 0:
                probability = (matching_symptoms / len(disease_info['symptoms'])) * 100
                diagnoses.append({
                    'name': disease_name,
                    'probability': round(probability, 1),
                    'description': disease_info['description'],
                    'severity': disease_info['severity'],
                    'recommendations': disease_info['recommendations']
                })
        
        diagnoses.sort(key=lambda x: x['probability'], reverse=True)
        
        severity = 'low'
        if any(d['severity'] == 'high' for d in diagnoses):
            severity = 'high'
        elif any(d['severity'] == 'medium' for d in diagnoses):
            severity = 'medium'
        
        return {
            'conditions': diagnoses[:3],
            'severity': severity,
            'recommendations': ['Consult a healthcare provider for proper diagnosis'],
            'confidence': 'medium' if diagnoses else 'low'
        }

def main():
    try:
        if len(sys.argv) < 2:
            print(json.dumps({'error': 'No input provided'}))
            return
        
        input_data = json.loads(sys.argv[1])
        symptoms = input_data.get('symptoms', [])
        age = input_data.get('age', 30)
        gender = input_data.get('gender', 'unknown')
        
        model = MedicalDiagnosisModel()
        result = model.diagnose(symptoms, age, gender)
        
        print(json.dumps(result))
        
    except Exception as e:
        print(json.dumps({'error': f'Diagnosis error: {str(e)}'}))

if __name__ == "__main__":
    main() 