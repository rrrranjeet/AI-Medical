# 🏥 AI Medical Diagnosis System

A comprehensive web-based application that provides AI-powered medical diagnosis using machine learning algorithms. The system allows patients to input symptoms and receive diagnostic suggestions, while doctors can access patient records and provide professional oversight.

## ✨ Features

### For Patients
- **Symptom Input**: Select from a comprehensive list of symptoms organized by body systems

- **AI Diagnosis**: Get instant AI-powered diagnosis with probability scores
- **Medical Advice**: Receive personalized medical recommendations based on symptoms
- **Medical History**: Track and view your diagnosis history
- **Profile Management**: Update personal and medical information

### For Doctors
- **Patient Management**: View and manage patient records
- **Diagnosis Review**: Review AI-generated diagnoses and provide professional input
- **Medical History Access**: Access complete patient medical histories
- **Professional Dashboard**: Specialized interface for healthcare professionals

### Technical Features
- **Secure Authentication**: JWT-based authentication system
- **Real-time AI Processing**: Python-based machine learning models
- **Responsive Design**: Modern, mobile-friendly interface
- **Data Persistence**: MongoDB database for patient records
- **RESTful API**: Clean, documented API endpoints

## 🛠️ Technology Stack

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **Python** for AI/ML models
- **JWT** for authentication
- **bcrypt** for password hashing

### Frontend
- **Angular 16** with TypeScript
- **Angular Material** for UI components
- **RxJS** for reactive programming
- **SCSS** for styling

### AI/ML
- **Python** with scikit-learn
- **Symptom-disease mapping algorithms**
- **Probability-based diagnosis system**

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- Python (v3.8 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-medical-diagnosis
   ```

2. **Install backend dependencies**
   ```bash
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd client
   npm install
   ```

4. **Install Python dependencies**
   ```bash
   cd ../ai-model
   pip install -r requirements.txt
   ```

5. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/ai-medical-diagnosis
   JWT_SECRET=your-secret-key-here
   PORT=5000
   ```

6. **Start the development servers**

   **Backend:**
   ```bash
   npm run dev
   ```

   **Frontend:**
   ```bash
   cd client
   npm start
   ```

7. **Access the application**
   - Frontend: http://localhost:4200
   - Backend API: http://localhost:5000

## 📁 Project Structure

```
ai-medical-diagnosis/
├── server.js                 # Main server file
├── package.json              # Backend dependencies
├── models/                   # MongoDB schemas
│   └── Patient.js
├── routes/                   # API routes
│   ├── auth.js
│   ├── diagnosis.js
│   └── patients.js
├── ai-model/                 # Python AI models
│   ├── diagnosis_model.py
│   └── requirements.txt
├── client/                   # Angular frontend
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/
│   │   │   ├── services/
│   │   │   ├── guards/
│   │   │   └── interceptors/
│   │   ├── styles.scss
│   │   └── index.html
│   ├── package.json
│   └── angular.json
└── README.md
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Diagnosis
- `GET /api/diagnosis/symptoms` - Get available symptoms
- `GET /api/diagnosis/conditions` - Get common conditions
- `POST /api/ai-diagnosis` - Get AI diagnosis
- `POST /api/diagnosis/advice` - Get medical advice
- `POST /api/diagnosis/save` - Save diagnosis

### Patients
- `GET /api/patients/profile` - Get patient profile
- `PUT /api/patients/profile` - Update profile
- `GET /api/patients/diagnoses` - Get diagnosis history
- `GET /api/patients/all-patients` - Get all patients (doctor only)

## 🤖 AI Model

The AI diagnosis system uses a rule-based approach with symptom-disease mapping:

- **Symptom Analysis**: Matches user symptoms with known disease patterns
- **Probability Calculation**: Computes likelihood scores for different conditions
- **Severity Assessment**: Determines condition severity (low/medium/high/critical)
- **Recommendation Generation**: Provides personalized medical advice

### Supported Conditions
- Common Cold
- Influenza
- Migraine
- Hypertension
- Diabetes
- And more...

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcrypt for secure password storage
- **Input Validation**: Comprehensive form validation
- **CORS Protection**: Cross-origin resource sharing configuration
- **Rate Limiting**: API rate limiting (can be implemented)

## 🎨 UI/UX Features

- **Modern Design**: Clean, medical-themed interface
- **Responsive Layout**: Works on desktop, tablet, and mobile
- **Accessibility**: WCAG compliant design
- **Loading States**: Smooth loading animations
- **Error Handling**: User-friendly error messages

## 🚀 Deployment

### Backend Deployment
1. Set up MongoDB database
2. Configure environment variables
3. Deploy to Heroku, Vercel, or similar platform

### Frontend Deployment
1. Build the Angular application: `ng build --prod`
2. Deploy to Netlify, Vercel, or similar platform

### Python AI Model
1. Deploy Python model to cloud service (AWS Lambda, Google Cloud Functions)
2. Update API endpoints to point to deployed model

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## ⚠️ Disclaimer

This application is for educational and demonstration purposes only. It should not be used as a substitute for professional medical advice, diagnosis, or treatment. Always consult with qualified healthcare professionals for medical concerns.

## 🆘 Support

For support, please open an issue in the GitHub repository or contact the development team.

---

**Built with ❤️ for better healthcare accessibility** 