const express = require('express');
const cors = require("cors");
const app = express(); 
require('dotenv').config();

const path = require('path');
const flash = require('connect-flash');
const session = require('express-session');

// Database connection
require('./dbconnection/dbconnection');

// Middlewares
app.use(express.json());
app.use(cors({ origin: "http://localhost:3000", credentials: true })); 
app.use(express.urlencoded({ extended: true }));

// Session middleware (should come before flash)
app.use(session({
  secret: process.env.KEY,
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 2 * 60 * 60 * 1000 }
}));

// Flash middleware
app.use(flash());


// Static files
app.use(express.static('public'));

// Set view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
const authRoutes = require('./routes/users');
const landingRoutes = require('./routes/landing');
const blogsRoutes = require('./routes/blogs');
const aboutRoutes = require('./routes/about');
const jobsRoutes = require('./routes/jobs');
const adminRoutes = require('./routes/admin');
const employerRoutes = require('./routes/employer');
const userRoutes = require('./routes/user');

app.use('/',authRoutes)

// Routes
app.use('/api/landing', landingRoutes);
app.use('/api/blogs', blogsRoutes);
app.use('/api/about', aboutRoutes);
app.use('/api/jobs', jobsRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/employer', employerRoutes);
app.use('/api/user', userRoutes);

// Start server
app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});

module.exports = app;
