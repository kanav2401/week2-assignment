# Week 2 Assignments — Full Stack Development

## WeIntern Internship

**Developed by:** Kanav Sharma  
**Domain:** Full Stack Development  
**Assignment:** Week 2

---

## Live Projects

### [View All Week 2 Projects](https://kanav2401.github.io/week2-assignment/)

All three projects have been developed and deployed successfully.

| Task | Project | Live Demo | Source Code |
|------|---------|-----------|-------------|
| Task 1 | Nexora Technologies | [Live Website](https://kanav2401.github.io/week2-assignment/company-website/) | [Source Code](./company-website/) |
| Task 2 | StaffHub | [Live Application](https://kanav2401.github.io/week2-assignment/employee-management/) | [Source Code](./employee-management/) |
| Task 3 | SecureAuth | [Live Application](https://secureauth-3wbz.onrender.com/) | [Source Code](./authentication-system/) |

> StaffHub and SecureAuth use Render free-tier services. The first request after inactivity may take a minute or longer.

---

## Overview

This repository contains the projects developed during Week 2
of the Full Stack Development Internship at WeIntern.

The assignments focus on responsive web development,
full-stack application development, database integration,
REST API development, authentication, authorization,
security and cloud deployment.

---

## Task 1 — Nexora Technologies

### Responsive Company Website

A modern and responsive company website designed for a
fictional technology solutions company.

### Features

- Responsive Home page
- About Us page
- Services page
- Contact Us page
- Interactive navigation
- Mobile-friendly layouts
- Contact form validation
- Consistent branding and design
- Responsive layouts for desktop, tablet and mobile

### Technologies

- HTML5
- CSS3
- JavaScript
- CSS Flexbox
- CSS Grid
- GitHub Pages

### Project Links

- [Live Website](https://kanav2401.github.io/week2-assignment/company-website/)
- [Project Documentation](./company-website/README.md)
- [Source Code](./company-website/)

---

## Task 2 — StaffHub

### Employee Management System

StaffHub is a full-stack MERN application designed to manage
employee records through a responsive user interface and
RESTful backend API.

### Features

- Add new employees
- View employee records
- Update employee information
- Delete employees
- Search employee records
- Sort employee records
- Input validation
- Persistent MongoDB storage
- REST API integration
- Responsive dashboard
- Loading and error handling

### Technologies

- React.js
- Vite
- Node.js
- Express.js
- MongoDB
- Mongoose
- Axios
- Postman

### Project Links

- [Live Application](https://kanav2401.github.io/week2-assignment/employee-management/)
- [Backend API](https://staffhub-backend-v0qm.onrender.com/)
- [API Health Check](https://staffhub-backend-v0qm.onrender.com/api/health)
- [Project Documentation](./employee-management/README.md)
- [Source Code](./employee-management/)

---

## Task 3 — SecureAuth

### Secure Authentication System

SecureAuth is a full-stack MERN authentication application
that provides user registration, login, protected routes,
session management and authentication security features.

### Features

- User registration
- Secure login
- Password hashing using bcrypt
- JWT access and refresh tokens
- HttpOnly authentication cookies
- Protected dashboard
- User profile
- Persistent authentication
- Refresh token rotation
- Session expiration
- Server-side session revocation
- Secure logout
- CSRF protection
- Rate limiting
- Input validation
- Duplicate account prevention
- Responsive user interface

### Technologies

- React.js
- Vite
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- Bcrypt
- Axios
- React Router
- Helmet
- Express Validator
- Postman

### Project Links

- [Live Application](https://secureauth-3wbz.onrender.com/)
- [Project Showcase](https://kanav2401.github.io/week2-assignment/authentication-system/)
- [Backend API](https://secureauth-3wbz.onrender.com/api)
- [API Health Check](https://secureauth-3wbz.onrender.com/api/health)
- [Project Documentation](./authentication-system/README.md)
- [API Documentation](./authentication-system/docs/API-DOCUMENTATION.md)
- [Security Documentation](./authentication-system/docs/SECURITY.md)
- [Source Code](./authentication-system/)

---

## Repository Structure

    week2-assignment/
    |
    |-- .github/
    |   `-- workflows/
    |       `-- deploy.yml
    |
    |-- company-website/
    |   |-- Website source files
    |   |-- Screenshots
    |   `-- README.md
    |
    |-- employee-management/
    |   |-- backend/
    |   |-- frontend/
    |   `-- README.md
    |
    |-- authentication-system/
    |   |-- backend/
    |   |-- frontend/
    |   |-- docs/
    |   |-- postman/
    |   |-- screenshots/
    |   |-- index.html
    |   `-- README.md
    |
    |-- index.html
    |-- .gitignore
    `-- README.md

---

## Technology Stack

| Category | Technologies |
|----------|-------------|
| Frontend | HTML5, CSS3, JavaScript, React.js, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB, MongoDB Atlas, Mongoose |
| Authentication | JWT, Bcrypt, HttpOnly Cookies |
| Security | Helmet, CSRF Protection, Rate Limiting |
| API Testing | Postman |
| Version Control | Git, GitHub |
| Deployment | GitHub Pages, Render |
| CI/CD | GitHub Actions |
| Development Environment | Visual Studio Code |

---

## Deployment Architecture

| Project | Frontend Hosting | Backend Hosting | Database |
|---------|-----------------|-----------------|----------|
| Nexora | GitHub Pages | Not Required | Not Required |
| StaffHub | GitHub Pages | Render | MongoDB Atlas |
| SecureAuth | Render | Render | MongoDB Atlas |

SecureAuth uses same-origin frontend and backend hosting
to support cookie-based authentication.

The main landing page and static project showcase are
deployed using GitHub Actions and GitHub Pages.

---

## Getting Started

### Prerequisites

- Git
- Node.js 22 or a compatible newer version
- npm
- MongoDB Atlas account for MERN applications
- Visual Studio Code or another code editor

### Clone the Repository

    git clone https://github.com/kanav2401/week2-assignment.git
    cd week2-assignment

Refer to the individual project README files for detailed
installation and execution instructions.

- [Nexora Setup](./company-website/README.md)
- [StaffHub Setup](./employee-management/README.md)
- [SecureAuth Setup](./authentication-system/README.md)

---

## Environment Variables

The MERN applications require environment variables for
database connections, authentication and API configuration.

Environment files containing sensitive credentials are
excluded from version control.

Refer to the individual project README files for the
required environment variables.

Never commit database credentials, JWT secrets or CSRF
secrets to GitHub.

---

## Testing

The projects were developed and tested using:

- Browser Developer Tools
- Responsive Design Mode
- Postman API Testing
- MongoDB Atlas
- Local Development Servers
- Production Builds
- Cloud Deployment Testing

Project screenshots and documentation are available within
their respective project directories.

---

## Learning Outcomes

Through these assignments, I gained practical experience in:

- Responsive web design
- Frontend development
- React component development
- Backend API development
- MERN stack integration
- Database schema design
- CRUD operations
- User authentication and authorization
- Password hashing
- JWT and session management
- Application security
- API testing
- Git and GitHub workflows
- CI/CD using GitHub Actions
- Cloud application deployment

---

## Project Status

| Task | Development | Deployment |
|------|-------------|------------|
| Nexora Technologies | Completed | Deployed |
| StaffHub | Completed | Deployed |
| SecureAuth | Completed | Deployed |

---

## Demo Usage Notice

These applications were developed for educational and
internship demonstration purposes.

Please use fictional employee records, demo email addresses
and unique demonstration passwords when testing.

The applications should not be used to store confidential
or sensitive production information.

---

## Previous Assignment

[Week 1 Assignments](https://github.com/kanav2401/-week1-assignments)

---

## Developer

**Kanav Sharma**

B.Tech — Computer Science and Engineering

- [GitHub Profile](https://github.com/kanav2401)
- [Week 2 Repository](https://github.com/kanav2401/week2-assignment)
- [Live Project Portfolio](https://kanav2401.github.io/week2-assignment/)

---

Developed as part of the WeIntern Full Stack Development
Internship — Week 2.

Copyright © 2026 Kanav Sharma.