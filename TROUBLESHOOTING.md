# 🔧 Complete Troubleshooting Guide

## Quick Diagnostics

### Issue: "I see a blank page"
```
1. Open DevTools (F12)
2. Check Console tab - any red errors?
3. Check Network tab - are API calls going through?
4. Is http://localhost:5173 showing in address bar?
```

### Issue: "Backend API not responding"
```
1. Check backend is running: terminal should say "Tomcat started on port(s): 8080"
2. Check MySQL is running: net start MySQL80
3. Check .env file has: VITE_API_URL=http://localhost:8080/api
4. Try: curl http://localhost:8080/api/products
```

### Issue: "Login not working"
```
1. Check password meets requirements: Min 8 chars, uppercase, number, special char
2. Check email format: user@example.com
3. Check backend console for error message
4. Try with test account: test@example.com / Test123!@#
```

---

## Detailed Issues & Solutions

### 🔴 BACKEND ISSUES

#### Issue 1: Backend Won't Start

**Error Message**:
```
Exception in thread "main" java.io.IOException: Failed to start the embedded Tomcat server
```

**Cause**: Port 8080 already in use

**Solution**:
```bash
# Check what's using port 8080
netstat -ano | findstr :8080

# Kill the process (replace {PID} with actual process ID)
taskkill /PID {PID} /F

# Try starting again
mvn spring-boot:run
```

---

#### Issue 2: Cannot Connect to Database

**Error Message**:
```
Communications link failure
The last packet sent successfully to the server was 0 milliseconds ago. The driver has not received any packets from the server.
```

**Cause**: MySQL is not running or connection parameters are wrong

**Solution**:
```bash
# Step 1: Start MySQL
net start MySQL80

# Step 2: Verify MySQL is running
netstat -ano | findstr :3306

# Step 3: Test connection
mysql -u root -p
# Password: Shaheen@2006

# Step 4: Check database exists
SHOW DATABASES;
CREATE DATABASE fsad_db;  # If it doesn't exist

# Step 5: Restart backend
mvn spring-boot:run
```

---

#### Issue 3: Tables Not Being Created

**Error Message**:
```
Table 'fsad_db.users' doesn't exist
```

**Cause**: Hibernate DDL-auto not running or database is empty

**Solution**:
```bash
# Verify in application.properties:
spring.jpa.hibernate.ddl-auto=update

# Stop backend
# Delete database
mysql -u root -p
DROP DATABASE fsad_db;
CREATE DATABASE fsad_db;

# Restart backend - tables should auto-create
mvn spring-boot:run

# Verify tables were created
mysql -u root -p
USE fsad_db;
SHOW TABLES;
```

---

#### Issue 4: JWT Token Errors

**Error Message**:
```
Invalid JWT token or JWT claims string is empty
```

**Cause**: Token expired, malformed, or signed with different secret

**Solution**:
```bash
# 1. Clear browser localStorage
# Open DevTools (F12) → Application tab → LocalStorage → delete all

# 2. Logout and login again
# This will generate new token

# 3. Check JWT secret in application.properties matches JWT generation code

# 4. If still failing, check token expiration:
# Default: 86400000ms = 24 hours
# Token should expire 24 hours after creation
```

---

### 🔴 FRONTEND ISSUES

#### Issue 1: Frontend Won't Start

**Error Message**:
```
Error: ENOENT: no such file or directory
```

**Cause**: node_modules not installed or corrupted

**Solution**:
```bash
cd c:\Users\Hp\Downloads\FSAD-main\FSAD-main

# Option 1: Fresh install
rm -rf node_modules package-lock.json
npm install
npm run dev

# Option 2: Just reinstall
npm install
npm run dev

# Option 3: Use npm cache clean
npm cache clean --force
npm install
npm run dev
```

---

#### Issue 2: Port 5173 Already in Use

**Error Message**:
```
Port 5173 is in use. Trying another one...
```

**Cause**: Another process using port 5173 or previous Vite instance still running

**Solution**:
```bash
# Find process using port 5173
netstat -ano | findstr :5173

# Kill it
taskkill /PID {PID} /F

# Restart frontend
npm run dev

# Or use different port
npm run dev -- --port 3000
```

---

#### Issue 3: Cannot Connect to Backend API

**Error Message** (in DevTools Console):
```
Failed to fetch
TypeError: Failed to fetch
```

**Cause**: .env file incorrect or backend not running

**Solution**:
```bash
# Step 1: Check .env file exists
type .env
# Should output:
# VITE_API_URL=http://localhost:8080/api

# Step 2: Verify backend is running
# In another terminal:
curl http://localhost:8080/api/products

# Step 3: Check DevTools Network tab
# F12 → Network → Make a request → Check URL
# URL should start with: http://localhost:8080/api/

# Step 4: If URL is wrong, check .env file
# It should be: VITE_API_URL=http://localhost:8080/api
# NOT: VITE_API_URL=http://localhost:3001/api

# Step 5: Restart frontend after fixing .env
npm run dev
```

---

#### Issue 4: CORS Error

**Error Message**:
```
Access to XMLHttpRequest at 'http://localhost:8080/api/products' from origin 'http://localhost:5173' has been blocked by CORS policy
```

**Cause**: Backend CORS not configured for frontend URL

**Solution**:
```bash
# Check backend SecurityConfig has CORS enabled
# File: src/main/java/config/SecurityConfig.java

# Should have:
@Bean
public CorsConfigurationSource corsConfigurationSource() {
    CorsConfiguration configuration = new CorsConfiguration();
    configuration.setAllowedOrigins(Arrays.asList("http://localhost:5173"));
    configuration.setAllowedMethods(Arrays.asList("*"));
    configuration.setAllowedHeaders(Arrays.asList("*"));
    configuration.setAllowCredentials(true);
    // ...
}

# If not there, add it and restart backend
mvn spring-boot:run
```

---

#### Issue 5: Form Validation Not Working

**Error Message**:
```
No validation feedback or form submits with invalid data
```

**Cause**: Validation functions not imported correctly

**Solution**:
```javascript
// In your component, check you have:
import { validateEmail, validatePassword } from '../utils/validation';

// Usage:
const emailError = validateEmail(email);
if (emailError) {
  console.log('Email invalid:', emailError);
}

// For full form validation:
const rules = {
  name: { required: true, minLength: 3 },
  email: { required: true, email: true },
  password: { required: true, minLength: 8 }
};

const errors = validateForm(formData, rules);
if (Object.keys(errors).length > 0) {
  console.log('Form has errors:', errors);
}
```

---

#### Issue 6: Components Not Rendering

**Error Message** (in DevTools):
```
TypeError: Cannot read property 'map' of undefined
// or
Uncaught Error in component
```

**Cause**: API not returning expected data structure

**Solution**:
```javascript
// Add console logging to debug
useEffect(() => {
  productService.getProducts()
    .then(data => {
      console.log('API Response:', data);  // Check structure
      setProducts(data);
    })
    .catch(error => {
      console.error('API Error:', error);
      setError(error.message);
    });
}, []);

// Verify data structure matches component expectations
// Check in DevTools → Network tab → API response
```

---

### 🔴 DATABASE ISSUES

#### Issue 1: MySQL Service Won't Start

**Error Message**:
```
The service did not respond to the start or control request in a timely fashion.
```

**Cause**: MySQL service corrupted or port conflict

**Solution**:
```bash
# Restart Windows MySQL service
net stop MySQL80
net start MySQL80

# Or restart via Services
services.msc
# Find "MySQL80"
# Right-click → Restart

# If still failing, restart computer
shutdown /r /t 0

# After restart:
net start MySQL80
```

---

#### Issue 2: Cannot Access MySQL Database

**Error Message**:
```
Access denied for user 'root'@'localhost'
```

**Cause**: Wrong password or user doesn't exist

**Solution**:
```bash
# Check credentials in application.properties:
# spring.datasource.username=root
# spring.datasource.password=Shaheen@2006

# Try logging in manually:
mysql -u root -p
# Password: Shaheen@2006

# If access denied, reset MySQL password:
# 1. Stop MySQL service: net stop MySQL80
# 2. Start with password reset: mysql --skip-grant-tables
# 3. In MySQL shell:
FLUSH PRIVILEGES;
ALTER USER 'root'@'localhost' IDENTIFIED BY 'Shaheen@2006';
EXIT;

# 4. Start normal MySQL: net start MySQL80
```

---

#### Issue 3: Database File Corruption

**Error Message**:
```
InnoDB: Database page corruption detected
```

**Cause**: Database file corrupted (rare)

**Solution**:
```bash
# Option 1: Backup and restore
# 1. Export database before it corrupts completely
mysqldump -u root -p fsad_db > backup.sql

# 2. Drop corrupted database
mysql -u root -p
DROP DATABASE fsad_db;

# 3. Recreate fresh database
CREATE DATABASE fsad_db;
EXIT;

# 4. Restart backend (Hibernate will recreate tables)
mvn spring-boot:run

# Option 2: Reset everything
# 1. Stop MySQL: net stop MySQL80
# 2. Delete data files: C:\ProgramData\MySQL\MySQL Server 8.0\Data\fsad_db\
# 3. Start MySQL: net start MySQL80
# 4. Restart backend
```

---

### 🔴 AUTHENTICATION ISSUES

#### Issue 1: Login Always Fails

**Error Message**:
```
Authentication failed or Invalid credentials
```

**Cause**: Wrong email/password or user doesn't exist in database

**Solution**:
```bash
# Step 1: Check if user exists in database
mysql -u root -p
USE fsad_db;
SELECT * FROM users WHERE email = 'test@example.com';

# Step 2: If no users, create test user:
# Register through frontend with:
# Email: test@example.com
# Password: Test123!@#
# Role: CUSTOMER

# Step 3: Try login again

# Step 4: Check frontend localStorage is empty
# DevTools → Application → LocalStorage → Clear all
```

---

#### Issue 2: Token Expires Immediately

**Error Message**:
```
Redirect to login page right after login
// or
401 Unauthorized
```

**Cause**: Token expiration time is wrong or system clock is off

**Solution**:
```bash
# Step 1: Check JWT expiration in backend
# In application.properties:
app.jwtExpirationMs=86400000
# (That's 24 hours in milliseconds)

# Step 2: Check system time is correct
# Windows: Date/Time settings should be automatic
# If manual, set to correct time

# Step 3: If issue persists, increase expiration temporarily
app.jwtExpirationMs=604800000
# (That's 7 days for testing)

# Step 4: Restart backend and clear browser cache
# Ctrl+Shift+R in browser
```

---

#### Issue 3: Protected Routes Show Login Page

**Error Message**:
```
Always redirects to /login even after login
```

**Cause**: useAuth hook is not recognizing token

**Solution**:
```javascript
// Check AuthContext.jsx has:
import jwt_decode from 'jwt-decode';

// Check token validation function:
const isTokenValid = () => {
  if (!token) return false;
  try {
    const decoded = jwt_decode(token);
    return decoded.exp * 1000 > Date.now();
  } catch (error) {
    return false;
  }
};

// Or manually check localStorage:
// DevTools → Application → LocalStorage → Check 'token' exists
// Check it starts with 'eyJ'
```

---

### 🔴 NETWORK & CONNECTIVITY ISSUES

#### Issue 1: Network Tab Shows Failed Requests

**Error Message**:
```
Request failed with status 0
Preflight request failed with status 408
```

**Cause**: Backend not running or network issue

**Solution**:
```bash
# Step 1: Check backend is running
# Terminal should show: "Tomcat started on port(s): 8080"

# Step 2: Test backend directly
curl http://localhost:8080/api/products

# Step 3: Check firewall isn't blocking port 8080
# Windows Firewall → Allow app through firewall
# Or disable temporarily: netsh advfirewall set allprofiles state off

# Step 4: Verify localhost resolves correctly
ping localhost

# Step 5: Try with 127.0.0.1 instead of localhost
# In .env: VITE_API_URL=http://127.0.0.1:8080/api
```

---

#### Issue 2: Requests Timing Out

**Error Message**:
```
Request timeout (408 or 504 status)
Request takes more than 30 seconds
```

**Cause**: Backend is slow or overloaded

**Solution**:
```bash
# Step 1: Check backend is responding
# In backend terminal, check for errors

# Step 2: Check database is responding
mysql -u root -p
SELECT * FROM users;
# If this is slow, database has issue

# Step 3: Restart all services
# 1. Stop backend (Ctrl+C)
# 2. Stop frontend (Ctrl+C)
# 3. Restart backend: mvn spring-boot:run
# 4. Restart frontend: npm run dev

# Step 4: Check for infinite loops or deadlocks
# Look in backend console for stack traces
```

---

### 🔴 PERFORMANCE ISSUES

#### Issue 1: Slow Page Load

**Solution**:
```bash
# Check DevTools → Performance tab
# 1. Look for long running tasks
# 2. Check network waterfall
# 3. Check JavaScript execution time

# Fix slow API:
# 1. Add pagination to product list
# 2. Add caching
# 3. Add database indexes

# Optimize frontend:
# 1. Use React.memo for components
# 2. Use useCallback for functions
# 3. Lazy load heavy components
```

---

#### Issue 2: High Memory Usage

**Solution**:
```bash
# Backend (Java):
# Increase heap: mvn spring-boot:run -Dmaven.surefire.plugin.argLine="-Xmx512m"

# Frontend:
# 1. Clear browser cache regularly
# 2. Close unused browser tabs
# 3. Restart Node.js process

# Database:
# 1. Run OPTIMIZE TABLE on MySQL
# 2. Add indexes to frequently searched columns
```

---

## 📋 Quick Reference Checklist

### Before Starting Development
- [ ] MySQL running: `net start MySQL80`
- [ ] Database exists: `fsad_db` created
- [ ] Backend started: `mvn spring-boot:run`
- [ ] Frontend started: `npm run dev`
- [ ] http://localhost:5173 loads
- [ ] DevTools console shows no errors
- [ ] Network tab shows API calls 200 status

### Before Committing Code
- [ ] Test registration works
- [ ] Test login works
- [ ] Test product fetch
- [ ] Test cart operations
- [ ] DevTools console has no errors
- [ ] Page is responsive (use mobile view)

### After Major Changes
- [ ] Clear browser cache: Ctrl+Shift+R
- [ ] Clear localStorage: DevTools → Application → Clear All
- [ ] Restart backend
- [ ] Restart frontend
- [ ] Test critical paths

---

## 📞 Getting More Help

### Where to Look

| Problem Type | Check |
|--------------|-------|
| Backend errors | Eclipse console or terminal where mvn runs |
| Frontend errors | DevTools → Console tab (F12) |
| Network errors | DevTools → Network tab (F12) |
| API Response errors | Network tab → click request → Response tab |
| Database errors | MySQL command line |
| Port conflicts | `netstat -ano \| findstr :{PORT}` |

### Debug Process

1. **Identify the Problem**: Where does it fail? (frontend, backend, database, network)
2. **Check Relevant Logs**: Console, Network tab, MySQL terminal
3. **Find Root Cause**: Read error message carefully
4. **Apply Solution**: Follow solution from above
5. **Verify Fix**: Restart services and test
6. **Document**: Note what worked for future reference

---

## 🆘 Emergency Reset

If everything is broken and you want to start fresh:

```bash
# 1. Kill all processes
taskkill /F /IM java.exe           # Kill backend
taskkill /F /IM node.exe           # Kill frontend

# 2. Stop MySQL
net stop MySQL80

# 3. Clear database
mysql -u root -p
DROP DATABASE fsad_db;
CREATE DATABASE fsad_db;
EXIT;

# 4. Start MySQL
net start MySQL80

# 5. Start backend
cd BackendFullStack/BackendFullStack
mvn spring-boot:run

# 6. In new terminal, start frontend
cd FSAD-main/FSAD-main
npm run dev

# 7. Test at http://localhost:5173
```

---

**Still stuck? Try these resources:**
- Read relevant sections in [DEVELOPMENT_GUIDE.md](./DEVELOPMENT_GUIDE.md)
- Check [API_TESTING_GUIDE.md](./API_TESTING_GUIDE.md) for API issues
- Review [BACKEND_INTEGRATION.md](./BACKEND_INTEGRATION.md) for architecture insights
- Clear browser cache: `Ctrl+Shift+R`
- Restart all services

**Remember**: 80% of issues are solved by:
1. Restarting services
2. Clearing cache
3. Checking .env configuration
4. Verifying ports are not in use
