const express = require('express');
const jwt = require('jsonwebtoken');
const Patient = require('../models/Patient');

const router = express.Router();

// Sanitize text to prevent JSON parsing errors
// Replaces newlines with spaces, double quotes with single quotes
function sanitizeText(text) {
  if (typeof text !== 'string') return text;
  return text
    .replace(/\n/g, ' ')
    .replace(/"/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

// Sanitize diagnosis object recursively
function sanitizeDiagnosis(obj) {
  if (obj === null || obj === undefined) return obj;
  
  if (typeof obj === 'string') {
    return sanitizeText(obj);
  }
  
  if (Array.isArray(obj)) {
    return obj.map(item => sanitizeDiagnosis(item));
  }
  
  if (typeof obj === 'object') {
    const sanitized = {};
    for (const key of Object.keys(obj)) {
      sanitized[key] = sanitizeDiagnosis(obj[key]);
    }
    return sanitized;
  }
  
  return obj;
}

// Middleware to verify JWT token
const auth = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

// Get available symptoms
router.get('/symptoms', async (req, res) => {
  try {
    const symptoms = [
      'Fever', 'Fatigue', 'Headache', 'Nausea', 'Vomiting', 'Dizziness',
      'Loss of appetite', 'Weight loss', 'Weight gain', 'Sweating',
      'Cough', 'Shortness of breath', 'Chest pain', 'Sore throat',
      'Runny nose', 'Congestion', 'Wheezing',
      'Chest tightness', 'Palpitations', 'Irregular heartbeat',
      'Swelling in legs', 'High blood pressure',
      'Abdominal pain', 'Diarrhea', 'Constipation', 'Bloating',
      'Acid reflux', 'Heartburn', 'Loss of appetite',
      'Numbness', 'Tingling', 'Muscle weakness', 'Tremors',
      'Seizures', 'Memory problems', 'Confusion',
      'Rash', 'Itching', 'Redness', 'Swelling', 'Bruising',
      'Hair loss', 'Nail changes',
      'Blurred vision', 'Eye pain', 'Redness', 'Itching',
      'Sensitivity to light', 'Double vision',
      'Ear pain', 'Hearing loss', 'Ringing in ears', 'Dizziness',
      'Frequent urination', 'Painful urination', 'Blood in urine',
      'Incontinence', 'Urgency',
      'Irregular periods', 'Heavy bleeding', 'Pain during intercourse',
      'Erectile dysfunction', 'Infertility'
    ];
    
    res.json(symptoms);
  } catch (error) {
    console.error('Get symptoms error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get common conditions
router.get('/conditions', async (req, res) => {
  try {
    const conditions = [
      {
        name: 'Common Cold',
        symptoms: ['Cough', 'Runny nose', 'Congestion', 'Sore throat', 'Fever'],
        severity: 'low',
        description: 'A viral infection of the upper respiratory tract'
      },
      {
        name: 'Influenza',
        symptoms: ['Fever', 'Fatigue', 'Body aches', 'Cough', 'Headache'],
        severity: 'medium',
        description: 'A viral infection that attacks your respiratory system'
      },
      {
        name: 'Migraine',
        symptoms: ['Headache', 'Nausea', 'Sensitivity to light', 'Dizziness'],
        severity: 'medium',
        description: 'A neurological condition characterized by severe headaches'
      },
      {
        name: 'Hypertension',
        symptoms: ['High blood pressure', 'Headache', 'Dizziness', 'Chest pain'],
        severity: 'high',
        description: 'High blood pressure that can lead to serious health problems'
      },
      {
        name: 'Diabetes',
        symptoms: ['Frequent urination', 'Increased thirst', 'Fatigue', 'Weight loss'],
        severity: 'high',
        description: 'A metabolic disorder affecting blood sugar regulation'
      },
      {
        name: 'Anxiety',
        symptoms: ['Palpitations', 'Sweating', 'Dizziness', 'Shortness of breath'],
        severity: 'medium',
        description: 'A mental health condition characterized by excessive worry'
      },
      {
        name: 'Depression',
        symptoms: ['Fatigue', 'Loss of appetite', 'Weight loss', 'Sleep problems'],
        severity: 'high',
        description: 'A mood disorder that causes persistent sadness'
      },
      {
        name: 'Gastritis',
        symptoms: ['Abdominal pain', 'Nausea', 'Vomiting', 'Loss of appetite'],
        severity: 'medium',
        description: 'Inflammation of the stomach lining'
      }
    ];
    
    res.json(conditions);
  } catch (error) {
    console.error('Get conditions error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get medical advice based on symptoms
router.post('/advice', auth, async (req, res) => {
  try {
    const { symptoms, age, gender } = req.body;
    
    if (!symptoms || symptoms.length === 0) {
      return res.status(400).json({ error: 'Symptoms are required' });
    }

    const advice = [];
    
    const emergencySymptoms = ['Chest pain', 'Shortness of breath', 'Severe headache', 'Seizures'];
    const hasEmergency = emergencySymptoms.some(symptom => symptoms.includes(symptom));
    
    if (hasEmergency) {
      advice.push({
        type: 'emergency',
        message: 'Seek immediate medical attention. These symptoms may indicate a serious condition.',
        priority: 'high'
      });
    }

    if (symptoms.includes('Fever')) {
      advice.push({
        type: 'general',
        message: 'Rest, stay hydrated, and monitor your temperature. Seek medical care if fever persists for more than 3 days.',
        priority: 'medium'
      });
    }

    if (symptoms.some(s => ['Cough', 'Shortness of breath', 'Chest pain'].includes(s))) {
      advice.push({
        type: 'respiratory',
        message: 'Consider COVID-19 testing if you have respiratory symptoms. Rest and stay hydrated.',
        priority: 'medium'
      });
    }

    if (symptoms.some(s => ['Abdominal pain', 'Nausea', 'Vomiting', 'Diarrhea'].includes(s))) {
      advice.push({
        type: 'gastrointestinal',
        message: 'Stay hydrated and eat bland foods. Seek medical care if symptoms persist or worsen.',
        priority: 'medium'
      });
    }

    advice.push({
      type: 'general',
      message: 'This is not a substitute for professional medical advice. Consult a healthcare provider for proper diagnosis and treatment.',
      priority: 'low'
    });

    res.json({
      symptoms,
      advice,
      timestamp: new Date()
    });

  } catch (error) {
    console.error('Get advice error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Save diagnosis to patient history
router.post('/save', auth, async (req, res) => {
  try {
    const { symptoms, diagnosis, advice } = req.body;
    
    // Validate input
    if (!symptoms || !diagnosis) {
      return res.status(400).json({ error: 'Symptoms and diagnosis are required' });
    }
    
    const patient = await Patient.findById(req.user.userId);
    if (!patient) {
      return res.status(404).json({ error: 'Patient not found' });
    }

    // Normalize symptoms to array and sort for consistent comparison
    const normalizedSymptoms = Array.isArray(symptoms) ? [...symptoms].sort() : [symptoms];
    const symptomsString = normalizedSymptoms.join(',');
    
    // Check for duplicate diagnosis (same symptoms within last 30 seconds)
    const thirtySecondsAgo = new Date(Date.now() - 30 * 1000);
    const existingDiagnosis = patient.diagnoses?.find(d => {
      const existingSymptoms = Array.isArray(d.symptoms) ? [...d.symptoms].sort() : d.symptoms;
      const existingString = existingSymptoms.join(',');
      const isDuplicate = existingString === symptomsString;
      const isRecent = d.timestamp && new Date(d.timestamp) > thirtySecondsAgo;
      return isDuplicate && isRecent;
    });

    if (existingDiagnosis) {
      // Return existing diagnosis if duplicate found
      return res.json({
        success: true,
        data: existingDiagnosis,
        message: 'Diagnosis already saved',
        isDuplicate: true
      });
    }

    // Sanitize diagnosis data before saving to prevent JSON errors
    const sanitizedDiagnosis = sanitizeDiagnosis(diagnosis);

    // Create a plain object to save (avoid schema validation issues)
    const newDiagnosis = {
      symptoms: Array.isArray(symptoms) ? symptoms : [symptoms],
      diagnosis: {
        conditions: (sanitizedDiagnosis.conditions || []).map(function(c) {
          return {
            name: c.name || 'Unknown',
            probability: c.probability || 0,
            description: c.description || '',
            severity: c.severity || 'low',
            recommendations: c.recommendations || []
          };
        }),
        recommendations: sanitizedDiagnosis.recommendations || [],
        severity: sanitizedDiagnosis.severity || 'low',
        confidence: sanitizedDiagnosis.confidence || 'medium'
      },
      timestamp: new Date()
    };

    // Use updateOne with $push to avoid schema validation issues
    await Patient.updateOne(
      { _id: patient._id },
      { $push: { diagnoses: newDiagnosis } }
    );

    // Return standardized success response
    res.json({
      success: true,
      data: newDiagnosis,
      message: 'Diagnosis saved to medical history',
      isDuplicate: false
    });

  } catch (error) {
    console.error('Save diagnosis error:', error);
    // Return standardized error response
    res.status(500).json({
      success: false,
      message: 'Failed to save diagnosis: ' + error.message
    });
  }
});

module.exports = router;

