# Daily Finance Backend (Party Information API)

This repository contains the **Node.js backend** for the **Party Information Management System**.  
It provides a secure REST API for managing users and party records with full JWT-based authentication, authorization, and validation.

The backend is designed to be consumed by the React + Redux frontend.

---

## 🚀 Features

- **Authentication & Authorization**
  - User registration and login
  - JWT access & refresh token system
  - Token validation and refresh endpoints
  - Protected routes using authentication middleware

- **Party Information Management**
  - Create party to be inserted to the database
  - Get parties information to be sent to frontend for implementing in React Table

- **Validation & Error Handling**
  - Schema validation using Zod
  - Centralized error handling middleware
  - Custom exception classes for consistent API errors

- **Database Integration**
  - Database connection via MongoDB
  - Party and User models

---

## 🛠️ Tech Stack

- **Runtime:** Node.js  
- **Framework:** Express  
- **Language:** TypeScript  
- **Database:** MongoDB
- **Authentication:** JWT (Access & Refresh Tokens)  
- **Validation:** Zod  
- **Architecture:** MVC-style (Routes → Controllers → Models)

---

## 📂 Project Structure

```text
├── config/        # Database configuration
├── controllers/   # Request handling logic
├── middlewares/   # Auth & error middlewares
├── models/        # Database models & seed data
├── routes/        # API route definitions
├── schemas/       # Zod validation schemas
├── exceptions/    # Custom error classes
├── index.ts       # Application entry point
```

## 🔗 Frontend Infomation

The frontend for this backend for sending the data is

[**Frontend Repository** ](https://github.com/SakarDahal04/Daily-Finance)

Follow the instructions in the frontend repository to configure and start the server.

--- 

### 🗄️ Database Integration

This backend uses **MongoDB** as the database. The connection is configured in `config/db.ts`.  
To run the backend successfully, you need a running MongoDB instance.

#### Steps to set up the database:

1. **Install MongoDB**  
   - **Locally:** Follow instructions for your OS at [MongoDB Download Center](https://www.mongodb.com/try/download/community)  
   - **Or use MongoDB Atlas:** Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)

2. **Obtain the connection URI**  
   - Local MongoDB:  
     ```
     mongodb://localhost:27017/daily_finance
     ```
    - Atlas cluster: Copy the connection string from the cluster dashboard and replace `<password>` with your database user password

3. **Set the connection string in your `.env` file**  
   ```env
    MONGO_URI=your_mongodb_connection_string
    PORT=5000
   
    JWT_SECRET=your-secret-for-access-token
    JWT_REFRESH_SECRET=your-secret-for-refresh-token
    JWT_EXPIRATION=expiration-time-for-access-token
    JWT_REFRESH_EXPIRATION=expiration-time-for-refresh-token

---

## ⚙️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/SakarDahal04/Daily-Finance-Backend.git
   cd inside_cloned_folder

2. **Install the application** 
    ```bash
    npm install

3. **Run the server**
    ```bash
    npm run dev