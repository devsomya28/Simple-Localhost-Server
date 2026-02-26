const express = require('express');
const app = express();
const PORT = 3000;

// Route 1: Plain text
app.get('/', (req, res) => {
    res.send('Hello! Your server is running successfully.');
});

// Route 2: JSON response
app.get('/api', (req, res) => {
    res.json({
        message: "This is a JSON response",
        status: "Success"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});