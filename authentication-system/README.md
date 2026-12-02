# SecureAuth — Secure Authentication System

## Task 3 | Week 2 | Full Stack Development Internship

**Developed by:** Kanav Sharma  
**Internship:** WeIntern

---

## Live Demo

- [Launch SecureAuth](https://secureauth-3wbz.onrender.com/)
- [Project Showcase](https://kanav2401.github.io/week2-assignment/authentication-system/)
- [Backend API](https://secureauth-3wbz.onrender.com/api)
- [API Health Check](https://secureauth-3wbz.onrender.com/api/health)
- [Source Code](https://github.com/kanav2401/week2-assignment/tree/main/authentication-system)
- [All Week 2 Projects](https://kanav2401.github.io/week2-assignment/)

> SecureAuth is hosted on Render's free tier.
> The first request after inactivity may take a minute
> or longer.

---

## Project Overview

SecureAuth is a full-stack MERN authentication system
designed to demonstrate secure user registration, login,
authorization and session management.

The application implements password hashing, JWT-based
authentication, HttpOnly cookies, protected routes,
refresh token rotation, server-side session revocation,
CSRF protection and rate limiting.

The frontend and backend are deployed together on Render
to support same-origin cookie-based authentication.

MongoDB Atlas provides persistent storage for user
accounts and authentication sessions.

---

## Project Objectives

- Implement user registration and login.
- Validate and sanitize user inputs.
- Store passwords securely using bcrypt hashing.
- Implement JWT-based authentication.
- Protect authenticated application routes.
- Manage access and refresh tokens.
- Maintain persistent user sessions.
- Implement logout and session invalidation.
- Demonstrate authentication security practices.
- Deploy a complete full-stack authentication application.

---

## Key Features

### User Registration

- Username registration
- Email registration
- Password validation
- Confirm password validation
- Password strength feedback
- Duplicate username prevention
- Duplicate email prevention

### User Login

- Database-backed credential verification
- Password verification using bcrypt
- JWT access token generation
- JWT refresh token generation
- Invalid credential handling
- Login rate limiting

### Authentication

- JWT access tokens
- JWT refresh tokens
- HttpOnly cookies
- Automatic token refresh
- Refresh token rotation
- Persistent login sessions
- Session expiration

### Authorization

- Protected dashboard
- Protected profile page
- Authentication middleware
- Server-side session validation
- Unauthorized request handling
- Guest-only authentication routes

### Session Management

- Server-side session storage
- Refresh token hashing
- Session expiration
- Session revocation
- Logout invalidation
- Authentication cookie removal

### Security

- Bcrypt password hashing
- CSRF token validation
- HttpOnly authentication cookies
- Secure cookies in production
- SameSite cookie configuration
- CORS configuration
- Helmet security headers
- Input validation
- Rate limiting
- Environment-based secret management

### User Interface

- Home page
- Registration page
- Login page
- User dashboard
- Profile page
- Responsive navigation
- Password visibility controls
- Loading indicators
- Error and success messages
- Not Found page

---

## Technology Stack

| Technology | Purpose |
|------------|---------|
| React.js | Frontend development |
| Vite | Development server and production build |
| React Router | Client-side routing |
| Axios | API communication |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| MongoDB Atlas | Cloud database |
| Mongoose | Database models |
| JWT | Token-based authentication |
| Bcrypt | Password hashing |
| Cookie Parser | Cookie processing |
| Helmet | Security headers |
| Express Validator | Input validation |
| Express Rate Limit | Request rate limiting |
| Postman | API testing |
| Render | Full-stack deployment |
| GitHub | Source code hosting |

---

## Application Architecture

    React Frontend
          |
          | Same-Origin REST API
          | HttpOnly Cookies
          |
    Node.js + Express Backend
          |
          | Authentication Middleware
          | JWT Verification
          | CSRF Validation
          | Session Management
          |
    MongoDB Atlas
          |
          |-- User Documents
          `-- Session Documents

In production, Express serves the React production build
and handles REST API requests from the same domain.

This architecture avoids unnecessary cross-origin
authentication complications.

---

## Project Structure

    authentication-system/
    |
    |-- backend/
    |   |-- src/
    |   |   |-- config/
    |   |   |-- controllers/
    |   |   |-- middleware/
    |   |   |-- models/
    |   |   |-- routes/
    |   |   |-- utils/
    |   |   `-- server.js
    |   |-- package.json
    |   `-- package-lock.json
    |
    |-- frontend/
    |   |-- public/
    |   |-- src/
    |   |   |-- Components
    |   |   |-- Authentication context
    |   |   |-- Pages
    |   |   |-- Services
    |   |   |-- Styles
    |   |   `-- Application files
    |   |-- index.html
    |   |-- vite.config.js
    |   |-- package.json
    |   `-- package-lock.json
    |
    |-- docs/
    |   |-- API-DOCUMENTATION.md
    |   `-- SECURITY.md
    |
    |-- postman/
    |   `-- authentication-api.json
    |
    |-- screenshots/
    |-- index.html
    `-- README.md

---

## Database Design

### User Model

The User model stores registered account information.

It includes:

- Unique user identifier
- Username
- Email address
- Hashed password
- Account timestamps

Passwords are hashed using bcrypt before storage.

### Session Model

The Session model manages authentication sessions.

It includes session information such as:

- Associated user
- Hashed refresh token
- Session expiration
- Session revocation information

Database indexes support account uniqueness and
expiration-based session cleanup.

The Mongoose model files contain the authoritative
database schema definitions.

---

## Authentication Workflow

### Registration

1. The user submits registration information.
2. The backend validates the input.
3. Existing username and email records are checked.
4. The password is hashed using bcrypt.
5. The user account is stored in MongoDB.

### Login

1. The user submits login credentials.
2. The backend retrieves the matching user account.
3. The submitted password is verified.
4. Access and refresh tokens are generated.
5. A server-side session is created.
6. Authentication cookies are sent to the browser.

### Protected Access

1. The browser sends authentication cookies.
2. The backend verifies the access token.
3. The associated session is validated.
4. Authorized users receive protected resources.
5. Unauthorized users are denied access.

### Token Refresh

1. The access token expires.
2. The frontend requests token renewal.
3. The backend validates the refresh token and session.
4. Refresh token rotation is performed.
5. Updated authentication cookies are issued.

### Logout

1. The user requests logout.
2. The backend revokes the active session.
3. Authentication cookies are cleared.
4. The user loses access to protected resources.

---

## REST API Documentation

### Local API Base URL

    http://localhost:5001/api

### Production API Base URL

    https://secureauth-3wbz.onrender.com/api

### Authentication Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api | API information |
| GET | /api/health | API and database health |
| GET | /api/auth/csrf | Obtain CSRF token |
| POST | /api/auth/register | Register a user |
| POST | /api/auth/login | Authenticate a user |
| POST | /api/auth/refresh | Refresh authentication tokens |
| GET | /api/auth/me | Retrieve authenticated user |
| POST | /api/auth/logout | Revoke session and logout |
| GET | /api/dashboard | Access protected dashboard |

### Common HTTP Status Codes

| Status Code | Description |
|-------------|-------------|
| 200 | Successful request |
| 201 | Resource created |
| 400 | Invalid input |
| 401 | Authentication required or invalid credentials |
| 403 | Request forbidden |
| 404 | Resource not found |
| 409 | Resource conflict |
| 429 | Too many requests |
| 500 | Internal server error |

Detailed request formats, response formats and
authentication requirements are available in the
API documentation.

[Read API Documentation](./docs/API-DOCUMENTATION.md)

---

## Installation and Setup

### Prerequisites

- Node.js 22 or a compatible newer version
- npm
- Git
- MongoDB Atlas account
- Postman (optional)

### Step 1 — Clone the Repository

    git clone https://github.com/kanav2401/week2-assignment.git
    cd week2-assignment/authentication-system

### Step 2 — Install Backend Dependencies

    cd backend
    npm ci

### Step 3 — Configure Backend Environment

Create a .env file inside the backend directory.

    PORT=5001
    NODE_ENV=development

    MONGO_URI=mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/secureauth_db?retryWrites=true&w=majority

    JWT_ACCESS_SECRET=REPLACE_WITH_ACCESS_SECRET
    JWT_REFRESH_SECRET=REPLACE_WITH_REFRESH_SECRET

    JWT_ACCESS_EXPIRES_IN=15m
    JWT_REFRESH_EXPIRES_IN=7d

    ACCESS_TOKEN_MAX_AGE=900000
    REFRESH_TOKEN_MAX_AGE=604800000

    CLIENT_URL=http://localhost:5174

    BCRYPT_SALT_ROUNDS=12

    CSRF_SECRET=REPLACE_WITH_CSRF_SECRET

    RATE_LIMIT_WINDOW_MS=900000
    RATE_LIMIT_MAX=100
    LOGIN_RATE_LIMIT_MAX=5

Replace the MongoDB placeholders with your own
database connection details.

### Step 4 — Generate Authentication Secrets

Run the following command:

    node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"

Run the command three separate times to generate:

- JWT_ACCESS_SECRET
- JWT_REFRESH_SECRET
- CSRF_SECRET

All three secrets must be different.

Do not use the placeholder values or expose the generated
secrets in source code, screenshots or documentation.

### Step 5 — Start Backend

    npm run dev

Backend URL:

    http://localhost:5001

Health Check:

    http://localhost:5001/api/health

### Step 6 — Install Frontend Dependencies

Open another terminal from the authentication-system
directory.

    cd frontend
    npm ci

### Step 7 — Configure Frontend Environment

Create a .env file inside the frontend directory.

    VITE_API_URL=http://localhost:5001/api
    VITE_APP_NAME=SecureAuth
    VITE_APP_VERSION=1.0.0

### Step 8 — Start Frontend

    npm run dev

Frontend URL:

    http://localhost:5174

---

## Production Build

From the authentication-system directory, execute
the following commands separately:

    npm ci --prefix backend
    npm ci --prefix frontend --include=dev
    npm run build --prefix frontend

The production React build is generated inside:

    frontend/dist/

For production hosting, configure the frontend API URL as:

    VITE_API_URL=/api

Express serves the generated frontend build in
production mode.

---

## Deployment

SecureAuth is deployed as a single Render Web Service.

Both the React frontend and Express backend are served
from the same domain.

### Live Application

https://secureauth-3wbz.onrender.com/

### Render Configuration

| Setting | Value |
|---------|-------|
| Service Type | Web Service |
| Runtime | Node.js |
| Branch | main |
| Root Directory | authentication-system |
| Health Check Path | /api/health |
| Instance Type | Free |

### Build Command

    npm ci --prefix backend && npm ci --prefix frontend --include=dev && npm run build --prefix frontend

### Start Command

    npm start --prefix backend

### Production Environment Variables

    NODE_ENV=production
    PORT=10000

    MONGO_URI=YOUR_MONGODB_CONNECTION_STRING

    JWT_ACCESS_SECRET=YOUR_PRODUCTION_ACCESS_SECRET
    JWT_REFRESH_SECRET=YOUR_PRODUCTION_REFRESH_SECRET

    JWT_ACCESS_EXPIRES_IN=15m
    JWT_REFRESH_EXPIRES_IN=7d

    ACCESS_TOKEN_MAX_AGE=900000
    REFRESH_TOKEN_MAX_AGE=604800000

    CSRF_SECRET=YOUR_PRODUCTION_CSRF_SECRET

    CLIENT_URL=https://secureauth-3wbz.onrender.com

    BCRYPT_SALT_ROUNDS=12

    RATE_LIMIT_WINDOW_MS=900000
    RATE_LIMIT_MAX=100
    LOGIN_RATE_LIMIT_MAX=5

    VITE_API_URL=/api
    VITE_APP_NAME=SecureAuth
    VITE_APP_VERSION=1.0.0

Production environment variables are configured directly
in the Render dashboard.

Sensitive credentials are not included in the repository.

---

## Security Implementation

### Password Hashing

Passwords are hashed using bcrypt with configurable
salt rounds before being stored in MongoDB.

### JWT Authentication

Short-lived access tokens are used for authenticated
requests, while refresh tokens support session renewal.

### HttpOnly Cookies

Authentication tokens are stored in HttpOnly cookies
to prevent direct access through client-side JavaScript.

### CSRF Protection

CSRF token validation is used for state-changing requests
to reduce cross-site request forgery risks.

### Session Revocation

Server-side session validation and revocation support
logout and authentication invalidation.

### Rate Limiting

API and login rate limiting help reduce excessive
requests and repeated authentication attempts.

### Security Headers

Helmet is used to configure HTTP security headers.

### Environment Security

Database credentials and authentication secrets are
stored in environment variables.

### Security Limitations

SecureAuth is an educational authentication project,
not an independently audited production identity system.

Further security testing, dependency maintenance,
distributed rate limiting and additional production
hardening are recommended before commercial use.

[Read Complete Security Documentation](./docs/SECURITY.md)

---

## Postman API Testing

The project includes a Postman collection for testing
authentication and protected API endpoints.

[Download or View Postman Collection](./postman/authentication-api.json)

### Import Instructions

1. Open Postman.
2. Select Import.
3. Select authentication-api.json.
4. Configure the collection base URL.
5. Obtain the CSRF token where required.
6. Execute registration and login requests.
7. Test authenticated endpoints.
8. Test token refresh and logout.

Use the appropriate local or production API URL.

---

## Functional Testing Checklist

| Test Case | Expected Result |
|-----------|-----------------|
| Valid Registration | Account is created |
| Duplicate Email | Registration is rejected |
| Duplicate Username | Registration is rejected |
| Invalid Registration | Validation error is displayed |
| Valid Login | Authentication succeeds |
| Invalid Password | Login is rejected |
| Protected Dashboard | Authenticated access is allowed |
| Unauthorized Dashboard | Access is denied |
| Profile Page | User information is displayed |
| Page Refresh | Valid session remains authenticated |
| Token Refresh | Valid session receives renewed tokens |
| Logout | Current session is revoked |
| Access After Logout | Protected access is denied |
| Excessive Login Attempts | Rate limiting is applied |

This table describes expected behavior for functional
testing and is not a substitute for recorded test results.

---

## Screenshots

[Screenshots Directory](./screenshots/)

The screenshot documentation demonstrates the
authentication interface and application functionality.

Screens include:

- Home Page
- Registration Page
- Login Page
- Dashboard
- Profile Page
- Authentication feedback
- Responsive interface

---

## Documentation

| Resource | Link |
|----------|------|
| Project README | [README.md](./README.md) |
| API Documentation | [API Documentation](./docs/API-DOCUMENTATION.md) |
| Security Documentation | [Security Notes](./docs/SECURITY.md) |
| Postman Collection | [API Collection](./postman/authentication-api.json) |
| Screenshots | [Screenshots](./screenshots/) |
| Project Showcase | [View Showcase](https://kanav2401.github.io/week2-assignment/authentication-system/) |

---

## Learning Outcomes

- Full-stack MERN application development
- User authentication and authorization
- Password hashing using bcrypt
- JWT access and refresh tokens
- HttpOnly cookie authentication
- Protected frontend and backend routes
- Session management
- Refresh token rotation
- CSRF protection
- Rate limiting
- REST API testing
- MongoDB database integration
- Environment variable management
- Same-origin full-stack deployment
- Cloud hosting using Render

---

## Demo Usage Notice

This project was developed for educational and internship
demonstration purposes.

When testing the live application:

- Use fictional account information.
- Use a unique demonstration password.
- Do not reuse personal or professional passwords.
- Do not enter sensitive personal information.

---

## Project Status

- Frontend Development: Completed
- Backend Development: Completed
- Database Integration: Completed
- Authentication Implementation: Completed
- Session Management: Completed
- Full Stack Deployment: Completed

---

## Developer

**Kanav Sharma**

B.Tech — Computer Science and Engineering

[GitHub Profile](https://github.com/kanav2401)

[Week 2 Repository](https://github.com/kanav2401/week2-assignment)

---

Developed as Task 3 of the WeIntern Full Stack Development
Internship — Week 2.

Copyright © 2026 Kanav Sharma.