# Applicant Tracking System – Backend

## 📌 Project Overview

The **Applicant Tracking System (ATS)** is a backend application developed using Java and Spring Boot to manage user information and support recruitment-related operations.

The application provides RESTful APIs for user registration, login, retrieving user details, checking email availability, updating user information, managing account status, and deleting users.

This backend is designed to integrate with a React frontend and uses MySQL for persistent data storage.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Java | Backend programming language |
| Spring Boot | Backend application development |
| Spring Web | REST API development |
| Spring Data JPA | Database interaction |
| Hibernate | ORM implementation |
| MySQL | Relational database |
| Maven | Dependency management |
| Jakarta Validation | Request validation |
| Postman | API testing |
| Git & GitHub | Version control |

---

## ⚙️ Project Architecture

The application follows a layered architecture to maintain separation of responsibilities.

```text
src/main/java/com/vardhan/applicanttrackingsystem/
│
├── controller/
│   └── UserController.java
│
├── service/
│   ├── UserService.java
│   └── UserServiceImpl.java
│
├── repository/
│   └── UserRepository.java
│
├── model/
│   ├── User.java
│   ├── AccountStatus.java
│   └── dto/
│       ├── UserRequest.java
│       ├── UserResponse.java
│       └── UserLogin.java
│
├── exception/
│   ├── UserNotFoundException.java
│   └── InValidPasswordException.java
│
└── ApplicantTrackingSystemApplication.java
```

*Note: The structure illustrates the main architectural components. Adjust the package names according to the actual project.*

---

## 🚀 Implemented Features

### 1. User Registration
- Register new users.
- Accept user information through request DTOs.
- Return registered user details.

### 2. Email Availability
- Check whether an email address already exists.
- Return a Boolean response.

### 3. User Management
- Retrieve users by ID.
- Retrieve users by email.
- Retrieve all users.
- Filter users based on role.
- Filter users based on account status.

### 4. User Updates
- Update user information.
- Update account status.

### 5. User Deletion
- Delete users using their unique user ID.
- Handle user-not-found scenarios.

### 6. User Authentication
- Provide a login endpoint.
- Handle invalid credentials.
- Return appropriate HTTP status codes for authentication errors.

---

## 🔗 REST API Documentation

**Base URL:**

```text
http://localhost:2416/userapi
```

### 1. User Registration

**Endpoint:** `POST /register`

Registers a new user.

**Request Body:**

```json
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Success Response:** `200 OK`

Returns the registered user's details.

### 2. Check Email Availability

**Endpoint:** `GET /get/check-email`

Checks whether an email address exists.

**Query Parameter:**

```text
email=john@example.com
```

**Example:**

```http
GET /userapi/get/check-email?email=john@example.com
```

**Success Response:** `200 OK`

```json
true
```

### 3. Get User by ID

**Endpoint:** `GET /get/{userId}`

Retrieves user details using the user ID.

**Example:**

```http
GET /userapi/get/1
```

**Responses:**
- `200 OK` – User retrieved successfully.
- `404 NOT FOUND` – User does not exist.

### 4. Get User by Email

**Endpoint:** `GET /get/email/{email}`

Retrieves user details using the email address.

**Example:**

```http
GET /userapi/get/email/john@example.com
```

**Responses:**
- `200 OK` – User retrieved successfully.
- `404 NOT FOUND` – User does not exist.

### 5. Get All Users

**Endpoint:** `GET /get/all`

Retrieves all registered users.

**Example:**

```http
GET /userapi/get/all
```

**Success Response:** `200 OK`

Returns a list of user details.

### 6. Get Users by Role

**Endpoint:** `GET /get/role`

Retrieves users based on their assigned role.

**Query Parameter:**

```text
role=RECRUITER
```

**Example:**

```http
GET /userapi/get/role?role=RECRUITER
```

**Success Response:** `200 OK`

Returns a list of matching users.

### 7. Get Users by Account Status

**Endpoint:** `GET /get/status`

Retrieves users based on their account status.

**Query Parameter:**

```text
status=ACTIVE
```

**Example:**

```http
GET /userapi/get/status?status=ACTIVE
```

**Success Response:** `200 OK`

Returns a list of matching users.

### 8. Update User Information

**Endpoint:** `PUT /update/{userId}`

Updates the information of an existing user.

**Example:**

```http
PUT /userapi/update/1
```

**Request Body:**

```json
{
  "fullName": "John Smith",
  "email": "johnsmith@example.com",
  "password": "newpassword123"
}
```

**Responses:**
- `200 OK` – User updated successfully.
- `404 NOT FOUND` – User does not exist.

### 9. Update Account Status

**Endpoint:** `PUT /update/{userId}/status`

Updates the account status of a user.

**Example:**

```http
PUT /userapi/update/1/status
```

**Request Body:**

```json
"ACTIVE"
```

**Success Response:** `200 OK`

Returns the updated user details.

### 10. Delete User

**Endpoint:** `DELETE /delete/{userId}`

Deletes an existing user using the user ID.

**Example:**

```http
DELETE /userapi/delete/1
```

**Responses:**
- `200 OK` – User deleted successfully.
- `404 NOT FOUND` – User does not exist.
- `500 INTERNAL SERVER ERROR` – Unable to delete user.

### 11. User Login

**Endpoint:** `POST /login`

Authenticates a user using login credentials.

**Request Body:**

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Responses:**
- `200 OK` – Login successful.
- `404 NOT FOUND` – User does not exist.
- `401 UNAUTHORIZED` – Invalid password.

---

## 📡 HTTP Status Codes

| Status Code | Description |
|---|---|
| 200 OK | Request completed successfully |
| 401 Unauthorized | Invalid password |
| 404 Not Found | Requested user does not exist |
| 500 Internal Server Error | Server-side operation failed |

---

## 🗄️ Database Configuration

The application uses MySQL as its relational database.

Update the `application.properties` file with your database configuration.

```properties
spring.application.name=applicanttrackingsystem

server.port=2416

spring.datasource.url=jdbc:mysql://localhost:3306/application_tracking
spring.datasource.username=YOUR_DB_USERNAME
spring.datasource.password=YOUR_DB_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
```

Make sure MySQL is running and the database exists before starting the application.

---

## ▶️ How to Run the Application

### Prerequisites

- Java JDK
- Maven
- MySQL Server
- IntelliJ IDEA or another Java IDE
- Postman (optional, for API testing)

### Step 1: Clone the Repository

```bash
git clone https://github.com/Vardhan-vendi/Spring_boot_projects.git
```

### Step 2: Navigate to the Backend Project

```bash
cd Spring_boot_projects/applicanttrackingsystem
```

### Step 3: Configure MySQL

Update the database credentials in `application.properties`.

### Step 4: Build the Application

```bash
mvn clean install
```

### Step 5: Run the Application

```bash
mvn spring-boot:run
```

The backend application will start at:

```text
http://localhost:2416
```

---

## 🔌 Frontend Integration

This backend is designed to communicate with a React frontend developed using Vite.

The controller currently allows cross-origin requests from:

```text
http://localhost:5173
```

Frontend API communication can be implemented using Axios.

---

## 📌 Future Enhancements

- Implement Spring Security.
- Integrate BCrypt password encryption.
- Implement JWT-based authentication and authorization.
- Add role-based access control.
- Develop candidate and recruiter management APIs.
- Implement job posting and application management.
- Add resume upload and document management.
- Integrate email notifications.

---

## 👨‍💻 Developer

**Vardhan Babu Vendi**

GitHub: https://github.com/Vardhan-vendi

LinkedIn: https://www.linkedin.com/in/vardhan-babu-vendi/

---

⭐ If you find this project useful, feel free to explore the repository and follow its development!