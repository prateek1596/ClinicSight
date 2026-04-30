const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerJSDoc = require('swagger-jsdoc');

const router = express.Router();

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'ClinicSight API',
      version: '1.0.0',
      description: 'API docs for ClinicSight',
    },
    servers: [
      { url: 'http://localhost:5000', description: 'Local server' }
    ],
  },
  apis: [
    // add paths to scan for JSDoc comments
  ],
};

const swaggerSpec = swaggerJSDoc(options);

router.use('/', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

module.exports = router;
