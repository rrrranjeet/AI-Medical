const express = require('express');
const jwt = require('jsonwebtoken');
const Patient = require('../models/Patient');

const router = express.Router();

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

// Get patient profile
router.get('/profile', auth, async (req, res) => {
  try {
    const patient = await Patient.findById(req.user.userId).select('-password');
    if (!patient) {
      return res.status(404).json({ error: 'Patient not found' });
    }
    res.json(patient);
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update patient profile
router.put('/profile', auth, async (req, res) => {
  try {
    const { name, age, gender, phone, medicalHistory, allergies, currentMedications } = req.body;
    
    const patient = await Patient.findById(req.user.userId);
    if (!patient) {
      return res.status(404).json({ error: 'Patient not found' });
    }

    // Update fields (use presence checks, not truthiness)
    if (Object.prototype.hasOwnProperty.call(req.body, 'name')) patient.name = name;
    if (Object.prototype.hasOwnProperty.call(req.body, 'age')) patient.age = age;
    if (Object.prototype.hasOwnProperty.call(req.body, 'gender')) patient.gender = gender;
    if (Object.prototype.hasOwnProperty.call(req.body, 'phone')) patient.phone = phone;
    if (Object.prototype.hasOwnProperty.call(req.body, 'medicalHistory')) patient.medicalHistory = medicalHistory || [];
    if (Object.prototype.hasOwnProperty.call(req.body, 'allergies')) patient.allergies = allergies || [];
    if (Object.prototype.hasOwnProperty.call(req.body, 'currentMedications')) patient.currentMedications = currentMedications || [];

    await patient.save();
    res.json(patient);
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get patient diagnosis history - Fixed with sorting and safe handling
router.get('/diagnoses', auth, async (req, res) => {
  try {
    // Safe debug log - count only, no sensitive data
    console.log('Fetching diagnoses - user found:', !!req.user.userId);
    
    const patient = await Patient.findById(req.user.userId).select('diagnoses createdAt');
    
    if (!patient) {
      console.log('Patient not found');
      return res.status(404).json({ error: 'Patient not found' });
    }

    // Ensure diagnoses is always an array (never null or undefined)
    let diagnoses = patient.diagnoses || [];
    
    // Convert Mongoose documents to plain objects and ensure timestamp
    diagnoses = diagnoses.map((d) => {
      const obj = d.toObject ? d.toObject() : d;
      if (!obj.timestamp) {
        // Use patient createdAt as fallback for legacy records
        obj.timestamp = patient.createdAt || new Date();
      }
      return obj;
    });

    // Sort by timestamp descending (newest first)
    diagnoses.sort((a, b) => {
      const timeA = a?.timestamp ? new Date(a.timestamp).getTime() : 0;
      const timeB = b?.timestamp ? new Date(b.timestamp).getTime() : 0;
      return timeB - timeA;
    });

    // Safe debug log - count only
    console.log('Returning diagnoses count:', diagnoses.length);
    
    res.json(diagnoses);
  } catch (error) {
    console.error('Get diagnoses error:', error.message);
    // Return empty array on error instead of failing
    res.json([]);
  }
});

// Add new diagnosis to patient history
router.post('/diagnoses', auth, async (req, res) => {
  try {
    const { symptoms, diagnosis } = req.body;
    
    const patient = await Patient.findById(req.user.userId);
    if (!patient) {
      return res.status(404).json({ error: 'Patient not found' });
    }

    patient.diagnoses.push({
      symptoms,
      diagnosis
    });

    await patient.save();
    res.json({
      success: true,
      data: patient.diagnoses[patient.diagnoses.length - 1]
    });
  } catch (error) {
    console.error('Add diagnosis error:', error);
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

// Get specific diagnosis by ID
router.get('/diagnoses/:id', auth, async (req, res) => {
  try {
    const patient = await Patient.findById(req.user.userId);
    if (!patient) {
      return res.status(404).json({ error: 'Patient not found' });
    }

    const diagnosis = patient.diagnoses.id(req.params.id);
    if (!diagnosis) {
      return res.status(404).json({ error: 'Diagnosis not found' });
    }

    res.json(diagnosis);
  } catch (error) {
    console.error('Get diagnosis error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Doctor routes (only accessible by doctors)
router.get('/all-patients', auth, async (req, res) => {
  try {
    if (!req.user.isDoctor) {
      return res.status(403).json({ error: 'Access denied. Doctor privileges required.' });
    }

    const patients = await Patient.find({ isDoctor: false })
      .select('-password')
      .sort({ createdAt: -1 });
    
    res.json(patients);
  } catch (error) {
    console.error('Get all patients error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get specific patient (doctor view)
router.get('/patient/:id', auth, async (req, res) => {
  try {
    if (!req.user.isDoctor) {
      return res.status(403).json({ error: 'Access denied. Doctor privileges required.' });
    }

    const patient = await Patient.findById(req.params.id).select('-password');
    if (!patient) {
      return res.status(404).json({ error: 'Patient not found' });
    }

    res.json(patient);
  } catch (error) {
    console.error('Get patient error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;

