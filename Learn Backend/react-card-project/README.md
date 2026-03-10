# Iconic - Task Management System

A React-based task management system with login/signup functionality for admin and users.

## Features

- **Authentication System**: Login and Signup for both Admin and Users
- **Admin Dashboard**: 
  - Assign tasks to selected users
  - View all registered users
  - See received answers from users
- **User Dashboard**:
  - View assigned tasks
  - Submit answers to tasks
  - View submission history
- **Local Storage**: All data persists in browser's localStorage

## Users

### Admin Account:
- **Username**: admin
- **Password**: admin123

### Demo User Accounts:
1. Username: john_doe | Password: user123
2. Username: jane_smith | Password: user123
3. Username: mike_johnson | Password: user123
4. Username: sarah_williams | Password: user123

## How to Run

```bash
# Navigate to project directory
cd react-card-project

# Install dependencies
npm install

# Start the application
npm start
```

The app will open at http://localhost:3000

## Project Structure

```
react-card-project/
├── src/
│   ├── components/
│   │   ├── Navbar.js
│   │   ├── Login.js
│   │   ├── Signup.js
│   │   ├── AdminDashboard.js
│   │   └── UserDashboard.js
│   ├── context/
│   │   └── AuthContext.js
│   ├── App.js
│   ├── App.css
│   └── index.js
├── public/
│   └── index.html
└── package.json
```

## How It Works

1. **Login/Signup**: Users can login with existing credentials or signup for a new account
2. **Admin Features**:
   - Create tasks and assign them to specific users
   - View all registered users
   - See answers submitted by users
3. **User Features**:
   - View tasks assigned to them
   - Submit answers to tasks
   - Track submission history

