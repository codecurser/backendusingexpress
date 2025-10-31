const express = require('express');
const app = express();
const PORT = 3000;

// ============================================
// MIDDLEWARE
// ============================================

// Built-in middleware to parse JSON bodies
app.use(express.json());

// Built-in middleware to parse URL-encoded data
app.use(express.urlencoded({ extended: true }));

// Serve static files from the public folder
app.use(express.static('public'));

// Custom middleware - Logging
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next(); // Pass control to the next middleware/route handler
});

// ============================================
// IN-MEMORY DATA (Simulating a Database)
// ============================================

let users = [
    { id: 1, name: 'Alice', email: 'alice@example.com', age: 25 },
    { id: 2, name: 'Bob', email: 'bob@example.com', age: 30 },
    { id: 3, name: 'Charlie', email: 'charlie@example.com', age: 35 }
];

let nextId = 4;

// ============================================
// ROUTES
// ============================================

// Basic GET route - Home
app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to Express.js Learning API!',
        endpoints: {
            'GET /': 'This help message',
            'GET /users': 'Get all users',
            'GET /users/:id': 'Get user by ID',
            'GET /search': 'Search users by name (query: ?name=value)',
            'POST /users': 'Create a new user',
            'PUT /users/:id': 'Update a user',
            'DELETE /users/:id': 'Delete a user'
        }
    });
});

// GET all users
app.get('/users', (req, res) => {
    res.json({
        success: true,
        count: users.length,
        data: users
    });
});

// GET user by ID (Route Parameters)
app.get('/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const user = users.find(u => u.id === userId);
    
    if (!user) {
        return res.status(404).json({
            success: false,
            message: `User with ID ${userId} not found`
        });
    }
    
    res.json({
        success: true,
        data: user
    });
});

// GET with Query Parameters - Search users by name
app.get('/search', (req, res) => {
    const { name, minAge } = req.query;
    
    let filteredUsers = users;
    
    if (name) {
        filteredUsers = filteredUsers.filter(u => 
            u.name.toLowerCase().includes(name.toLowerCase())
        );
    }
    
    if (minAge) {
        filteredUsers = filteredUsers.filter(u => u.age >= parseInt(minAge));
    }
    
    res.json({
        success: true,
        count: filteredUsers.length,
        data: filteredUsers
    });
});

// POST - Create a new user
app.post('/users', (req, res) => {
    const { name, email, age } = req.body;
    
    // Basic validation
    if (!name || !email || !age) {
        return res.status(400).json({
            success: false,
            message: 'Please provide name, email, and age'
        });
    }
    
    const newUser = {
        id: nextId++,
        name,
        email,
        age: parseInt(age)
    };
    
    users.push(newUser);
    
    res.status(201).json({
        success: true,
        message: 'User created successfully',
        data: newUser
    });
});

// PUT - Update a user
app.put('/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const userIndex = users.findIndex(u => u.id === userId);
    
    if (userIndex === -1) {
        return res.status(404).json({
            success: false,
            message: `User with ID ${userId} not found`
        });
    }
    
    const { name, email, age } = req.body;
    
    // Update only provided fields
    if (name) users[userIndex].name = name;
    if (email) users[userIndex].email = email;
    if (age) users[userIndex].age = parseInt(age);
    
    res.json({
        success: true,
        message: 'User updated successfully',
        data: users[userIndex]
    });
});

// DELETE - Delete a user
app.delete('/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const userIndex = users.findIndex(u => u.id === userId);
    
    if (userIndex === -1) {
        return res.status(404).json({
            success: false,
            message: `User with ID ${userId} not found`
        });
    }
    
    const deletedUser = users.splice(userIndex, 1)[0];
    
    res.json({
        success: true,
        message: 'User deleted successfully',
        data: deletedUser
    });
});

// ============================================
// ERROR HANDLING
// ============================================

// 404 Handler - Must be after all other routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

// Global Error Handler
app.use((err, req, res, next) => {
    console.error('Error:', err.stack);
    res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: err.message
    });
});

// ============================================
// START SERVER
// ============================================

app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
    console.log(`📚 Visit http://localhost:${PORT} for available endpoints`);
});
