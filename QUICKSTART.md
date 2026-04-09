# ⚡ Quick Start Guide - Tribal Crafts E-commerce Platform

## 🚀 5-Minute Setup

### Prerequisites Check
- ✅ Java 17+ installed
- ✅ MySQL 8.0+ running
- ✅ Node.js 16+ installed
- ✅ npm installed

## Part 1: Backend Setup (5 minutes)

### Step 1: Start MySQL Database
```bash
# Windows
net start MySQL80

# Verify MySQL is running on port 3306
# Database: fsad_db (will be created automatically)
# User: root
# Password: Shaheen@2006
```

### Step 2: Run Backend
```bash
# Navigate to backend
cd c:\Users\Hp\Downloads\BackendFullStack\BackendFullStack

# Option A: From Eclipse IDE
# Right-click project → Run As → Spring Boot App

# Option B: From command line
mvn clean install
mvn spring-boot:run

# Option C: Run compiled JAR
java -jar target/backend-fullstack-0.0.1-SNAPSHOT.jar
```

### ✅ Backend Ready When You See:
```
Tomcat started on port(s): 8080 (http)
Started BackendFullStackApplication
```

---

## Part 2: Frontend Setup (5 minutes)

### Step 1: Install Dependencies
```bash
cd c:\Users\Hp\Downloads\FSAD-main\FSAD-main
npm install
```

### Step 2: Configure Backend URL
**File: `.env`** (already created)
```env
VITE_API_URL=http://localhost:8080/api
VITE_APP_ENV=development
```

### Step 3: Start Frontend
```bash
npm run dev
```

### ✅ Frontend Ready When You See:
```
  VITE v7.3.1  ready in 500 ms

  ➜  Local:   http://localhost:5173/
```

---

## Part 3: Test the Integration

### Test 1: User Registration
1. Open `http://localhost:5173` in browser
2. Click "Sign Up"
3. Fill form:
   - Name: Test User
   - Email: test@example.com
   - Password: Test123!@#
   - Role: Customer
4. Click "Create Account"
5. ✅ Should see success message

### Test 2: User Login
1. Click "Sign In"
2. Fill form:
   - Email: test@example.com
   - Password: Test123!@#
   - Role: Customer
3. Click "Sign In"
4. ✅ Should redirect to home page

### Test 3: Browse Products
1. Click "Products"
2. ✅ Should see product list from database

### Test 4: Add to Cart
1. Click "Add to Cart" on any product
2. Click cart icon
3. ✅ Should see product in cart

---

## 📁 Project Structure

```
Tribal Crafts Platform/
├── FSAD-main/
│   ├── Frontend (React + Vite)
│   ├── package.json
│   ├── .env (API configuration)
│   └── src/
└── BackendFullStack/
    ├── Backend (Spring Boot 3.2.4)
    ├── pom.xml
    ├── application.properties
    └── src/
```

---

## 🔐 Default Credentials

### Database
- **Host**: localhost:3306
- **Database**: fsad_db
- **User**: root
- **Password**: Shaheen@2006

### Backend
- **Port**: 8080
- **JWT Secret**: 9a4f2c8d3b7a1e6f45c8a0b3f267d8b1d4e6f3c8a9d2b5f8e3a9c8b5f6v8a3d9
- **JWT Expiration**: 24 hours

---

## 🎯 Common Commands

### Backend Commands
```bash
# Build project
cd BackendFullStack/BackendFullStack
mvn clean install

# Run application
mvn spring-boot:run

# Run tests
mvn test

# Create executable JAR
mvn clean package
```

### Frontend Commands
```bash
# Install dependencies
cd FSAD-main/FSAD-main
npm install

# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

### MySQL Commands
```bash
# Start MySQL (Windows)
net start MySQL80

# Stop MySQL
net stop MySQL80

# Connect to MySQL
mysql -u root -p

# Show databases
SHOW DATABASES;

# Select database
USE fsad_db;

# Show tables
SHOW TABLES;
```

---

## 🐛 Troubleshooting

### Backend Won't Start
```
Error: Cannot connect to database at localhost:3306

Solution:
1. Start MySQL: net start MySQL80
2. Check credentials in application.properties
3. Verify database exists: CREATE DATABASE fsad_db;
```

### Frontend Cannot Connect to Backend
```
Error: Network Error / Service Unavailable

Solution:
1. Verify backend is running on port 8080
2. Check .env file: VITE_API_URL=http://localhost:8080/api
3. Check browser console for detailed error
```

### Port Already in Use
```
Error: Port 8080 already in use (Backend)
Error: Port 5173 already in use (Frontend)

Solution:
# Find process using port
netstat -ano | findstr :8080

# Kill process
taskkill /PID {PID} /F

# Or use different port
mvn spring-boot:run -Dspring-boot.run.arguments="--server.port=8081"
npm run dev -- --port 3000
```

### Database Connection Error
```
Error: Communications link failure, underlying cause: Connection refused

Solution:
1. Start MySQL service: net start MySQL80
2. Check MySQL is running: netstat -ano | findstr :3306
3. Verify credentials in application.properties
```

---

## 📱 API Endpoints Quick Reference

### Authentication
```
POST   /api/auth/register      Login/Register
POST   /api/auth/login         Login user
GET    /api/auth/profile       Get profile
```

### Products
```
GET    /api/products           Get all products
POST   /api/products           Create product (requires auth)
GET    /api/products/{id}      Get product details
PUT    /api/products/{id}      Update product
DELETE /api/products/{id}      Delete product
```

### Cart
```
GET    /api/carts              Get cart
POST   /api/carts              Add to cart
DELETE /api/carts/{id}         Remove from cart
```

### Orders
```
GET    /api/orders             Get orders
POST   /api/orders             Place order
GET    /api/orders/{id}        Get order details
```

---

## ✨ Features Ready to Use

- ✅ User Authentication (JWT)
- ✅ Role-Based Access Control
- ✅ Product Management
- ✅ Shopping Cart
- ✅ Order Management
- ✅ Form Validation
- ✅ Error Handling
- ✅ Responsive Design
- ✅ MySQL Database Integration

---

## 📞 Next Steps

1. **Explore Backend**: Check Eclipse IDE, explore the code structure
2. **Customize Frontend**: Update colors, branding in CSS files
3. **Add More Features**: Extend controllers, services, and components
4. **Deploy**: Follow deployment guides in BACKEND_INTEGRATION.md

---

## 📖 Documentation Files

- **BACKEND_INTEGRATION.md** - Full integration guide with API docs
- **FRONTEND_IMPLEMENTATION.md** - Frontend architecture and usage
- **SETUP_GUIDE.md** - Detailed setup instructions

---

**Happy Coding! 🎉**
