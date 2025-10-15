const express = require('express');
const app = express();
const port = 3000;

// Home page
app.get('/', (req, res) => {
  res.send('<h1>Welcome to the Home Page</h1>');
});

// About page
app.get('/about', (req, res) => {
  res.send('<h1>About Us</h1><p>This is the About page.</p>');
});

// Contact page
app.get('/contact', (req, res) => {
  res.send('<h1>Contact Us</h1><p>Email: contact@example.com</p>');
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});