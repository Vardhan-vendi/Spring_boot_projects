


# 💼 Applicant Tracking System – Frontend

## 📌 Project Overview

The **Applicant Tracking System (ATS)** is a frontend application developed using React and Vite to provide an interactive interface for managing users and recruitment-related activities.

The application communicates with a Java Spring Boot backend through RESTful APIs using Axios.

The frontend focuses on user registration, login, user management, API integration, routing, and authentication-related state management.

This project is part of a full-stack Applicant Tracking System, with the backend developed using Java, Spring Boot, Spring Data JPA, and MySQL.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Development server and build tool |
| JavaScript (ES6+) | Application logic |
| React Router DOM | Client-side routing |
| Axios | REST API communication |
| React Hooks | Component state and lifecycle management |
| Context API | Global authentication state |
| CSS | UI styling |
| Tailwind CSS | Utility-first styling |
| Spring Boot | Backend REST APIs |
| MySQL | Database |
| Git & GitHub | Version control |

---

## 🚀 Key Features

### 1. User Registration
- Register new users through the registration form.
- Capture user information using React state.
- Validate user input.
- Check email availability through the backend API.
- Submit registration details using Axios.

### 2. User Login
- Authenticate users using their email and password.
- Communicate with the Spring Boot login API.
- Handle backend authentication responses.
- Display error messages when login fails.

### 3. User Management
- Retrieve all registered users.
- Search users using their unique ID.
- Search users using their email address.
- Filter users based on their role.
- Filter users based on their account status.
- Update existing user information.
- Delete users using their user ID.

### 4. Authentication State Management
- Manage logged-in user information using React Context API.
- Share authentication state across components.
- Update navigation and dashboard-related UI based on login state.

### 5. Navigation and Routing
- Implement client-side navigation using React Router.
- Separate application layout from individual pages.
- Use reusable components.
- Manage page rendering through route configuration.

### 6. Backend Integration
- Integrate React with Spring Boot REST APIs.
- Use Axios for GET, POST, PUT, and DELETE requests.
- Handle API responses and backend errors.
- Configure API base URLs through centralized constants.

---

## 🏗️ Project Architecture

The frontend follows a component-based architecture with separate API service files and reusable application components.

```text
applicant-tracking-frontend/
│
├── public/
│
├── src/
│   │
│   ├── assets/
│   │   ├── images/
│   │   └── icons/
│   │
│   ├── components/
│   │   ├── common/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Loader.jsx
│   │   │   └── ConfirmDialog.jsx
│   │   │
│   │   └── users/
│   │       ├── UserForm.jsx
│   │       ├── UserTable.jsx
│   │       ├── UserCard.jsx
│   │       └── UserStatusBadge.jsx
│   │
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   │
│   │   └── users/
│   │       ├── UserList.jsx
│   │       ├── CreateUser.jsx
│   │       ├── UserDetails.jsx
│   │       └── EditUser.jsx
│   │
│   ├── services/
│   │   ├── api.js
│   │   └── userService.js
│   │
│   ├── routes/
│   │   └── AppRoutes.jsx
│   │
│   ├── layouts/
│   │   └── MainLayout.jsx
│   │
│   ├── hooks/
│   │   └── useUsers.js
│   │
│   ├── utils/
│   │   └── constants.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── .env
├── package.json
└── vite.config.js
└── README.md
```

*Note: This is an illustrative structure based on the components and services discussed. Adjust it to match your actual folders and filenames.*

---

## 🔗 Frontend API Integration

The frontend communicates with the Spring Boot backend using Axios.

### API Base URL

The backend user APIs are configured under:

```javascript
export const USER_URI = "http://localhost:2416/userapi";
```

### User API Service

The application uses a centralized Axios service to manage backend communication.

**Implemented API operations:**

| Operation | HTTP Method | Endpoint |
|---|---|---|
| Check email availability | GET | `/get/check-email` |
| Register user | POST | `/register` |
| User login | POST | `/login` |
| Get all users | GET | `/get/all` |
| Get user by ID | GET | `/get/{userId}` |
| Get user by email | GET | `/get/email/{email}` |
| Get users by role | GET | `/get/role` |
| Get users by status | GET | `/get/status` |
| Update user | PUT | `/update/{userId}` |
| Delete user | DELETE | `/delete/{userId}` |

### Example: Axios API Integration

**Check Email Availability**

```javascript
export const checkEmailExist = (email) => {
  return axios.get(`${USER_URI}/get/check-email`, {
    params: {
      email: email
    }
  });
};
```

**Register User**

```javascript
export const register = (request) => {
  return axios.post(`${USER_URI}/register`, request);
};
```

**Get All Users**

```javascript
export const getAllUsers = () => {
  return axios.get(`${USER_URI}/get/all`);
};
```

**Update User**

```javascript
export const updateUser = (userId, request) => {
  return axios.put(`${USER_URI}/update/${userId}`, request);
};
```

**Delete User**

```javascript
export const deleteUser = (userId) => {
  return axios.delete(`${USER_URI}/delete/${userId}`);
};
```

---

## 🔄 Application Routing

The application uses React Router DOM for client-side navigation.

The routing architecture separates the main application layout from individual page components.

### Main Components

- **MainLayout:** Provides the common application layout using React Router's `Outlet`.
- **NavBar:** Provides navigation links for registration and login.
- **UserRegister:** Handles user registration.
- **UserLogin:** Handles user login.
- **Dashboard:** Provides the application dashboard after login.

### Routing Concepts Used

- `createBrowserRouter`
- `RouterProvider`
- `Outlet`
- `Link`
- Nested Routes

---

## 🔐 Authentication Management

The application uses React Context API to manage authentication-related application state.

**AuthContext responsibilities:**

- Maintain the current user information.
- Provide authentication state to different components.
- Allow components to access the logged-in user.
- Update the application UI based on authentication state.

The navigation and dashboard interface can respond to changes in the current user's authentication state.

---

## ▶️ How to Run the Application

### Prerequisites

- Node.js
- npm
- Visual Studio Code
- Spring Boot backend application
- MySQL Server

### Step 1: Clone the Repository

```bash
git clone https://github.com/Vardhan-vendi/Spring_boot_projects.git
```

### Step 2: Navigate to the Frontend Project

```bash
cd Spring_boot_projects/REACT/application_tracking_system
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Configure Backend URL

Update the API base URL in:

```text
src/utils/constants.js
```

Example:

```javascript
export const USER_URI = "http://localhost:2416/userapi";
```

Ensure the backend application is running before testing API operations.

### Step 5: Start the Development Server

```bash
npm run dev
```

The frontend application will be available at:

```text
http://localhost:5173
```

### Step 6: Build for Production

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

---

## 🔌 Backend Integration

This frontend is designed to communicate with the Spring Boot backend.

**Backend technologies:**
- Java
- Spring Boot
- Spring Web
- Spring Data JPA
- Hibernate
- MySQL

**Backend Repository:**

[Applicant Tracking System – Spring Boot Backend](https://github.com/Vardhan-vendi/Spring_boot_projects/tree/main/applicanttrackingsystem)

**Frontend Development Server:**

```text
http://localhost:5173
```

**Backend Development Server:**

```text
http://localhost:2416
```

Ensure that the backend CORS configuration allows requests from the frontend origin.

---

## 📚 Concepts Practiced

- React component-based architecture.
- JSX and JavaScript ES6+.
- Props and state management.
- `useState` and `useEffect`.
- React Context API.
- React Router and nested routing.
- Axios HTTP requests.
- REST API integration.
- Controlled form components.
- Form validation.
- Event handling.
- Conditional rendering.
- Dynamic user search.
- Frontend and backend communication.
- Error handling and API response management.

---

## 🔮 Future Enhancements

- Implement role-based dashboards.
- Add candidate management functionality.
- Add recruiter management functionality.
- Implement job posting and management interfaces.
- Integrate job application management.
- Add JWT-based authentication.
- Implement protected routes.
- Improve responsive UI design.
- Add pagination and sorting.
- Integrate resume upload functionality.
- Add real-time application status updates.

---

## 👨‍💻 Developer

**Vardhan Babu Vendi**

- GitHub: [Vardhan-vendi](https://github.com/Vardhan-vendi)
- LinkedIn: [Connect with me](https://www.linkedin.com/in/vardhan-babu-vendi/)

---

⭐ If you find this project useful, feel free to explore the repository!

