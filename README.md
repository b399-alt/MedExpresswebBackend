# medExpress User Authentication API

A secure RESTful API for user authentication built with Node.js, Express, MongoDB, and JWT tokens.

## Features

- ✅ User registration with email validation
- ✅ Password hashing with bcrypt
- ✅ JWT token-based authentication
- ✅ Role-based access control (user/admin)
- ✅ Input validation with Zod
- ✅ Protected routes with middleware
- ✅ Comprehensive error handling

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **Zod** - Schema validation
- **CORS** - Cross-origin resource sharing

## Prerequisites

Before running this application, make sure you have:

- Node.js (v14 or higher)
- MongoDB installed and running locally
- npm or yarn package manager

## Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
cp .env.example .env
```

Edit `.env` file with your configuration:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/medexpress
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRES_IN=24h
FRONTEND_URL=http://localhost:3000
```

4. Make sure MongoDB is running:
```bash
# On Windows
net start MongoDB

# On macOS/Linux
sudo service mongod start
```

## Running the Application

### Development mode (with auto-reload):
```bash
npm run dev
```

### Production mode:
```bash
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### Base URL
```
http://localhost:5000/api
```

### 1. Register User

**Endpoint:** `POST /api/auth/register`

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "role": "user"
}
```

**Response (Success - 201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "id": "60d5ec49f1b2c72b8c8e4f1a",
    "email": "user@example.com",
    "role": "user",
    "createdAt": "2025-01-12T10:30:00.000Z"
  }
}
```

**Response (Error - 400):**
```json
{
  "success": false,
  "message": "User with this email already exists"
}
```

**Validation Rules:**
- Email must be valid format
- Password must be at least 6 characters
- Role must be either 'user' or 'admin' (defaults to 'user')

---

### 2. Login User

**Endpoint:** `POST /api/auth/login`

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "60d5ec49f1b2c72b8c8e4f1a",
      "email": "user@example.com",
      "role": "user"
    }
  }
}
```

**Response (Error - 401):**
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

---

### 3. Get User Profile (Protected)

**Endpoint:** `GET /api/auth/profile`

**Headers:**
```
Authorization: Bearer <your-jwt-token>
```

**Response (Success - 200):**
```json
{
  "success": true,
  "data": {
    "id": "60d5ec49f1b2c72b8c8e4f1a",
    "email": "user@example.com",
    "role": "user",
    "createdAt": "2025-01-12T10:30:00.000Z"
  }
}
```

**Response (Error - 401):**
```json
{
  "success": false,
  "message": "Access denied. No token provided."
}
```

---

### 4. Health Check

**Endpoint:** `GET /health`

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Server is running"
}
```

## Testing with Postman

### 1. Register a New User

1. Open Postman
2. Create a new POST request to `http://localhost:5000/api/auth/register`
3. Set Headers:
   - `Content-Type: application/json`
4. Set Body (raw JSON):
```json
{
  "email": "john@example.com",
  "password": "password123",
  "role": "user"
}
```
5. Click Send

### 2. Login User

1. Create a new POST request to `http://localhost:5000/api/auth/login`
2. Set Headers:
   - `Content-Type: application/json`
3. Set Body (raw JSON):
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```
4. Click Send
5. **Copy the token from the response**

### 3. Get User Profile (Protected Route)

1. Create a new GET request to `http://localhost:5000/api/auth/profile`
2. Set Headers:
   - `Authorization: Bearer <paste-your-token-here>`
3. Click Send

## Database Model

### User Schema

```javascript
{
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}
```

## Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── database.js          # MongoDB connection
│   ├── controllers/
│   │   └── authController.js    # Authentication logic
│   ├── middleware/
│   │   └── authMiddleware.js    # JWT verification
│   ├── models/
│   │   └── User.js              # User model
│   ├── routes/
│   │   └── authRoutes.js        # API routes
│   ├── validation/
│   │   └── authValidation.js    # Zod schemas
│   ├── app.js                   # Express app setup
│   └── server.js                # Server entry point
├── .env                         # Environment variables
├── .env.example                 # Example env file
├── .gitignore                   # Git ignore file
├── package.json                 # Dependencies
└── README.md                    # Documentation
```

## Security Features

1. **Password Hashing**: Passwords are hashed using bcrypt with salt rounds
2. **JWT Authentication**: Secure token-based authentication
3. **Input Validation**: All inputs validated with Zod schemas
4. **Protected Routes**: Middleware to verify authentication
5. **Role-Based Access**: Support for user and admin roles
6. **CORS Protection**: Configured for frontend communication

## Error Handling

The API returns consistent error responses:

```json
{
  "success": false,
  "message": "Error description",
  "errors": [
    {
      "field": "email",
      "message": "Invalid email format"
    }
  ]
}
```

## Common HTTP Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request (validation error)
- `401` - Unauthorized (invalid credentials or token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `500` - Internal Server Error

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 5000 |
| `NODE_ENV` | Environment | development |
| `MONGODB_URI` | MongoDB connection string | mongodb://localhost:27017/medexpress |
| `JWT_SECRET` | Secret key for JWT | - |
| `JWT_EXPIRES_IN` | Token expiration time | 24h |
| `FRONTEND_URL` | Frontend URL for CORS | http://localhost:3000 |

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

ISC

## Author

Your Name

## Support

For issues and questions, please create an issue in the repository.
