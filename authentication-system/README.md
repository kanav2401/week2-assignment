
# 🛡️ SecureAuth — Authentication System

![React](https://img.shields.io/badge/React-Frontend-61DAFB?logo=react&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-API-000000?logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-Authentication-000000?logo=jsonwebtokens)
![Postman](https://img.shields.io/badge/Postman-API_Testing-FF6C37?logo=postman&logoColor=white)
![Version](https://img.shields.io/badge/Version-1.0.0-blue)

## 📌 Project Overview

SecureAuth is a full-stack user authentication and session management system developed using the MERN stack as part of the Full Stack Development Internship — Week 2, Task 3.

The application provides secure user registration, login, protected dashboard access, user profile management, authentication token refresh and server-side session invalidation.

SecureAuth implements multiple layers of security, including bcrypt password hashing, JWT authentication, HttpOnly cookies, CSRF protection, input validation, rate limiting and refresh token rotation.

The application features a modern, responsive and user-friendly interface designed for desktop, tablet and mobile devices.

---

## 🎯 Project Objectives

- Develop a complete full-stack authentication system.
- Implement secure user registration and login.
- Protect passwords using bcrypt hashing.
- Implement JWT-based authentication.
- Store authentication tokens using HttpOnly cookies.
- Restrict unauthorized access to protected resources.
- Maintain server-side authentication sessions.
- Implement secure logout and session revocation.
- Validate and sanitize user input.
- Protect state-changing requests against CSRF attacks.
- Test REST API endpoints using Postman.
- Create a responsive and professional user interface.

---

## ✨ Key Features

### User Authentication

- User registration with username, email and password.
- Secure email and password login.
- Password confirmation validation.
- Password visibility toggle.
- Real-time password strength indicator.
- Duplicate username and email prevention.
- Persistent authentication across browser refreshes.
- Automatic access token refresh.
- Secure logout functionality.

### User Dashboard

- Personalized welcome section.
- Account status overview.
- Account age information.
- Active session statistics.
- Current session information.
- Session expiration countdown.
- Manual authentication token refresh.
- Active sessions table.
- Security configuration overview.

### User Profile

- Personal account information.
- Username and email display.
- Account creation date.
- Last login information.
- Account identifier copying.
- Current session information.
- Profile information refresh.
- Security information.
- Secure logout.

### Security Features

- bcrypt password hashing.
- JWT access and refresh tokens.
- HttpOnly cookie-based authentication.
- SHA-256 refresh token hashing.
- Refresh token rotation.
- Server-side session verification.
- Session revocation during logout.
- Signed CSRF token verification.
- Request origin validation.
- API rate limiting.
- Server-side input validation.
- Restricted CORS configuration.
- Helmet security headers.
- Environment-based secret management.
- Automatic expired session cleanup.

### User Interface

- Modern landing page.
- Responsive navigation bar.
- Registration and login interfaces.
- Protected dashboard.
- User profile page.
- Loading indicators.
- Success and error notifications.
- Custom 404 error page.
- Responsive layouts.

---

## 🛠️ Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| React.js | User interface development |
| Vite | Frontend development and build tool |
| React Router DOM | Client-side routing |
| Axios | HTTP requests and interceptors |
| Context API | Global authentication state |
| Lucide React | Application icons |
| CSS3 | Styling and responsive layouts |

### Backend

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | REST API framework |
| Mongoose | MongoDB object modeling |
| bcrypt | Password hashing |
| jsonwebtoken | JWT generation and verification |
| cookie-parser | Cookie processing |
| express-validator | Input validation |
| express-rate-limit | API rate limiting |
| Helmet | HTTP security headers |
| CORS | Cross-origin request configuration |
| dotenv | Environment variable management |
| Node.js Crypto | Token hashing and CSRF signing |
| Nodemon | Development server monitoring |

### Database and Development Tools

| Technology | Purpose |
|---|---|
| MongoDB Atlas | Cloud database |
| Postman | API testing |
| Git | Version control |
| GitHub | Source code hosting |
| Visual Studio Code | Development environment |
| npm | Package management |

---

## 🏗️ System Architecture

SecureAuth follows a layered client-server architecture.

```mermaid
flowchart TD
    A[React Frontend] --> B[Axios API Client]
    B --> C[Express REST API]
    C --> D[Security Middleware]
    D --> E[Authentication Routes]
    D --> F[Protected Dashboard Routes]
    E --> G[Authentication Controller]
    F --> H[Dashboard Controller]
    G --> I[User Model]
    G --> J[Session Model]
    H --> I
    H --> J
    I --> K[(MongoDB Atlas)]
    J --> K
```

The frontend manages user interaction and authentication state.

The backend handles authentication, authorization, validation, token generation, session verification and database operations.

---

## 🔐 Authentication Workflow

```mermaid
flowchart TD
    A[User Registration] --> B[Validate Input]
    B --> C[Hash Password Using bcrypt]
    C --> D[Store User in MongoDB]
    D --> E[User Login]
    E --> F[Verify Credentials]
    F --> G{Credentials Valid?}
    G -->|No| H[Return Authentication Error]
    G -->|Yes| I[Create Server-Side Session]
    I --> J[Generate Access and Refresh Tokens]
    J --> K[Set HttpOnly Cookies]
    K --> L[Access Protected Dashboard]
    L --> M{Access Token Expired?}
    M -->|No| L
    M -->|Yes| N[Refresh Authentication Tokens]
    N --> O{Refresh Session Valid?}
    O -->|Yes| L
    O -->|No| P[Redirect to Login]
    L --> Q[User Logout]
    Q --> R[Revoke Session]
    R --> S[Clear Authentication Cookies]
    S --> P
```

---

## 📁 Project Structure

```text
authentication-system/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   │
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   └── dashboardController.js
│   │   │
│   │   ├── middleware/
│   │   │   ├── authMiddleware.js
│   │   │   ├── csrfMiddleware.js
│   │   │   ├── errorMiddleware.js
│   │   │   ├── rateLimitMiddleware.js
│   │   │   └── validateMiddleware.js
│   │   │
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   └── Session.js
│   │   │
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   └── dashboardRoutes.js
│   │   │
│   │   ├── utils/
│   │   │   ├── cookieOptions.js
│   │   │   ├── generateTokens.js
│   │   │   └── hashToken.js
│   │   │
│   │   ├── validators/
│   │   │   └── authValidator.js
│   │   │
│   │   └── server.js
│   │
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── public/
│   │   └── secureauth.svg
│   │
│   ├── src/
│   │   ├── components/
│   │   │   ├── Alert.jsx
│   │   │   ├── AuthLayout.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── LoadingSpinner.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── PasswordInput.jsx
│   │   │   ├── PasswordStrength.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── PublicRoute.jsx
│   │   │
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   │
│   │   ├── hooks/
│   │   │   └── useAuth.js
│   │   │
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Profile.jsx
│   │   │   └── NotFound.jsx
│   │   │
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   └── authService.js
│   │   │
│   │   ├── styles/
│   │   │   ├── index.css
│   │   │   ├── App.css
│   │   │   ├── auth.css
│   │   │   └── dashboard.css
│   │   │
│   │   ├── utils/
│   │   │   └── validation.js
│   │   │
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── package-lock.json
│
├── docs/
│   ├── API-DOCUMENTATION.md
│   └── SECURITY.md
│
├── postman/
│   └── authentication-api.json
│
├── screenshots/
│
└── README.md
```

Local environment files are intentionally excluded from version control.

---

## ⚙️ Installation and Setup

### Prerequisites

Make sure the following tools are installed:

- Node.js compatible with the installed Vite version.
- npm.
- Git.
- MongoDB Atlas account or MongoDB installation.
- Postman (optional, for API testing).
- Visual Studio Code or another code editor.

### Step 1: Clone the Repository

```bash
git clone https://github.com/kanav2401/week2-assignment.git
```

Navigate to the project:

```bash
cd week2-assignment/authentication-system
```

### Step 2: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 3: Configure Backend Environment Variables

Create a `.env` file inside the backend folder.

```env
PORT=5001
NODE_ENV=development

MONGO_URI=YOUR_MONGODB_CONNECTION_STRING

JWT_ACCESS_SECRET=YOUR_ACCESS_TOKEN_SECRET
JWT_REFRESH_SECRET=YOUR_REFRESH_TOKEN_SECRET

JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

ACCESS_TOKEN_MAX_AGE=900000
REFRESH_TOKEN_MAX_AGE=604800000

CLIENT_URL=http://localhost:5174

BCRYPT_SALT_ROUNDS=12

CSRF_SECRET=YOUR_CSRF_SECRET

RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX=100
LOGIN_RATE_LIMIT_MAX=5
```

Replace all placeholder values with valid configuration values.

Use the `secureauth_db` database in your MongoDB connection string.

Generate secure random secrets using:

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Run this command three separate times to generate independent secrets for:

- JWT_ACCESS_SECRET
- JWT_REFRESH_SECRET
- CSRF_SECRET

Never share or commit actual environment secrets.

### Step 4: Start the Backend Server

```bash
npm run dev
```

Backend URL:

```text
http://localhost:5001
```

API health check:

```text
http://localhost:5001/api/health
```

### Step 5: Install Frontend Dependencies

Open another terminal and navigate to the frontend folder.

```bash
cd week2-assignment/authentication-system/frontend
npm install
```

### Step 6: Configure Frontend Environment Variables

Create a `.env` file inside the frontend folder.

```env
VITE_API_URL=http://localhost:5001/api
VITE_APP_NAME=SecureAuth
VITE_APP_VERSION=1.0.0
```

Frontend environment variables must not contain private credentials or signing secrets.

### Step 7: Start the Frontend

```bash
npm run dev
```

Open the application in your browser:

[http://localhost:5174](http://localhost:5174)

---

## 🌐 Application Routes

| Route | Description | Access |
|---|---|---|
| / | Landing page | Public |
| /register | User registration | Guest only |
| /login | User login | Guest only |
| /dashboard | User dashboard | Protected |
| /profile | User profile | Protected |
| * | Custom 404 page | Public |

Unauthenticated users attempting to access protected pages are redirected to the login page.

Authenticated users attempting to access guest-only pages are redirected to a protected page.

---

## 🔌 REST API Endpoints

Base URL:

```text
http://localhost:5001/api
```

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | /health | Server health check | Public |
| GET | /auth/csrf | Generate CSRF token | Public |
| POST | /auth/register | Register a new user | Public |
| POST | /auth/login | Authenticate user | Public |
| GET | /auth/me | Retrieve authenticated user | Protected |
| POST | /auth/refresh | Refresh authentication tokens | Valid refresh session |
| POST | /auth/logout | Revoke current session and clear cookies | CSRF protected |
| GET | /dashboard | Retrieve dashboard information | Protected |

All POST authentication requests require a valid CSRF cookie and matching X-CSRF-Token header.

For complete endpoint details, request bodies, response examples and status codes, refer to:

[Complete API Documentation](./docs/API-DOCUMENTATION.md)

---

## 🗄️ Database Design

SecureAuth uses two MongoDB collections.

### Users Collection

| Field | Data Type | Description |
|---|---|---|
| _id | ObjectId | Unique user identifier |
| username | String | Unique username |
| email | String | Unique email address |
| password | String | bcrypt password hash |
| lastLogin | Date | Last successful login |
| createdAt | Date | Account creation timestamp |
| updatedAt | Date | Account update timestamp |

### Sessions Collection

| Field | Data Type | Description |
|---|---|---|
| _id | ObjectId | Unique session identifier |
| userId | ObjectId | Reference to user |
| refreshTokenHash | String | SHA-256 refresh token hash |
| expiresAt | Date | Session expiration timestamp |
| revokedAt | Date | Session revocation timestamp |
| createdAt | Date | Session creation timestamp |
| updatedAt | Date | Session update timestamp |

### Entity Relationship Diagram

```mermaid
erDiagram
    USERS ||--o{ SESSIONS : has

    USERS {
        ObjectId _id PK
        String username UK
        String email UK
        String password
        Date lastLogin
        Date createdAt
        Date updatedAt
    }

    SESSIONS {
        ObjectId _id PK
        ObjectId userId FK
        String refreshTokenHash
        Date expiresAt
        Date revokedAt
        Date createdAt
        Date updatedAt
    }
```

A user can have multiple authentication sessions.

Expired session records are automatically removed through MongoDB TTL indexing.

---

## 🔒 Security Implementation

### Password Hashing

Passwords are hashed using bcrypt with a default cost factor of 12.

Plain-text passwords are not stored in the database.

### JWT Authentication

SecureAuth uses two independently signed authentication tokens.

| Token | Default Lifetime |
|---|---|
| Access Token | 15 minutes |
| Refresh Token | Up to 7 days |

### HttpOnly Cookies

Authentication tokens are stored in HttpOnly cookies instead of browser local storage.

Cookies use SameSite=Lax and enable the Secure attribute in production.

### CSRF Protection

Signed CSRF tokens are verified using HMAC-SHA256 and matching cookie and request header values.

### Refresh Token Rotation

Refresh tokens are hashed before database storage and rotated whenever a valid token refresh request is processed.

### Session Management

Protected API requests require a valid JWT and an active server-side session.

Logout revokes the current identifiable session and clears authentication cookies.

Refreshing tokens does not extend the fixed session expiration date.

### Rate Limiting

| Operation | Default Limit |
|---|---|
| General API requests | 100 per 15 minutes |
| Registration | 5 per 15 minutes |
| Failed login attempts | 5 per 15 minutes |
| Token refresh | 15 per minute |

### Additional Security Measures

- Server-side input validation.
- Duplicate account prevention.
- Restricted CORS configuration.
- Helmet security headers.
- Request payload size limits.
- Centralized error handling.
- Sensitive field exclusion.
- Environment-based credential management.

For detailed security architecture and current limitations, refer to:

[Complete Security Documentation](./docs/SECURITY.md)

---

## 🧪 API Testing Using Postman

The project includes a Postman Collection v2.1 with automated response assertions.

[Download Postman Collection](./postman/authentication-api.json)

### Running the Tests

1. Start the backend server.
2. Open Postman.
3. Import the authentication-api.json collection.
4. Set base_url to http://localhost:5001/api.
5. Configure a fresh test username and email.
6. Keep automatic cookie handling enabled.
7. Run the collection requests in order.

### Test Cases

| No. | Test Case | Expected Status |
|---|---|---|
| 1 | Server health check | 200 OK |
| 2 | Generate CSRF token | 200 OK |
| 3 | Register user | 201 Created |
| 4 | Duplicate email | 409 Conflict |
| 5 | Duplicate username | 409 Conflict |
| 6 | Invalid registration | 400 Bad Request |
| 7 | Incorrect login | 401 Unauthorized |
| 8 | Successful login | 200 OK |
| 9 | Get current user | 200 OK |
| 10 | Get dashboard | 200 OK |
| 11 | Refresh tokens | 200 OK |
| 12 | Missing CSRF token | 403 Forbidden |
| 13 | Logout | 200 OK |
| 14 | Dashboard after logout | 401 Unauthorized |
| 15 | Refresh after logout | 401 Unauthorized |

Negative response codes are intentional for invalid or unauthorized requests.

Use a fresh test account for each complete collection run.

If the registration rate limit is reached, wait for the configured rate-limit window to reset.

The listed status codes represent expected outcomes and should be verified against the running backend.

---

## 📸 Application Screenshots

### Home Page

![Home Page](./screenshots/01-home-page.png)

### User Registration

![Registration Page](./screenshots/02-registration-page.png)

### Password Strength Indicator

![Password Strength](./screenshots/03-password-strength.png)

### Registration Success

![Registration Success](./screenshots/04-registration-success.png)

### User Login

![Login Page](./screenshots/05-login-page.png)

### User Dashboard

![Dashboard](./screenshots/06-dashboard.png)

### Session Management

![Session Management](./screenshots/07-session-management.png)

### Security Overview

![Security Overview](./screenshots/08-security-overview.png)

### User Profile

![Profile Page](./screenshots/09-profile-page.png)

### Invalid Login Validation

![Invalid Login](./screenshots/10-invalid-login.png)

### Duplicate Registration Validation

![Duplicate Registration](./screenshots/11-duplicate-registration.png)

### Protected Route Verification

![Protected Route](./screenshots/12-protected-route.png)

### Logout Success

![Logout Success](./screenshots/13-logout-success.png)

### Custom 404 Page

![Page Not Found](./screenshots/14-page-not-found.png)

---

## 📱 Mobile Responsiveness

The application includes responsive layouts for mobile, tablet and desktop devices.

| Mobile Home | Mobile Registration | Mobile Login |
|---|---|---|
| <img src="./screenshots/15-mobile-home.png" width="220" alt="Mobile Home"> | <img src="./screenshots/16-mobile-registration.png" width="220" alt="Mobile Registration"> | <img src="./screenshots/17-mobile-login.png" width="220" alt="Mobile Login"> |

| Mobile Dashboard | Mobile Profile |
|---|---|
| <img src="./screenshots/18-mobile-dashboard.png" width="250" alt="Mobile Dashboard"> | <img src="./screenshots/19-mobile-profile.png" width="250" alt="Mobile Profile"> |

---

## 🖥️ Backend and API Screenshots

### Backend Server

![Backend Server](./screenshots/20-backend-running.png)

### API Health Check

![API Health Check](./screenshots/21-api-health.png)

### Postman Registration

![Postman Registration](./screenshots/22-postman-registration.png)

### Postman Login

![Postman Login](./screenshots/23-postman-login.png)

### Postman Dashboard

![Postman Dashboard](./screenshots/24-postman-dashboard.png)

### Unauthorized API Access

![Unauthorized API](./screenshots/25-postman-unauthorized.png)

### MongoDB Users Collection

![MongoDB Users](./screenshots/26-mongodb-users.png)

### MongoDB Sessions Collection

![MongoDB Sessions](./screenshots/27-mongodb-sessions.png)

### Production Build

![Production Build](./screenshots/28-production-build.png)

---

## 🚀 Production Build

To generate the frontend production build:

```bash
cd frontend
npm run build
```

The optimized application is generated inside the dist folder.

To preview the production build locally:

```bash
npx vite preview --port 5174 --strictPort
```

Open:

```text
http://localhost:5174
```

The backend must remain running for authentication functionality.

A local production preview does not represent a publicly deployed production environment.

Before public deployment, configure HTTPS, production environment variables, appropriate cookie settings and database access restrictions.

---

## 🎥 Project Demonstration

The project demonstration covers:

- Application landing page.
- User registration.
- Password validation.
- User login.
- Protected dashboard access.
- Session management.
- User profile.
- Authentication token refresh.
- Secure logout.
- Unauthorized access prevention.
- API testing.
- MongoDB database verification.

The demonstration video is intended to accompany the internship submission.

---

## 📚 Project Documentation

| Document | Description |
|---|---|
| [API Documentation](./docs/API-DOCUMENTATION.md) | REST API endpoints, request bodies and responses |
| [Security Documentation](./docs/SECURITY.md) | Authentication architecture and security mechanisms |
| [Postman Collection](./postman/authentication-api.json) | Automated API testing collection |
| [Screenshots](./screenshots/) | Application and testing screenshots |

---

## 📖 Learning Outcomes

Through the development of SecureAuth, the following concepts were implemented and explored:

- Full-stack MERN application development.
- REST API architecture.
- React Context API.
- React Router protected routes.
- Axios request and response interceptors.
- JWT authentication.
- Access and refresh token management.
- HttpOnly cookie handling.
- Password hashing.
- CSRF protection.
- Session-based authentication verification.
- MongoDB schema design.
- Database indexing.
- Server-side validation.
- API rate limiting.
- Centralized error handling.
- Responsive frontend development.
- Postman API testing.
- Environment variable management.
- Git and GitHub version control.
- Technical project documentation.

---

## ⚠️ Current Limitations

SecureAuth is an educational authentication project and has not undergone a formal security audit.

The current version does not include:

- Email verification.
- Forgot password functionality.
- Multi-factor authentication.
- Social login.
- Distributed rate-limit storage.
- Persistent authentication audit logs.
- Individual remote session revocation.
- Complete multi-tab refresh coordination.

Additional security review and infrastructure configuration are required before using the application for sensitive production workloads.

---

## 🔮 Future Enhancements

- Email verification using OTP.
- Forgot and reset password functionality.
- Two-factor authentication.
- Google and GitHub OAuth integration.
- Device management.
- Logout from all devices.
- Redis-based rate limiting.
- Authentication activity logs.
- Suspicious login detection.
- Session-bound CSRF protection.
- Automated integration testing.
- Docker containerization.
- CI/CD pipeline integration.
- Cloud deployment.

---

## 👨‍💻 Developer

**Kanav Sharma**

B.Tech — Computer Science and Engineering

Punjabi University, Patiala

**GitHub:** [kanav2401](https://github.com/kanav2401)

**Project:** SecureAuth Authentication System

**Internship Domain:** Full Stack Development

**Assignment:** Week 2 — Task 3

**Version:** 1.0.0

---

## 🎓 Internship Information

This project was developed as part of the Full Stack Development Internship.

| Assignment | Details |
|---|---|
| Week | Week 2 |
| Task | Task 3 |
| Project | SecureAuth |
| Category | User Authentication System |
| Development Stack | MERN |
| Database | MongoDB Atlas |
| API Testing | Postman |

---

## 📄 Usage

This project is developed for educational, internship and portfolio demonstration purposes.

---

<div align="center">

### 🛡️ SecureAuth

**Secure Authentication • Modern Interface • Full Stack Development**

Developed by Kanav Sharma

</div>
