# 📦 Smart Shipment – Logistics Tracking System (Backend)

## 📌 Project Overview

**Smart Shipment – Logistics Tracking System** is a backend application developed using Java and Spring Boot to manage shipment-related operations.

The application provides RESTful APIs to handle shipment creation and is designed to integrate with a React frontend for managing shipment information.

The project focuses on backend development, REST API implementation, database integration, and frontend-backend communication.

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
| React.js | Frontend development |
| Axios | Frontend API communication |
| Postman | API testing |
| Git & GitHub | Version control |

---

## 🏗️ Project Architecture

The application follows a layered architecture to separate API handling, business logic, and database operations.

```text
smartshipment_logisticstrackingsystem/
│
├── src/main/java/com/vardhan/smartshipment_logisticstrackingsystem/
│   │
│   ├── controller/
│   │   └── ShipmentController.java
│   │
│   ├── service/
│   │   ├── ShipmentService.java
│   │   └── ShipmentServiceImpl.java
│   │
│   ├── repository/
│   │   └── ShipmentRepository.java
│   │
│   ├── model/
│   │   └── Shipment.java
│   │
│   └── SmartShipmentLogisticsTrackingSystemApplication.java
│
├── src/main/resources/
│   └── application.properties
│
└── pom.xml
```

*Note: Update the structure as needed to match your actual packages and classes.*

---

## 🚀 Key Features

### 1. Shipment Creation
- Create new shipment records.
- Accept shipment information through REST API requests.
- Process shipment creation through the service layer.
- Return the created shipment information.

### 2. Frontend Integration
- Supports communication with a React frontend.
- Configured Cross-Origin Resource Sharing (CORS).
- Allows frontend requests from the Vite development server.

### 3. Database Integration
- Uses Spring Data JPA for persistence.
- Uses MySQL as the relational database.

---

## 🔗 REST API Documentation

**Base URL:**

```text
http://localhost:7788/shipment
```

### Create Shipment

<badge color="success">POST</badge> `/create`

Creates a new shipment.

**Endpoint:**

```http
POST http://localhost:7788/shipment/create
```

**Headers:**

```http
Content-Type: application/json
```

**Request Body:**

The following is an illustrative example. Adjust the JSON properties according to your actual `Shipment` entity.

```json
{
  "senderName": "John Doe",
  "receiverName": "David Smith",
  "sourceAddress": "Hyderabad",
  "destinationAddress": "Bangalore",
  "shipmentStatus": "PENDING"
}
```

**Success Response:** `200 OK`

Returns the created shipment object.

---

## 📋 API Summary

| Operation | HTTP Method | Endpoint |
|---|---|---|
| Create Shipment | POST | `/shipment/create` |

---

## 🗄️ Database Configuration

The application uses MySQL for storing shipment information.

Configure your database connection in `application.properties`.

```properties
spring.application.name=smartshipment_logisticstrackingsystem

server.port=7788

spring.datasource.url=jdbc:mysql://localhost:3306/spring_projects
spring.datasource.username=YOUR_DB_USERNAME
spring.datasource.password=YOUR_DB_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
```

Ensure that MySQL is running and the database exists before starting the application.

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

### Step 2: Navigate to the Backend Project

```bash
cd Spring_boot_projects/smartshipment_logisticstrackingsystem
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
http://localhost:7788
```

---

## ⚛️ Frontend Integration

The backend is configured to accept cross-origin requests from the React + Vite frontend.

**Allowed frontend origin:**

```text
http://localhost:5173
```

The frontend can communicate with the backend using Axios.

Example API URL:

```javascript
const SHIPMENT_API = "http://localhost:7788/shipment";
```

---

## 📚 Concepts Practiced

- Spring Boot application development.
- RESTful API development.
- Controller and Service layer separation.
- Dependency Injection using `@Autowired`.
- Spring Data JPA integration.
- MySQL database connectivity.
- HTTP POST request handling.
- Request body mapping using `@RequestBody`.
- CORS configuration.
- Frontend and backend integration.

---

## 🔮 Future Enhancements

- Retrieve all shipment records.
- Retrieve shipment details by ID.
- Update shipment information.
- Delete shipment records.
- Implement shipment tracking.
- Add shipment status management.
- Introduce shipment tracking history.
- Integrate real-time shipment updates.
- Add authentication and authorization.
- Implement centralized exception handling.

---

## 👨‍💻 Developer

**Vardhan Babu Vendi**

- GitHub: [Vardhan-vendi](https://github.com/Vardhan-vendi)
- LinkedIn: [Connect with me](https://www.linkedin.com/in/vardhan-babu-vendi/)

---

⭐ If you find this project useful, feel free to explore the repository!