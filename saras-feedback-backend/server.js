const express = require('express');
const cors = require('cors');
const feedbackRoutes = require('./src/routes/feedbackRoutes');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/feedback', feedbackRoutes);

// Test Route
app.get('/', (req, res) => {
    res.send('🤖 Saras Feedback API is online.');
});

// Start
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});