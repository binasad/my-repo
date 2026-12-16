require('dotenv').config();
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse incoming JSON requests
app.use(express.json());

// Basic GET route
app.get('/', (req, res) => {
  res.json({ message: 'Server is running!' });
});

// Example POST route
app.post('/data', (req, res) => {
  res.status(201).json({
    received: req.body,
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server listening at http://localhost:${PORT}`);
});
