const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const { executeQuery } = require('./config/database'); // Ensure DB connection is initialized

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // For parsing application/json

// Test DB connection route
app.get('/api/test-db', async (req, res) => {
    try {
        await executeQuery('SELECT 1');
        res.status(200).json({ message: 'Database connected successfully!' });
    } catch (error) {
        console.error('Database connection test failed:', error);
        res.status(500).json({ message: 'Database connection failed.', error: error.message });
    }
});


// Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);

// Basic error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Something broke!');
});

module.exports = app;
