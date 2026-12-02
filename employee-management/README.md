# StaffHub — Employee Management System

## Task 2 | Week 2 | Full Stack Development Internship

**Developed by:** Kanav Sharma  
**Internship:** WeIntern

---

## Live Demo

- [Live Application](https://kanav2401.github.io/week2-assignment/employee-management/)
- [Backend API](https://staffhub-backend-v0qm.onrender.com/)
- [API Health Check](https://staffhub-backend-v0qm.onrender.com/api/health)
- [Source Code](https://github.com/kanav2401/week2-assignment/tree/main/employee-management)
- [All Week 2 Projects](https://kanav2401.github.io/week2-assignment/)

> The backend is hosted on Render's free tier.
> The first request after inactivity may take a minute
> or longer. Wait for the backend to start and retry.

---

## Project Overview

StaffHub is a full-stack employee management application
developed using the MERN stack.

The application provides a responsive interface for
creating, viewing, updating and deleting employee records.

It demonstrates frontend and backend integration,
RESTful API development, database management, input
validation and cloud deployment.

Employee records are stored persistently in MongoDB Atlas.

---

## Project Objectives

- Develop a complete MERN stack application.
- Implement employee CRUD operations.
- Design a responsive management interface.
- Develop RESTful backend APIs.
- Integrate MongoDB for persistent storage.
- Implement input validation and error handling.
- Test API endpoints using Postman.
- Deploy frontend and backend services.

---

## Key Features

### Employee Management

- Add new employee records.
- View existing employee records.
- Update employee information.
- Delete employee records.
- Store employee data persistently.

### Search and Sorting

- Search employee records.
- Sort employee information.
- Display records through a structured interface.

### User Interface

- Responsive employee dashboard
- Employee management forms
- Loading indicators
- Validation messages
- Error handling
- User feedback

### Backend

- RESTful API architecture
- Express.js routing
- MongoDB integration
- Mongoose database models
- Input validation
- Error handling middleware
- CORS configuration
- API health monitoring endpoint

---

## Technology Stack

| Technology | Purpose |
|------------|---------|
| React.js | Frontend user interface |
| Vite | Frontend development and build |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| MongoDB Atlas | Cloud database hosting |
| Mongoose | Database schema and operations |
| Axios | Frontend API requests |
| Postman | API testing |
| GitHub Pages | Frontend deployment |
| Render | Backend deployment |
| GitHub Actions | Automated frontend deployment |

---

## Application Architecture

    React Frontend
          |
          | HTTP / REST API
          |
    Node.js + Express Backend
          |
          | Mongoose
          |
    MongoDB Atlas

The React frontend communicates with the Express backend
using HTTP requests.

The backend processes requests, validates employee
information and performs database operations through
Mongoose.

MongoDB Atlas provides persistent cloud database storage.

---

## Project Structure

    employee-management/
    |
    |-- backend/
    |   |-- src/
    |   |   |-- Database configuration
    |   |   |-- Controllers
    |   |   |-- Models
    |   |   |-- Routes
    |   |   |-- Middleware
    |   |   `-- server.js
    |   |-- package.json
    |   `-- package-lock.json
    |
    |-- frontend/
    |   |-- public/
    |   |-- src/
    |   |   |-- Components
    |   |   |-- Services
    |   |   |-- Styles
    |   |   `-- Application files
    |   |-- index.html
    |   |-- vite.config.js
    |   |-- package.json
    |   `-- package-lock.json
    |
    `-- README.md

The directory descriptions above summarize the main
application modules.

---

## Database Schema

The employee database schema is defined using Mongoose
models in the backend source code.

Employee records contain the information required by
the employee management forms.

MongoDB automatically generates a unique ObjectId for
each employee document.

The Mongoose model files provide the authoritative field
definitions, validation rules and schema configuration.

---

## REST API Documentation

### Base URL — Local Development

    http://localhost:5000/api

### Base URL — Production

    https://staffhub-backend-v0qm.onrender.com/api

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/health | Check API and server availability |
| GET | /api/employees | Retrieve employee records |
| GET | /api/employees/:id | Retrieve a specific employee |
| POST | /api/employees | Create an employee |
| PUT | /api/employees/:id | Update an employee |
| DELETE | /api/employees/:id | Delete an employee |

### Common HTTP Status Codes

| Status Code | Description |
|-------------|-------------|
| 200 | Successful request |
| 201 | Resource created |
| 400 | Invalid request |
| 404 | Resource not found |
| 500 | Internal server error |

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
    cd week2-assignment/employee-management

### Step 2 — Backend Setup

    cd backend
    npm ci

### Step 3 — Configure Backend Environment

Create a .env file inside the backend directory.

    PORT=5000
    NODE_ENV=development
    MONGO_URI=mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/DATABASE_NAME?retryWrites=true&w=majority
    CLIENT_URL=http://localhost:5173

Replace USERNAME, PASSWORD, CLUSTER and DATABASE_NAME
with your own MongoDB Atlas configuration.

Ensure that the MongoDB database user has the required
permissions and that the development IP address is
allowed in MongoDB Atlas Network Access.

### Step 4 — Start Backend

    npm run dev

Backend URL:

    http://localhost:5000

Health Check:

    http://localhost:5000/api/health

### Step 5 — Frontend Setup

Open another terminal from the employee-management
directory.

    cd frontend
    npm ci

### Step 6 — Configure Frontend Environment

Create a .env file inside the frontend directory.

    VITE_API_URL=http://localhost:5000/api

### Step 7 — Start Frontend

    npm run dev

Frontend URL:

    http://localhost:5173

---

## Production Build

From the frontend directory:

    npm run build

The production build is generated inside the dist directory.

The GitHub Actions workflow builds the frontend using
the production API URL:

    VITE_API_URL=https://staffhub-backend-v0qm.onrender.com/api

---

## Deployment

### Frontend

The React frontend is deployed using GitHub Pages.

Live URL:

https://kanav2401.github.io/week2-assignment/employee-management/

### Backend

The Express backend is deployed as a Render Web Service.

Live URL:

https://staffhub-backend-v0qm.onrender.com/

### Render Configuration

| Setting | Value |
|---------|-------|
| Root Directory | employee-management/backend |
| Build Command | npm install |
| Start Command | npm start |
| Environment | Node.js |
| Branch | main |

### Production Backend Environment

    NODE_ENV=production
    PORT=10000
    MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
    CLIENT_URL=https://kanav2401.github.io

The production MongoDB connection string is stored
securely in Render environment variables.

### Database

MongoDB Atlas is used for cloud database storage.

---

## API Testing

The REST API can be tested using Postman.

Test cases include:

| Operation | Test |
|-----------|------|
| Create | Add a valid employee |
| Read | Retrieve all employees |
| Read by ID | Retrieve an existing employee |
| Update | Modify employee information |
| Delete | Remove an employee |
| Validation | Submit invalid employee information |
| Error Handling | Request a nonexistent employee |

The Postman collection is included with the project
assignment resources.

---

## Screenshots

Project screenshots demonstrate:

- Employee dashboard
- Employee list
- Add employee form
- Employee creation
- Employee editing
- Employee update
- Employee deletion
- Search and sorting
- API testing
- Database integration

---

## Security and Demo Usage

- Environment variables are excluded from GitHub.
- Database credentials are stored on the backend.
- CORS controls permitted browser origins.
- Input validation is implemented for employee records.
- Error handling is implemented for API requests.

This project is an educational CRUD demonstration.

The public employee management API is not intended
to provide production-grade access control.

Use fictional employee records only. Do not store
real employee information or confidential data.

---

## Learning Outcomes

- React component development
- REST API development
- MERN stack integration
- MongoDB schema design
- CRUD operations
- Frontend and backend communication
- Environment variable configuration
- API testing using Postman
- Error handling
- Cloud deployment
- GitHub Actions workflows

---

## Project Status

- Frontend Development: Completed
- Backend Development: Completed
- Database Integration: Completed
- CRUD Operations: Completed
- Frontend Deployment: Completed
- Backend Deployment: Completed

---

## Developer

**Kanav Sharma**

B.Tech — Computer Science and Engineering

[GitHub Profile](https://github.com/kanav2401)

---

Developed as Task 2 of the WeIntern Full Stack Development
Internship — Week 2.

Copyright © 2026 Kanav Sharma.