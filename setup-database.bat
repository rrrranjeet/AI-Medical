@echo off
echo ========================================
echo AI Medical Diagnosis - Database Setup
echo ========================================

echo.
echo Choose your database option:
echo 1. Local MongoDB (if installed)
echo 2. MongoDB Atlas (cloud - recommended)
echo 3. Continue without database (development mode)
echo.

set /p choice="Enter your choice (1-3): "

if "%choice%"=="1" (
    echo.
    echo Starting local MongoDB...
    echo Please make sure MongoDB is installed and running
    echo You can start MongoDB service with: net start MongoDB
    echo.
    pause
) else if "%choice%"=="2" (
    echo.
    echo ========================================
    echo MongoDB Atlas Setup Instructions:
    echo ========================================
    echo 1. Go to https://www.mongodb.com/atlas
    echo 2. Create a free account
    echo 3. Create a new cluster (free tier)
    echo 4. Click "Connect" and choose "Connect your application"
    echo 5. Copy the connection string
    echo 6. Replace the MONGODB_URI in your .env file
    echo.
    echo Example connection string:
    echo mongodb+srv://username:password@cluster.mongodb.net/ai-medical-diagnosis
    echo.
    pause
) else if "%choice%"=="3" (
    echo.
    echo Running in development mode without database...
    echo The application will work with mock data.
    echo.
)

echo.
echo Starting the application...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:4200
echo.

cd ..
npm run dev

pause 