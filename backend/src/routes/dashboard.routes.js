// src/routes/dashboard.routes.js
const router = require('express').Router();
const auth   = require('../middleware/auth');
const { dashboard } = require('../controllers/dashboard.controller');

router.get('/', auth, dashboard);

module.exports = router;
