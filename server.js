const express = require('express');
const path = require('path');
const cors = require('cors');
const fs = require('fs');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from public directory
app.use(express.static(path.join(__dirname, 'public')));

// API Routes
app.get('/api/cards', (req, res) => {
  res.json({
    message: 'Cards API endpoint',
    cards: [
      { id: 1, name: 'Charizard', rarity: 'holo', price: 299.99 },
      { id: 2, name: 'Blastoise', rarity: 'rare', price: 89.99 },
    ]
  });
});

app.get('/api/tournaments', (req, res) => {
  res.json({
    message: 'Tournaments API endpoint',
    tournaments: [
      { id: 1, name: 'Weekly Standard Championship', status: 'upcoming' },
      { id: 2, name: 'Monthly Expanded Masters', status: 'upcoming' },
    ]
  });
});

// Page Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/trading-hub', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'trading-hub.html'));
});

app.get('/deck-library', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'deck-library.html'));
});

app.get('/learning-center', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'learning-center.html'));
});

// Handle 404s
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'public', '404.html'));
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Pokemon TCG Hub server is running on:`);
  console.log(`👉 http://localhost:${PORT}`);
  console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`📁 Public directory: ${path.join(__dirname, 'public')}`);
});