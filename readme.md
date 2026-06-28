# Multi-Tenant Feature Flag Management System

## Overview

The **Multi-Tenant Feature Flag Management System** is a full-stack web application that enables organizations to manage feature flags independently while maintaining strict tenant isolation.

The application supports three types of users:

- **Super Admin**
- **Organization Admin**
- **End User (API Consumer)**

Each organization has its own isolated feature flags, ensuring one organization cannot view or modify another organization's data.

---

# Features

## Super Admin

- Login using predefined credentials
- Create Organizations
- View Organizations

## Organization Admin

- Signup under an existing organization
- Login
- Create Feature Flags
- View Feature Flags
- Enable/Disable Feature Flags
- Delete Feature Flags

## End User API

- Check whether a feature is enabled for a specific organization

---

# Technology Stack

## Frontend

- React (Vite)
- Ant Design
- React Router DOM
- Axios
- Context API

## Backend

- Node.js
- Express.js
- PostgreSQL
- pg
- JWT Authentication
- bcrypt Password Hashing

---

# Project Architecture

```text
Frontend

React
│
├── Pages
├── Components
├── Context API
├── Axios
└── Protected Routes

                │

                ▼

Backend

Express
│
├── Routes
├── Controllers
├── Services
├── Queries
├── Middleware
├── Utils
└── PostgreSQL
```

---

# Folder Structure

## Backend

```text
backend
│
├── scripts
│
├── src
│   ├── config
│   ├── constants
│   ├── controllers
│   ├── middleware
│   ├── queries
│   ├── routes
│   ├── services
│   ├── utils
│   ├── app.js
│   └── server.js
│
├── .env
├── package.json
└── README.md
```

---

## Frontend

```text
frontend
│
├── src
│   ├── api
│   ├── assets
│   ├── components
│   ├── context
│   ├── layouts
│   ├── pages
│   ├── routes
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
└── README.md
```

---

# Database Schema

## organizations

| Column     | Type                |
| ---------- | ------------------- |
| id         | SERIAL PRIMARY KEY  |
| name       | VARCHAR(255) UNIQUE |
| created_at | TIMESTAMP           |

---

## users

| Column          | Type                                 |
| --------------- | ------------------------------------ |
| id              | SERIAL PRIMARY KEY                   |
| organization_id | INTEGER REFERENCES organizations(id) |
| name            | VARCHAR(255)                         |
| email           | VARCHAR(255) UNIQUE                  |
| password_hash   | TEXT                                 |
| role            | VARCHAR(30)                          |
| created_at      | TIMESTAMP                            |

---

## feature_flags

| Column          | Type                                 |
| --------------- | ------------------------------------ |
| id              | SERIAL PRIMARY KEY                   |
| organization_id | INTEGER REFERENCES organizations(id) |
| name            | VARCHAR(255)                         |
| enabled         | BOOLEAN                              |
| created_at      | TIMESTAMP                            |

---

# Authentication

Authentication is implemented using **JSON Web Tokens (JWT)**.

Passwords are securely stored using **bcrypt**.

The JWT contains:

```json
{
  "id": 1,
  "organizationId": 1,
  "role": "ORG_ADMIN"
}
```

The token is sent with every protected request using:

```
Authorization: Bearer <JWT_TOKEN>
```

---

# Authorization

Role-based authorization is implemented using middleware.

Roles:

- SUPER_ADMIN
- ORG_ADMIN

Only authorized users can access protected resources.

Examples:

- Super Admin → Organizations
- Organization Admin → Feature Flags

---

# Multi-Tenant Security

Every authenticated Organization Admin receives a JWT containing their organizationId.

Whenever a feature flag is modified, the backend verifies that:

```text
Feature.organization_id === JWT.organizationId
```

If they do not match, the API returns:

```
403 Forbidden
```

This ensures one organization cannot access another organization's feature flags.

---

# API Endpoints

## Authentication

### Super Admin Login

```
POST /auth/super-admin/login
```

### Organization Admin Signup

```
POST /auth/signup
```

### Organization Admin Login

```
POST /auth/login
```

---

## Organizations

### Create Organization

```
POST /organizations
```

Authorization:

```
SUPER_ADMIN
```

---

### Get Organizations

```
GET /organizations
```

Authorization:

```
SUPER_ADMIN
```

---

### Public Organizations

```
GET /organizations/public
```

Used during Organization Admin signup.

---

## Feature Flags

### Create Feature

```
POST /feature-flags
```

---

### Get Feature Flags

```
GET /feature-flags
```

---

### Toggle Feature

```
PATCH /feature-flags/:id/toggle
```

---

### Delete Feature

```
DELETE /feature-flags/:id
```

---

### Check Feature (End User)

```
GET /feature-flags/check/:featureName?organizationId=1
```

Returns:

```json
{
  "enabled": true
}
```

---

# Backend Setup

## Clone Repository

```bash
git clone <repository-url>
```

---

Navigate to backend

```bash
cd backend
```

Install dependencies

```bash
npm install
```

Create a `.env` file.

Example:

```env
PORT=5000

DB_HOST=localhost
DB_PORT=5432
DB_NAME=feature_flag_db
DB_USER=postgres
DB_PASSWORD=your_password

JWT_SECRET=your_secret

SUPER_ADMIN_EMAIL=admin@test.com
SUPER_ADMIN_PASSWORD_HASH=<bcrypt_hash>
```

---

Run backend

```bash
npm run dev
```

Server starts on:

```
http://localhost:5000
```

---

# Frontend Setup

Navigate to frontend

```bash
cd frontend
```

Install dependencies

```bash
npm install
```

Start application

```bash
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

# Environment Variables

Backend

```env
PORT

DB_HOST

DB_PORT

DB_NAME

DB_USER

DB_PASSWORD

JWT_SECRET

SUPER_ADMIN_EMAIL

SUPER_ADMIN_PASSWORD_HASH
```

---

# Request Flow

```text
Client

↓

Route

↓

Authentication Middleware

↓

Authorization Middleware

↓

Controller

↓

Service

↓

Query

↓

PostgreSQL

↓

Response
```

---

# Security Measures

- Password hashing using bcrypt
- JWT Authentication
- Role-based Authorization
- Tenant Isolation
- Parameterized SQL Queries
- Centralized Error Handling
- Protected API Routes

---

# Error Handling

A centralized error middleware handles all application errors.

Business errors return meaningful HTTP status codes:

| Status | Meaning               |
| ------ | --------------------- |
| 400    | Bad Request           |
| 401    | Unauthorized          |
| 403    | Forbidden             |
| 404    | Not Found             |
| 409    | Conflict              |
| 500    | Internal Server Error |

---

# Future Improvements

Possible enhancements include:

- Refresh Tokens
- Email Verification
- Password Reset
- Pagination
- Search & Filtering
- Audit Logs
- Feature Flag Scheduling
- Soft Delete
- Unit Testing
- Docker Support
- CI/CD Pipeline
- Swagger API Documentation
- Redis Caching
- Rate Limiting

---

# Learning Outcomes

This project demonstrates practical implementation of:

- REST API Design
- PostgreSQL Integration
- Layered Architecture
- Authentication
- Authorization
- JWT
- bcrypt
- Multi-Tenant Architecture
- Role-Based Access Control
- Error Handling
- React Context API
- Axios Interceptors
- Protected Routes
- CRUD Operations

---

# Author

**Umasankar R**

Built as part of a Full Stack Developer interview assignment using React, Node.js, Express.js, and PostgreSQL.
