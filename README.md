# DineOps API

Production-grade Restaurant Management Backend System built with Node.js, Express.js, TypeScript, PostgreSQL, Prisma ORM, JWT Authentication, Docker, Swagger, and Jest Testing.

---

# Overview

DineOps API is a scalable backend system designed to manage restaurant operations efficiently.

The system handles:

- Authentication & Authorization
- Menu Management
- Orders Processing
- Reservations
- Tables Management
- Inventory Tracking
- Transaction Handling
- API Documentation
- Automated Testing

Built using enterprise-grade backend architecture and production-ready practices.

---

# Tech Stack

## Backend
- Node.js
- Express.js
- TypeScript

## Database
- PostgreSQL

## ORM
- Prisma ORM

## Authentication
- JWT Authentication
- bcrypt Password Hashing

## Validation
- Zod

## Logging
- Winston

## Documentation
- Swagger (OpenAPI)

## Testing
- Jest
- Supertest

## DevOps
- Docker
- Docker Compose

---

# Features

## Authentication & Authorization
- Admin Login
- Staff Login
- JWT Authentication
- Role-Based Access Control (RBAC)
- Protected Routes

---

## Menu Management
- Create Menu Items
- Update Menu Items
- Delete Menu Items
- Category Support
- Availability Status

---

## Orders System
- Create Orders
- Order Status Workflow
- Total Price Calculation
- Transactional Order Processing
- Order History

---

## Reservations System
- Reserve Tables
- Check Table Availability
- Prevent Double Booking
- Cancel Reservations
- Guest Capacity Validation

---

## Inventory Management
- Inventory CRUD
- Automatic Stock Deduction
- Low Stock Alerts
- Inventory Linking with Menu Items

---

## Production Features
- Prisma Transactions
- Error Handling Middleware
- Logging System
- Validation Layer
- Dockerized Infrastructure
- Swagger API Documentation
- Integration Testing

---

# Project Structure

```bash
src/
├── controllers/
├── services/
├── routes/
├── validations/
├── middlewares/
├── config/
├── utils/
├── prisma/
├── docs/
├── types/
├── app.ts
└── server.ts
```

---

# Database Models

- User
- Table
- MenuItem
- Order
- OrderItem
- Reservation
- Inventory

---

# API Documentation

Swagger documentation available at:

```bash
http://localhost:5000/api-docs
```

---

# Installation

## 1) Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/dineops-api.git
```

---

## 2) Navigate to Project

```bash
cd dineops-api
```

---

## 3) Install Dependencies

```bash
npm install
```

---

# Environment Variables

Create `.env` file:

```env
PORT=5000

DATABASE_URL=postgresql://postgres:postgres@localhost:5432/dineops?schema=public

JWT_SECRET=supersecretkey
```

---

# Running with Docker

## Start Services

```bash
docker-compose up --build
```

---

## Stop Services

```bash
docker-compose down
```

---

# Prisma Setup

## Generate Prisma Client

```bash
npx prisma generate
```

---

## Run Migrations

```bash
npx prisma migrate dev
```

---

## Open Prisma Studio

```bash
npx prisma studio
```

---

# Run Application

## Development

```bash
npm run dev
```

---

## Production

```bash
npm run build
npm start
```

---

# API Endpoints

## Authentication

| Method | Endpoint |
|---|---|
| POST | /api/auth/register |
| POST | /api/auth/login |

---

## Users

| Method | Endpoint |
|---|---|
| GET | /api/users/me |
| GET | /api/users/admin |

---

## Menu

| Method | Endpoint |
|---|---|
| GET | /api/menu |
| GET | /api/menu/:id |
| POST | /api/menu |
| PATCH | /api/menu/:id |
| DELETE | /api/menu/:id |

---

## Tables

| Method | Endpoint |
|---|---|
| GET | /api/tables |
| POST | /api/tables |
| PATCH | /api/tables/:id |
| DELETE | /api/tables/:id |

---

## Reservations

| Method | Endpoint |
|---|---|
| GET | /api/reservations |
| POST | /api/reservations |
| PATCH | /api/reservations/:id/cancel |

---

## Orders

| Method | Endpoint |
|---|---|
| GET | /api/orders |
| POST | /api/orders |
| PATCH | /api/orders/:id/status |

---

## Inventory

| Method | Endpoint |
|---|---|
| GET | /api/inventory |
| GET | /api/inventory/low-stock |
| POST | /api/inventory |
| PATCH | /api/inventory/:id |
| DELETE | /api/inventory/:id |

---

# Authentication

Protected routes require JWT token:

```http
Authorization: Bearer YOUR_TOKEN
```

---

# Testing

## Run Tests

```bash
npm test
```

---

## Testing Stack

- Jest
- Supertest

Includes:
- Authentication Testing
- Protected Routes Testing
- API Integration Testing
- Validation Testing

---

# Logging

Application logs are stored in:

```bash
logs/
├── error.log
└── combined.log
```

---

# Docker Services

- Node.js API Container
- PostgreSQL Container

---

# Production Engineering Concepts Applied

- Clean Architecture
- Service Layer Pattern
- RBAC Authorization
- Database Transactions
- Validation Middleware
- Error Handling Middleware
- Logging & Monitoring
- API Documentation
- Automated Testing
- Dockerized Deployment

---

# Future Improvements

- Redis Caching
- Refresh Tokens
- Email Notifications
- Rate Limiting
- CI/CD Pipelines
- AWS Deployment
- Kubernetes
- WebSocket Notifications
- Multi-branch Restaurant Support

---

# Author

Developed by Samy

---
