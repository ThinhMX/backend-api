const express = require('express');
const router = express.Router(); // Note: express.Router() in newer versions, checking syntax
// Fix syntax for standard express
const appRouter = express.Router();
const hsmController = require('../controllers/hsmController');

// GET /api/hsm/report
appRouter.get('/report', hsmController.getProductionReport);

module.exports = appRouter;