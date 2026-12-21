# 🏦 Bank Account Management System – Backend

## 📌 Project Overview

The **Bank Account Management System** is a backend application developed using Java and Spring Boot to manage customer bank accounts and perform essential banking operations.

The application provides RESTful APIs to create bank accounts, retrieve account details, update account information, delete accounts, deposit money, and withdraw money.

It uses Spring Data JPA for database operations and MySQL for persistent data storage.

The main objective of this project is to implement backend development concepts, REST API operations, database integration, and business logic using Spring Boot.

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
| BigDecimal | Financial calculations |
| Postman | API testing |
| Git & GitHub | Version control |

---

## 🏗️ Project Architecture

The application follows a layered architecture to separate business logic, database operations, and API handling.

```text
bankaccountmanagementsystem/
│
├── src/main/java/com/vardhan/bankaccountmanagementsystem/
│   │
│   ├── controller/
│   │   └── BankingAccountController.java
│   │
│   ├── service/
│   │   ├── BankingServices.java
│   │   └── BankingServicesImpl.java
│   │
│   ├── repository/
│   │   └── BankAccountRepository.java
│   │
│   ├── model/
│   │   └── Account.java
│   │
│   └── BankAccountManagementSystemApplication.java
│
├── src/main/resources/
│   └── application.properties
│
└── pom.xml
```

*Note: Adjust the package and class names if your actual project structure differs.*

---

## 🚀 Key Features

### 1. Bank Account Creation
- Create new bank accounts.
- Store customer and account information.
- Persist account details in MySQL.

### 2. Account Retrieval
- Retrieve all registered bank accounts.
- Retrieve an account using its unique account ID.
- Retrieve an account using its account number.

### 3. Account Management
- Update existing account information.
- Delete bank accounts using their account ID.

### 4. Deposit Operations
- Deposit money into an existing bank account.
- Update the account balance after a successful deposit.

### 5. Withdrawal Operations
- Withdraw money from an existing bank account.
- Update the account balance after a successful withdrawal.

### 6. Financial Data Handling
- Uses Java's `BigDecimal` for monetary calculations to avoid floating-point precision issues.

---

## 🔗 REST API Documentation

**Base URL:**

```text
http://localhost:2419/banking
```

### 1. Create Bank Account

<badge color="success">POST</badge> `/createbankaccount`

Creates a new bank account.

**Request Body:**

```json
{
  "accountNumber": "1000000001",
  "accountHolderName": "John Doe",
  "accountType": "SAVINGS",
  "currentBalance": 5000.00,
  "email": "john@example.com",
  "phoneNumber": "9876543210",
  "status": "ACTIVE"
}
```

**Success Response:** `200 OK`

Returns the newly created account details.

### 2. Get All Bank Accounts

<badge color="info">GET</badge> `/getaccounts`

Retrieves all registered bank accounts.

**Example:**

```http
GET /banking/getaccounts
```

**Success Response:** `200 OK`

Returns a list of account objects.

### 3. Get Account by ID

<badge color="info">GET</badge> `/getaccountid/{accountId}`

Retrieves an account using its database ID.

**Example:**

```http
GET /banking/getaccountid/1
```

**Success Response:** `200 OK`

Returns the matching account details.

### 4. Get Account by Account Number

<badge color="info">GET</badge> `/getaccount/{accountNumber}`

Retrieves an account using its account number.

**Example:**

```http
GET /banking/getaccount/1000000001
```

**Success Response:** `200 OK`

Returns the matching account details.

### 5. Update Bank Account

<badge color="warning">PUT</badge> `/updateaccount/{accountId}`

Updates an existing bank account.

**Example:**

```http
PUT /banking/updateaccount/1
```

**Request Body:**

```json
{
  "accountNumber": "1000000001",
  "accountHolderName": "John Smith",
  "accountType": "SAVINGS",
  "currentBalance": 5000.00,
  "email": "johnsmith@example.com",
  "phoneNumber": "9876543210",
  "status": "ACTIVE"
}
```

**Success Response:** `200 OK`

Returns the updated account details.

### 6. Delete Bank Account

<badge color="danger">DELETE</badge> `/deleteaccount/{accountId}`

Deletes an existing bank account using its ID.

**Example:**

```http
DELETE /banking/deleteaccount/1
```

**Success Response:** `200 OK`

```text
1 deleted successfully..!
```

### 7. Deposit Amount

<badge color="warning">PUT</badge> `/account/deposit/{accountNumber}`

Deposits an amount into an existing bank account.

**Example:**

```http
PUT /banking/account/deposit/1000000001
```

**Request Body:**

```json
5000.00
```

**Headers:**

```http
Content-Type: application/json
```

**Success Response:**

```text
Amount 5000.00 deposited Successfully
```

### 8. Withdraw Amount

<badge color="warning">PUT</badge> `/account/withdraw/{accountNumber}`

Withdraws an amount from an existing bank account.

**Example:**

```http
PUT /banking/account/withdraw/1000000001
```

**Request Body:**

```json
2000.00
```

**Headers:**

```http
Content-Type: application/json
```

**Success Response:**

```text
Amount 2000.00 withdrawn Successfully
```

---

## 📋 API Summary

| Operation | HTTP Method | Endpoint |
|---|---|---|
| Create account | POST | `/createbankaccount` |
| Get all accounts | GET | `/getaccounts` |
| Get account by ID | GET | `/getaccountid/{accountId}` |
| Get account by number | GET | `/getaccount/{accountNumber}` |
| Update account | PUT | `/updateaccount/{accountId}` |
| Delete account | DELETE | `/deleteaccount/{accountId}` |
| Deposit amount | PUT | `/account/deposit/{accountNumber}` |
| Withdraw amount | PUT | `/account/withdraw/{accountNumber}` |

---

## 🗄️ Database Configuration

This application uses MySQL as its relational database.

Configure your database connection in `application.properties`.

```properties
spring.application.name=bankaccountmanagementsystem

server.port=2419

spring.datasource.url=jdbc:mysql://localhost:3306/spring_projects
spring.datasource.username=YOUR_DB_USERNAME
spring.datasource.password=YOUR_DB_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
```

Make sure MySQL is running and the database is available before starting the application.

---

## ▶️ How to Run the Application

### Prerequisites

- Java JDK
- Maven
- MySQL Server
- IntelliJ IDEA or another Java IDE
- Postman (for API testing)

### Step 1: Clone the Repository

```bash
git clone https://github.com/Vardhan-vendi/Spring_boot_projects.git
```

### Step 2: Navigate to the Project

```bash
cd Spring_boot_projects/bankaccountmanagementsystem
```

### Step 3: Configure the Database

Update the MySQL username and password in `application.properties`.

### Step 4: Build the Application

```bash
mvn clean install
```

### Step 5: Run the Application

```bash
mvn spring-boot:run
```

The application will start at:

```text
http://localhost:2419
```

---

## 📚 Concepts Practiced

- Spring Boot application development.
- RESTful API design and implementation.
- HTTP methods: GET, POST, PUT, DELETE.
- Dependency Injection using `@Autowired`.
- Layered architecture: Controller, Service, Repository.
- Spring Data JPA repository operations.
- Entity mapping and database integration.
- CRUD operations.
- Exception handling.
- Financial calculations using `BigDecimal`.
- Request body and path variable handling.
- MySQL database connectivity.

---

## 🔮 Future Enhancements

- Implement transaction history.
- Add customer authentication and authorization.
- Integrate Spring Security and JWT.
- Implement BCrypt password encryption.
- Add fund transfer functionality.
- Introduce transaction reference IDs.
- Add centralized exception handling.
- Implement request validation.
- Add pagination and sorting for account retrieval.
- Improve API responses with appropriate HTTP status codes.

---

## 👨‍💻 Developer

**Vardhan Babu Vendi**

- GitHub: [Vardhan-vendi](https://github.com/Vardhan-vendi)
- LinkedIn: [Connect with me](https://www.linkedin.com/in/vardhan-babu-vendi/)

---

⭐ If you find this project useful, feel free to explore the repository!