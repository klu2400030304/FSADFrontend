# Frontend-Backend Integration Guide

## 🔗 Overview

This guide explains how the React frontend connects to the Spring Boot backend for the Tribal Artisan E-commerce Platform.

## 📋 System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    React Frontend (Port 5173)               │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Components, Pages, Forms, Validation               │  │
│  └──────────────────────────────────────────────────────┘  │
│                          ↓                                  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Axios API Client (src/services/apiClient.js)        │  │
│  │  - JWT Token Management                             │  │
│  │  - Request/Response Interceptors                     │  │
│  │  - Error Handling                                   │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                          ↓ HTTP (REST API)
┌─────────────────────────────────────────────────────────────┐
│               Spring Boot Backend (Port 8080)               │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  REST Controllers (@RestController)                 │  │
│  │  - AuthController (/api/auth)                       │  │
│  │  - ProductController (/api/products)                │  │
│  │  - OrderController (/api/orders)                    │  │
│  │  - CartController (/api/carts)                      │  │
│  │  - ReviewController (/api/reviews)                  │  │
│  └──────────────────────────────────────────────────────┘  │
│                          ↓                                  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Security Layer                                      │  │
│  │  - JWT Authentication Filter                        │  │
│  │  - Security Configuration (CORS enabled)            │  │
│  │  - Role-based Access Control                        │  │
│  └──────────────────────────────────────────────────────┘  │
│                          ↓                                  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Business Logic Layer (Services)                    │  │
│  │  - AuthService, ProductService, etc.                │  │
│  └──────────────────────────────────────────────────────┘  │
│                          ↓                                  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Data Access Layer (Repositories)                   │  │
│  └──────────────────────────────────────────────────────┘  │
│                          ↓                                  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  MySQL Database (fsad_db)                           │  │
│  │  - Users, Products, Orders, Carts, Reviews         │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

## 🚀 Getting Started

### Prerequisites
- Frontend: Node.js (v16+), npm
- Backend: Java 17+, Maven, MySQL 8.0+
- Both running on `localhost` for development

### Step 1: Start the Backend

```bash
# Navigate to backend directory
cd c:\Users\Hp\Downloads\BackendFullStack\BackendFullStack

# Build and run using Maven
mvn clean install
mvn spring-boot:run

# Or run from Eclipse IDE
# Right-click project → Run As → Spring Boot App
```

Verify backend is running:
```
Console output should show:
"Tomcat started on port(s): 8080"
```

Access Swagger API docs (if configured):
```
http://localhost:8080/swagger-ui.html
```

### Step 2: Start the Frontend

```bash
# Navigate to frontend directory
cd c:\Users\Hp\Downloads\FSAD-main\FSAD-main

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend will be available at: `http://localhost:5173`

### Step 3: Verify Integration

1. Open `http://localhost:5173` in your browser
2. Try the registration form:
   - Email: test@example.com
   - Password: Test123!@#
   - Role: Customer
3. Click "Create Account"
4. You should see success message (backend validates and stores in MySQL)

## 📡 API Communication Flow

### Example: User Registration

```
Frontend                          Backend
└─ User fills register form
   └─ Validates form locally ──→  HTTP POST /api/auth/register
      (validation.js)            └─ Receives RegisterRequest DTO
                                 └─ Validates on backend
                                 └─ Hashes password with BCrypt
                                 └─ Saves User to MySQL
                                 └─ Generates JWT token
   ←─ HTTP 200 with JWT ─────── Returns JwtAuthenticationResponse
   │  {token, user, message}
   ↓
   └─ Stores token in localStorage
      Stores user in localStorage
      Displays success message
```

### Example: Protected API Call (Get User Orders)

```
Frontend                          Backend
├── User logged in (has JWT)
└─ Requests /api/orders ────→    HTTP GET /api/orders
       (Authorization header)     Header: "Bearer {JWT}"
                                 └─ JwtAuthenticationFilter validates token
                                 └─ Extracts username from token
                                 └─ Verifies user has permission
                                 └─ Fetches orders from database
   ←─ HTTP 200 with order data ── Returns List<Order>
   │
   └─ Updates state
      Displays orders to user
```

## 🔐 Authentication & Authorization Flow

### JWT Token Management

**Token Flow:**
1. User logs in with email/password
2. Backend validates credentials
3. Backend generates JWT token with user info
4. Frontend stores token in localStorage
5. Frontend includes token in every protected API request
6. Backend validates token on each request
7. Token expires after 24 hours (configured in properties)
8. Frontend auto-logs out when token expires

**Frontend Token Handling (src/services/apiClient.js):**
```javascript
// Automatic token injection in requests
apiClient.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Automatic logout on token expiration
apiClient.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);
```

## 📦 API Endpoints Reference

### Authentication Endpoints
```
POST   /api/auth/register       - Register new user
POST   /api/auth/login          - Login user
POST   /api/auth/logout         - Logout user
GET    /api/auth/profile        - Get user profile
GET    /api/auth/verify         - Verify token
```

### Product Endpoints
```
GET    /api/products            - Get all products
GET    /api/products/{id}       - Get product details
POST   /api/products            - Create product (Artisan only)
PUT    /api/products/{id}       - Update product (Artisan only)
DELETE /api/products/{id}       - Delete product (Artisan only)
GET    /api/products/artisan/{id} - Get products by artisan
GET    /api/products/search     - Search products
```

### Cart Endpoints
```
GET    /api/carts               - Get user cart
POST   /api/carts               - Add to cart
PUT    /api/carts/{id}          - Update cart item
DELETE /api/carts/{id}          - Remove from cart
POST   /api/carts/checkout      - Convert cart to order
```

### Order Endpoints
```
GET    /api/orders              - Get all orders (Admin)
GET    /api/orders/my-orders    - Get user orders
GET    /api/orders/{id}         - Get order details
POST   /api/orders              - Create order (from cart)
PUT    /api/orders/{id}/status  - Update order status
DELETE /api/orders/{id}         - Cancel order
```

### Review Endpoints
```
GET    /api/reviews/product/{id} - Get product reviews
POST   /api/reviews             - Create review
PUT    /api/reviews/{id}        - Update review
DELETE /api/reviews/{id}        - Delete review
```

## 🔗 Request/Response Examples

### Register Request
```json
POST /api/auth/register
{
  "name": "John Artisan",
  "email": "john@example.com",
  "password": "SecurePass123!",
  "role": "artisan",
  "bio": "Traditional textile artisan"
}
```

### Register Response
```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "user": {
    "id": 1,
    "name": "John Artisan",
    "email": "john@example.com",
    "role": "artisan",
    "createdAt": "2026-04-10T10:30:00Z"
  },
  "message": "User registered successfully"
}
```

### Product Request
```json
POST /api/products
{
  "name": "Handwoven Basket",
  "description": "Beautiful traditional basket",
  "price": 2500,
  "category": "basketry",
  "materials": "Natural fibers",
  "stockQuantity": 10
}
```

### Error Response
```json
{
  "status": 400,
  "message": "Invalid email format",
  "errors": {
    "email": "Email must contain @ symbol"
  },
  "timestamp": "2026-04-10T10:30:00Z"
}
```

## 🛠️ Environment Configuration

### Development (.env)
```env
VITE_API_URL=http://localhost:8080/api
VITE_APP_ENV=development
VITE_ENABLE_DEBUGGING=true
```

### Production (.env.production)
```env
VITE_API_URL=https://api.tribal-crafts.com/api
VITE_APP_ENV=production
VITE_ENABLE_DEBUGGING=false
```

### Backend Configuration (application.properties)
```properties
# Database
spring.datasource.url=jdbc:mysql://localhost:3306/fsad_db
spring.datasource.username=root
spring.datasource.password=Shaheen@2006

# Server
server.port=8080

# JWT
jwt.secret=9a4f2c8d3b7a1e6f45c8a0b3f267d8b1d4e6f3c8a9d2b5f8e3a9c8b5f6v8a3d9
jwt.expiration=86400000
```

## 🔄 Data Flow Examples

### Shopping Cart Flow
```
1. User browsing products
   └─ Frontend: GET /api/products

2. User adds product to cart
   └─ Frontend: Local state update (CartContext)
   └─ Data saved to localStorage

3. User proceeds to checkout
   └─ Frontend: POST /api/orders (with cart items)
   └─ Backend: Creates Order, clears cart

4. Order confirmation
   └─ Frontend: GET /api/orders/my-orders
   └─ Display order history
```

### Admin Dashboard Flow
```
1. Admin navigates to dashboard
   └─ Frontend checks role (context/ProtectedRoute)
   └─ If not admin → redirect to /

2. Admin views user statistics
   └─ Frontend: GET /api/users/stats (if implemented)
   └─ Backend: Queries database, returns aggregated data

3. Admin creates promotional product
   └─ Frontend: POST /api/products with admin role in JWT
   └─ Backend: Creates product with special privileges
```

## ⚙️ CORS Configuration

Backend has CORS enabled to allow requests from frontend:

```java
// In SecurityConfig.java
http.cors(cors -> {})
    .csrf(csrf -> csrf.disable())
    .authorizeHttpRequests(auth -> auth
        .requestMatchers("/api/auth/**").permitAll()
        .requestMatchers("/api/products").permitAll()
        .anyRequest().authenticated()
    )
```

**Allowed Origins (development):**
- http://localhost:5173
- http://localhost:3000

**Allowed Methods:**
- GET, POST, PUT, DELETE, OPTIONS

**Allowed Headers:**
- Content-Type, Authorization

## 🐛 Troubleshooting

### Backend Connection Issues

**Problem: Frontend cannot connect to backend**
```
Error: "Network Error" or "Service Unavailable"
```

**Solutions:**
1. Verify backend is running on port 8080
   ```bash
   # Check if port 8080 is listening
   netstat -ano | findstr :8080
   ```

2. Check `.env` file has correct API URL
   ```
   VITE_API_URL=http://localhost:8080/api
   ```

3. Check browser console for detailed error
   - Open DevTools → Network tab
   - Try a request, see the error

4. Check backend logs for errors
   - Look in Eclipse console
   - Check for exceptions in stack trace

### CORS Errors

**Problem: CORS policy error in browser**
```
"Access to XMLHttpRequest at 'http://localhost:8080/api/...' 
has been blocked by CORS policy"
```

**Solutions:**
1. Verify SecurityConfig has `.cors(cors -> {})`
2. Verify backend is allowing requests from `http://localhost:5173`
3. Restart backend after configuration changes
4. Clear browser cache

### Authentication Issues

**Problem: "Unauthorized" 401 errors**
```
{"status": 401, "message": "Invalid token"}
```

**Solutions:**
1. Check token is stored in localStorage
   - Open DevTools → Application → localStorage
   - Look for "token" key

2. Verify token is included in requests
   - DevTools → Network tab
   - Click request → Headers section
   - Look for "Authorization: Bearer ..."

3. Check JWT secret matches in both frontend and backend
   - Backend: `jwt.secret` in application.properties
   - Frontend uses it to validate (jwt-decode library)

### Database Connection Issues

**Problem: Backend cannot connect to MySQL**
```
"SQLException: Cannot connect to MySQL at localhost:3306"
```

**Solutions:**
1. Start MySQL server
   ```bash
   # Windows
   net start MySQL80
   ```

2. Verify credentials in application.properties
   ```properties
   spring.datasource.username=root
   spring.datasource.password=Shaheen@2006
   ```

3. Create database if needed
   ```sql
   CREATE DATABASE fsad_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```

4. Check MySQL is listening on port 3306
   ```bash
   netstat -ano | findstr :3306
   ```

## 📊 Testing the Integration

### Manual Testing Checklist
- [ ] Backend starts without errors
- [ ] Frontend connects to backend API
- [ ] User registration works
- [ ] Login returns JWT token
- [ ] Products load from database
- [ ] Can add product to cart
- [ ] Can place order
- [ ] Protected routes require authentication
- [ ] Logout clears session

### Using Postman/Insomnia
You can test API endpoints independently:

1. **Register/Login**
   ```
   POST http://localhost:8080/api/auth/login
   Body: {"email":"test@example.com","password":"Test123!"}
   ```

2. **Get Products** (Authenticated)
   ```
   GET http://localhost:8080/api/products
   Headers: Authorization: Bearer {token}
   ```

3. **Create Product** (Authenticated)
   ```
   POST http://localhost:8080/api/products
   Body: {product details}
   Headers: Authorization: Bearer {token}
   ```

## 🚢 Deployment

### Environment-Specific Configuration

**Development:**
```
Frontend: http://localhost:5173 (npm run dev)
Backend: http://localhost:8080 (Maven/IDE)
Database: localhost:3306 (local MySQL)
```

**Staging:**
```
Frontend: https://staging-app.com
Backend: https://staging-api.com
Database: Staging MySQL server
```

**Production:**
```
Frontend: https://app.tribal-crafts.com
Backend: https://api.tribal-crafts.com
Database: Production MySQL server
```

### Backend Deployment

1. **Build production JAR**
   ```bash
   mvn clean package -DskipTests
   ```

2. **Run JAR**
   ```bash
   java -jar target/backend-fullstack-0.0.1-SNAPSHOT.jar
   ```

3. **Update application.properties**
   ```properties
   server.port=8080
   spring.datasource.url=jdbc:mysql://prod-db-server:3306/fsad_db
   jwt.secret={production-secret-key}
   ```

### Frontend Deployment

1. **Update .env.production**
   ```env
   VITE_API_URL=https://api.tribal-crafts.com/api
   ```

2. **Build**
   ```bash
   npm run build
   ```

3. **Deploy dist/ folder**
   - Upload to Netifly, Vercel, GitHub Pages, or custom server

## 📚 Additional Resources

- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [React Documentation](https://react.dev)
- [JWT Best Practices](https://datatracker.ietf.org/doc/html/rfc7519)
- [REST API Design](https://restfulapi.net/)
- [MySQL Documentation](https://dev.mysql.com/doc/)

## 🆘 Support

For issues:
1. Check backend logs in Eclipse console
2. Check frontend console (DevTools)
3. Review Network tab in DevTools for API requests
4. Verify all services are running
5. Check database connection

---

**Last Updated**: April 10, 2026  
**Version**: 1.0.0
