// server.js
const express = require('express');
const path = require('path');
const dotenv = require('dotenv');
const methodOverride = require('method-override');
const connectDB = require('./config/db');
const expressLayouts = require('express-ejs-layouts');
const app = express();
// view engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// express-ejs-layouts middleware
app.use(expressLayouts);

 // MongoDB connect function

// Load environment variables
dotenv.config();

// Initialize app


// Connect to MongoDB
connectDB()
  .then(() => console.log('✅ MongoDB Connected Successfully'))
  .catch((err) => console.error('❌ Database connection failed:', err));

// Set EJS as the template engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.urlencoded({ extended: true })); // For form data
app.use(express.json()); // For JSON data
app.use(methodOverride('_method')); // Support PUT/DELETE in forms
app.use(express.static(path.join(__dirname, 'public'))); // Static files (CSS, JS, etc.)

// Routes
const bookRoutes = require('./routes/bookRoutes');
app.use('/', bookRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).send('404 - Page Not Found');
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
