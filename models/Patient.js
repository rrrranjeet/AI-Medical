const mongoose = require('mongoose');

const diagnosisSchema = new mongoose.Schema({
  symptoms: [String],
  diagnosis: {
    conditions: [{
      name: String,
      probability: Number,
      description: String,
      severity: {
        type: String,
        enum: ['low', 'medium', 'high', 'critical'],
        default: 'low'
      },
      recommendations: [String]
    }],
    recommendations: [String],
    severity: {
      type: String,
      enum: ['low', 'medium', 'high', 'critical'],
      default: 'low'
    },
    confidence: {
      type: String,
      enum: ['low', 'medium', 'high'],
      default: 'medium'
    }
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
}, { strict: false }); // Allow additional fields

const patientSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  password: {
    type: String,
    required: false
  },
  googleId: {
    type: String,
    unique: true,
    sparse: true
  },
  githubId: {
    type: String,
    unique: true,
    sparse: true
  },
  provider: {
    type: String,
    enum: ['local', 'google', 'github'],
    default: 'local'
  },

  name: {
    type: String,
    required: true
  },
  age: {
    type: Number,
    required: true
  },
  gender: {
    type: String,
    enum: ['male', 'female', 'other'],
    required: true
  },
  phone: String,
  medicalHistory: [String],
  allergies: [String],
  currentMedications: [String],
  diagnoses: [diagnosisSchema],
  isDoctor: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  lastLogin: {
    type: Date,
    default: Date.now
  }
}, { strict: false }); // Allow additional fields

module.exports = mongoose.model('Patient', patientSchema);
