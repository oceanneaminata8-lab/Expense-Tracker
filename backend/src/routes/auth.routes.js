// src/routes/auth.routes.js
const router  = require('express').Router();
const auth    = require('../middleware/auth');
const {
  register,
  login,
  refresh,
  profile,
  updateProfile,
} = require('../controllers/auth.controller');

// Public routes
router.post('/register', register);
router.post('/login',    login);
router.post('/refresh',  refresh);

// Protected routes
router.get('/profile',  auth, profile);
router.put('/profile',  auth, updateProfile);

module.exports = router;
