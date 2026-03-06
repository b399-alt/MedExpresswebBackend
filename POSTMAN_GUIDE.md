# Postman Testing Guide for medExpress Authentication API

This guide will walk you through testing the medExpress Authentication API using Postman.

## Prerequisites

1. Install [Postman](https://www.postman.com/downloads/)
2. Make sure the backend server is running (`npm run dev`)
3. MongoDB should be running locally

## Import Postman Collection

1. Open Postman
2. Click "Import" button (top left)
3. Select the `postman_collection.json` file from the backend folder
4. The collection "medExpress Authentication API" will appear in your workspace

## Testing Steps

### Step 1: Health Check

**Purpose:** Verify the server is running

1. Select the "Health Check" request
2. Click "Send"
3. **Expected Response:**
```json
{
  "success": true,
  "message": "Server is running"
}
```

✅ **Pass:** Status 200, success message received

---

### Step 2: Register a User

**Purpose:** Create a new user account

1. Select the "Register User" request
2. Review the request body:
```json
{
  "email": "john@example.com",
  "password": "password123",
  "role": "user"
}
```
3. Click "Send"
4. **Expected Response (201 Created):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "id": "65a1b2c3d4e5f6789012345",
    "email": "john@example.com",
    "role": "user",
    "createdAt": "2025-01-12T10:30:00.000Z"
  }
}
```

✅ **Pass Criteria:**
- Status: 201 Created
- Response includes user ID, email, and role
- Password is NOT returned in response

**Test Validation Errors:**

Try registering with invalid data:
```json
{
  "email": "invalid-email",
  "password": "123"
}
```

**Expected Response (400 Bad Request):**
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "Invalid email format"
    },
    {
      "field": "password",
      "message": "Password must be at least 6 characters long"
    }
  ]
}
```

**Test Duplicate Email:**

Try registering with the same email again:

**Expected Response (400 Bad Request):**
```json
{
  "success": false,
  "message": "User with this email already exists"
}
```

---

### Step 3: Register an Admin User

**Purpose:** Create an admin account

1. Select the "Register Admin" request
2. Review the request body:
```json
{
  "email": "admin@medexpress.com",
  "password": "admin123",
  "role": "admin"
}
```
3. Click "Send"
4. **Expected Response (201 Created):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "id": "65a1b2c3d4e5f6789012346",
    "email": "admin@medexpress.com",
    "role": "admin",
    "createdAt": "2025-01-12T10:31:00.000Z"
  }
}
```

✅ **Pass:** Admin user created with role "admin"

---

### Step 4: Login User

**Purpose:** Authenticate and receive JWT token

1. Select the "Login User" request
2. Review the request body:
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```
3. Click "Send"
4. **Expected Response (200 OK):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2NWExYjJjM2Q0ZTVmNjc4OTAxMjM0NSIsImVtYWlsIjoiam9obkBleGFtcGxlLmNvbSIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzA1MDY1MDAwLCJleHAiOjE3MDUxNTE0MDB9.abc123def456",
    "user": {
      "id": "65a1b2c3d4e5f6789012345",
      "email": "john@example.com",
      "role": "user"
    }
  }
}
```

5. **IMPORTANT: Copy the token value!** You'll need it for the next step.

✅ **Pass Criteria:**
- Status: 200 OK
- Response includes JWT token
- User information returned

**Test Invalid Credentials:**

Try logging in with wrong password:
```json
{
  "email": "john@example.com",
  "password": "wrongpassword"
}
```

**Expected Response (401 Unauthorized):**
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

---

### Step 5: Get User Profile (Protected Route)

**Purpose:** Access protected route with JWT token

1. Select the "Get User Profile" request
2. Go to the "Headers" tab
3. Update the Authorization header:
   - Key: `Authorization`
   - Value: `Bearer <paste-your-token-here>`

   **Example:**
   ```
   Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2NWExYjJjM2Q0ZTVmNjc4OTAxMjM0NSIsImVtYWlsIjoiam9obkBleGFtcGxlLmNvbSIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzA1MDY1MDAwLCJleHAiOjE3MDUxNTE0MDB9.abc123def456
   ```

4. Click "Send"
5. **Expected Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "65a1b2c3d4e5f6789012345",
    "email": "john@example.com",
    "role": "user",
    "createdAt": "2025-01-12T10:30:00.000Z"
  }
}
```

✅ **Pass:** User profile retrieved successfully

**Test Without Token:**

1. Remove the Authorization header
2. Click "Send"
3. **Expected Response (401 Unauthorized):**
```json
{
  "success": false,
  "message": "Access denied. No token provided."
}
```

**Test With Invalid Token:**

1. Set Authorization header to: `Bearer invalid-token`
2. Click "Send"
3. **Expected Response (401 Unauthorized):**
```json
{
  "success": false,
  "message": "Invalid token"
}
```

---

## Complete Testing Workflow

Here's a complete workflow to test all functionality:

1. ✅ **Health Check** → Server running
2. ✅ **Register User** → Create john@example.com
3. ✅ **Register Admin** → Create admin@medexpress.com
4. ✅ **Register Duplicate** → Should fail (400)
5. ✅ **Invalid Email** → Should fail (400)
6. ✅ **Short Password** → Should fail (400)
7. ✅ **Login User** → Get JWT token
8. ✅ **Wrong Password** → Should fail (401)
9. ✅ **Get Profile with Token** → Success (200)
10. ✅ **Get Profile without Token** → Should fail (401)
11. ✅ **Get Profile with Invalid Token** → Should fail (401)

## Environment Variables (Optional)

For better organization, you can create Postman environment variables:

1. Click the "Environments" icon (⚙️) in top right
2. Create a new environment called "Development"
3. Add variables:
   - `baseUrl` → `http://localhost:5000`
   - `token` → (will be set after login)

4. Update your requests to use `{{baseUrl}}` instead of `http://localhost:5000`
5. After login, manually copy the token and set it in the environment

## Video Recording Requirements

For your assignment, record a 2-5 minute video demonstrating:

1. **Server Status**
   - Show the server running in terminal
   - Hit the health check endpoint

2. **User Registration**
   - Register a new user
   - Show successful response
   - Show validation errors (invalid email, short password)
   - Show duplicate email error

3. **User Login**
   - Login with registered user
   - Show the JWT token in response
   - Copy the token for next step

4. **Protected Route Access**
   - Access `/api/auth/profile` with valid token
   - Show successful response
   - Access without token (show error)
   - Access with invalid token (show error)

5. **Response Inspection**
   - Show the JSON responses
   - Explain the DTO validation (request/response structure)
   - Point out that passwords are hashed and not returned

## Tips for Video Recording

- Use Postman's "Runner" feature to execute all requests in sequence
- Use the "Console" tab to show request/response details
- Zoom in so text is readable
- Speak clearly while explaining each step
- Show both success and error scenarios

## Troubleshooting

### Connection Refused
- Make sure the backend server is running: `npm run dev`
- Check the port is correct (default: 5000)

### MongoDB Connection Error
- Ensure MongoDB is running
- Check the MONGODB_URI in `.env` file

### Token Expired
- Login again to get a new token
- Tokens expire after 24 hours (configurable in `.env`)

### CORS Error
- Make sure CORS is enabled in the backend
- Check FRONTEND_URL in `.env` matches your frontend

## Additional Test Cases

### Test Role-Based Access (If Implemented)
```javascript
// Register as admin
POST /api/auth/register
{
  "email": "admin@test.com",
  "password": "admin123",
  "role": "admin"
}

// Login and verify role in token
POST /api/auth/login
{
  "email": "admin@test.com",
  "password": "admin123"
}
```

## Summary

By following this guide, you should be able to:
- ✅ Register new users
- ✅ Validate user input with Zod
- ✅ Authenticate users and receive JWT tokens
- ✅ Access protected routes with authentication
- ✅ Handle errors appropriately
- ✅ Test all business logic and DTO validation

Happy Testing! 🚀
