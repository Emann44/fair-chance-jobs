const express = require('express');
const app = express();
const dotenv = require('dotenv');

// Middleware
dotenv.config();
app.use(express.json());

// Test API Endpoint
app.get('/', (req, res) => res.send('Welcome to the Fair Chance API.'));

// Jobs API
const jobsRouter = require('./routes/jobs');
app.use('/api/jobs', jobsRouter);

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));