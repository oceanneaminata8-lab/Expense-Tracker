// src/middleware/auth.js
const jwt = require('jsonwebtoken');

/**
 * Verifies the Bearer JWT on every protected route.
 * On success → attaches req.user = { id } and calls next().
 * On failure → returns 401.
 */
module.exports = (req, res, next) => {
  const header = req.headers.authorization || '';

  if (!header.startsWith('Bearer ')) {
    return res.status(401).json({ detail: 'No token provided.' });
  }

  const token = header.slice(7);

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // { id, iat, exp }
    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ detail: 'Token expired.' });
    }
    return res.status(401).json({ detail: 'Invalid token.' });
  }
};
