# user-management-api

A simple API built with Express.js for managing users.

## Table of Contents

- [Getting Started](#getting-started)
- [API Endpoints](#api-endpoints)
  - [GET /](#get-)
  - [GET /api/users](#get-apiusers)
  - [GET /api/users/:id](#get-apiusersid)
  - [POST /api/users](#post-apiusers)
  - [PUT /api/users/:id](#put-apiusersid)
  - [DELETE /api/users/:id](#delete-apiusersid)
- [Validation](#validation)
- [Technologies Used](#technologies-used)
- [License](#license)

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/user-management-api.git
   cd user-management-api
2. Install dependencies:
    ```bash
    npm install
3. Start the server:
    ```bash
    npm start

The API will be available at http://localhost:3000.

### API Endpoints
- GET /: Returns a welcome message.
- GET /api/users: Retrieves all users.
- GET /api/users/:id: Retrieves a user by ID.
- POST /api/users: Creates a new user with required fields.
- PUT /api/users/:id: Updates an existing user by ID.
- DELETE /api/users/:id: Deletes a user by ID.

### Validation
- All fields are required for user creation.
- Email must be in a valid format.
- Email and phone number must be unique.

### Technologies Used
- Express.js
- TypeScript

### License
#### Summary

This `README.md` provides a comprehensive overview of your User Management API, including how to get started, detailed API endpoint documentation, validation rules, and technologies used. Adjust the content to fit any specific details of your project as needed!