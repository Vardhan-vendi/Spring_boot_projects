# ✅ Task Management System – Backend

## 📌 Project Overview

The **Task Management System** is a backend application developed using Java and Spring Boot to manage users and their tasks.

The application provides RESTful APIs for user registration, retrieving user information, creating tasks, retrieving task details, and viewing tasks assigned to specific users.

The system follows a layered architecture and uses Spring Data JPA for database operations and MySQL for persistent data storage.

The project is designed to demonstrate practical backend development concepts, including entity relationships, DTO implementation, request validation, exception handling, and REST API development.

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
| Jakarta Validation | Request validation |
| Maven | Dependency management |
| Postman | API testing |
| Git & GitHub | Version control |

---

## 🏗️ Project Architecture

The application follows a layered architecture to maintain separation of concerns.

```text
taskmanagementsystem/
│
├── src/main/java/com/vardhan/taskmanagementsystem/
│   │
│   ├── controller/
│   │   ├── UserController.java
│   │   └── TaskController.java
│   │
│   ├── service/
│   │   ├── UserService.java
│   │   ├── UserServiceImpl.java
│   │   ├── TaskService.java
│   │   └── TaskServiceImpl.java
│   │
│   ├── repository/
│   │   ├── UserRepository.java
│   │   └── TaskRepository.java
│   │
│   ├── model/
│   │   ├── user/
│   │   │   ├── User.java
│   │   │   ├── UserRequestDTO.java
│   │   │   └── UserResponseDTO.java
│   │   │
│   │   └── task/
│   │       ├── Task.java
│   │       ├── TaskRequestDTO.java
│   │       ├── TaskUpdateDTO.java
│   │       ├── TaskStatusUpdateDTO.java
│   │       └── TaskResponseDTO.java
│   │
│   └── exceptionhandlers/
│       ├── userhandlers/
│       └── taskhandlers/
│
├── src/main/resources/
│   └── application.properties
│
└── pom.xml
```

*Note: The structure is illustrative. Update it to match your actual package organization.*

---

## 🚀 Key Features

### 1. User Management

- Register new users.
- Retrieve all registered users.
- Retrieve user details using user ID.
- Retrieve user details using email.
- Validate user registration information.
- Prevent duplicate email registrations.

### 2. Task Management

- Create new tasks.
- Associate tasks with users.
- Retrieve all available tasks.
- Retrieve individual task details using task ID.
- Retrieve tasks assigned to a particular user.

### 3. User-Task Relationship

- Maintain relationships between users and tasks.
- Identify the user who created a task.
- Identify the user assigned to a task.
- Check user existence before task creation.
- Prevent inactive users from creating tasks.

### 4. Data Transfer Objects (DTOs)

- Separate API request and response structures from entity classes.
- Use request DTOs for incoming data.
- Use response DTOs to control the information returned by APIs.
- Apply validation rules to user registration requests.

### 5. Exception Handling

The application handles different business scenarios using custom exceptions.

| Exception | Purpose |
|---|---|
| `NoUserFoundException` | User does not exist |
| `EmailAlreadyExistsException` | Email is already registered |
| `NoTaskFoundException` | Task does not exist |
| `InactiveUserException` | User account is inactive |

---

## 🗄️ Database Design

The application is designed using two primary database tables.

### 1. User Table

Stores user-related information.

**Main attributes:**
- User ID
- Full Name
- Email
- Password
- User Role
- User Status
- Created At
- Updated At

### 2. Task Table

Stores task-related information.

**Main attributes:**
- Task ID
- Title
- Description
- Task Priority
- Task Status
- Due Date
- Created By
- Assigned To
- Created At
- Updated At

### Entity Relationship

The Task entity maintains relationships with the User entity.

- `createdBy` identifies the user who created the task.
- `assignedTo` identifies the user to whom the task is assigned.
- Both relationships reference the User entity.

```text
             USER
        ┌───────────────┐
        │ userId (PK)   │
        │ fullName      │
        │ email         │
        │ password      │
        │ userRole      │
        │ userStatus    │
        └───────┬───────┘
                │
          ┌─────┴─────┐
          │           │
       createdBy   assignedTo
          │           │
          └─────┬─────┘
                │
        ┌───────┴───────┐
        │     TASK      │
        ├───────────────┤
        │ taskId (PK)   │
        │ title         │
        │ description   │
        │ taskPriority  │
        │ taskStatus    │
        │ dueDate       │
        │ createdBy(FK) │
        │ assignedTo(FK)│
        └───────────────┘
```

---

## 🔗 REST API Documentation

### Base URL

```text
http://localhost:2416
```

### A. User Management APIs

#### 1. Register User

<badge color="success">POST</badge> `/user/register`

Registers a new user.

**Request Body:**

```json
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Success Response:** `201 CREATED`

Returns the registered user details.

**Error Response:**
- `409 CONFLICT` – Email already exists.

#### 2. Get All Users

<badge color="info">GET</badge> `/user/allUsers`

Retrieves all registered users.

**Example:**

```http
GET /user/allUsers
```

**Success Response:** `200 OK`

Returns a list of user details.

#### 3. Get User by ID

<badge color="info">GET</badge> `/user/user/{userId}`

Retrieves a user using their unique ID.

**Example:**

```http
GET /user/user/1
```

**Responses:**
- `200 OK` – User retrieved successfully.
- `404 NOT FOUND` – User does not exist.

#### 4. Get User by Email

<badge color="info">GET</badge> `/user/user`

Retrieves user details using an email address.

**Query Parameter:**

```text
email=john@example.com
```

**Example:**

```http
GET /user/user?email=john@example.com
```

**Responses:**
- `200 OK` – User retrieved successfully.
- `404 NOT FOUND` – User does not exist.

---

### B. Task Management APIs

#### 1. Create New Task

<badge color="success">POST</badge> `/tasks/newtask`

Creates a new task and associates it with the user who created it.

**Query Parameter:**

```text
createdBy=1
```

**Request Body:**

```json
{
  "title": "Complete Spring Boot Project",
  "description": "Implement task management REST APIs",
  "taskPriority": "HIGH",
  "dueDate": "2026-12-30",
  "assignedTo": 2
}
```

**Example:**

```http
POST /tasks/newtask?createdBy=1
```

**Success Response:** `201 CREATED`

Returns the newly created task details.

**Error Responses:**
- `404 NOT FOUND` – User does not exist.
- `409 CONFLICT` – User account is inactive.
- `500 INTERNAL SERVER ERROR` – Unexpected server error.

#### 2. Get All Tasks

<badge color="info">GET</badge> `/tasks/alltasks`

Retrieves all available tasks.

**Example:**

```http
GET /tasks/alltasks
```

**Success Response:** `200 OK`

Returns a list of task details.

#### 3. Get Task by ID

<badge color="info">GET</badge> `/tasks/{taskId}`

Retrieves an individual task using its ID.

**Example:**

```http
GET /tasks/1
```

**Responses:**
- `200 OK` – Task retrieved successfully.
- `404 NOT FOUND` – Task does not exist.

#### 4. Get Tasks Assigned to a User

<badge color="info">GET</badge> `/tasks/assigned/{userId}`

Retrieves tasks assigned to a particular user.

**Example:**

```http
GET /tasks/assigned/2
```

**Responses:**
- `200 OK` – Assigned tasks retrieved successfully.
- `404 NOT FOUND` – User does not exist.

---

## 📋 API Summary

| Module | Method | Endpoint |
|---|---|---|
| User | POST | `/user/register` |
| User | GET | `/user/allUsers` |
| User | GET | `/user/user/{userId}` |
| User | GET | `/user/user?email={email}` |
| Task | POST | `/tasks/newtask?createdBy={userId}` |
| Task | GET | `/tasks/alltasks` |
| Task | GET | `/tasks/{taskId}` |
| Task | GET | `/tasks/assigned/{userId}` |

---

## 📡 HTTP Status Codes

| Status Code | Description |
|---|---|
| 200 OK | Request completed successfully |
| 201 Created | Resource created successfully |
| 404 Not Found | Requested user or task does not exist |
| 409 Conflict | Duplicate email or inactive user |
| 500 Internal Server Error | Unexpected server-side error |

---

## 🗄️ Database Configuration

The application uses MySQL as its relational database.

Configure the database connection in `application.properties`.

```properties
spring.application.name=taskmanagementsystem

server.port=2416

spring.datasource.url=jdbc:mysql://localhost:3306/task_management
spring.datasource.username=YOUR_DB_USERNAME
spring.datasource.password=YOUR_DB_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
```

Ensure that MySQL is running and the database is available before starting the application.

---

## ▶️ How to Run the Application

### Prerequisites

- Java JDK
- Maven
- MySQL Server
- IntelliJ IDEA or another Java IDE
- Postman

### Step 1: Clone the Repository

```bash
git clone https://github.com/Vardhan-vendi/Spring_boot_projects.git
```

### Step 2: Navigate to the Project

```bash
cd Spring_boot_projects/taskmanagementsystem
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

## 📚 Concepts Practiced

- Spring Boot REST API development.
- Layered architecture.
- Dependency Injection.
- Spring Data JPA.
- Entity relationships using `@ManyToOne`.
- DTO pattern.
- Jakarta Bean Validation.
- Custom exception handling.
- HTTP status code management.
- Request parameters and path variables.
- MySQL database integration.
- Enum-based task priority and status management.
- User and task relationship management.

---

## 🔮 Future Enhancements

- Update task details.
- Update task status.
- Delete tasks.
- Retrieve tasks created by a specific user.
- Filter tasks by priority and status.
- Implement pagination and sorting.
- Add user authentication and authorization.
- Integrate Spring Security and JWT.
- Implement BCrypt password encryption.
- Add centralized exception handling.
- Integrate email notifications.

---

## 👨‍💻 Developer

**Vardhan Babu Vendi**

- GitHub: [Vardhan-vendi](https://github.com/Vardhan-vendi)
- LinkedIn: [Connect with me](https://www.linkedin.com/in/vardhan-babu-vendi/)

---

⭐ If you find this project useful, feel free to explore the repository!