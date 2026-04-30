const express = require('express');
const axios = require('axios');
const router = express.Router();

const predictionServiceUrl = process.env.PREDICT_SERVICE_URL || 'http://127.0.0.1:7000';

async function forwardPrediction(req, res, payload) {
  try {
    const response = await axios.post(`${predictionServiceUrl}/predict`, payload, {
      timeout: 15000,
    });
    return res.json(response.data);
  } catch (error) {
    console.error('Prediction failed:', error.message);
    return res.status(503).json({
      error: 'Prediction service is unavailable. Start the ML service and try again.',
    });
  }
}

router.post('/', async (req, res) => {
  return forwardPrediction(req, res, req.body);
});

router.post("/symptoms", async (req, res) => {
  const { symptoms } = req.body;
  return forwardPrediction(req, res, { symptoms });
});

module.exports = router;
