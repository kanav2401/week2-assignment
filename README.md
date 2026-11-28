
# 🚀 Full Stack Development Internship — Week 2 Assignments

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-Authentication-000000?logo=jsonwebtokens)
![Postman](https://img.shields.io/badge/Postman-FF6C37?logo=postman&logoColor=white)

## 📌 Internship Overview

This repository contains the Week 2 assignments developed as part of the Full Stack Development Internship at WeIntern.

The objective of Week 2 is to gain practical experience in frontend development, backend development, database integration, REST API development, user authentication and full-stack application architecture.

This repository contains three individual projects, each organized in a separate folder with its own source code, documentation and setup instructions.

---

## 👨‍💻 Intern Details

| Information | Details |
|---|---|
| Name | Kanav Sharma |
| Qualification | B.Tech — Computer Science and Engineering |
| University | Punjabi University, Patiala |
| Internship Organization | WeIntern |
| Internship Domain | Full Stack Development |
| Assignment | Week 2 |
| Total Projects | 3 |
| GitHub | [kanav2401](https://github.com/kanav2401) |

---

## 📂 Assignment Overview

| Task | Project Name | Technologies | Project Folder |
|---|---|---|---|
| Task 1 | Nexora Technologies — Company Website | HTML, CSS, JavaScript | [View Project](./company-website/) |
| Task 2 | StaffHub — Employee Management System | MERN Stack | [View Project](./employee-management/) |
| Task 3 | SecureAuth — Authentication System | MERN, JWT, bcrypt, CSRF | [View Project](./authentication-system/) |

---

# 🏢 Task 1 — Company Website

## Nexora Technologies

### Project Overview

Nexora Technologies is a professional, responsive, multi-page company website developed using HTML5, CSS3 and JavaScript.

The website represents a modern technology company and provides information about its services, business objectives, company background and contact details.

The project focuses on responsive web design, consistent branding, structured navigation and user-friendly interfaces.

### Key Features

- Professional company landing page.
- Multi-page website architecture.
- Responsive navigation bar.
- Home page.
- About Us page.
- Services page.
- Detailed Contact Us page.
- Modern and consistent user interface.
- Interactive JavaScript functionality.
- Mobile-friendly layouts.
- Structured and reusable CSS.
- Responsive footer.

### Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive design |
| JavaScript | Interactivity and functionality |
| Git | Version control |
| GitHub | Source code hosting |

### Website Pages

| Page | Description |
|---|---|
| Home | Company introduction and business overview |
| About Us | Company information, mission and objectives |
| Services | Technology services offered by the company |
| Contact Us | Contact information and enquiry interface |

### How to Run

1. Navigate to the company-website folder.
2. Open index.html in a web browser.
3. Alternatively, use the Live Server extension in Visual Studio Code.

No backend or database configuration is required.

### Project Resources

- [Project Source Code](./company-website/)
- [Project Documentation](./company-website/README.md)

---

# 👥 Task 2 — Employee Management System

## StaffHub

### Project Overview

StaffHub is a full-stack Employee Management System developed using the MERN stack.

The application provides a centralized platform for managing employee records through a modern and responsive user interface.

The project demonstrates frontend and backend integration, database operations, RESTful API development and employee record management.

### Key Features

- Employee management dashboard.
- Add new employee records.
- View employee information.
- Update employee details.
- Delete employee records.
- Employee data management.
- Form validation.
- REST API integration.
- MongoDB Atlas database integration.
- Loading and error handling.
- Responsive user interface.

### Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Frontend development and build tool |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB Atlas | Cloud database |
| Mongoose | Database modeling |
| CSS3 | Responsive user interface |
| Git and GitHub | Version control and hosting |

### CRUD Operations

| Operation | Description |
|---|---|
| Create | Add a new employee |
| Read | Retrieve employee records |
| Update | Modify employee information |
| Delete | Remove employee records |

### Application Architecture

```mermaid
flowchart LR
    A[React Frontend] --> B[Express REST API]
    B --> C[Employee Controller]
    C --> D[Mongoose Model]
    D --> E[(MongoDB Atlas)]
```

### How to Run

Navigate to the employee-management project folder.

Install the backend and frontend dependencies separately.

Configure the required MongoDB connection and environment variables according to the individual project README.

Start both the backend and frontend development servers.

### Local Development URLs

| Application | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:5000 |

### Project Resources

- [Project Source Code](./employee-management/)
- [Project Documentation and Setup](./employee-management/README.md)

---

# 🛡️ Task 3 — User Authentication System

## SecureAuth

### Project Overview

SecureAuth is a full-stack user authentication and session management system developed using the MERN stack.

The application implements user registration, secure login, protected dashboard access, user profile information, authentication token refresh and server-side session revocation.

The project demonstrates modern authentication techniques and layered application security.

### Key Features

#### User Authentication

- User registration with username, email and password.
- Secure email and password login.
- Password confirmation validation.
- Password visibility toggle.
- Password strength indicator.
- Duplicate account prevention.
- Persistent authentication.
- Automatic authentication token refresh.
- Secure logout.

#### Dashboard and Profile

- Personalized user dashboard.
- Account information.
- Account status and statistics.
- Active session information.
- Session expiration countdown.
- Manual token refresh.
- User profile page.
- Security configuration overview.

#### Security Features

- bcrypt password hashing.
- JWT access and refresh tokens.
- HttpOnly cookie-based authentication.
- SHA-256 refresh token hashing.
- Refresh token rotation.
- Server-side session management.
- Session revocation during logout.
- CSRF protection.
- API rate limiting.
- Server-side input validation.
- Restricted CORS configuration.
- Helmet security headers.
- Environment-based secret management.

### Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Frontend build tool |
| React Router DOM | Application routing |
| Axios | API communication |
| Context API | Authentication state management |
| Node.js | Backend runtime |
| Express.js | REST API framework |
| MongoDB Atlas | Cloud database |
| Mongoose | Database modeling |
| bcrypt | Password hashing |
| JWT | User authentication |
| Cookie Parser | Cookie handling |
| Express Validator | Input validation |
| Express Rate Limit | Request rate limiting |
| Helmet | HTTP security headers |
| Postman | API testing |

### Authentication Architecture

```mermaid
flowchart TD
    A[User Registration] --> B[Input Validation]
    B --> C[bcrypt Password Hashing]
    C --> D[(MongoDB Users)]
    D --> E[User Login]
    E --> F[Credential Verification]
    F --> G[Create Server-Side Session]
    G --> H[Generate JWT Tokens]
    H --> I[Set HttpOnly Cookies]
    I --> J[Protected Dashboard]
    J --> K[Token Refresh]
    K --> J
    J --> L[Logout]
    L --> M[Revoke Session]
    M --> N[Clear Authentication Cookies]
```

### REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/health | Backend health check |
| GET | /api/auth/csrf | Generate CSRF token |
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Authenticate user |
| GET | /api/auth/me | Retrieve authenticated user |
| POST | /api/auth/refresh | Refresh authentication tokens |
| POST | /api/auth/logout | Revoke session and clear cookies |
| GET | /api/dashboard | Retrieve protected dashboard |

### Database Collections

| Collection | Purpose |
|---|---|
| users | Stores user account information and password hashes |
| sessions | Stores session information and refresh token hashes |

### API Testing

SecureAuth includes a Postman collection containing 15 API test cases covering:

- Server health verification.
- CSRF token generation.
- Successful user registration.
- Duplicate email and username validation.
- Invalid registration.
- Incorrect login credentials.
- Successful login.
- Authenticated user retrieval.
- Protected dashboard access.
- Authentication token refresh.
- CSRF protection.
- Logout.
- Unauthorized access after logout.

The collection includes automated response assertions and expected HTTP status codes.

### Application Screenshots

#### Home Page

![SecureAuth Home](./authentication-system/screenshots/01-home-page.png)

#### Registration Page

![SecureAuth Registration](./authentication-system/screenshots/02-registration-page.png)

#### Login Page

![SecureAuth Login](./authentication-system/screenshots/05-login-page.png)

#### User Dashboard

![SecureAuth Dashboard](./authentication-system/screenshots/06-dashboard.png)

#### User Profile

![SecureAuth Profile](./authentication-system/screenshots/09-profile-page.png)

### Local Development URLs

| Application | URL |
|---|---|
| Frontend | http://localhost:5174 |
| Backend | http://localhost:5001 |
| API Health Check | http://localhost:5001/api/health |

### Project Resources

- [Project Source Code](./authentication-system/)
- [Project Documentation and Setup](./authentication-system/README.md)
- [API Documentation](./authentication-system/docs/API-DOCUMENTATION.md)
- [Security Documentation](./authentication-system/docs/SECURITY.md)
- [Postman Collection](./authentication-system/postman/authentication-api.json)
- [Project Screenshots](./authentication-system/screenshots/)

SecureAuth is an educational authentication project and has not undergone a formal security audit.

---

## 📁 Repository Structure

```text
week2-assignment/
│
├── company-website/
│   ├── Website source files
│   ├── Stylesheets and JavaScript
│   ├── Project assets
│   └── README.md
│
├── employee-management/
│   ├── client/
│   ├── server/
│   └── README.md
│
├── authentication-system/
│   ├── backend/
│   ├── frontend/
│   ├── docs/
│   │   ├── API-DOCUMENTATION.md
│   │   └── SECURITY.md
│   ├── postman/
│   │   └── authentication-api.json
│   ├── screenshots/
│   └── README.md
│
├── .gitignore
└── README.md
```

The individual project README files contain detailed project-specific folder structures.

---

## ⚙️ Installation and Setup

### Prerequisites

- Git.
- Node.js.
- npm.
- MongoDB Atlas account or MongoDB installation.
- Visual Studio Code.
- Postman for API testing.

### Clone the Repository

```bash
git clone https://github.com/kanav2401/week2-assignment.git
```

Navigate to the repository:

```bash
cd week2-assignment
```

### Task 1 — Company Website

```bash
cd company-website
```

Open index.html in a web browser or use Live Server.

### Task 2 — Employee Management System

```bash
cd employee-management
```

Follow the installation and environment configuration instructions provided in:

[StaffHub Setup Instructions](./employee-management/README.md)

### Task 3 — Authentication System

```bash
cd authentication-system
```

Follow the installation and environment configuration instructions provided in:

[SecureAuth Setup Instructions](./authentication-system/README.md)

---

## 🌐 Application Access

| Project | Frontend | Backend |
|---|---|---|
| Nexora Technologies | index.html or Live Server | Not required |
| StaffHub | http://localhost:5173 | http://localhost:5000 |
| SecureAuth | http://localhost:5174 | http://localhost:5001 |

The URLs listed above are local development URLs and are not publicly hosted application links.

---

## 🔐 Environment Variables and Security

Environment files containing sensitive credentials are intentionally excluded from this repository.

The full-stack applications require local environment configuration before execution.

Sensitive information that must not be committed includes:

- MongoDB connection credentials.
- JWT signing secrets.
- CSRF signing secrets.
- Authentication tokens.
- User passwords.
- Private API keys.

The individual project README files provide environment variable configuration instructions using placeholder values.

The repository also excludes node_modules and generated production build directories.

---

## 🧪 Testing and Quality Assurance

The Week 2 projects include development and testing activities covering:

### Frontend Testing

- Website navigation.
- Responsive layouts.
- Form validation.
- User interface interactions.
- Loading states.
- Error handling.

### Backend Testing

- REST API functionality.
- Database connectivity.
- CRUD operations.
- Input validation.
- Authentication and authorization.
- Error response handling.

### Security Testing

- Password hashing.
- Invalid credential rejection.
- Duplicate account prevention.
- Protected route access.
- Authentication token refresh.
- CSRF protection.
- Session invalidation.
- Unauthorized access prevention.

### Production Build Verification

The React applications support production builds using:

```bash
npm run build
```

Actual test results and production build outputs should be verified in the local development environment.

---

## 🎥 Project Demonstration

The internship demonstration materials cover the following projects:

### Task 1 — Nexora Technologies

- Company website navigation.
- Home, About, Services and Contact pages.
- Responsive design.
- User interface functionality.

### Task 2 — StaffHub

- Employee management dashboard.
- Employee creation.
- Employee information retrieval.
- Employee updates.
- Employee deletion.
- Database integration.

### Task 3 — SecureAuth

- User registration.
- Password validation.
- User login.
- Protected dashboard.
- User profile.
- Session management.
- Authentication token refresh.
- Logout.
- Unauthorized access prevention.
- Postman API testing.

Demonstration recordings are intended to accompany the internship submission.

---

## 📚 Learning Outcomes

During Week 2 of the Full Stack Development Internship, the following concepts were implemented and explored:

### Frontend Development

- HTML5 semantic structure.
- CSS3 styling.
- Responsive web design.
- JavaScript DOM manipulation.
- React component-based architecture.
- React Hooks.
- React Router.
- Context API.
- Form validation.
- API integration.

### Backend Development

- Node.js runtime.
- Express.js framework.
- RESTful API development.
- MVC-style application architecture.
- Middleware implementation.
- CRUD operations.
- Centralized error handling.
- Environment variable configuration.

### Database Management

- MongoDB Atlas.
- Mongoose schemas and models.
- Database connectivity.
- Data validation.
- Database relationships.
- Unique indexes.
- TTL indexes.

### Authentication and Security

- Password hashing using bcrypt.
- JWT authentication.
- Access and refresh tokens.
- HttpOnly cookies.
- CSRF protection.
- Server-side session management.
- Refresh token rotation.
- Rate limiting.
- Protected routes.
- Secure logout.

### Development Tools

- Visual Studio Code.
- npm.
- Postman.
- Git.
- GitHub.
- Browser Developer Tools.
- Vite production builds.
- Markdown documentation.

---

## 📊 Week 2 Project Summary

| Task | Project | Category | Development Status |
|---|---|---|---|
| Task 1 | Nexora Technologies | Frontend Development | Implemented |
| Task 2 | StaffHub | Full Stack CRUD Application | Implemented |
| Task 3 | SecureAuth | Authentication and Security | Implemented |

---

## 🔮 Future Enhancements

### Nexora Technologies

- Backend-powered contact form.
- Content management system.
- Search engine optimization.
- Additional service pages.
- Public website deployment.

### StaffHub

- Role-based access control.
- Employee attendance management.
- Payroll management.
- Advanced reporting.
- Employee data export.
- Department management enhancements.

### SecureAuth

- Email verification.
- Password recovery.
- Two-factor authentication.
- Social login.
- Device management.
- Logout from all devices.
- Distributed rate limiting.
- Authentication audit logs.
- Cloud deployment.

---

## 🔗 Previous Internship Assignment

Week 1 assignments are available in the following repository:

[Full Stack Development Internship — Week 1 Assignments](https://github.com/kanav2401/-week1-assignments)

---

## 👨‍💻 Developer Information

**Kanav Sharma**

B.Tech — Computer Science and Engineering

Punjabi University, Patiala

**GitHub:** [kanav2401](https://github.com/kanav2401)

**Internship Organization:** WeIntern

**Internship Domain:** Full Stack Development

**Assignment:** Week 2

---

## 🙏 Acknowledgement

I would like to thank WeIntern for providing the opportunity to develop practical skills in full-stack web development through project-based internship assignments.

These projects helped strengthen my understanding of frontend development, backend development, database integration, REST APIs, authentication, application security and professional software development practices.

---

## 📄 Project Purpose

All projects in this repository have been developed for educational, internship and portfolio demonstration purposes.

---

<div align="center">

## 🚀 Full Stack Development Internship

**Week 2 — Assignment Projects**

**Nexora Technologies | StaffHub | SecureAuth**

Developed by Kanav Sharma

⭐ Thank you for visiting this repository!

</div>
