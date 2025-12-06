const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./src/config/db');

// Load environment variables
dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Connect DB
connectDB();

// Home test
app.get('/', (req, res) => res.send('Smart Donation System API'));

// FIXED LOGIN ROUTES (Correct path)
app.use("/api/fixed-login", require("./src/routes/fixedLoginRoutes"));

// Existing routes
app.use('/api/auth', require('./src/routes/auth'));
app.use('/api/donations', require('./src/routes/donations'));

// Start server
const PORT = process.env.PORT || 6000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
