const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/', (req, res) => {
    res.send('API is running...');
});

app.post('/api/contact', (req, res) => {
    const { name, email, message, service } = req.body;
    console.log('Contact Form Submission:', { name, email, message, service });
    // In a real app, you would save this to DB or send an email
    res.status(200).json({ success: true, message: 'Message received!' });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
