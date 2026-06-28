# DriveIQ — Intelligent Car Commerce Platform

A full-stack web application for car sales, VIP number management, and car care services. Built with a Next.js frontend and a Spring Boot microservices backend, with AI integration coming soon.

---

## Overview

DriveIQ is a modern automotive commerce platform that simplifies buying cars, acquiring premium VIP numbers, and booking car care services — all in one place. The backend provides a secure, role-based REST API while the frontend delivers a fast, responsive user experience.

---

## Project Structure

```
driveiq/
├── frontend/          # Next.js 14 (TypeScript)
└── backend/           # Spring Boot 3.2 REST API
```

---

## Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| Next.js 14 | React framework with App Router |
| TypeScript | Type-safe development |
| Geist Font | Modern UI typography |
| LocalStorage | JWT token management |

### Backend
| Technology | Purpose |
|---|---|
| Java 17 | Core language |
| Spring Boot 3.2 | REST API framework |
| Spring Security | Authentication & authorization |
| Spring Data JPA | Database ORM |
| MySQL 8.0 | Relational database |
| JWT | Stateless authentication |
| BCrypt | Password encryption |
| Maven | Build tool |

---

## Features

**User Features**
- JWT-based signup and login
- Browse and search available cars
- View and purchase VIP numbers
- Place and track orders
- Multiple payment methods — Cash, UPI, Card, Net Banking

**Admin Features**
- Full CRUD on cars and VIP numbers
- Order status management
- Payment tracking and verification
- Role-based access control

---

## Getting Started

### Prerequisites

- Java 17 or higher
- Node.js 18 or higher
- Maven 3.6+
- MySQL 8.0+

---

### Backend Setup

**1. Create the database**
```sql
CREATE DATABASE driveiq;
```

**2. Configure application properties**

Update `backend/src/main/resources/application.properties`:
```properties
# Server
server.port=8080

# Database
spring.datasource.url=jdbc:mysql://localhost:3306/driveiq
spring.datasource.username=your_username
spring.datasource.password=your_password

# JWT
jwt.secret=your-secret-key-here
jwt.expiration=86400000

# CORS
cors.allowed.origins=http://localhost:3000
```

**3. Build and run**
```bash
cd backend
mvn clean install
mvn spring-boot:run
```

Backend will start on `http://localhost:8080`

---

### Frontend Setup

**1. Install dependencies**
```bash
cd frontend
npm install
```

**2. Run development server**
```bash
npm run dev
```

Frontend will start on `http://localhost:3000`

---

## API Reference

### Authentication

**Signup**
```
POST /api/auth/signup
```
```json
{
  "username": "sunny",
  "password": "password123",
  "email": "sunny@example.com",
  "fullName": "Sunny Sharma",
  "phone": "9310032664",
  "address": "Noida, UP"
}
```

**Login**
```
POST /api/auth/login
```
```json
{
  "username": "sunny",
  "password": "password123"
}
```
```json
{
  "token": "jwt_token_here",
  "message": "Login successful"
}
```

---

### Cars

| Method | Endpoint | Access |
|---|---|---|
| GET | /api/cars | Public |
| GET | /api/cars/available | Public |
| GET | /api/cars/{id} | Public |
| GET | /api/cars/search?keyword= | Public |
| POST | /api/cars | Admin |
| PUT | /api/cars/{id} | Admin |
| DELETE | /api/cars/{id} | Admin |

**Create Car (Admin)**
```json
{
  "brand": "Maruti",
  "model": "Swift",
  "year": 2024,
  "fuelType": "PETROL",
  "transmission": "MANUAL",
  "condition": "NEW",
  "price": 600000,
  "color": "Red",
  "available": true
}
```

---

### VIP Numbers

| Method | Endpoint | Access |
|---|---|---|
| GET | /api/vip-numbers | Public |
| GET | /api/vip-numbers/available | Public |
| GET | /api/vip-numbers/series/{series} | Public |
| POST | /api/vip-numbers | Admin |
| PUT | /api/vip-numbers/{id} | Admin |
| DELETE | /api/vip-numbers/{id} | Admin |

---

### Orders

| Method | Endpoint | Access |
|---|---|---|
| GET | /api/orders | Admin |
| GET | /api/orders/user | User |
| POST | /api/orders | User |
| PUT | /api/orders/{id}/status | Admin |

**Create Order**
```json
{
  "orderType": "CAR",
  "carId": 1,
  "totalAmount": 600000,
  "shippingAddress": "Noida, UP",
  "notes": "Optional notes"
}
```

---

### Payments

| Method | Endpoint | Access |
|---|---|---|
| GET | /api/payments | Admin |
| GET | /api/payments/order/{orderId} | User |
| POST | /api/payments | User |
| PUT | /api/payments/{id}/complete | User |

**Create Payment**
```json
{
  "orderId": 1,
  "amount": 600000,
  "paymentMethod": "UPI",
  "paymentDetails": "UPI transaction details"
}
```

---

## Database Schema

```
users
├── id, username, password, email
├── full_name, phone, address
├── role (USER / ADMIN)
└── created_at, updated_at

cars
├── id, brand, model, variant, year
├── fuel_type, transmission, condition
├── price, color, description
├── available, registration_number
└── created_at, updated_at

vip_numbers
├── id, number, series (GOLD / SILVER / BRONZE)
├── price, description, available, category
└── created_at, updated_at

orders
├── id, user_id, order_type
├── car_id, vip_number_id, service_name
├── total_amount, status, notes
├── shipping_address
└── created_at, updated_at

payments
├── id, order_id, amount
├── payment_method (CASH / UPI / CARD / NET_BANKING)
├── status (PENDING / SUCCESS / FAILED / REFUNDED)
├── transaction_id, payment_details
└── created_at, updated_at
```

---

## Security

- JWT token-based stateless authentication
- BCrypt password hashing
- Role-based access control (USER / ADMIN)
- CORS configuration for frontend integration

---

## Admin Setup

To promote a user to admin, run this SQL after signup:
```sql
UPDATE users SET role = 'ADMIN' WHERE username = 'your_username';
```

---

## Deployment

**Build backend JAR**
```bash
cd backend
mvn clean package
java -jar target/driveiq-backend-1.0.0.jar
```

**Set production environment variables**
```bash
export DB_URL=jdbc:mysql://production-db:3306/driveiq
export DB_USERNAME=prod_user
export DB_PASSWORD=secure_password
export JWT_SECRET=production-secret-key
```

**Deploy frontend on Vercel**
```bash
cd frontend
npm run build
vercel deploy
```

---

## Roadmap

- [x] JWT authentication and role-based access
- [x] Car inventory management
- [x] VIP number marketplace
- [x] Order and payment tracking
- [ ] AI-powered car recommendation engine
- [ ] Smart pricing suggestions using ML
- [ ] Natural language search for cars
- [ ] AI chatbot for customer support

---

## Contributing

1. Fork the repository
2. Create your feature branch
```bash
git checkout -b feature/YourFeature
```
3. Commit your changes
```bash
git commit -m "Add YourFeature"
```
4. Push to the branch
```bash
git push origin feature/YourFeature
```
5. Open a Pull Request

---

## Author

**Sunny Sharma**
Java Backend Developer | Spring Boot | Microservices | Next.js | AI Integration

- GitHub: [github.com/sunnysharma93](https://github.com/sunnysharma93)
- LinkedIn: [linkedin.com/in/sunny-sharma9310](https://linkedin.com/in/sunny-sharma9310)
- Email: sunnysharma.org1@gmail.com

---

## License

This project is proprietary software. All rights reserved.
