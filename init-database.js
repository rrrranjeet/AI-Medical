const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ai-medical-diagnosis', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Patient Schema
const patientSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  name: { type: String, required: true },
  age: { type: Number },
  gender: { type: String },
  phone: { type: String },
  medicalHistory: [String],
  allergies: [String],
  currentMedications: [String],
  isDoctor: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

const Patient = mongoose.model('Patient', patientSchema);

// Diagnosis Schema
const diagnosisSchema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
  symptoms: [String],
  diagnosis: {
    conditions: [{
      name: String,
      probability: Number,
      description: String,
      severity: String,
      recommendations: [String]
    }],
    overallRisk: String,
    recommendations: [String]
  },
  timestamp: { type: Date, default: Date.now }
});

const Diagnosis = mongoose.model('Diagnosis', diagnosisSchema);

// Initialize database with sample data
async function initializeDatabase() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connection.asPromise();
    console.log('Connected to MongoDB successfully!');

    // Check if admin user exists
    const adminExists = await Patient.findOne({ email: 'admin@medical.com' });
    
    if (!adminExists) {
      console.log('Creating admin user...');
      const hashedPassword = await bcrypt.hash('admin123', 10);
      
      await Patient.create({
        email: 'admin@medical.com',
        password: hashedPassword,
        name: 'Admin Doctor',
        age: 35,
        gender: 'male',
        isDoctor: true
      });
      
      console.log('Admin user created successfully!');
      console.log('Email: admin@medical.com');
      console.log('Password: admin123');
    } else {
      console.log('Admin user already exists');
    }

    // Check if test patient exists
    const patientExists = await Patient.findOne({ email: 'patient@test.com' });
    
    if (!patientExists) {
      console.log('Creating test patient...');
      const hashedPassword = await bcrypt.hash('patient123', 10);
      
      await Patient.create({
        email: 'patient@test.com',
        password: hashedPassword,
        name: 'Test Patient',
        age: 28,
        gender: 'female',
        phone: '+1234567890',
        medicalHistory: ['Seasonal allergies'],
        allergies: ['Penicillin'],
        currentMedications: ['Vitamin D']
      });
      
      console.log('Test patient created successfully!');
      console.log('Email: patient@test.com');
      console.log('Password: patient123');
    } else {
      console.log('Test patient already exists');
    }

    console.log('\nDatabase initialization completed!');
    console.log('\nTest Accounts:');
    console.log('Doctor - Email: admin@medical.com, Password: admin123');
    console.log('Patient - Email: patient@test.com, Password: patient123');
    
  } catch (error) {
    console.error('Database initialization error:', error);
  } finally {
    mongoose.connection.close();
  }
}

// Run initialization
initializeDatabase(); 