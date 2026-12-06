const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Client-side routes fallback to index.html
const clientRoutes = [
  '/',
  '/dashboard',
  '/keys',
  '/my-keys',
  '/orders',
  '/wallet',
  '/referral',
  '/profile'
];

app.get(clientRoutes, (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`TATSER SHOP server running on port ${PORT}`);
});
