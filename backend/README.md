# Garry Prime Wheels Backend

Spring Boot backend API for Garry Prime Wheels - Car Sales, VIP Numbers, and Car Care Services.

## Features

- User Authentication (JWT-based login/signup)
- Car Management (CRUD operations)
- VIP Number Management
- Order Management
- Payment Tracking
- Role-based Access Control (USER, ADMIN)

## Tech Stack

- Java 17
- Spring Boot 3.2.0
- Spring Security
- Spring Data JPA
- MySQL
- JWT (jsonwebtoken)
- Maven

## Prerequisites

- Java 17 or higher
- Maven 3.6+
- MySQL 8.0+

## Database Setup

1. Install MySQL and create a database:
```sql
CREATE DATABASE garry_prime_wheels;
```

2. Update database credentials in `src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/garry_prime_wheels
spring.datasource.username=your_username
spring.datasource.password=your_password
```

## Installation

1. Clone the repository:
```bash
cd backend
```

2. Build the project:
```bash
mvn clean install
```

3. Run the application:
```bash
mvn spring-boot:run
```

The server will start on port 8080.

## API Endpoints

### Authentication

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "username": "your_username",
  "password": "your_password"
}
```

Response:
```json
{
  "token": "jwt_token_here",
  "message": "Login successful"
}
```

#### Signup
```http
POST /api/auth/signup
Content-Type: application/json

{
  "username": "new_user",
  "password": "password123",
  "email": "user@example.com",
  "fullName": "John Doe",
  "phone": "1234567890",
  "address": "123 Street, City"
}
```

### Cars

#### Get All Cars
```http
GET /api/cars
```

#### Get Available Cars
```http
GET /api/cars/available
```

#### Get Car by ID
```http
GET /api/cars/{id}
```

#### Search Cars
```http
GET /api/cars/search?keyword=keyword
```

#### Create Car (Admin only)
```http
POST /api/cars
Authorization: Bearer {token}
Content-Type: application/json

{
  "brand": "Maruti",
  "model": "Swift",
  "year": 2024,
  "fuelType": "PETROL",
  "transmission": "MANUAL",
  "condition": "NEW",
  "price": 600000,
  "color": "Red",
  "description": "Description here",
  "available": true
}
```

#### Update Car (Admin only)
```http
PUT /api/cars/{id}
Authorization: Bearer {token}
Content-Type: application/json
```

#### Delete Car (Admin only)
```http
DELETE /api/cars/{id}
Authorization: Bearer {token}
```

### VIP Numbers

#### Get All VIP Numbers
```http
GET /api/vip-numbers
```

#### Get Available VIP Numbers
```http
GET /api/vip-numbers/available
```

#### Get VIP Numbers by Series
```http
GET /api/vip-numbers/series/{series}
```

#### Create VIP Number (Admin only)
```http
POST /api/vip-numbers
Authorization: Bearer {token}
Content-Type: application/json

{
  "number": "9999",
  "series": "GOLD",
  "price": 50000,
  "description": "Premium VIP number",
  "available": true
}
```

#### Update VIP Number (Admin only)
```http
PUT /api/vip-numbers/{id}
Authorization: Bearer {token}
```

#### Delete VIP Number (Admin only)
```http
DELETE /api/vip-numbers/{id}
Authorization: Bearer {token}
```

### Orders

#### Get All Orders (Admin only)
```http
GET /api/orders
Authorization: Bearer {token}
```

#### Get User Orders
```http
GET /api/orders/user
Authorization: Bearer {token}
```

#### Create Order
```http
POST /api/orders
Authorization: Bearer {token}
Content-Type: application/json

{
  "orderType": "CAR",
  "carId": 1,
  "totalAmount": 600000,
  "shippingAddress": "123 Street, City",
  "notes": "Optional notes"
}
```

#### Update Order Status (Admin only)
```http
PUT /api/orders/{id}/status?status=CONFIRMED
Authorization: Bearer {token}
```

### Payments

#### Get All Payments (Admin only)
```http
GET /api/payments
Authorization: Bearer {token}
```

#### Get Payments by Order
```http
GET /api/payments/order/{orderId}
Authorization: Bearer {token}
```

#### Create Payment
```http
POST /api/payments
Authorization: Bearer {token}
Content-Type: application/json

{
  "orderId": 1,
  "amount": 600000,
  "paymentMethod": "UPI",
  "paymentDetails": "Payment details here"
}
```

#### Complete Payment
```http
PUT /api/payments/{id}/complete?transactionId=txn123
Authorization: Bearer {token}
```

## Database Schema

### Users Table
- id (Primary Key)
- username (Unique)
- password (Hashed)
- email (Unique)
- phone
- full_name
- address
- role (USER/ADMIN)
- enabled
- created_at
- updated_at

### Cars Table
- id (Primary Key)
- brand
- model
- variant
- year
- fuel_type
- transmission
- mileage
- km_driven
- condition (NEW/USED)
- price
- color
- description
- image_url
- available
- registration_number
- created_at
- updated_at

### VIP Numbers Table
- id (Primary Key)
- number (Unique)
- series (GOLD/SILVER/BRONZE)
- price
- description
- available
- category
- created_at
- updated_at

### Orders Table
- id (Primary Key)
- user_id (Foreign Key)
- order_type (CAR/VIP_NUMBER/SERVICE)
- car_id (Foreign Key)
- vip_number_id (Foreign Key)
- service_name
- total_amount
- status (PENDING/CONFIRMED/PROCESSING/COMPLETED/CANCELLED)
- notes
- shipping_address
- created_at
- updated_at

### Payments Table
- id (Primary Key)
- order_id (Foreign Key)
- amount
- payment_method (CASH/UPI/CARD/NET_BANKING)
- status (PENDING/SUCCESS/FAILED/REFUNDED)
- transaction_id
- payment_details
- created_at
- updated_at

## Security

- JWT token-based authentication
- Password encryption using BCrypt
- Role-based access control
- CORS configuration for frontend integration

## Configuration

Update the following in `src/main/resources/application.properties`:

```properties
# Server Port
server.port=8080

# Database
spring.datasource.url=jdbc:mysql://localhost:3306/garry_prime_wheels
spring.datasource.username=root
spring.datasource.password=root

# JWT Secret (Change this in production)
jwt.secret=your-secret-key-here
jwt.expiration=86400000

# CORS Origins
cors.allowed.origins=http://localhost:3000,http://localhost:3001
```

## Creating Admin User

To create an admin user, you can:

1. Use the signup endpoint to create a user
2. Manually update the user's role in the database:
```sql
UPDATE users SET role = 'ADMIN' WHERE username = 'your_username';
```

## Frontend Integration

The frontend is located in the parent directory. To connect:

1. Ensure backend is running on port 8080
2. Update API base URL in frontend if needed
3. Frontend uses localStorage to store JWT tokens

## Testing

Run tests with Maven:
```bash
mvn test
```

## Deployment

1. Build the JAR file:
```bash
mvn clean package
```

2. Run the JAR:
```bash
java -jar target/garry-prime-wheels-backend-1.0.0.jar
```

3. Configure environment variables for production:
```bash
export DB_URL=jdbc:mysql://production-db:3306/garry_prime_wheels
export DB_USERNAME=prod_user
export DB_PASSWORD=secure_password
export JWT_SECRET=production-secret-key
```

## License

This project is proprietary software for Garry Prime Wheels.
