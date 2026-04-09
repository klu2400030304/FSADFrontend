# Frontend Setup & Installation Guide

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager
- Git (for version control)

## Quick Start

### 1. Install Dependencies

```bash
cd FSAD-main
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### 3. Backend Setup

Ensure your backend is running. The frontend expects the API at `http://localhost:3001/api`

```bash
# In a separate terminal, start your backend
# (example command, adjust based on your backend setup)
cd backend
npm install
npm start
```

## Configuration

### Environment Variables

Create a `.env` file in the project root:

```env
# API Configuration
VITE_API_URL=http://localhost:3001/api

# App Configuration
VITE_APP_NAME=Tribal Crafts
VITE_APP_VERSION=1.0.0

# Feature Flags
VITE_ENABLE_DEBUGGING=true
```

## Project Structure

```
FSAD-main/
├── src/
│   ├── components/       # Reusable components
│   ├── context/         # React Context
│   ├── hooks/           # Custom hooks
│   ├── pages/           # Page components
│   ├── layouts/         # Layout components
│   ├── routes/          # Route definitions
│   ├── services/        # API services
│   ├── styles/          # CSS files
│   ├── utils/           # Utilities
│   ├── App.jsx          # Root component
│   └── main.jsx         # Entry point
├── public/              # Static assets
├── index.html           # HTML template
├── vite.config.js       # Vite config
├── package.json         # Dependencies
└── .env                 # Environment variables
```

## Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint

# Format code (if prettier configured)
npm run format
```

## Key Features

### 1. Authentication System
- **Login/Register**: Email and password-based authentication
- **JWT Tokens**: Secure token-based sessions
- **Role-Based Access**: Customer, Artisan, Admin, Consultant roles
- **Auto Logout**: Automatic token validation and session management

### 2. Shopping Features
- **Browse Products**: Category filtering and search
- **Product Details**: Full product information with images
- **Shopping Cart**: Add/remove items, modify quantities
- **Checkout**: Tax and shipping calculation

### 3. Artisan Features
- **Add Products**: Create and manage products
- **View Orders**: Track customer orders
- **Product Management**: Edit and delete products

### 4. Admin Features
- **Dashboard**: Overview and analytics
- **User Management**: Manage user accounts
- **Order Management**: Process and track orders

### 5. Validation & Error Handling
- **Real-time Form Validation**: Instant feedback on form inputs
- **Error Boundary**: Graceful error handling
- **API Error Management**: Proper error messages for API failures
- **Session Management**: Automatic token validation

## Common Development Tasks

### Adding a New Page

1. Create component file:
```jsx
// src/pages/customer/NewPage.jsx
import { useEffect, useState } from 'react';
import '../../styles/new-page.css';

export default function NewPage() {
  return <div className="new-page">Content</div>;
}
```

2. Add route in `src/routes/AppRoutes.jsx`:
```jsx
<Route path="/new-page" element={
  <CustomerLayout>
    <NewPage />
  </CustomerLayout>
} />
```

### Adding API Integration

1. Create service method:
```javascript
// src/services/customService.js
import apiClient from './apiClient';

const customService = {
  getItems: async () => {
    const response = await apiClient.get('/items');
    return response.data;
  }
};

export default customService;
```

2. Use in component:
```jsx
import customService from '../../services/customService';

function MyComponent() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    customService.getItems()
      .then(setItems)
      .catch(error => console.error(error));
  }, []);

  return <div>{items.map(item => <div key={item.id}>{item.name}</div>)}</div>;
}
```

### Styling Components

1. Create CSS file:
```css
/* src/styles/my-feature.css */
.my-feature {
  padding: 20px;
  background: white;
}

.my-feature-item {
  border: 1px solid #e0e0e0;
  padding: 10px;
}
```

2. Import and use:
```jsx
import '../styles/my-feature.css';

function MyFeature() {
  return <div className="my-feature">...</div>;
}
```

## Testing

### Manual Testing Checklist

- [ ] **Authentication**
  - [ ] User can register with valid credentials
  - [ ] User can login with correct email/password
  - [ ] Invalid credentials show error
  - [ ] Session persists on refresh
  - [ ] Logout clears session

- [ ] **Shopping**
  - [ ] Browse products by category
  - [ ] Add/remove items from cart
  - [ ] Cart total calculates correctly
  - [ ] View product details
  - [ ] Filter products by category

- [ ] **Forms**
  - [ ] Required fields validation
  - [ ] Email format validation
  - [ ] Password strength validation
  - [ ] Real-time error display
  - [ ] Can't submit invalid form

- [ ] **Error Handling**
  - [ ] Network errors show message
  - [ ] API errors show message
  - [ ] Error boundary catches crashes
  - [ ] Can recover from errors

## Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized build in the `dist/` directory.

### Deploy to Hosting

Options for deploying:

1. **Netlify**
```bash
npm run build
# Upload dist/ directory to Netlify
```

2. **Vercel**
```bash
vercel build
vercel deploy
```

3. **GitHub Pages**
```bash
# Build and deploy to GitHub Pages
npm run build
# Create gh-pages branch with dist/ contents
```

## Troubleshooting

### Port Already in Use

If port 5173 is already in use:

```bash
# Use a different port
npm run dev -- --port 3000
```

### Module Not Found Errors

```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
```

### API Connection Issues

1. Check backend is running on port 3001
2. Verify `.env` file has correct API URL
3. Check browser Network tab for failed requests
4. Check browser Console for error messages

### Build Errors

```bash
# Clear build cache
rm -rf dist/
npm run build
```

## Performance Tips

1. **Lazy Load Routes**
```jsx
import { lazy, Suspense } from 'react';
const LazyPage = lazy(() => import('./pages/LazyPage'));

<Suspense fallback={<Loader />}>
  <LazyPage />
</Suspense>
```

2. **Optimize Images**
- Use WebP format when possible
- Compress PNG/JPG files
- Use appropriate image sizes

3. **Code Splitting**
- Vite automatically code splits at route level
- Use dynamic imports for large components

4. **Caching**
- API responses cached in Context
- localStorage for cart and user data

## Logging

### Development Logging

Error and activity logs appear in browser Console:

```javascript
// In development
console.log('User logged in:', user);
console.error('API error:', error);
console.warn('Missing field:', fieldName);
```

### Production Logging

In production, errors are logged but user doesn't see stack traces.

## Next Steps

1. **Backend Connection**: Ensure backend API is running and accessible
2. **Test Workflows**: Go through key user flows
3. **Style Customization**: Update colors/branding as needed
4. **Add More Features**: Build on the foundation with new pages/features

## Additional Resources

- [React Documentation](https://react.dev)
- [React Router Guide](https://reactrouter.com)
- [Axios Documentation](https://axios-http.com)
- [Vite Documentation](https://vitejs.dev)

## Support & Questions

For issues or questions:
1. Check the browser console for errors
2. Review the FRONTEND_IMPLEMENTATION.md guide
3. Check API Network tab for response errors
4. Review component error messages

---

**Happy Coding! 🚀**
