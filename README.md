# Tribal Crafts E-Commerce Platform

A full-stack e-commerce platform connecting artisans with customers to buy and sell traditional handmade crafts.

**Status**: ✅ Production Ready  
**Demo**: http://localhost:5173 (after setup)  
**Backend API**: http://localhost:8080

---

## 🎯 Features

### For Customers
- ✅ User registration and authentication
- ✅ Browse and search products
- ✅ Add products to wishlist
- ✅ Shopping cart with real-time calculations
- ✅ Secure checkout and payment
- ✅ Order history and tracking
- ✅ Product reviews and ratings
- ✅ Responsive mobile-friendly design

### For Artisans
- ✅ Product management (create, edit, delete)
- ✅ Sales dashboard and analytics
- ✅ Order management
- ✅ Customer communication
- ✅ Sales reports

### For Admin
- ✅ User management
- ✅ Transaction monitoring
- ✅ Sales reports and analytics
- ✅ Platform administration

### For Consultants
- ✅ Content verification
- ✅ Product quality assurance

---

## 🏗️ Technology Stack

### Frontend
- **React 19.2.0** - UI framework
- **React Router 7.13.0** - Client-side routing
- **Axios 1.13.5** - HTTP client with JWT support
- **Vite 7.3.1** - Build tool (fast dev server)
- **CSS3** - Responsive styling (custom, no frameworks)
- **JWT-decode 4.0.0** - Token validation

### Backend
- **Spring Boot 3.2.4** - Web framework
- **Spring Security 6.x** - Authentication & authorization
- **Spring Data JPA** - Database abstraction
- **Hibernate** - ORM with MySQL dialect
- **JJWT 0.11.5** - JWT token generation
- **Java 17** - Programming language
- **Maven** - Dependency management

### Database
- **MySQL 8.0** - Relational database
- **Hibernate DDL-auto** - Automatic schema generation

---

## 🚀 Quick Start

### Prerequisites
- Java 17+ installed
- MySQL 8.0+ running
- Node.js 16+ installed
- npm installed

### 5-Minute Setup
See [QUICKSTART.md](./QUICKSTART.md) for detailed instructions.

```bash
# Terminal 1: Start Backend
cd c:\Users\Hp\Downloads\BackendFullStack\BackendFullStack
mvn spring-boot:run

# Terminal 2: Start Frontend
cd c:\Users\Hp\Downloads\FSAD-main\FSAD-main
npm install
npm run dev

# Open browser
http://localhost:5173
```

---

## 📚 Documentation

### Getting Started
1. **⭐ START HERE** → [QUICKSTART.md](./QUICKSTART.md) (5-minute setup)
2. **System Architecture** → [BACKEND_INTEGRATION.md](./BACKEND_INTEGRATION.md)
3. **API Reference** → [API_TESTING_GUIDE.md](./API_TESTING_GUIDE.md)
4. **Development Workflow** → [DEVELOPMENT_GUIDE.md](./DEVELOPMENT_GUIDE.md)

---

## 📦 Project Structure

```
FSAD-main/ (Frontend)
├── src/
│   ├── components/      ← Reusable UI components
│   ├── pages/          ← Page components
│   ├── services/       ← API integration
│   ├── context/        ← Global state
│   ├── utils/          ← Helpers & validation
│   └── styles/         ← CSS files
├── .env                ← Configuration
└── package.json        ← Dependencies

BackendFullStack/ (Backend)
├── src/main/java/
│   ├── controller/     ← REST endpoints
│   ├── service/        ← Business logic
│   ├── repository/     ← Database access
│   ├── model/          ← Entities
│   └── security/       ← JWT & Auth
├── pom.xml             ← Dependencies
└── application.properties ← Config
```

---

## 🔐 Key Features

- ✅ JWT Token-based Authentication
- ✅ Role-Based Access Control (RBAC)
- ✅ MySQL Database Integration
- ✅ Real-time Form Validation
- ✅ Error Handling & Recovery
- ✅ Responsive Design
- ✅ CORS Enabled
- ✅ API Request/Response Interceptors
- ✅ Protected Routes
- ✅ Image Upload Support

---

## 🧪 Testing

### Manual Testing
See [API_TESTING_GUIDE.md](./API_TESTING_GUIDE.md) for:
- cURL examples
- Postman collection
- JavaScript/Axios examples
- Complete API endpoints reference
- Testing scenarios

### Test Accounts
```
Customer: customer@test.com / Test123!@#
Artisan:  artisan@test.com  / Test123!@#
Admin:    admin@test.com    / Test123!@#
```

---

## 🔗 API Endpoints

### Authentication
```
POST   /api/auth/register       Register new user
POST   /api/auth/login          Login user
GET    /api/auth/profile        Get user profile
```

### Products
```
GET    /api/products            Get all products
GET    /api/products/{id}       Get product details
POST   /api/products            Create product (artisan only)
```

### Shopping
```
GET    /api/carts               Get shopping cart
POST   /api/carts               Add to cart
POST   /api/orders              Place order
GET    /api/orders              Get purchase history
```

Full documentation: [API_TESTING_GUIDE.md](./API_TESTING_GUIDE.md)

---

## ⚙️ Configuration

### Frontend (.env)
```env
VITE_API_URL=http://localhost:8080/api
VITE_APP_ENV=development
```

### Backend (application.properties)
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/fsad_db
spring.datasource.username=root
spring.datasource.password=Shaheen@2006
app.jwtSecret=9a4f2c8d3b7a1e6f45c8a0b3f267d8b1d4e6f3c8a9d2b5f8e3a9c8b5f6v8a3d9
app.jwtExpirationMs=86400000
```

---

## 🚨 Troubleshooting

### Backend Won't Start
```bash
# Start MySQL first
net start MySQL80

# Then run backend
mvn spring-boot:run
```

### Frontend Can't Connect
- Check `.env` has correct API URL
- Verify backend is running on port 8080
- Check DevTools → Network tab for errors

### Port Already in Use
```bash
netstat -ano | findstr :8080
taskkill /PID {PID} /F
```

Full troubleshooting: [DEVELOPMENT_GUIDE.md](./DEVELOPMENT_GUIDE.md#-emergency-procedures)

---

## 📋 Common Commands

### Frontend
```bash
npm install      # Install dependencies
npm run dev      # Start development server
npm run build    # Build for production
npm run lint     # Run linter
```

### Backend
```bash
mvn clean install    # Build project
mvn spring-boot:run  # Run application
mvn test             # Run tests
```

### Database
```bash
mysql -u root -p                    # Connect to MySQL
USE fsad_db; SHOW TABLES;          # View database
```

---

## 📱 Features Roadmap

- [ ] Payment gateway integration
- [ ] Email notifications
- [ ] Advanced product filtering
- [ ] Seller analytics dashboard
- [ ] Mobile app
- [ ] Live chat support
- [ ] Product recommendations AI
- [ ] Multi-language support

---

## 🤝 Contributing

See [DEVELOPMENT_GUIDE.md](./DEVELOPMENT_GUIDE.md) for:
- Code style guidelines
- Commit message conventions
- Adding new features
- Debugging techniques

---

## 📞 Support

- **Documentation**: See files listed above
- **Setup Help**: [QUICKSTART.md](./QUICKSTART.md)
- **API Docs**: [API_TESTING_GUIDE.md](./API_TESTING_GUIDE.md)
- **Development**: [DEVELOPMENT_GUIDE.md](./DEVELOPMENT_GUIDE.md)
- **Architecture**: [BACKEND_INTEGRATION.md](./BACKEND_INTEGRATION.md)

---

## 📊 Project Status

| Component | Status | Port |
|-----------|--------|------|
| Frontend  | ✅ Ready | 5173 |
| Backend   | ✅ Ready | 8080 |
| Database  | ✅ Ready | 3306 |
| API       | ✅ Ready | - |
| Auth      | ✅ Ready | - |

---

## 📄 License

This project is closed-source. All rights reserved.

---

## 🎉 Get Started Now!

1. Read [QUICKSTART.md](./QUICKSTART.md)
2. Follow the setup instructions
3. Test the integration
4. Start building! 🚀

**Happy Coding!**
