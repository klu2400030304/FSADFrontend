# 🛠️ Development Workflow Guide

## Daily Development Setup

### Morning Checklist

#### 1. Start Backend (Eclipse IDE)
```bash
# Option A: Eclipse IDE (Recommended)
1. Open Eclipse IDE
2. Navigate to BackendFullStack project
3. Right-click → Run As → Spring Boot App
4. Wait for: "Tomcat started on port(s): 8080"

# Option B: Command Line
cd c:\Users\Hp\Downloads\BackendFullStack\BackendFullStack
mvn spring-boot:run
```

#### 2. Start MySQL
```bash
# Windows Command Prompt
net start MySQL80

# Verify it's running
netstat -ano | findstr :3306
```

#### 3. Start Frontend
```bash
cd c:\Users\Hp\Downloads\FSAD-main\FSAD-main
npm run dev
```

#### 4. Verify Integration
Open browser DevTools (F12) → Network tab
Navigate to `http://localhost:5173`
Check that API calls to `http://localhost:8080/api/...` are successful (Status 200, 201, etc)

---

## 📝 File Structure for Development

### Backend Development
```
BackendFullStack/
├── src/main/java/
│   ├── config/          ← Security, CORS, JWT config
│   ├── controller/       ← REST endpoints (@RestController)
│   ├── service/         ← Business logic (@Service)
│   ├── repository/      ← Database access (@Repository)
│   ├── model/           ← Entity classes (@Entity)
│   ├── dto/             ← Data Transfer Objects
│   ├── security/        ← Security filters, providers
│   └── exception/       ← Custom exceptions
├── src/main/resources/
│   └── application.properties  ← Database, JWT, server config
├── pom.xml               ← Maven dependencies
└── README.md
```

### Frontend Development
```
FSAD-main/
├── src/
│   ├── components/      ← Reusable React components
│   ├── pages/          ← Page components (routes)
│   ├── context/        ← React Context providers
│   ├── hooks/          ← Custom React hooks
│   ├── services/       ← API communication
│   ├── utils/          ← Helper functions
│   ├── styles/         ← CSS files
│   ├── App.jsx         ← Main app component
│   └── main.jsx        ← Entry point
├── public/             ← Static assets
├── .env                ← Environment variables
├── package.json        ← Dependencies
├── vite.config.js      ← Vite configuration
└── index.html          ← HTML template
```

---

## 🔄 Git Workflow

### Commit Changes
```bash
# Check status
git status

# Add files
git add .

# Commit with message
git commit -m "Feature description: what changed"

# Push to repository
git push origin main
```

### Pull Latest Changes
```bash
git pull origin main
```

### Create New Feature Branch
```bash
git checkout -b feature/feature-name
# Make changes
git add .
git commit -m "feature: add new feature"
git push origin feature/feature-name
# Create Pull Request on GitHub
```

---

## 🚀 Common Development Tasks

### Task 1: Add New Product Feature

#### Backend Changes
1. **Model** (src/main/java/model/Product.java)
   ```java
   @Entity
   public class Product {
       @Id
       @GeneratedValue
       private Long id;
       
       private String name;
       private Double price;
       // Add new field here
       private String newField;
   }
   ```

2. **Repository** (src/main/java/repository/ProductRepository.java)
   ```java
   @Repository
   public interface ProductRepository extends JpaRepository<Product, Long> {
       // Add custom queries if needed
   }
   ```

3. **Service** (src/main/java/service/ProductService.java)
   ```java
   @Service
   public class ProductService {
       private ProductRepository repository;
       
       public Product addProduct(Product product) {
           return repository.save(product);
       }
   }
   ```

4. **Controller** (src/main/java/controller/ProductController.java)
   ```java
   @PostMapping
   public ResponseEntity<?> createProduct(@RequestBody Product product) {
       return ResponseEntity.ok(productService.addProduct(product));
   }
   ```

#### Frontend Changes
1. **Page** (src/pages/customer/Products.jsx)
   ```jsx
   useEffect(() => {
       productService.getProducts()
           .then(data => setProducts(data))
           .catch(error => setError(error.message));
   }, []);
   ```

2. **Component** (src/components/common/ProductCard.jsx)
   ```jsx
   export default function ProductCard({ product }) {
       return (
           <div className="product-card">
               <h3>{product.name}</h3>
               <p>Price: ${product.price}</p>
           </div>
       );
   }
   ```

3. **Style** (src/styles/components.css)
   ```css
   .product-card {
       border: 1px solid #ddd;
       padding: 1rem;
       border-radius: 8px;
   }
   ```

---

### Task 2: Add New API Endpoint

#### Backend Steps
1. Restart backend with your changes: `mvn spring-boot:run`
2. Test with cURL:
   ```bash
   curl -X GET http://localhost:8080/api/products
   ```

#### Frontend Steps
1. Add service method in `src/services/productService.js`:
   ```javascript
   export const getProducts = async () => {
       const response = await apiClient.get('/products');
       return response.data;
   };
   ```

2. Use in component:
   ```jsx
   import { getProducts } from '../services/productService';
   
   useEffect(() => {
       getProducts().then(setProducts);
   }, []);
   ```

3. No restart needed - Vite auto-refreshes!

---

### Task 3: Debug API Issues

#### Step 1: Check Browser Network Tab
1. Open DevTools (F12)
2. Go to Network tab
3. Make a request (click button, submit form, etc.)
4. Check:
   - Request URL: `http://localhost:8080/api/...`
   - Request Headers: `Authorization: Bearer {token}`
   - Response Status: 200, 201, 400, 401, 500?
   - Response Body: Check error message

#### Step 2: Check Backend Console
In Eclipse IDE terminal:
```
2024-01-20 10:30:45 ERROR - NullPointerException in ProductController
```

#### Step 3: Check MySQL Connection
```bash
# Connect to MySQL
mysql -u root -p

# Password: Shaheen@2006

# Show data
USE fsad_db;
SELECT * FROM products;
```

#### Step 4: Check .env Configuration
```
cat .env
# Should output:
# VITE_API_URL=http://localhost:8080/api
```

---

## 🐛 Debugging Techniques

### Frontend Debugging

#### Console Logging
```javascript
// Log API response
productService.getProducts()
    .then(data => console.log('Products:', data))
    .catch(error => console.error('Error:', error));

// Log component state
useEffect(() => {
    console.log('User changed:', user);
}, [user]);
```

#### DevTools Breakpoints
1. Open DevTools (F12)
2. Go to Sources tab
3. Click on line number to set breakpoint
4. Click button to trigger code
5. Inspect variables when paused

#### React Developer Tools Extension
1. Install React Developer Tools extension
2. Open Components tab
3. Click component to inspect props/state
4. See re-render reasons

### Backend Debugging

#### Add Logging
```java
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@RestController
public class ProductController {
    private static final Logger logger = LoggerFactory.getLogger(ProductController.class);
    
    @GetMapping
    public List<Product> getProducts() {
        logger.info("Fetching all products");
        List<Product> products = productService.getAll();
        logger.debug("Found {} products", products.size());
        return products;
    }
}
```

#### Check Logs in Eclipse
In Eclipse console, you'll see:
```
INFO  : com.example.ProductController - Fetching all products
DEBUG : com.example.ProductController - Found 5 products
```

#### SQL Query Logging
In `application.properties`:
```properties
logging.level.org.hibernate.SQL=DEBUG
logging.level.org.hibernate.type.descriptor.sql.BasicBinder=TRACE
```

---

## 📦 Database Management

### View Database Structure
```bash
mysql -u root -p fsad_db

# List tables
SHOW TABLES;

# View table structure
DESCRIBE products;
DESCRIBE users;
DESCRIBE orders;

# Check data
SELECT * FROM products LIMIT 5;
SELECT COUNT(*) FROM users;

# Exit
EXIT;
```

### Reset Database (Clear All Data)
```bash
mysql -u root -p

# Drop and recreate
DROP DATABASE fsad_db;
CREATE DATABASE fsad_db;

# Spring Boot will recreate tables automatically on restart
EXIT;
```

### Backup Database
```bash
mysqldump -u root -p fsad_db > fsad_db_backup.sql
```

### Restore Database
```bash
mysql -u root -p fsad_db < fsad_db_backup.sql
```

---

## 🔒 Security Best Practices During Development

### ✅ DO
- Keep `.env` file in `.gitignore` (don't commit credentials)
- Use environment variables for sensitive data
- Validate input on both frontend and backend
- Test endpoints manually before deployment
- Use HTTPS in production

### ❌ DON'T
- Hard-code JWT secret in code
- Commit API keys or passwords
- Expose error messages to users
- Skip validation on frontend
- Store sensitive data in localStorage without encryption

---

## 📱 Testing Your Changes Locally

### Manual Testing Checklist
```
[ ] Register new user (all roles)
[ ] Login with correct/incorrect credentials
[ ] View products list
[ ] View product details
[ ] Add product to cart
[ ] Remove product from cart
[ ] Place order
[ ] View orders
[ ] Post product review
[ ] Updated cart calculations (tax, shipping)
[ ] Error messages display correctly
[ ] Protected routes redirect to login
[ ] Admin endpoints require admin role
```

### Automated Testing (Optional)
```bash
# Frontend tests
npm test

# Backend tests
mvn test
```

---

## 🚨 Emergency Procedures

### Backend Crashed
```bash
# Kill process using port 8080
netstat -ano | findstr :8080
taskkill /PID {PID} /F

# Restart
cd BackendFullStack/BackendFullStack
mvn spring-boot:run
```

### Frontend Not Updating
```bash
# Clear cache and restart
rm -rf node_modules
npm install
npm run dev

# Or just refresh browser with Ctrl+Shift+R
```

### Database Connection Lost
```bash
# Start MySQL
net start MySQL80

# Verify connection
mysql -u root -p -e "SELECT 1"

# If still fails, restart MySQL
net stop MySQL80
net start MySQL80
```

### Clear Browser Cache
1. Open DevTools (F12)
2. Right-click refresh button
3. Select "Empty cache and hard refresh"

---

## 📊 Performance Optimization

### Frontend Optimization
```javascript
// Use React.memo for components that don't need frequent re-renders
export default React.memo(ProductCard);

// Use useCallback to memoize functions
const memoizedCallback = useCallback(() => {
    // function body
}, [dependency]);

// Use Suspense for lazy loading
const LazyComponent = lazy(() => import('./LazyComponent'));
```

### Backend Optimization
```java
// Add caching
@Cacheable("products")
public List<Product> getAllProducts() {
    return repository.findAll();
}

// Add pagination for large datasets
@GetMapping
public Page<Product> getProducts(
    @RequestParam(defaultValue = "0") int page,
    @RequestParam(defaultValue = "10") int size) {
    return productService.getProducts(page, size);
}
```

---

## 📞 Getting Help

### Resources
- **Backend Logs**: Check Eclipse IDE console for errors
- **Frontend Logs**: Check browser DevTools console (F12)
- **Database Issues**: Check MySQL is running (`net start MySQL80`)
- **API Docs**: See API_TESTING_GUIDE.md
- **Integration Guide**: See BACKEND_INTEGRATION.md

### Common Solutions
1. **Clear browser cache**: Ctrl+Shift+R
2. **Restart all services**: Stop backend, stop frontend, clear console, restart all
3. **Check network tab**: DevTools → Network → look for failed requests (red X)
4. **Check .env file**: Verify `VITE_API_URL=http://localhost:8080/api`
5. **Check ports**: Use `netstat -ano | findstr `:PORT`` to check if port is in use

---

**Happy Developing! 💻**
