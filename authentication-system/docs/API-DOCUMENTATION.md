
# SecureAuth — API Documentation

## 1. Introduction

SecureAuth is a secure user authentication and session management system developed using the MERN stack.

The backend provides RESTful APIs for user registration, login, authentication, token refresh, session management, logout and protected dashboard access.

This document describes the available API endpoints, request parameters, authentication requirements, response formats and error handling mechanisms.

## 2. Base URL

Development environment:

    http://localhost:5001/api

Frontend application:

    http://localhost:5174

API Version: 1.0.0

Content Type: application/json

## 3. Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JSON Web Token (JWT)
- bcrypt
- Cookie Parser
- Express Validator
- Express Rate Limit
- Helmet
- CORS
- Postman

## 4. Authentication Mechanism

SecureAuth uses JWT-based authentication with server-side session management.

Authentication tokens are stored in HttpOnly cookies instead of browser local storage.

| Cookie | Purpose | Default Lifetime |
|---|---|---|
| secureauth_access | Access token | 15 minutes |
| secureauth_refresh | Refresh token | Up to 7 days |
| secureauth_csrf | CSRF protection | 7 days |

The refresh token is hashed before being stored in the database.

Protected API requests require a valid access token and an active server-side session.

Refreshing authentication tokens does not extend the original session expiration date.

## 5. API Endpoint Summary

| Method | Endpoint | Authentication | CSRF Required |
|---|---|---|---|
| GET | /health | No | No |
| GET | /auth/csrf | No | No |
| POST | /auth/register | No | Yes |
| POST | /auth/login | No | Yes |
| GET | /auth/me | Access token | No |
| POST | /auth/refresh | Refresh token | Yes |
| POST | /auth/logout | Optional session cookies | Yes |
| GET | /dashboard | Access token | No |

## 6. API Endpoints

### 6.1 Server Health Check

Checks whether the backend server and MongoDB database are available.

**Method:** GET

**Endpoint:**

    /api/health

**Authentication:** Not required

**Request Body:** None

**Successful Response — 200 OK**

```json
{
  "success": true,
  "message": "SecureAuth API is running successfully.",
  "service": "SecureAuth API",
  "version": "1.0.0",
  "environment": "development",
  "database": "Connected",
  "uptime": 120,
  "timestamp": "2026-11-28T10:00:00.000Z"
}
```

**Possible Status Codes**

- 200: Server and database are available.
- 503: Database connection is unavailable.

---

### 6.2 Generate CSRF Token

Generates or retrieves a valid CSRF token for protecting state-changing requests.

**Method:** GET

**Endpoint:**

    /api/auth/csrf

**Authentication:** Not required

**Request Body:** None

**Successful Response — 200 OK**

```json
{
  "success": true,
  "csrfToken": "generated-csrf-token"
}
```

The server also sets the secureauth_csrf cookie.

The returned token must be included in the X-CSRF-Token header when making POST requests.

---

### 6.3 Register User

Creates a new user account.

**Method:** POST

**Endpoint:**

    /api/auth/register

**Authentication:** Not required

**Headers**

| Header | Value |
|---|---|
| Content-Type | application/json |
| X-CSRF-Token | Generated CSRF token |

**Request Body**

```json
{
  "username": "secureuser",
  "email": "secureuser@example.com",
  "password": "Secure@12345",
  "confirmPassword": "Secure@12345"
}
```

**Field Validation**

| Field | Requirements |
|---|---|
| username | 3–30 characters, letters, numbers and underscores |
| email | Valid and unique email address |
| password | Minimum 8 characters and maximum 72 UTF-8 bytes |
| confirmPassword | Must match password |

The password must contain:

- At least one uppercase letter.
- At least one lowercase letter.
- At least one number.
- At least one special character.

**Successful Response — 201 Created**

```json
{
  "success": true,
  "message": "Registration successful. Please log in.",
  "user": {
    "id": "example-user-id",
    "username": "secureuser",
    "email": "secureuser@example.com",
    "lastLogin": null,
    "createdAt": "2026-11-28T10:00:00.000Z",
    "updatedAt": "2026-11-28T10:00:00.000Z"
  }
}
```

**Possible Status Codes**

- 201: Registration successful.
- 400: Invalid input.
- 403: Missing or invalid CSRF token.
- 409: Username or email already exists.
- 429: Too many requests.
- 500: Internal server error.

Registration does not automatically authenticate the user.

---

### 6.4 User Login

Authenticates a registered user and creates a server-side session.

**Method:** POST

**Endpoint:**

    /api/auth/login

**Headers**

| Header | Value |
|---|---|
| Content-Type | application/json |
| X-CSRF-Token | Generated CSRF token |

**Request Body**

```json
{
  "email": "secureuser@example.com",
  "password": "Secure@12345"
}
```

**Successful Response — 200 OK**

```json
{
  "success": true,
  "message": "Login successful.",
  "user": {
    "id": "example-user-id",
    "username": "secureuser",
    "email": "secureuser@example.com",
    "lastLogin": "2026-11-28T10:05:00.000Z",
    "createdAt": "2026-11-28T10:00:00.000Z",
    "updatedAt": "2026-11-28T10:05:00.000Z"
  },
  "session": {
    "id": "example-session-id",
    "expiresAt": "2026-12-05T10:05:00.000Z"
  }
}
```

The server sets the access and refresh token cookies.

**Possible Status Codes**

- 200: Login successful.
- 400: Invalid input.
- 401: Invalid credentials.
- 403: CSRF verification failed.
- 429: Too many login attempts.
- 500: Internal server error.

The API returns a generic invalid credentials message to avoid revealing whether a particular email address exists.

---

### 6.5 Get Current User

Retrieves the currently authenticated user's account and session information.

**Method:** GET

**Endpoint:**

    /api/auth/me

**Authentication:** Required

**Request Body:** None

**Successful Response — 200 OK**

```json
{
  "success": true,
  "message": "Authenticated user retrieved successfully.",
  "user": {
    "id": "example-user-id",
    "username": "secureuser",
    "email": "secureuser@example.com",
    "lastLogin": "2026-11-28T10:05:00.000Z",
    "createdAt": "2026-11-28T10:00:00.000Z",
    "updatedAt": "2026-11-28T10:05:00.000Z"
  },
  "session": {
    "id": "example-session-id",
    "createdAt": "2026-11-28T10:05:00.000Z",
    "expiresAt": "2026-12-05T10:05:00.000Z"
  }
}
```

**Possible Status Codes**

- 200: User retrieved successfully.
- 401: Missing, invalid or expired authentication.
- 500: Internal server error.

Passwords and token hashes are excluded from the response.

---

### 6.6 Refresh Authentication Tokens

Issues new authentication tokens using a valid refresh token and active session.

**Method:** POST

**Endpoint:**

    /api/auth/refresh

**Authentication:** Valid refresh token cookie required

**Headers**

| Header | Value |
|---|---|
| Content-Type | application/json |
| X-CSRF-Token | Generated CSRF token |

**Request Body**

```json
{}
```

**Successful Response — 200 OK**

```json
{
  "success": true,
  "message": "Authentication tokens refreshed successfully.",
  "user": {
    "id": "example-user-id",
    "username": "secureuser",
    "email": "secureuser@example.com",
    "lastLogin": "2026-11-28T10:05:00.000Z",
    "createdAt": "2026-11-28T10:00:00.000Z",
    "updatedAt": "2026-11-28T10:05:00.000Z"
  },
  "session": {
    "id": "example-session-id",
    "expiresAt": "2026-12-05T10:05:00.000Z"
  }
}
```

**Refresh Process**

1. Read the refresh token cookie.
2. Verify the JWT signature and expiration.
3. Locate the associated active session.
4. Compare the stored refresh token hash.
5. Generate new authentication tokens.
6. Replace the stored refresh token hash.
7. Update authentication cookies.

The original session expiration remains unchanged.

**Possible Status Codes**

- 200: Tokens refreshed successfully.
- 401: Invalid, expired, rotated or revoked session.
- 403: CSRF verification failed.
- 429: Too many refresh requests.
- 500: Internal server error.

---

### 6.7 Logout User

Revokes the identifiable current session and clears authentication cookies.

**Method:** POST

**Endpoint:**

    /api/auth/logout

**Headers**

| Header | Value |
|---|---|
| Content-Type | application/json |
| X-CSRF-Token | Generated CSRF token |

**Request Body**

```json
{}
```

**Successful Response — 200 OK**

```json
{
  "success": true,
  "message": "Logged out successfully."
}
```

**Logout Process**

- Identify the session using valid authentication cookies.
- Revoke the associated session in MongoDB.
- Clear the access token cookie.
- Clear the refresh token cookie.
- Clear the CSRF cookie.

Logout is designed to be idempotent. A request without a valid session can still clear the authentication cookies.

A database failure may prevent successful server-side revocation and will be reported as an error.

**Possible Status Codes**

- 200: Logout successful.
- 403: CSRF verification failed.
- 500: Internal server error.
- 503: Database unavailable.

---

### 6.8 Get Protected Dashboard

Returns account statistics, session information and security configuration.

**Method:** GET

**Endpoint:**

    /api/dashboard

**Authentication:** Required

**Request Body:** None

**Successful Response — 200 OK**

```json
{
  "success": true,
  "message": "Dashboard data retrieved successfully.",
  "user": {
    "id": "example-user-id",
    "username": "secureuser",
    "email": "secureuser@example.com",
    "lastLogin": "2026-11-28T10:05:00.000Z",
    "createdAt": "2026-11-28T10:00:00.000Z",
    "updatedAt": "2026-11-28T10:05:00.000Z"
  },
  "statistics": {
    "accountAgeDays": 0,
    "activeSessions": 1,
    "totalSessions": 1,
    "revokedSessions": 0,
    "accountStatus": "active"
  },
  "currentSession": {
    "id": "example-session-id",
    "createdAt": "2026-11-28T10:05:00.000Z",
    "updatedAt": "2026-11-28T10:05:00.000Z",
    "expiresAt": "2026-12-05T10:05:00.000Z",
    "remainingTime": 604800000,
    "status": "active"
  },
  "sessions": [
    {
      "id": "example-session-id",
      "createdAt": "2026-11-28T10:05:00.000Z",
      "updatedAt": "2026-11-28T10:05:00.000Z",
      "expiresAt": "2026-12-05T10:05:00.000Z",
      "isCurrent": true,
      "status": "active"
    }
  ],
  "security": {
    "passwordHashing": "bcrypt",
    "authentication": "JWT",
    "tokenStorage": "HttpOnly Cookies",
    "refreshTokenStorage": "SHA-256 Hash",
    "csrfProtection": true,
    "rateLimiting": true,
    "sessionManagement": true,
    "refreshTokenRotation": true,
    "serverSideLogout": true
  },
  "serverTime": "2026-11-28T10:05:00.000Z"
}
```

Session statistics represent records currently retained in MongoDB, rather than permanent lifetime statistics.

Security fields describe the application's configured security mechanisms and are not independent security audit results.

**Possible Status Codes**

- 200: Dashboard retrieved successfully.
- 401: Unauthorized access.
- 500: Internal server error.
- 503: Database unavailable.

## 7. Error Handling

The API uses consistent JSON error responses.

### Validation Error

```json
{
  "success": false,
  "message": "Validation failed. Please check your inputs.",
  "errors": [
    {
      "field": "email",
      "message": "Please enter a valid email address."
    }
  ]
}
```

### Authentication Error

```json
{
  "success": false,
  "message": "Invalid email or password.",
  "code": "INVALID_CREDENTIALS"
}
```

### CSRF Error

```json
{
  "success": false,
  "message": "CSRF token is missing."
}
```

Response examples are illustrative. Exact messages may vary according to the validation or middleware condition.

## 8. HTTP Status Codes

| Status Code | Meaning |
|---|---|
| 200 | Successful request |
| 201 | Resource created successfully |
| 400 | Invalid request or validation failure |
| 401 | Unauthorized or invalid authentication |
| 403 | Forbidden request or CSRF failure |
| 404 | Endpoint not found |
| 409 | Duplicate resource |
| 413 | Request payload too large |
| 429 | Too many requests |
| 500 | Internal server error |
| 503 | Database or service unavailable |

## 9. Rate Limiting

The application includes request rate limiting to reduce abuse.

| Operation | Default Limit |
|---|---|
| General API requests | 100 requests per 15 minutes |
| Registration | 5 requests per 15 minutes |
| Failed login attempts | 5 attempts per 15 minutes |
| Token refresh | 15 requests per minute |

Limits are applied using the request IP address.

The default in-memory rate-limit store is intended for local development and single-instance applications.

## 10. Postman Testing

The Postman collection is available at:

    postman/authentication-api.json

### Setup Instructions

1. Start the backend server.
2. Open Postman.
3. Import authentication-api.json.
4. Set the base_url collection variable.
5. Use a fresh test username and email.
6. Keep automatic cookie handling enabled.
7. Run the requests in their defined order.

### Test Cases

| No. | Test Case | Expected Status |
|---|---|---|
| 1 | Server health check | 200 |
| 2 | Generate CSRF token | 200 |
| 3 | Register user | 201 |
| 4 | Duplicate email | 409 |
| 5 | Duplicate username | 409 |
| 6 | Invalid registration | 400 |
| 7 | Invalid login | 401 |
| 8 | Successful login | 200 |
| 9 | Get current user | 200 |
| 10 | Get dashboard | 200 |
| 11 | Refresh tokens | 200 |
| 12 | Missing CSRF token | 403 |
| 13 | Logout | 200 |
| 14 | Unauthorized dashboard | 401 |
| 15 | Unauthorized refresh | 401 |

These are the expected test outcomes. Actual results can be verified using the Postman Collection Runner.

A fresh CSRF token must be obtained after logout before testing unauthorized token refresh.

## 11. Security Considerations

- Passwords are hashed using bcrypt.
- Authentication tokens are stored in HttpOnly cookies.
- JWT signatures and expiration are verified.
- Refresh tokens are hashed before database storage.
- Protected requests require an active server-side session.
- State-changing requests require CSRF verification.
- Request rate limiting is enabled.
- Request input validation is performed on the server.
- CORS restricts browser access to the configured frontend origin.
- Helmet provides additional HTTP security headers.
- Sensitive credentials are managed using environment variables.

For additional information, refer to [Security Documentation](./SECURITY.md).

## 12. Project Information

**Project:** SecureAuth Authentication System

**Assignment:** Week 2 — Task 3

**Domain:** Full Stack Development

**Developer:** Kanav Sharma

**Version:** 1.0.0
