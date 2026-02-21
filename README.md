# User Management System

A full-stack web application for user registration, login, and profile management built with React, Next.js, Node.js, Express.js, and MySQL.

## Features

- **User Registration**: Secure user registration with email and username validation
- **User Login**: JWT-based authentication with HTTP-only cookies
- **User Logout**: Secure session termination
- **Profile Management**: Update user profile information including first name, last name, bio, and profile image
- **Protected Routes**: Middleware-protected pages that require authentication
- **Responsive Design**: Mobile-friendly UI built with Tailwind CSS and shadcn/ui
- **Password Security**: Bcrypt password hashing for secure password storage

## Technology Stack

### Frontend
- **React JS**: Modern UI library
- **Next.js 16**: React framework with server-side rendering
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **shadcn/ui**: High-quality React components
- **React Hook Form**: Form state management
- **Zod**: Schema validation

### Backend
- **Next.js API Routes**: RESTful API endpoints
- **MySQL**: Relational database
- **mysql2**: MySQL client library
- **bcryptjs**: Password hashing
- **jose**: JWT token creation and verification

## Project Structure

```
user-management-system/
├── app/
│   ├── api/
│   │   └── auth/
│   │       ├── register/route.ts
│   │       ├── login/route.ts
│   │       └── logout/route.ts
│   │   └── users/
│   │       └── profile/route.ts
│   ├── dashboard/
│   │   └── page.tsx
│   ├── profile/
│   │   └── page.tsx
│   ├── login/
│   │   └── page.tsx
│   ├── register/
│   │   └── page.tsx
│   ├── page.tsx
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── auth/
│   │   ├── register-form.tsx
│   │   └── login-form.tsx
│   ├── dashboard/
│   │   └── dashboard.tsx
│   ├── profile/
│   │   └── profile-form.tsx
│   └── ui/
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       ├── alert.tsx
│       └── spinner.tsx
├── lib/
│   ├── db.ts
│   ├── auth.ts
│   ├── validation.ts
│   └── utils.ts
├── middleware.ts
├── scripts/
│   └── init-db.js
├── .env.example
├── package.json
└── README.md
```

## Prerequisites

- Node.js (v18 or higher)
- MySQL Server (v5.7 or higher)
- pnpm or npm

## Installation

### 1. Clone the Repository
```bash
git clone <repository-url>
cd user-management-system
```

### 2. Install Dependencies
```bash
pnpm install
# or
npm install
```

### 3. Set Up Environment Variables
Create a `.env.local` file in the root directory:

```bash
cp .env.example .env.local
```

Update the `.env.local` file with your database credentials:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password_here
DB_NAME=user_management
JWT_SECRET=your_secret_key_change_in_production
NODE_ENV=development
```

### 4. Set Up MySQL Database

Make sure MySQL is running on your system. Then run the initialization script:

```bash
node scripts/init-db.js
```

This will create the database and tables automatically.

### 5. Start the Development Server

```bash
pnpm dev
# or
npm run dev
```

The application will be available at `http://localhost:3000`

## API Endpoints

### Authentication

#### Register User
- **POST** `/api/auth/register`
- **Body**: 
  ```json
  {
    "username": "string",
    "email": "string",
    "password": "string",
    "confirmPassword": "string"
  }
  ```
- **Response**: User object with JWT token in cookie

#### Login User
- **POST** `/api/auth/login`
- **Body**:
  ```json
  {
    "email": "string",
    "password": "string"
  }
  ```
- **Response**: User object with JWT token in cookie

#### Logout User
- **POST** `/api/auth/logout`
- **Response**: Success message with cleared cookie

### User Profile

#### Get User Profile
- **GET** `/api/users/profile`
- **Headers**: Requires valid JWT token in cookie
- **Response**: User profile object

#### Update User Profile
- **PUT** `/api/users/profile`
- **Headers**: Requires valid JWT token in cookie
- **Body**:
  ```json
  {
    "firstName": "string (optional)",
    "lastName": "string (optional)",
    "bio": "string (optional)",
    "profileImage": "string (optional)"
  }
  ```
- **Response**: Updated user profile object

## Pages

### Home Page (`/`)
Landing page with features overview and navigation to login/register.

### Register Page (`/register`)
User registration form with validation.

### Login Page (`/login`)
User login form with email and password authentication.

### Dashboard Page (`/dashboard`)
Protected page showing user information and quick actions.

### Profile Page (`/profile`)
Protected page for viewing and editing user profile information.

## Authentication Flow

1. User registers or logs in
2. Server validates credentials and creates a JWT token
3. Token is stored in an HTTP-only cookie
4. Middleware checks for valid token on protected routes
5. User can update profile or logout
6. On logout, cookie is cleared

## Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(255) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  firstName VARCHAR(255),
  lastName VARCHAR(255),
  profileImage VARCHAR(500),
  bio TEXT,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
)
```

### Sessions Table
```sql
CREATE TABLE sessions (
  id VARCHAR(255) PRIMARY KEY,
  userId INT NOT NULL,
  expiresAt DATETIME NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
)
```

## Security Features

- **Password Hashing**: Bcryptjs with 10 salt rounds
- **JWT Authentication**: Secure token-based authentication
- **HTTP-Only Cookies**: Token stored securely in HTTP-only cookies
- **Input Validation**: Zod schema validation for all inputs
- **Protected Routes**: Middleware-based route protection
- **CORS**: Configured for security

## Development

### Running Scripts
```bash
# Database initialization
node scripts/init-db.js

# Build for production
pnpm build

# Start production server
pnpm start

# Lint code
pnpm lint
```

## Troubleshooting

### Database Connection Error
- Ensure MySQL is running
- Check database credentials in `.env.local`
- Verify database name exists

### JWT Token Issues
- Clear browser cookies and try logging in again
- Ensure `JWT_SECRET` is set in `.env.local`

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

## Production Deployment

Before deploying to production:

1. Change `JWT_SECRET` to a strong random string
2. Set `NODE_ENV=production`
3. Use a managed MySQL database (AWS RDS, PlanetScale, etc.)
4. Enable HTTPS
5. Set up proper environment variables
6. Configure CORS for your domain
7. Run database migrations

## License

This project is open source and available under the MIT License.

## Support

For issues and questions, please create an issue in the repository or contact the development team.
