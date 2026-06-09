// src/controllers/auth.controller.js
const bcrypt            = require('bcryptjs');
const jwt               = require('jsonwebtoken');
const { PrismaClient }  = require('@prisma/client');
const { generateTokens }= require('../utils/jwt');

const prisma = new PrismaClient();

/**
 * Format a User record into the shape the Angular frontend expects.
 * Never return the password hash.
 */
const formatUser = (user) => ({
  id:        user.id,
  email:     user.email,
  full_name: user.fullName,   // Angular expects snake_case
  currency:  user.currency,
});

// ── POST /api/auth/register ──────────────────────────────────────────────────
const register = async (req, res) => {
  try {
    const { email, full_name, password, currency = 'USD' } = req.body;

    // Basic validation
    if (!email || !full_name || !password) {
      return res.status(400).json({ detail: 'Email, full_name and password are required.' });
    }
    if (password.length < 6) {
      return res.status(400).json({ detail: 'Password must be at least 6 characters.' });
    }

    // Check for duplicate email
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return res.status(400).json({ detail: 'An account with this email already exists.' });
    }

    const hashed = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: { email, fullName: full_name, password: hashed, currency },
    });

    const tokens = generateTokens(user.id);

    return res.status(201).json({
      ...tokens,
      user: formatUser(user),
    });
  } catch (err) {
    console.error('[register]', err);
    return res.status(500).json({ detail: 'Registration failed.' });
  }
};

// ── POST /api/auth/login ─────────────────────────────────────────────────────
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ detail: 'Email and password are required.' });
    }

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(401).json({ detail: 'Invalid email or password.' });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({ detail: 'Invalid email or password.' });
    }

    const tokens = generateTokens(user.id);

    // Exact shape expected by the Angular interceptor
    return res.status(200).json({
      access:  tokens.access,
      refresh: tokens.refresh,
      user:    formatUser(user),
    });
  } catch (err) {
    console.error('[login]', err);
    return res.status(500).json({ detail: 'Login failed.' });
  }
};

// ── POST /api/auth/refresh ───────────────────────────────────────────────────
const refresh = async (req, res) => {
  try {
    const { refresh: refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(400).json({ detail: 'Refresh token is required.' });
    }

    let decoded;
    try {
      decoded = jwt.verify(refreshToken, process.env.JWT_SECRET);
    } catch {
      return res.status(401).json({ detail: 'Invalid or expired refresh token.' });
    }

    // Make sure the user still exists
    const user = await prisma.user.findUnique({ where: { id: decoded.id } });
    if (!user) {
      return res.status(401).json({ detail: 'User not found.' });
    }

    const tokens = generateTokens(user.id);

    return res.status(200).json(tokens);
  } catch (err) {
    console.error('[refresh]', err);
    return res.status(500).json({ detail: 'Token refresh failed.' });
  }
};

// ── GET /api/auth/profile ────────────────────────────────────────────────────
const profile = async (req, res) => {
  try {
    const user = await prisma.user.findUnique({ where: { id: req.user.id } });
    if (!user) {
      return res.status(404).json({ detail: 'User not found.' });
    }
    return res.status(200).json(formatUser(user));
  } catch (err) {
    console.error('[profile]', err);
    return res.status(500).json({ detail: 'Could not fetch profile.' });
  }
};

// ── PUT /api/auth/profile ────────────────────────────────────────────────────
const updateProfile = async (req, res) => {
  try {
    const { full_name, currency } = req.body;

    const user = await prisma.user.update({
      where: { id: req.user.id },
      data: {
        ...(full_name && { fullName: full_name }),
        ...(currency  && { currency }),
      },
    });

    return res.status(200).json(formatUser(user));
  } catch (err) {
    console.error('[updateProfile]', err);
    return res.status(500).json({ detail: 'Could not update profile.' });
  }
};

module.exports = { register, login, refresh, profile, updateProfile };
