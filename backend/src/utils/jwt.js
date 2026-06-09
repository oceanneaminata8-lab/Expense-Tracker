// src/utils/jwt.js
const jwt = require('jsonwebtoken');

/**
 * Generate an access + refresh token pair for a given user ID.
 */
const generateTokens = (userId) => {
  const access = jwt.sign(
    { id: userId },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_ACCESS_EXPIRES || '60m' }
  );

  const refresh = jwt.sign(
    { id: userId },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_REFRESH_EXPIRES || '7d' }
  );

  return { access, refresh };
};

module.exports = { generateTokens };
