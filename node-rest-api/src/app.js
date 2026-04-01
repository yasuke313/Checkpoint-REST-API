const express = require('express');
const { setRoutes } = require('./routes/index');
const { connectDatabase } = require('./config/database');

const app = express();

// Middleware
app.use(express.json());

// Connect to the database
connectDatabase();

// Set up routes
setRoutes(app);

module.exports = app;