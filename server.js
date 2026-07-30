const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const { PythonShell } = require('python-shell');
const path = require('path');
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const GitHubStrategy = require('passport-github2').Strategy;
const jwt = require('jsonwebtoken');
const Patient = require('./models/Patient');

// Import routes
const diagnosisRoutes = require('./routes/diagnosis');
const patientRoutes = require('./routes/patients');
const authRoutes = require('./routes/auth');
const nearbyRoutes = require('./routes/nearby');

dotenv.config();

// Sanitize text to prevent JSON parsing errors
// Replaces newlines with spaces, double quotes with single quotes
function sanitizeText(text) {
  if (typeof text !== 'string') return text;
  return text
    .replace(/\n/g, ' ')      // Replace newlines with spaces
    .replace(/"/g, "'")       // Replace double quotes with single quotes
    .replace(/\s+/g, ' ')     // Replace multiple spaces with single space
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

// Validate environment variables
if (!process.env.MONGODB_URI) {
  console.error('❌ Error: MONGODB_URI is not defined in .env file');
  console.error('Please make sure your .env file contains: MONGODB_URI=your_mongodb_connection_string');
  process.exit(1);
}

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(passport.initialize());

// Passport serialization
passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await Patient.findById(id);
    done(null, user);
  } catch (err) {
    done(err, null);
  }
});

// Generate JWT token for OAuth users
const generateToken = (user) => {
  return jwt.sign(
    { userId: user._id, email: user.email, isDoctor: user.isDoctor },
    process.env.JWT_SECRET || 'your-secret-key',
    { expiresIn: '24h' }
  );
};

// Google OAuth Strategy
passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID || 'your-google-client-id',
  clientSecret: process.env.GOOGLE_CLIENT_SECRET || 'your-google-client-secret',
  callbackURL: '/api/auth/google/callback'
}, async (accessToken, refreshToken, profile, done) => {
  try {
    // Check if user exists with Google ID
    let user = await Patient.findOne({ googleId: profile.id });
    
    if (!user) {
      // Check if user exists with same email
      user = await Patient.findOne({ email: profile.emails[0].value });
      
      if (user) {
        // Link Google account to existing user
        user.googleId = profile.id;
        user.provider = 'google';
        await user.save();
      } else {
        // Create new user
        user = new Patient({
          googleId: profile.id,
          email: profile.emails[0].value,
          name: profile.displayName,
          password: null, // No password for OAuth users
          age: 18, // Default age, can be updated later
          gender: 'other', // Default gender, can be updated later
          provider: 'google'
        });
        await user.save();
      }
    }
    
    return done(null, user);
  } catch (err) {
    return done(err, null);
  }
}));

// GitHub OAuth Strategy
passport.use(new GitHubStrategy({
  clientID: process.env.GITHUB_CLIENT_ID || 'your-github-client-id',
  clientSecret: process.env.GITHUB_CLIENT_SECRET || 'your-github-client-secret',
  callbackURL: '/api/auth/github/callback'
}, async (accessToken, refreshToken, profile, done) => {
  try {
    // Check if user exists with GitHub ID
    let user = await Patient.findOne({ githubId: profile.id });
    
    if (!user) {
      // Check if user exists with same email
      const email = profile.emails && profile.emails[0] ? profile.emails[0].value : `${profile.username}@github.com`;
      user = await Patient.findOne({ email: email });
      
      if (user) {
        // Link GitHub account to existing user
        user.githubId = profile.id;
        user.provider = 'github';
        await user.save();
      } else {
        // Create new user
        user = new Patient({
          githubId: profile.id,
          email: email,
          name: profile.displayName || profile.username,
          password: null, // No password for OAuth users
          age: 18, // Default age, can be updated later
          gender: 'other', // Default gender, can be updated later
          provider: 'github'
        });
        await user.save();
      }
    }
    
    return done(null, user);
  } catch (err) {
    return done(err, null);
  }
}));

// Google OAuth Routes
app.get('/api/auth/google',
  passport.authenticate('google', { scope: ['profile', 'email'] })
);

app.get('/api/auth/google/callback',
  passport.authenticate('google', { failureRedirect: '/login' }),
  async (req, res) => {
    try {
      const token = generateToken(req.user);
      const user = {
        id: req.user._id,
        email: req.user.email,
        name: req.user.name,
        isDoctor: req.user.isDoctor,
        age: req.user.age,
        gender: req.user.gender,
        createdAt: req.user.createdAt
      };
      
      // Redirect to frontend with token
      res.redirect(`http://localhost:4200/auth/callback?token=${token}&user=${encodeURIComponent(JSON.stringify(user))}`);
    } catch (err) {
      console.error('Google callback error:', err);
      res.redirect('/login?error=auth_failed');
    }
  }
);

// GitHub OAuth Routes
app.get('/api/auth/github',
  passport.authenticate('github', { scope: ['user:email'] })
);

app.get('/api/auth/github/callback',
  passport.authenticate('github', { failureRedirect: '/login' }),
  async (req, res) => {
    try {
      const token = generateToken(req.user);
      const user = {
        id: req.user._id,
        email: req.user.email,
        name: req.user.name,
        isDoctor: req.user.isDoctor,
        age: req.user.age,
        gender: req.user.gender,
        createdAt: req.user.createdAt
      };
      
      // Redirect to frontend with token
      res.redirect(`http://localhost:4200/auth/callback?token=${token}&user=${encodeURIComponent(JSON.stringify(user))}`);
    } catch (err) {
      console.error('GitHub callback error:', err);
      res.redirect('/login?error=auth_failed');
    }
  }
);

// Database connection (optional for development)
const connectDB = async () => {
  try {
    console.log('Attempting to connect to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 30000, // 30 seconds
      socketTimeoutMS: 45000,
    });
    console.log('✅ MongoDB Atlas connected successfully');
  } catch (err) {
    console.warn('⚠️ MongoDB connection failed:', err.message);
    console.warn('Running in offline mode - some features will be limited');
    console.warn('To enable full features, configure MONGODB_URI in .env file');
  }
};

// Start MongoDB connection (non-blocking)
connectDB();

// Routes
app.use('/api/diagnosis', diagnosisRoutes);
app.use('/api/patients', patientRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/nearby', nearbyRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'AI Medical Diagnosis API is running' });
});

// AI Diagnosis endpoint
app.post('/api/ai-diagnosis', async (req, res) => {
  try {
    const { symptoms, age, gender, medicalHistory } = req.body;
    
    // Validate input
    if (!symptoms || symptoms.length === 0) {
      return res.status(400).json({ error: 'Symptoms are required' });
    }

    // Mock AI diagnosis for development
    const mockDiagnosis = {
      conditions: [
        {
          name: "Common Cold",
          probability: 75,
          description: "A viral infection of the upper respiratory tract",
          severity: "low",
          recommendations: [
            "Rest and stay hydrated",
            "Take over-the-counter cold medications",
            "Use saline nasal drops",
            "Monitor symptoms for worsening"
          ]
        },
        {
          name: "Seasonal Allergies",
          probability: 60,
          description: "Allergic reaction to environmental triggers",
          severity: "low",
          recommendations: [
            "Avoid known allergens",
            "Take antihistamines",
            "Use air purifiers",
            "Consider allergy testing"
          ]
        }
      ],
      // Align fields with client expectations
      severity: "low",
      confidence: "medium",
      recommendations: [
        "Monitor symptoms closely",
        "Seek medical attention if symptoms worsen",
        "Maintain good hygiene practices"
      ]
    };

    // If not explicitly enabled, short-circuit with mock to avoid env issues
    if (process.env.USE_PYTHON_MODEL !== 'true') {
      // Sanitize mock diagnosis before sending
      const sanitizedMockDiagnosis = sanitizeDiagnosis(mockDiagnosis);
      return res.json(sanitizedMockDiagnosis);
    }

    try {
      const options = {
        mode: 'json',
        pythonPath: 'python',
        pythonOptions: ['-u'],
        scriptPath: './ai-model',
        args: [JSON.stringify({
          symptoms: symptoms,
          age: age || 30,
          gender: gender || 'unknown',
          medicalHistory: medicalHistory || []
        })]
      };

      PythonShell.run('diagnosis_model.py', options, (err, results) => {
        try {
          if (err) {
            console.log('Python not available, using mock diagnosis');
            const sanitizedMock = sanitizeDiagnosis(mockDiagnosis);
            return res.json(sanitizedMock);
          }
          if (results && results.length > 0) {
            const raw = results[0];
            const normalized = {
              conditions: raw.conditions || [],
              severity: raw.severity || raw.overallRisk || 'low',
              confidence: raw.confidence || 'medium',
              recommendations: raw.recommendations || []
            };
            // Sanitize before sending to prevent JSON errors
            const sanitizedDiagnosis = sanitizeDiagnosis(normalized);
            return res.json(sanitizedDiagnosis);
          }
          const sanitizedMock = sanitizeDiagnosis(mockDiagnosis);
          return res.json(sanitizedMock);
        } catch (e) {
          console.error('AI diagnosis normalization error:', e);
          const sanitizedMock = sanitizeDiagnosis(mockDiagnosis);
          return res.json(sanitizedMock);
        }
      });
    } catch (e) {
      console.error('AI diagnosis execution error:', e);
      const sanitizedMock = sanitizeDiagnosis(mockDiagnosis);
      return res.json(sanitizedMock);
    }

  } catch (error) {
    console.error('Diagnosis error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
