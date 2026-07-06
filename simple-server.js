const express = require('express');
const path = require('path');

const app = express();
const PORT = 3001;

// Basic middleware
app.use(express.json());
app.use(express.static('public'));

// Simple test route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

// Test login route
app.post('/login', (req, res) => {
    const { username, password } = req.body;
    
    if (username === 'admin' && password === 'admin123') {
        res.json({ success: true, message: 'Login successful' });
    } else {
        res.json({ success: false, message: 'Invalid credentials' });
    }
});

app.listen(PORT, () => {
    console.log(`Simple server running on http://localhost:${PORT}`);
    console.log('Test login: admin / admin123');
}).on('error', (err) => {
    console.error('Server error:', err.message);
});