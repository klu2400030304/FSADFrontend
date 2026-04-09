# Tribal Artisan E-commerce Frontend - Implementation Guide

## Overview

This is a complete React-based frontend for the Tribal Artisan E-commerce Platform. It includes authentication, shopping features, artisan management, and admin controls.

## 🏗️ Project Structure

```
src/
├── components/          # Reusable React components
│   └── common/         # Common UI components
│       ├── Button.jsx
│       ├── FormInput.jsx
│       ├── FormSelect.jsx
│       ├── FormTextarea.jsx
│       ├── Alert.jsx
│       ├── Modal.jsx
│       ├── Loader.jsx
│       ├── ProductCard.jsx
│       └── ErrorBoundary.jsx
├── context/            # React Context for state management
│   ├── AuthContext.jsx
│   ├── CartContext.jsx
│   └── ThemeContext.jsx
├── hooks/              # Custom React hooks
│   ├── useAuth.js
│   ├── useFetch.js
│   └── useRole.js
├── pages/              # Page components
│   ├── auth/           # Authentication pages
│   │   ├── Login.jsx
│   │   └── Register.jsx
│   ├── customer/       # Customer pages
│   │   ├── Home.jsx
│   │   ├── Products.jsx
│   │   ├── Cart.jsx
│   │   ├── ProductDetails.jsx
│   │   ├── Orders.jsx
│   │   └── ...
│   ├── artisan/        # Artisan pages
│   │   ├── Dashboard.jsx
│   │   ├── AddProduct.jsx
│   │   ├── MyProducts.jsx
│   │   └── ...
│   ├── admin/          # Admin pages
│   │   ├── Dashboard.jsx
│   │   ├── ManageUsers.jsx
│   │   └── ...
│   └── consultant/     # Consultant pages
├── layouts/            # Layout components
│   ├── CustomerLayout.jsx
│   ├── ArtisanLayout.jsx
│   ├── AdminLayout.jsx
│   └── ConsultantLayout.jsx
├── routes/             # Routing configuration
│   ├── AppRoutes.jsx
│   └── ProtectedRoute.jsx
├── services/           # API service layer
│   ├── apiClient.js       # Axios API client with interceptors
│   ├── authService.js     # Authentication API
│   ├── productService.js  # Product API
│   ├── orderService.js    # Order API
│   ├── paymentService.js  # Payment API
│   └── reviewService.js   # Review API
├── utils/              # Utility functions
│   ├── validation.js      # Form validation
│   ├── errorHandling.js   # Error handling
│   ├── constants.js       # App constants
│   ├── formatCurrency.js  # Currency formatting
│   └── helpers.js         # Helper functions
└── styles/             # CSS stylesheets
    ├── global.css
    ├── auth.css
    ├── cart.css
    ├── components.css
    └── error-boundary.css
```

## 🔐 Authentication & Security

### JWT Token Management
- **Token Storage**: Stored in localStorage
- **Token Validation**: Automatic validation on app startup and periodically (every 5 minutes)
- **Auto Logout**: Automatically clears session when token expires
- **Request Interceptor**: Automatically adds JWT to all API requests

### Protected Routes
- Uses `ProtectedRoute` component to restrict access
- Role-based access control (customer, artisan, admin, consultant)
- Automatic redirect to login if not authenticated

### Password Requirements
- Minimum 8 characters
- At least 1 uppercase letter
- At least 1 number
- At least 1 special character

## 📋 Form Validation

### Real-time Validation
All form inputs include real-time validation with inline error messages:

```javascript
// Email validation
validateEmail(email)

// Password validation
validatePassword(password)
// Returns: { isValid, minLength, hasUpperCase, hasLowerCase, hasNumber, hasSpecialChar }

// Required field
validateRequired(value)

// Length validation
validateMinLength(value, minLength)
validateMaxLength(value, maxLength)
```

### Form Components
- `FormInput`: Text, email, password, number inputs
- `FormSelect`: Dropdown selects
- `FormTextarea`: Multi-line text input
- `FileUpload`: File upload with validation

## 🛒 Shopping Cart

### Features
- Add/remove products
- Update quantities
- Calculate totals with tax and shipping
- Free shipping on orders over ₹1,000
- Persistent cart (localStorage)
- Cart summary with breakdown

### Cart Operations
```javascript
const { cart, addToCart, removeFromCart, updateQuantity, clearCart, getTotal } = useCart();
```

## 📦 API Integration

### Axios Configuration
- Base URL: `http://localhost:3001/api` (configurable via `.env`)
- Automatic JWT token injection
- Error handling and retry logic
- Session timeout handling

### Services

#### Auth Service
```javascript
authService.login(credentials)
authService.register(userData)
authService.logout()
authService.getProfile()
authService.updateProfile(userData)
authService.verifyToken()
```

#### Product Service
```javascript
productService.getAllProducts(params)
productService.getProductById(id)
productService.createProduct(data)
productService.updateProduct(id, data)
productService.deleteProduct(id)
productService.searchProducts(query)
```

#### Order Service
```javascript
orderService.getAllOrders(params)
orderService.getOrderById(id)
orderService.getMyOrders()
orderService.createOrder(data)
orderService.updateOrderStatus(id, status)
orderService.cancelOrder(id)
```

#### Payment Service
```javascript
paymentService.processPayment(data)
paymentService.getPaymentMethods()
paymentService.verifyPayment(transactionId)
paymentService.getTransactionHistory(params)
```

#### Review Service
```javascript
reviewService.getProductReviews(productId)
reviewService.createReview(data)
reviewService.updateReview(id, data)
reviewService.deleteReview(id)
reviewService.getMyReviews()
```

## ⚠️ Error Handling

### Global Error Handling
- **ErrorBoundary Component**: Catches component rendering errors
- **API Error Interceptor**: Handles all API errors
- **Try-catch blocks**: In async operations

### Error Messages
Predefined error messages for common scenarios:

```javascript
ERROR_MESSAGES.NETWORK_ERROR
ERROR_MESSAGES.INVALID_CREDENTIALS
ERROR_MESSAGES.SESSION_EXPIRED
ERROR_MESSAGES.FORM_INVALID
ERROR_MESSAGES.NOT_FOUND
ERROR_MESSAGES.INTERNAL_SERVER_ERROR
```

### Error Recovery
- Automatic retry for recoverable errors
- User-friendly error messages
- Clear error display in UI
- Recovery options (reload, go home)

## 🎨 UI/UX Components

### Common Components
- **Button**: Primary, secondary variants
- **FormInput**: With validation and error display
- **Alert**: Success, error, warning, info types
- **Modal**: Customizable dialogs
- **Loader**: Loading spinner with overlay
- **ProductCard**: Product display card

### Responsive Design
- Mobile-first approach
- Breakpoints: 480px, 768px, 1024px
- Flexible layouts (CSS Grid, Flexbox)
- Touch-friendly interactions

## 🚀 Getting Started

### Installation
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm lint
```

### Environment Variables
Create `.env` file in project root:

```env
VITE_API_URL=http://localhost:3001/api
VITE_APP_NAME=Tribal Crafts
```

### Backend Connection
Ensure backend is running on `http://localhost:3001`:

```bash
# The frontend will connect to these endpoints:
POST /api/auth/login
POST /api/auth/register
POST /api/auth/logout
GET /api/auth/profile
GET /api/products
GET /api/products/:id
POST /api/orders
GET /api/orders
```

## 🔄 State Management

### Context API Usage
```javascript
// Authentication
const { user, login, register, logout, loading, error } = useAuth();

// Shopping Cart
const { cart, addToCart, removeFromCart, updateQuantity } = useCart();

// Theme
const { theme, toggleTheme } = useTheme();
```

### Context Details
- **AuthContext**: User authentication and profile management
- **CartContext**: Shopping cart operations
- **ThemeContext**: Light/dark theme preference

## 📱 Feature Requirements - Implementation Status

### ✅ Routing
- [x] React Router setup
- [x] Login page
- [x] Register page
- [x] Products page
- [x] Cart page
- [x] Orders page
- [x] Admin dashboard
- [x] Protected routes

### ✅ UI/UX
- [x] Clean responsive design
- [x] CSS styling (auth, cart, components)
- [x] Navigation with theme toggle
- [x] Mobile-responsive layouts
- [x] Error displays

### ✅ Form Validation
- [x] Real-time validation
- [x] Required fields
- [x] Email format validation
- [x] Password rules
- [x] Inline error messages
- [x] Prevent invalid submission

### ✅ Axios Integration
- [x] API client with interceptors
- [x] Async request handling (try-catch)
- [x] All CRUD operations
- [x] Error handling

### ✅ Authentication
- [x] JWT token storage (localStorage)
- [x] Protected routes
- [x] Role-based access control
- [x] Auto-logout on invalid token

### ✅ Session Management
- [x] Login state maintenance
- [x] Automatic token validation
- [x] Session timeout handling
- [x] Token refresh mechanism

### ✅ CRUD Operations
- [x] Display products
- [x] Add product (artisan)
- [x] Delete product
- [x] Add to cart
- [x] Update cart quantities
- [x] Create orders

### ✅ Error Handling
- [x] API error handling
- [x] UI error display
- [x] Error boundary component
- [x] User-friendly messages

## 🔗 API Integration Checklist

Before running the app, ensure backend has these endpoints:

```
Authentication:
✓ POST /api/auth/login
✓ POST /api/auth/register
✓ POST /api/auth/logout
✓ GET /api/auth/profile
✓ GET /api/auth/verify

Products:
✓ GET /api/products
✓ GET /api/products/:id
✓ POST /api/products
✓ PUT /api/products/:id
✓ DELETE /api/products/:id
✓ GET /api/products/artisan/:id

Orders:
✓ GET /api/orders
✓ GET /api/orders/:id
✓ POST /api/orders
✓ PUT /api/orders/:id/status
✓ DELETE /api/orders/:id

Payments:
✓ POST /api/payments/process
✓ GET /api/payments/methods
✓ GET /api/payments/verify/:id

Reviews:
✓ GET /api/reviews/product/:id
✓ POST /api/reviews
✓ PUT /api/reviews/:id
✓ DELETE /api/reviews/:id
```

## 📝 Usage Examples

### Login
```javascript
import { useAuth } from './context/AuthContext';

function LoginComponent() {
  const { login, loading, error } = useAuth();

  const handleLogin = async (credentials) => {
    try {
      await login(credentials);
      // User logged in, context updated
    } catch (err) {
      console.error(err);
    }
  };
}
```

### Add to Cart
```javascript
import { useCart } from './context/CartContext';

function ProductComponent({ product }) {
  const { addToCart } = useCart();

  return (
    <button onClick={() => addToCart(product)}>
      Add to Cart
    </button>
  );
}
```

### Protected Route
```javascript
import ProtectedRoute from './routes/ProtectedRoute';

<ProtectedRoute allowedRoles={['admin']}>
  <AdminDashboard />
</ProtectedRoute>
```

## 🛠️ Customization

### Adding New Pages
1. Create component in appropriate folder (`pages/customer/`, etc.)
2. Add route in `AppRoutes.jsx`
3. Wrap with layout if needed

### Adding New API Service
1. Create service file in `services/`
2. Use `apiClient` for requests
3. Handle errors with try-catch

### Styling
- Global styles: `styles/global.css`
- Feature-specific: `styles/[feature].css`
- Component styles embedded or in `styles/components.css`

## 🔒 Security Best Practices

1. **JWT Storage**: Stored in localStorage (consider sessionStorage for higher security)
2. **HTTPS**: Use HTTPS in production
3. **CORS**: Configure proper CORS headers on backend
4. **Password Hashing**: Backend should hash passwords
5. **XSS Prevention**: React automatically escapes content
6. **CSRF Protection**: Backend should implement CSRF tokens
7. **Rate Limiting**: Backend should implement rate limiting

## 📚 Dependencies

- **react**: ^19.2.0
- **react-dom**: ^19.2.0
- **react-router-dom**: ^7.13.0
- **axios**: ^1.13.5
- **jwt-decode**: ^4.0.0
- **react-hook-form**: ^7.71.2
- **lucide-react**: ^0.575.0

## 🐛 Troubleshooting

### API Connection Issues
- Verify backend is running on `http://localhost:3001`
- Check `.env` file for correct API URL
- Check browser console for error messages

### Authentication Issues
- Clear localStorage and refresh
- Check token expiration
- Verify JWT format in API response

### Form Validation Not Working
- Check console for validation function calls
- Verify input names match validation rules
- Check error display in UI

### CORS Errors
- Backend must include proper CORS headers
- Check backend `.env` configuration
- Verify frontend URL in backend CORS config

## 📞 Support

For issues or questions:
1. Check console logs for error details
2. Review error boundary displays
3. Check API response in Network tab
4. Review documentation files

---

**Last Updated**: April 2026
**Version**: 1.0.0
