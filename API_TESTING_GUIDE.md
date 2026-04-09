# 🧪 API Testing Guide

## Overview
Complete guide for testing all API endpoints with examples for cURL, Postman, and JavaScript/Axios.

---

## 🔑 Authentication Flow

### 1. Register a New User

#### cURL
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "Test123!@#",
    "role": "CUSTOMER"
  }'
```

#### Response
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "CUSTOMER"
  }
}
```

#### JavaScript
```javascript
const response = await fetch('http://localhost:8080/api/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'John Doe',
    email: 'john@example.com',
    password: 'Test123!@#',
    role: 'CUSTOMER'
  })
});

const data = await response.json();
localStorage.setItem('token', data.token);
```

#### Postman
1. Method: **POST**
2. URL: `http://localhost:8080/api/auth/register`
3. Headers:
   ```
   Content-Type: application/json
   ```
4. Body (raw JSON):
   ```json
   {
     "name": "John Doe",
     "email": "john@example.com",
     "password": "Test123!@#",
     "role": "CUSTOMER"
   }
   ```

---

### 2. Login

#### cURL
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "Test123!@#"
  }'
```

#### Response
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "CUSTOMER"
  }
}
```

#### JavaScript
```javascript
const response = await fetch('http://localhost:8080/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'john@example.com',
    password: 'Test123!@#'
  })
});

const data = await response.json();
localStorage.setItem('token', data.token);
```

---

### 3. Get User Profile

#### cURL
```bash
TOKEN="your_jwt_token_here"
curl -X GET http://localhost:8080/api/auth/profile \
  -H "Authorization: Bearer $TOKEN"
```

#### Response
```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "role": "CUSTOMER",
  "createdAt": "2024-01-15T10:30:00Z"
}
```

---

## 📦 Products Endpoints

### 1. Get All Products

#### cURL
```bash
curl -X GET http://localhost:8080/api/products
```

#### Response
```json
[
  {
    "id": 1,
    "name": "Handmade Basket",
    "description": "Beautiful handwoven basket",
    "price": 299.99,
    "category": "Home Decor",
    "imageUrl": "https://example.com/basket.jpg",
    "artisanId": 2,
    "createdAt": "2024-01-15T10:30:00Z"
  },
  {
    "id": 2,
    "name": "Tribal Necklace",
    "description": "Traditional tribal necklace",
    "price": 499.99,
    "category": "Jewelry",
    "imageUrl": "https://example.com/necklace.jpg",
    "artisanId": 3,
    "createdAt": "2024-01-15T10:35:00Z"
  }
]
```

#### JavaScript
```javascript
const response = await fetch('http://localhost:8080/api/products');
const products = await response.json();
console.log(products);
```

---

### 2. Get Product Details

#### cURL
```bash
curl -X GET http://localhost:8080/api/products/1
```

#### Response
```json
{
  "id": 1,
  "name": "Handmade Basket",
  "description": "Beautiful handwoven basket",
  "price": 299.99,
  "category": "Home Decor",
  "imageUrl": "https://example.com/basket.jpg",
  "artisanId": 2,
  "stock": 50,
  "rating": 4.5,
  "reviews": 12,
  "createdAt": "2024-01-15T10:30:00Z"
}
```

---

### 3. Create Product (Artisan Only)

#### cURL
```bash
TOKEN="your_jwt_token_here"
curl -X POST http://localhost:8080/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "name": "New Craft Item",
    "description": "Amazing handmade item",
    "price": 599.99,
    "category": "Art",
    "imageUrl": "https://example.com/item.jpg",
    "stock": 100
  }'
```

#### Response
```json
{
  "success": true,
  "message": "Product created successfully",
  "data": {
    "id": 5,
    "name": "New Craft Item",
    "price": 599.99,
    "artisanId": 2,
    "createdAt": "2024-01-20T15:45:00Z"
  }
}
```

---

### 4. Update Product (Artisan Only)

#### cURL
```bash
TOKEN="your_jwt_token_here"
curl -X PUT http://localhost:8080/api/products/5 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "name": "Updated Craft Item",
    "price": 699.99,
    "stock": 75
  }'
```

---

### 5. Delete Product (Artisan Only)

#### cURL
```bash
TOKEN="your_jwt_token_here"
curl -X DELETE http://localhost:8080/api/products/5 \
  -H "Authorization: Bearer $TOKEN"
```

#### Response
```json
{
  "success": true,
  "message": "Product deleted successfully"
}
```

---

## 🛒 Cart Endpoints

### 1. Get Cart

#### cURL
```bash
TOKEN="your_jwt_token_here"
curl -X GET http://localhost:8080/api/carts \
  -H "Authorization: Bearer $TOKEN"
```

#### Response
```json
{
  "id": 1,
  "userId": 1,
  "items": [
    {
      "id": 101,
      "productId": 1,
      "productName": "Handmade Basket",
      "quantity": 2,
      "price": 299.99,
      "subtotal": 599.98
    }
  ],
  "total": 529.98,
  "tax": 52.99,
  "shipping": 0,
  "grandTotal": 582.97,
  "lastUpdated": "2024-01-20T15:50:00Z"
}
```

---

### 2. Add to Cart

#### cURL
```bash
TOKEN="your_jwt_token_here"
curl -X POST http://localhost:8080/api/carts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "productId": 1,
    "quantity": 2
  }'
```

#### Response
```json
{
  "success": true,
  "message": "Product added to cart",
  "cartItem": {
    "id": 101,
    "productId": 1,
    "quantity": 2,
    "price": 299.99
  }
}
```

---

### 3. Remove from Cart

#### cURL
```bash
TOKEN="your_jwt_token_here"
curl -X DELETE http://localhost:8080/api/carts/101 \
  -H "Authorization: Bearer $TOKEN"
```

---

## 📋 Orders Endpoints

### 1. Place Order

#### cURL
```bash
TOKEN="your_jwt_token_here"
curl -X POST http://localhost:8080/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "shippingAddress": "123 Main Street, City, State 12345",
    "paymentMethod": "CARD",
    "notes": "Please handle with care"
  }'
```

#### Response
```json
{
  "success": true,
  "message": "Order placed successfully",
  "order": {
    "id": 1001,
    "userId": 1,
    "items": 2,
    "total": 599.98,
    "tax": 59.99,
    "shipping": 100.00,
    "grandTotal": 759.97,
    "status": "PENDING",
    "createdAt": "2024-01-20T15:55:00Z"
  }
}
```

---

### 2. Get Orders

#### cURL
```bash
TOKEN="your_jwt_token_here"
curl -X GET http://localhost:8080/api/orders \
  -H "Authorization: Bearer $TOKEN"
```

#### Response
```json
[
  {
    "id": 1001,
    "userId": 1,
    "total": 759.97,
    "status": "DELIVERED",
    "createdAt": "2024-01-20T15:55:00Z",
    "deliveredAt": "2024-01-25T10:30:00Z"
  },
  {
    "id": 1002,
    "userId": 1,
    "total": 299.99,
    "status": "PROCESSING",
    "createdAt": "2024-01-25T12:00:00Z"
  }
]
```

---

### 3. Get Order Details

#### cURL
```bash
TOKEN="your_jwt_token_here"
curl -X GET http://localhost:8080/api/orders/1001 \
  -H "Authorization: Bearer $TOKEN"
```

#### Response
```json
{
  "id": 1001,
  "userId": 1,
  "items": [
    {
      "productId": 1,
      "productName": "Handmade Basket",
      "quantity": 2,
      "price": 299.99,
      "subtotal": 599.98
    }
  ],
  "subtotal": 599.98,
  "tax": 59.99,
  "shipping": 100.00,
  "total": 759.97,
  "status": "DELIVERED",
  "shippingAddress": "123 Main Street, City, State 12345",
  "createdAt": "2024-01-20T15:55:00Z",
  "deliveredAt": "2024-01-25T10:30:00Z"
}
```

---

## ⭐ Reviews Endpoints

### 1. Get Product Reviews

#### cURL
```bash
curl -X GET http://localhost:8080/api/reviews/product/1
```

#### Response
```json
[
  {
    "id": 1,
    "productId": 1,
    "userId": 2,
    "userName": "Jane Smith",
    "rating": 5,
    "comment": "Excellent quality! Highly recommend.",
    "createdAt": "2024-01-18T14:20:00Z"
  },
  {
    "id": 2,
    "productId": 1,
    "userId": 3,
    "userName": "Mike Johnson",
    "rating": 4,
    "comment": "Good product, fast shipping",
    "createdAt": "2024-01-19T09:15:00Z"
  }
]
```

---

### 2. Post Review

#### cURL
```bash
TOKEN="your_jwt_token_here"
curl -X POST http://localhost:8080/api/reviews \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "productId": 1,
    "rating": 5,
    "comment": "Amazing handmade basket! Very satisfied with my purchase."
  }'
```

#### Response
```json
{
  "success": true,
  "message": "Review posted successfully",
  "review": {
    "id": 3,
    "productId": 1,
    "rating": 5,
    "comment": "Amazing handmade basket! Very satisfied with my purchase.",
    "createdAt": "2024-01-20T16:00:00Z"
  }
}
```

---

## 🆔 Admin Endpoints (Admin Only)

### Get All Users

#### cURL
```bash
TOKEN="admin_jwt_token_here"
curl -X GET http://localhost:8080/api/admin/users \
  -H "Authorization: Bearer $TOKEN"
```

---

## 📊 Testing Scenarios

### Scenario 1: Complete User Journey
```bash
# 1. Register
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"User","email":"user@test.com","password":"Pass123!@#","role":"CUSTOMER"}'

# Save the returned token

# 2. Get all products
curl http://localhost:8080/api/products

# 3. Add to cart
curl -X POST http://localhost:8080/api/carts \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"productId":1,"quantity":2}'

# 4. Place order
curl -X POST http://localhost:8080/api/orders \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"shippingAddress":"123 Main St","paymentMethod":"CARD"}'

# 5. Get orders
curl -X GET http://localhost:8080/api/orders \
  -H "Authorization: Bearer $TOKEN"
```

---

## 🔍 Response Status Codes

| Code | Meaning | Example |
|------|---------|---------|
| 200 | OK | Request successful |
| 201 | Created | Resource created |
| 400 | Bad Request | Missing required fields |
| 401 | Unauthorized | Missing/invalid token |
| 403 | Forbidden | Insufficient permissions |
| 404 | Not Found | Resource not found |
| 409 | Conflict | Email already exists |
| 500 | Server Error | Database error |

---

## 💡 Tips for Testing

1. **Save Token**: After login/register, save the token for subsequent requests
2. **Test Role Restrictions**: Use different roles (CUSTOMER, ARTISAN, ADMIN, CONSULTANT)
3. **Check Network Tab**: In browser DevTools, verify request/response details
4. **Use Postman Collections**: Import endpoints and reuse with variables
5. **Test Error Cases**: Try invalid data to test error handling

---

## 🐛 Common Issues and Solutions

### Issue: 401 Unauthorized
```
Solution: Token is missing, expired, or invalid
- Check token is included in Authorization header
- Format: Authorization: Bearer {token}
- Verify token hasn't expired
```

### Issue: 403 Forbidden
```
Solution: User doesn't have permission
- Creating products requires ARTISAN role
- Admin endpoints require ADMIN role
- Check user role in token
```

### Issue: 400 Bad Request
```
Solution: Invalid request data
- Check all required fields are included
- Verify email format: user@example.com
- Verify password meets complexity: Pass123!@#
```

---

## 📚 Postman Collection Import

You can import all these endpoints into Postman using the JSON collection at `API_COLLECTION.postman.json`.

1. Open Postman
2. Click "Import"
3. Paste the collection JSON
4. Click "Import"
5. Set `base_url` variable to `http://localhost:8080`
6. Start testing!

---

**Happy Testing! 🚀**
