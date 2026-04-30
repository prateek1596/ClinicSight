🏥 ClinicSight

AI-Powered Smart Clinic Management & Diagnostics System

ClinicSight is an intelligent healthcare platform designed to help clinics, doctors, and patients manage medical data, appointments, and diagnostics in one unified system.
It combines computer vision, machine learning, and a modern web interface to assist doctors in faster, more accurate decision-making.

🚀 Features
🩺 Patient & Clinic Management

Patient registration & profile management

Doctor login and dashboard

Appointment scheduling

Medical history storage

🧠 AI-Based Diagnostics

Image-based disease detection

Symptom-based prediction using Machine Learning

Automated report generation

Confidence scoring for predictions

📊 Smart Analytics

Disease trend analysis

Patient statistics

Diagnostic history tracking

🔐 Secure System

Role-based login (Doctor / Admin / Patient)

Secure data handling

Protected API routes

🧰 Tech Stack
Layer	Technology
Frontend	React.js / HTML / CSS / JavaScript
Backend	Node.js / Express.js
Database	MySQL / MongoDB (as per setup)
AI / ML	Python, OpenCV, Scikit-Learn, TensorFlow
Image Processing	OpenCV, MediaPipe
Version Control	Git & GitHub
🖥️ System Architecture
User (Web App)
     ↓
React Frontend
     ↓
Node.js / Express API
     ↓
Database (Patient, Reports, Appointments)
     ↓
Python AI Engine (ML + OpenCV)

🧪 AI Modules

ClinicSight uses trained ML models to:

Analyze uploaded medical images

Detect abnormal patterns

Predict possible diseases

Generate confidence-based results

The system is designed so that new datasets and models can be added easily.

📂 Project Structure
ClinicSight3/
│
├── clinicsight-frontend/   # React UI
├── clinicsight-backend/    # Node.js API
├── ml_model/               # Python ML integration
├── data/                   # Datasets and exports
└── README.md

⚙️ Installation & Setup
1️⃣ Clone the Repository
git clone https://github.com/prateek1596/ClinicSight3.git
cd ClinicSight3

2️⃣ Backend Setup
cd clinicsight-backend
npm install
npm start

3️⃣ Frontend Setup
cd clinicsight-frontend
npm install
npm start

4️⃣ Required Environment Variables
Create a `.env` file inside `clinicsight-backend` with:

MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PREDICT_SERVICE_URL=http://127.0.0.1:7000
CORS_ORIGIN=http://localhost:3000

🧭 Docker (local)
Optionally run the whole stack with Docker Compose (backend, frontend, mongo):

```bash
docker-compose up --build
```

🛠️ CI
A basic GitHub Actions workflow is included at `.github/workflows/ci.yml` to install dependencies and build the frontend on PRs/pushes.

✅ Example `.env`
See `.env.example` at project root for the variables we recommend setting.

🎯 Project Goals

ClinicSight aims to:

Reduce diagnosis time

Improve medical accuracy

Digitize clinic workflows

Assist doctors with AI tools

📌 Future Enhancements

Mobile App (Android & iOS)

Voice-based symptom input

Real-time video diagnosis

Cloud deployment

Multi-hospital support

👨‍💻 Author

Prateek Yadav
Computer Science Student | AI & Full-Stack Developer

GitHub: https://github.com/prateek1596
