// server.js
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({ origin: 'http://localhost:4200' })); // Allow Angular app access
app.use(express.json()); // Parses incoming JSON requests

// Test Route
app.get('/api/health', (req, res) => {
    res.json({ status: 'API is running smoothly' });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is sprinting on port ${PORT}`);
});
const PORT = process.env.PORT || 3000;

// Ensure CORS allows requests from your upcoming Vercel frontend URL
const cors = require('cors');
app.use(cors({
  origin: ['https://your-app-name.vercel.app', 'http://localhost:4200'] 
}));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});