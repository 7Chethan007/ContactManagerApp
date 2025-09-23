# 🧪 Complete API Testing Documentation

## 📊 Testing Overview

This document contains comprehensive testing results for the Contact Manager API. All endpoints have been thoroughly tested using Thunder Client with detailed screenshots and examples.

### Testing Summary

| Category | Tests | Status | Screenshots |
|----------|-------|--------|-------------|
| User Management | 3 endpoints | ✅ All Passing | 3 screenshots |
| Contact Operations | 5 endpoints | ✅ All Passing | 6 screenshots |
| Error Scenarios | 4 test cases | ✅ All Passing | 4 screenshots |
| **Total** | **12 test cases** | **✅ 100% Success** | **13 screenshots** |

---

## 📸 Complete Testing Screenshots

### 🔐 User Management Tests

| Test | Screenshot | Description | Status |
|------|------------|-------------|--------|
| User Registration | ![User Registration](./public/screenshots/01_user_registration.png) | Register new user with username, email, and password | ✅ |
| User Login | ![User Login](./public/screenshots/02_user_login.png) | Login with email and password, receive JWT token | ✅ |
| Current User | ![Current User](./public/screenshots/03_current_user.png) | Get current user details (protected route) | ✅ |

### 👥 Contact Management Tests

| Test | Screenshot | Description | Status |
|------|------------|-------------|--------|
| Get All Contacts (Empty) | ![Get Empty Contacts](./public/screenshots/04_get_all_contacts_empty.png) | Retrieve contacts when none exist | ✅ |
| Create First Contact | ![Create Contact 1](./public/screenshots/05_create_contact_1.png) | Create new contact with name, email, phone | ✅ |
| Create Second Contact | ![Create Contact 2](./public/screenshots/06_create_contact_2.png) | Create another contact | ✅ |
| Get All Contacts (With Data) | ![Get Contacts](./public/screenshots/07_get_all_contacts_with_data.png) | Retrieve all user's contacts | ✅ |
| Get Single Contact | ![Get Single Contact](./public/screenshots/08_get_single_contact.png) | Get specific contact by ID | ✅ |
| Update Contact | ![Update Contact](./public/screenshots/09_update_contact.png) | Update existing contact information | ✅ |
| Delete Contact | ![Delete Contact](./public/screenshots/10_1_delete_contact.png) | Delete contact by ID | ✅ |
| Delete Confirmation | ![Delete Confirmation](./public/screenshots/10_2_deletion_check.png) | Verify contact deletion | ✅ |

### 🚨 Error Handling Tests

| Test | Screenshot | Description | Status |
|------|------------|-------------|--------|
| Contact Not Found | ![Not Found](./public/screenshots/11_contact_not_found.png) | 404 error for invalid contact ID | ✅ |
| Invalid Route | ![Invalid Route](./public/screenshots/12_invalid_route.png) | 404 error for non-existent endpoint | ✅ |
| Missing Fields | ![Missing Fields](./public/screenshots/13_missing_required_fields.png) | 400 error for incomplete data | ✅ |
| Invalid Credentials | ![Invalid Credentials](./public/screenshots/14_invalid_credentials.png) | 401 error for wrong login credentials | ✅ |

---

## 📚 Complete API Reference

### 🔗 Base URL
```
http://localhost:5000/api
```

### 🔐 Authentication Endpoints

#### 1. Register User
```http
POST /api/users/register
Content-Type: application/json

{
  "username": "testuser",
  "email": "test@example.com",
  "password": "password123"
}
```
**Response (201 Created):**
```json
{
  "_id": "user_id",
  "username": "testuser",
  "email": "test@example.com",
  "createdAt": "2025-09-23T04:36:11.380Z",
  "updatedAt": "2025-09-23T04:36:11.380Z"
}
```

#### 2. Login User
```http
POST /api/users/login
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "password123"
}
```
**Response (200 OK):**
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### 3. Get Current User
```http
GET /api/users/current
Authorization: Bearer <jwt_token>
Content-Type: application/json
```
**Response (200 OK):**
```json
{
  "_id": "user_id",
  "username": "testuser", 
  "email": "test@example.com"
}
```

### 👥 Contact Management Endpoints

**Note**: All contact endpoints require Bearer token authentication

#### 4. Get All Contacts
```http
GET /api/contacts
Authorization: Bearer <jwt_token>
Content-Type: application/json
```
**Response (200 OK):**
```json
[
  {
    "_id": "contact_id",
    "name": "John Doe",
    "email": "john.doe@example.com",
    "phone": "+1-555-123-4567",
    "user_id": "user_id",
    "createdAt": "2025-09-23T04:30:00Z",
    "updatedAt": "2025-09-23T04:30:00Z"
  }
]
```

#### 5. Create Contact
```http
POST /api/contacts
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john.doe@example.com", 
  "phone": "+1-555-123-4567"
}
```
**Response (201 Created):**
```json
{
  "_id": "contact_id",
  "name": "John Doe",
  "email": "john.doe@example.com",
  "phone": "+1-555-123-4567",
  "user_id": "user_id",
  "createdAt": "2025-09-23T04:30:00Z",
  "updatedAt": "2025-09-23T04:30:00Z"
}
```

#### 6. Get Single Contact
```http
GET /api/contacts/:id
Authorization: Bearer <jwt_token>
Content-Type: application/json
```
**Response (200 OK):**
```json
{
  "_id": "contact_id",
  "name": "John Doe",
  "email": "john.doe@example.com",
  "phone": "+1-555-123-4567",
  "user_id": "user_id",
  "createdAt": "2025-09-23T04:30:00Z",
  "updatedAt": "2025-09-23T04:30:00Z"
}
```

#### 7. Update Contact
```http
PUT /api/contacts/:id
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "name": "John Doe Updated",
  "email": "john.doe.updated@example.com",
  "phone": "+1-555-111-2222"
}
```
**Response (200 OK):**
```json
{
  "_id": "contact_id",
  "name": "John Doe Updated",
  "email": "john.doe.updated@example.com",
  "phone": "+1-555-111-2222",
  "user_id": "user_id",
  "createdAt": "2025-09-23T04:30:00Z",
  "updatedAt": "2025-09-23T04:36:45.123Z"
}
```

#### 8. Delete Contact
```http
DELETE /api/contacts/:id
Authorization: Bearer <jwt_token>
Content-Type: application/json
```
**Response (200 OK):**
```json
{
  "_id": "contact_id",
  "name": "John Doe",
  "email": "john.doe@example.com",
  "phone": "+1-555-123-4567"
}
```

---

## 🚨 Error Handling & Status Codes

### Common Error Responses

#### 400 Bad Request - Missing Required Fields
```json
{
  "title": "Validation Error",
  "message": "All the fields are mandatory !",
  "stackTrace": "Error details..."
}
```

#### 401 Unauthorized - Invalid Token
```json
{
  "title": "Unauthorized",
  "message": "Not authorized, no token",
  "stackTrace": "Error details..."
}
```

#### 404 Not Found - Resource Not Found
```json
{
  "title": "Not Found", 
  "message": "Contact not found",
  "stackTrace": "Error details..."
}
```

#### 500 Internal Server Error
```json
{
  "title": "Server Error",
  "message": "Internal server error occurred",
  "stackTrace": "Error details..."
}
```

### Status Code Reference
| Code | Status | Description | Example Screenshot |
|------|--------|-------------|-------------------|
| 200 | OK | Request successful | All GET requests |
| 201 | Created | Resource created | POST requests |
| 400 | Bad Request | Invalid request data | [📸](./public/screenshots/13_missing_required_fields.png) |
| 401 | Unauthorized | Authentication required | [📸](./public/screenshots/14_invalid_credentials.png) |
| 404 | Not Found | Resource not found | [📸](./public/screenshots/11_contact_not_found.png) |
| 500 | Internal Server Error | Server error | Server errors |

---

## 🛠️ Testing Setup Guide

### Using Thunder Client (VS Code)

#### Installation
1. **Install Thunder Client Extension** in VS Code
2. **Open Thunder Client** from the sidebar (Thunder icon)
3. **Create a new request** by clicking the "New Request" button

#### Testing Workflow

**Step 1: Start the Server**
```bash
npm run dev
```
*Ensure the server is running on http://localhost:5000*

**Step 2: User Registration**
```http
POST http://localhost:5000/api/users/register
Content-Type: application/json

{
  "username": "testuser",
  "email": "test@example.com", 
  "password": "password123"
}
```

**Step 3: User Login**
```http
POST http://localhost:5000/api/users/login
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "password123"
}
```
*⚠️ Important: Copy the `accessToken` from the response for subsequent requests*

**Step 4: Test Protected Routes**
For all contact endpoints, add this header:
```
Authorization: Bearer YOUR_ACCESS_TOKEN_HERE
```

### Using cURL Commands

```bash
# 1. Register user
curl -X POST http://localhost:5000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"password123"}'

# 2. Login (save the token from response)
curl -X POST http://localhost:5000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# 3. Create contact (replace TOKEN with actual JWT)
curl -X POST http://localhost:5000/api/contacts \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","phone":"+1-555-123-4567"}'

# 4. Get all contacts
curl -X GET http://localhost:5000/api/contacts \
  -H "Authorization: Bearer TOKEN"

# 5. Update contact (replace CONTACT_ID with actual ID)
curl -X PUT http://localhost:5000/api/contacts/CONTACT_ID \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe Updated","email":"john.updated@example.com"}'

# 6. Delete contact
curl -X DELETE http://localhost:5000/api/contacts/CONTACT_ID \
  -H "Authorization: Bearer TOKEN"
```

---

## 🎯 Testing Best Practices

### Authentication Flow
1. ✅ **Always register first** before testing other endpoints
2. ✅ **Save the JWT token** from login response
3. ✅ **Include Bearer token** in all protected route headers
4. ✅ **Test token expiration** by using old tokens

### Data Validation
1. ✅ **Test required fields** by omitting each field
2. ✅ **Test data types** with invalid formats
3. ✅ **Test field lengths** with very long strings
4. ✅ **Test special characters** in input fields

### Error Scenarios
1. ✅ **Invalid IDs** - Test with non-existent contact IDs
2. ✅ **Malformed requests** - Test with invalid JSON
3. ✅ **Missing headers** - Test without Authorization header
4. ✅ **Wrong HTTP methods** - Test POST on GET endpoints

### Security Testing
1. ✅ **Token validation** - Test with invalid/expired tokens
2. ✅ **User isolation** - Ensure users can't access others' data
3. ✅ **Password security** - Verify passwords are hashed
4. ✅ **Input sanitization** - Test with malicious input

---

## 📞 Troubleshooting

### Common Issues

#### Server Not Starting
```bash
# Check if MongoDB is running
npm run dev

# Check environment variables
cat .env
```

#### Authentication Errors
- ✅ Verify JWT token is included in headers
- ✅ Check token format: `Bearer TOKEN_HERE`
- ✅ Ensure token hasn't expired
- ✅ Verify user is logged in first

#### Database Connection Issues
- ✅ Check MongoDB connection string in `.env`
- ✅ Verify database credentials
- ✅ Ensure network connectivity to MongoDB

#### Request Failures
- ✅ Verify request method (GET, POST, PUT, DELETE)
- ✅ Check request headers include `Content-Type: application/json`
- ✅ Ensure request body is valid JSON
- ✅ Check server logs for detailed error messages

---

## 📊 Test Results Summary

### ✅ All Tests Passed Successfully

**Total Tests**: 12  
**Passed**: 12  
**Failed**: 0  
**Success Rate**: 100%

**Test Categories:**
- 🔐 **User Authentication**: 3/3 ✅
- 👥 **Contact Management**: 5/5 ✅  
- 🚨 **Error Handling**: 4/4 ✅

**Screenshot Documentation**: Complete (13 screenshots)

---

⭐ **All endpoints tested and verified working!** ⭐

This comprehensive testing ensures the Contact Manager API is production-ready with robust error handling, security, and functionality.
