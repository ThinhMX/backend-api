const express = require('express');
const cors = require('cors');
const hsmRoutes = require('./routes/hsmRoutes');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors()); // Cho phép Frontend gọi API
app.use(express.json());

// Routes
app.use('/api/hsm', hsmRoutes);

// Test Route
app.get('/', (req, res) => {
    res.send('HSM Backend API is running...');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});