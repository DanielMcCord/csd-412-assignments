// server.js
// ---------------------------------------------------------------
// Simple Express server that serves three static HTML pages.
// ---------------------------------------------------------------

const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// -----------------------------------------------------------------
// 1️⃣ Serve static assets (CSS, images, client‑side JS, …)
//    Anything placed in the "public" folder will be reachable at 
// <filename>
// -----------------------------------------------------------------
app.use(express.static(path.join(__dirname, 'public')));

// -----------------------------------------------------------------
// 2️⃣ Helper to send an HTML file from the "views" folder
// -----------------------------------------------------------------
const sendPage = (page) => (req, res) => {
  res.sendFile(path.join(__dirname, 'views', page));
};

// -----------------------------------------------------------------
// 3️⃣ Routes
// -----------------------------------------------------------------
app.get('/', sendPage('index.html'));        // Home page
app.get('/about', sendPage('about.html'));   // About page
app.get('/contact', sendPage('contact.html'));// Contact page

// -----------------------------------------------------------------
// 4️⃣ 404 handler (optional but nice to have)
// -----------------------------------------------------------------
app.use((req, res) => {
  res.status(404).send(`
    <h1>404 – Not Found</h1>
    <p>The page you are looking for does not exist.</p>
    <a href="/">← Back to Home</a>
  `);
});

// -----------------------------------------------------------------
// 5️⃣ Start the server
// -----------------------------------------------------------------
app.listen(PORT, () => {
  console.log(`🚀 Server listening at http://localhost:${PORT}`);
});
