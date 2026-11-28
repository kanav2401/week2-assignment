
# SecureAuth — Security Documentation

## 1. Introduction

SecureAuth is a MERN stack authentication system designed to demonstrate secure user registration, login, session management and protected resource access.

The application implements multiple layers of security to reduce common authentication vulnerabilities, protect user credentials and prevent unauthorized access.

This document describes the implemented security mechanisms, configuration requirements and current limitations.

## 2. Security Objectives

The primary security objectives of SecureAuth are:

- Protect user passwords.
- Prevent unauthorized account access.
- Secure authentication token storage.
- Validate and sanitize user input.
- Reduce brute-force login attempts.
- Protect against Cross-Site Request Forgery.
- Maintain controlled server-side sessions.
- Invalidate sessions during logout.
- Prevent sensitive information exposure.
- Provide secure configuration for deployment.

## 3. Security Architecture

SecureAuth follows a layered security architecture.

```mermaid
flowchart TD
    A[React Frontend] --> B[Express API]
    B --> C[Helmet and CORS]
    C --> D[Rate Limiting]
    D --> E[Route-Specific Middleware]
    E --> F[CSRF and Input Validation]
    E --> G[JWT Authentication]
    F --> H[Authentication Controller]
    G --> I[Session Verification]
    I --> J[Protected Controller]
    H --> K[(MongoDB Atlas)]
    J --> K
```

Security middleware is applied according to the requirements of each endpoint.

The frontend provides user interface validation and route protection, while the backend remains responsible for actual authentication and authorization.

## 4. Password Security

### 4.1 Password Hashing

SecureAuth uses bcrypt to hash user passwords before storing them in MongoDB.

Plain-text passwords are not stored in the database.

The default bcrypt salt rounds are configured as:

    BCRYPT_SALT_ROUNDS=12

bcrypt generates a salted password hash and makes password guessing computationally more expensive.

During login, the submitted password is compared with the stored bcrypt hash.

### 4.2 Password Requirements

The application enforces the following password requirements:

- Minimum length of 8 characters.
- Maximum length of 72 UTF-8 bytes.
- At least one uppercase letter.
- At least one lowercase letter.
- At least one numeric character.
- At least one special character.
- Matching password confirmation during registration.

The byte-length restriction prevents bcrypt's input-length limitation from silently truncating long passwords.

### 4.3 Password Strength Indicator

The registration interface includes a password strength indicator.

It evaluates password composition and displays the corresponding strength category.

The indicator provides visual feedback but is not a guarantee of resistance to password guessing.

All password requirements are independently enforced on the backend.

### 4.4 Password Exposure Prevention

Password hashes are excluded from normal database query results and API responses.

Sensitive password information is not returned to the frontend.

## 5. JWT Authentication

SecureAuth uses JSON Web Tokens for authentication.

Two separate tokens are used:

| Token | Purpose | Default Expiration |
|---|---|---|
| Access Token | Access protected resources | 15 minutes |
| Refresh Token | Renew authentication tokens | Up to 7 days |

Access and refresh tokens use separate signing secrets.

JWT verification includes:

- Signature verification.
- Expiration verification.
- Token type verification.
- Issuer verification.
- Audience verification.
- User identifier validation.
- Session identifier validation.

The configured signing algorithm is HS256.

JWT payloads are signed but are not encrypted. Sensitive information such as passwords must never be included in them.

## 6. Secure Cookie Storage

Authentication tokens are stored in HttpOnly cookies.

| Cookie Name | Purpose |
|---|---|
| secureauth_access | Stores the access token |
| secureauth_refresh | Stores the refresh token |
| secureauth_csrf | Stores the CSRF verification token |

### Cookie Configuration

| Attribute | Configuration |
|---|---|
| HttpOnly | Enabled |
| SameSite | Lax |
| Secure | Enabled in production |
| Path | / |

### Benefits

HttpOnly cookies prevent ordinary frontend JavaScript from directly reading authentication tokens.

SameSite cookies reduce certain cross-site request risks.

The Secure attribute ensures that cookies are transmitted over HTTPS in production.

Authentication tokens are not stored in localStorage or sessionStorage.

HttpOnly cookies do not eliminate all risks associated with Cross-Site Scripting. Malicious scripts may still perform requests using an authenticated browser session.

## 7. Cross-Site Request Forgery Protection

Cross-Site Request Forgery occurs when a malicious website attempts to perform an unwanted action using a user's existing authenticated browser session.

SecureAuth implements signed double-submit CSRF protection.

### CSRF Verification Process

1. The frontend requests a CSRF token from /api/auth/csrf.
2. The backend generates or retrieves a signed CSRF token.
3. The token is stored in an HttpOnly cookie.
4. The token is also returned in the API response.
5. The frontend includes the token in the X-CSRF-Token request header.
6. The backend verifies the token signature.
7. The backend compares the cookie token with the header token.
8. Requests with missing or invalid tokens are rejected.

The token signature is generated using HMAC-SHA256.

The application also validates the request Origin header when present.

### Protected Operations

CSRF protection is applied to:

- User registration.
- User login.
- Authentication token refresh.
- User logout.

Requests that fail CSRF verification return HTTP 403 Forbidden.

## 8. Server-Side Session Management

SecureAuth combines JWT authentication with server-side session management.

Each successful login creates a session record in MongoDB.

### Session Model

| Field | Description |
|---|---|
| userId | Reference to the authenticated user |
| refreshTokenHash | SHA-256 hash of the refresh token |
| expiresAt | Session expiration timestamp |
| revokedAt | Session revocation timestamp |
| createdAt | Session creation timestamp |
| updatedAt | Last session update timestamp |

### Session Verification

Protected requests require:

- A valid access token.
- An existing user account.
- An existing session.
- A session belonging to the authenticated user.
- A session that has not expired.
- A session that has not been revoked.

This design allows the backend to reject revoked sessions even when an access token has not yet expired.

### Session Expiration

Sessions have a fixed expiration period.

The default maximum session lifetime is seven days.

Refreshing tokens does not extend the original session lifetime.

MongoDB TTL indexing is used to automatically remove expired session records.

TTL cleanup is asynchronous. Authentication middleware independently checks expiration timestamps rather than relying on immediate database deletion.

## 9. Refresh Token Security

Refresh tokens are not stored in plain text in MongoDB.

The backend stores a SHA-256 hash of the refresh token.

SHA-256 is suitable here because refresh tokens are high-entropy, server-generated credentials rather than human-selected passwords.

### Refresh Token Rotation

Whenever a valid refresh request is processed:

1. The refresh token is verified.
2. The associated session is retrieved.
3. The submitted token hash is compared with the stored hash.
4. New access and refresh tokens are generated.
5. The stored refresh token hash is replaced.
6. New authentication cookies are issued.

An atomic database update is used when replacing the stored refresh token hash.

Previously rotated refresh tokens are rejected.

The frontend also uses a shared refresh request mechanism to reduce duplicate refresh requests within a single application instance.

## 10. Logout Security

SecureAuth implements server-side logout rather than only removing frontend authentication state.

During logout, the backend attempts to identify and revoke the current session using valid authentication cookies.

The following cookies are cleared:

- secureauth_access
- secureauth_refresh
- secureauth_csrf

A revoked session cannot be used for subsequent protected requests.

The frontend clears its authentication state after successful logout.

Logout affects the current identifiable session rather than automatically revoking every session associated with the user.

## 11. Input Validation and Sanitization

The backend uses express-validator to validate incoming authentication requests.

### Username Validation

- Required field.
- Minimum length of 3 characters.
- Maximum length of 30 characters.
- Letters, numbers and underscores are permitted.
- Leading and trailing whitespace is removed.
- Usernames are normalized to lowercase.

### Email Validation

- Required field.
- Valid email format.
- Maximum length of 254 characters.
- Leading and trailing whitespace is removed.
- Email addresses are normalized to lowercase.

### Password Validation

- Required field.
- Minimum length requirements.
- Password composition requirements.
- Maximum UTF-8 byte-length validation.
- Password confirmation validation.

Password values are not silently trimmed or normalized.

Server-side validation remains active even if frontend validation is bypassed.

## 12. Duplicate Account Prevention

SecureAuth prevents duplicate user accounts using:

- Unique email constraints.
- Unique username constraints.
- Application-level duplicate checks.
- MongoDB unique indexes.
- Duplicate database error handling.

Duplicate registration requests return HTTP 409 Conflict.

Database-level uniqueness constraints help prevent duplicate accounts during concurrent registration requests.

## 13. Rate Limiting

SecureAuth uses express-rate-limit to reduce excessive API requests and authentication abuse.

| Operation | Default Limit |
|---|---|
| General API requests | 100 requests per 15 minutes |
| Registration | 5 requests per 15 minutes |
| Failed login attempts | 5 attempts per 15 minutes |
| Token refresh | 15 requests per minute |

Successful login requests are excluded from the failed-login limit.

Requests exceeding the configured limits receive HTTP 429 Too Many Requests.

Rate limiting helps reduce brute-force attempts but does not completely prevent distributed attacks.

The current implementation uses an in-memory rate-limit store.

## 14. Cross-Origin Resource Sharing

The backend uses CORS middleware to restrict browser-based cross-origin requests.

The allowed frontend origin is configured through:

    CLIENT_URL=http://localhost:5174

The application permits credentials for requests from the configured frontend origin.

Supported request headers include:

- Content-Type
- Authorization
- X-CSRF-Token

The backend does not use a wildcard browser origin for credentialed requests.

CORS is a browser security mechanism and does not replace backend authentication or authorization.

## 15. HTTP Security Headers

SecureAuth uses Helmet middleware to configure additional HTTP security headers.

Helmet helps reduce exposure to common browser-related vulnerabilities.

The middleware provides security headers according to its configured defaults.

A production deployment should review the effective security headers and configure an appropriate Content Security Policy for the frontend hosting environment.

## 16. Protected Routes

SecureAuth implements route protection on both the frontend and backend.

### Frontend Protection

React Router and authentication context are used to:

- Redirect unauthenticated users to the login page.
- Restrict access to Dashboard and Profile pages.
- Redirect authenticated users away from guest-only pages.
- Display authentication loading states.
- Handle expired authentication sessions.

### Backend Protection

Authentication middleware independently verifies:

- JWT validity.
- Token expiration.
- User existence.
- Session existence.
- Session ownership.
- Session expiration.
- Session revocation status.

Frontend route protection improves the user experience but is not treated as a security boundary.

## 17. Database Security

SecureAuth uses MongoDB Atlas with Mongoose.

Database security mechanisms include:

- Environment-based database credentials.
- Schema validation.
- Unique indexes.
- Password hashing.
- Refresh token hashing.
- Session expiration indexing.
- Restricted sensitive field selection.

Database connection credentials must not be committed to GitHub.

MongoDB Atlas network access and database user permissions should be restricted according to deployment requirements.

## 18. Environment Variable Security

Sensitive configuration is stored in environment variables.

The backend uses the following environment variables:

| Variable | Purpose |
|---|---|
| PORT | Backend server port |
| NODE_ENV | Application environment |
| MONGO_URI | MongoDB connection string |
| JWT_ACCESS_SECRET | Access token signing secret |
| JWT_REFRESH_SECRET | Refresh token signing secret |
| JWT_ACCESS_EXPIRES_IN | Access token lifetime |
| JWT_REFRESH_EXPIRES_IN | Refresh token lifetime |
| ACCESS_TOKEN_MAX_AGE | Access cookie lifetime |
| REFRESH_TOKEN_MAX_AGE | Refresh cookie lifetime |
| CLIENT_URL | Allowed frontend origin |
| BCRYPT_SALT_ROUNDS | Password hashing cost |
| CSRF_SECRET | CSRF signing secret |
| RATE_LIMIT_WINDOW_MS | General rate-limit window |
| RATE_LIMIT_MAX | General request limit |
| LOGIN_RATE_LIMIT_MAX | Failed-login limit |

JWT access, JWT refresh and CSRF secrets must be different and sufficiently random.

A secure random secret can be generated using:

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Generate each secret separately.

The .env file must remain excluded from version control.

The frontend VITE_ environment variables are included in the compiled frontend bundle and must never contain private credentials or signing secrets.

## 19. Error Handling and Information Exposure

SecureAuth uses centralized error handling.

The application returns structured JSON error responses and appropriate HTTP status codes.

Security considerations include:

- Generic invalid login messages.
- Password hash exclusion from responses.
- Refresh token hash exclusion from responses.
- Restricted internal error details.
- Validation error handling.
- Duplicate account error handling.
- Database connection error handling.

Production error responses should not expose stack traces, database credentials or authentication secrets.

## 20. Request Size Protection

The backend limits JSON and URL-encoded request payloads to 10 KB.

This reduces exposure to unnecessarily large authentication requests.

Requests exceeding the configured payload limit are rejected with HTTP 413.

## 21. Security Testing

The following test cases are included in the application testing plan.

| Security Test | Expected Result |
|---|---|
| Valid registration | Account created |
| Duplicate email | Registration rejected |
| Duplicate username | Registration rejected |
| Invalid email | Validation error |
| Weak password | Validation error |
| Password mismatch | Validation error |
| Incorrect login password | Authentication rejected |
| Valid login | Authentication successful |
| Protected route without login | Access denied |
| Valid refresh token | New tokens issued |
| Missing CSRF token | Request rejected |
| Expired authentication | Access denied or valid refresh attempted |
| Logout | Current session revoked |
| Protected request after logout | Access denied |
| Refresh request after logout | Access denied |
| Excessive failed login attempts | Rate limit applied |

Automated API assertions are provided in:

    postman/authentication-api.json

Expected outcomes should be verified against the running application.

## 22. Production Security Recommendations

Before deploying SecureAuth for real users:

- Enable HTTPS for all frontend and backend traffic.
- Set NODE_ENV to production.
- Configure the correct production frontend origin.
- Use strong and independent authentication secrets.
- Restrict MongoDB network access.
- Use a least-privilege database account.
- Configure trusted reverse proxies appropriately.
- Use a shared rate-limit store such as Redis.
- Review cookie settings for the deployment architecture.
- Prefer a same-site frontend and API deployment.
- Configure frontend security headers.
- Keep dependencies updated.
- Perform dependency vulnerability scans.
- Implement security monitoring and audit logging.
- Rotate exposed or compromised credentials immediately.

## 23. Current Limitations

SecureAuth is an educational full-stack authentication project and has not undergone an independent penetration test or formal security audit.

Current limitations include:

- No multi-factor authentication.
- No email verification.
- No password reset mechanism.
- No breached-password database integration.
- No distributed rate-limit storage.
- No persistent security audit log.
- No dedicated interface for revoking individual remote sessions.
- CSRF tokens are signed but are not explicitly bound to an individual authenticated session.
- Concurrent refresh requests across multiple browser tabs may require additional coordination.
- Session statistics are limited to records currently retained in MongoDB.
- Production deployment requires additional infrastructure security configuration.

These limitations should be addressed before using the application for sensitive or large-scale production workloads.

## 24. Future Security Enhancements

Potential improvements include:

- Two-factor authentication.
- Email verification.
- Secure password recovery.
- Redis-based distributed rate limiting.
- Account-based login throttling.
- Device and session management.
- Logout from all devices.
- Authentication audit logs.
- Suspicious login detection.
- Session-bound CSRF protection.
- Multi-tab refresh coordination.
- Automated security regression testing.
- OAuth-based authentication.

## 25. Responsible Vulnerability Reporting

If a security vulnerability is identified, avoid publicly exposing:

- User passwords.
- Password hashes.
- JWT tokens.
- Refresh token hashes.
- Database credentials.
- Environment variables.
- Private user information.

Report the issue privately to the project maintainer with a description and reproducible steps.

## 26. Conclusion

SecureAuth demonstrates a layered authentication architecture using password hashing, JWT authentication, HttpOnly cookies, CSRF protection, input validation, rate limiting and server-side session management.

The project emphasizes secure development practices while maintaining a responsive and user-friendly authentication experience.

## 27. Project Information

**Project:** SecureAuth Authentication System

**Assignment:** Week 2 — Task 3

**Domain:** Full Stack Development

**Developer:** Kanav Sharma

**Version:** 1.0.0
