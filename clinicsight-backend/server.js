const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const mongoose = require('mongoose');
const connectDB = require('./config/db');

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
const allowedOrigin = process.env.CORS_ORIGIN || 'http://localhost:3000';
app.use(cors({ origin: allowedOrigin, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Attach MongoDB connection (optional, for direct collection access)
app.locals.db = mongoose.connection;

// Routes
app.use('/api/patients', require('./routes/patientRoutes'));
app.use('/api/auth', require('./routes/authRoutes'));
app.use("/api/recentpatients", require("./routes/recentPatientRoutes"));
app.use('/api/predict', require('./routes/predictRoutes'));
// API docs (Swagger)
const swaggerRouter = require('./docs/swagger');
app.use('/api/docs', swaggerRouter);


// Default route
app.get('/', (req, res) => {
  res.send('ClinicSight API is running...');
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

app.use((err, req, res, next) => {
  console.error('Unhandled server error:', err);
  res.status(500).json({ message: 'Internal server error' });
});

// Start the server
const PORT = process.env.PORT || 5000;
if (require.main === module) {
  app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
}

module.exports = app;
