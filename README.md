# Express.js Learning Backend 📚

A simple Express.js backend application demonstrating core concepts for beginners.

## 🎯 What You'll Learn

- Setting up an Express server
- Creating RESTful API endpoints
- Using middleware
- Handling different HTTP methods (GET, POST, PUT, DELETE)
- Working with route parameters and query strings
- Error handling
- JSON request/response handling

## 📋 Prerequisites

- Node.js installed (v14 or higher)
- Basic understanding of JavaScript
- A tool to test APIs (Postman, Thunder Client, or curl)

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Start the Server

```bash
# Regular mode
npm start

# Development mode with auto-restart
npm run dev
```

The server will start on `http://localhost:3000`

## 📖 API Endpoints

### 1. **GET /** - Home/Help
Returns available endpoints and their descriptions.

```bash
curl http://localhost:3000/
```

### 2. **GET /users** - Get All Users
Returns a list of all users.

```bash
curl http://localhost:3000/users
```

**Response:**
```json
{
  "success": true,
  "count": 3,
  "data": [
    { "id": 1, "name": "Alice", "email": "alice@example.com", "age": 25 }
  ]
}
```

### 3. **GET /users/:id** - Get User by ID
Demonstrates **route parameters**.

```bash
curl http://localhost:3000/users/1
```

### 4. **GET /search** - Search Users
Demonstrates **query parameters**.

```bash
# Search by name
curl http://localhost:3000/search?name=alice

# Search by minimum age
curl http://localhost:3000/search?minAge=30

# Combine multiple filters
curl http://localhost:3000/search?name=bob&minAge=25
```

### 5. **POST /users** - Create New User
Demonstrates sending data in request body.

```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"David","email":"david@example.com","age":28}'
```

**Response:**
```json
{
  "success": true,
  "message": "User created successfully",
  "data": { "id": 4, "name": "David", "email": "david@example.com", "age": 28 }
}
```

### 6. **PUT /users/:id** - Update User
Updates an existing user (partial update supported).

```bash
curl -X PUT http://localhost:3000/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice Updated","age":26}'
```

### 7. **DELETE /users/:id** - Delete User
Deletes a user by ID.

```bash
curl -X DELETE http://localhost:3000/users/1
```

## 🧩 Key Concepts Explained

### **1. Express Application**
```javascript
const express = require('express');
const app = express();
```
Creates an Express application instance.

### **2. Middleware**
Functions that have access to request and response objects.

```javascript
// Built-in middleware
app.use(express.json()); // Parses JSON request bodies

// Custom middleware
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next(); // Pass to next middleware
});
```

### **3. Route Parameters**
Dynamic values in the URL path.

```javascript
app.get('/users/:id', (req, res) => {
    const id = req.params.id; // Access parameter
});
```

### **4. Query Parameters**
Key-value pairs in the URL query string.

```javascript
app.get('/search', (req, res) => {
    const name = req.query.name; // ?name=value
});
```

### **5. HTTP Methods**
- **GET**: Retrieve data
- **POST**: Create new data
- **PUT**: Update existing data
- **DELETE**: Remove data

### **6. Status Codes**
- `200` - OK (successful GET, PUT)
- `201` - Created (successful POST)
- `400` - Bad Request (invalid input)
- `404` - Not Found (resource doesn't exist)
- `500` - Internal Server Error

### **7. Error Handling**
```javascript
// 404 handler
app.use((req, res) => {
    res.status(404).json({ message: 'Route not found' });
});

// Global error handler
app.use((err, req, res, next) => {
    res.status(500).json({ error: err.message });
});
```

## 🧪 Testing the API

### Using Postman or Thunder Client:
1. Create a new request
2. Set the method (GET, POST, etc.)
3. Enter the URL
4. For POST/PUT, add JSON body
5. Send the request

### Using curl (Command Line):
See examples in the API Endpoints section above.

## 📁 Project Structure

```
Backend/
├── server.js       # Main application file
├── package.json    # Project dependencies
└── README.md       # This file
```

## 🎓 Next Steps

Once you're comfortable with this basic setup, explore:

1. **Database Integration**: Connect to MongoDB or PostgreSQL
2. **Authentication**: Add JWT or session-based auth
3. **Validation**: Use libraries like Joi or express-validator
4. **Router Modules**: Split routes into separate files
5. **Environment Variables**: Use dotenv for configuration
6. **CORS**: Handle cross-origin requests
7. **Security**: Add helmet, rate limiting, etc.

## 📝 Common Issues

**Port already in use:**
```bash
# Change PORT in server.js or kill the process using port 3000
```

**Cannot parse JSON:**
Make sure to include the middleware:
```javascript
app.use(express.json());
```

## 🤝 Contributing

Feel free to experiment and modify this code to learn more!

## 📄 License

ISC - Free to use for learning purposes.
