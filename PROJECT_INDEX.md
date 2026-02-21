# User Management System - Project Index

Complete overview of the full-stack user management application.

## Documentation

- **[QUICKSTART.md](./QUICKSTART.md)** - Get started in 5 minutes
- **[SETUP_GUIDE.md](./SETUP_GUIDE.md)** - Detailed setup instructions with troubleshooting
- **[README.md](./README.md)** - Comprehensive project documentation

## Project Structure

### Backend API (`app/api/`)

#### Authentication Routes
- **`app/api/auth/register/route.ts`** - User registration endpoint
  - POST request with username, email, password
  - Returns JWT token in HTTP-only cookie
  - Validates input and checks for existing users

- **`app/api/auth/login/route.ts`** - User login endpoint
  - POST request with email and password
  - Verifies password and returns JWT token
  - Sets secure HTTP-only cookie

- **`app/api/auth/logout/route.ts`** - User logout endpoint
  - POST request to clear authentication cookie

#### User Routes
- **`app/api/users/profile/route.ts`** - Profile management endpoint
  - GET: Retrieve user profile (requires authentication)
  - PUT: Update user profile information

### Frontend Pages (`app/`)

- **`app/page.tsx`** - Home page with feature overview
- **`app/register/page.tsx`** - User registration page
- **`app/login/page.tsx`** - User login page
- **`app/dashboard/page.tsx`** - Protected dashboard page
- **`app/profile/page.tsx`** - Protected profile management page

### Frontend Components (`components/`)

#### Authentication Components (`components/auth/`)
- **`register-form.tsx`** - Registration form component
  - Form validation and submission
  - Error handling and loading states
  - Link to login page

- **`login-form.tsx`** - Login form component
  - Email and password inputs
  - Error handling with alerts
  - Link to registration page

#### Dashboard Component (`components/dashboard/`)
- **`dashboard.tsx`** - Main dashboard component
  - User information display
  - Quick action buttons
  - Feature cards
  - Logout functionality

#### Profile Component (`components/profile/`)
- **`profile-form.tsx`** - Profile management component
  - Display account information (read-only)
  - Edit profile form
  - Update first name, last name, bio, profile image
  - Success/error notifications

#### UI Components (`components/ui/`)
- **`button.tsx`** - Reusable button component
- **`card.tsx`** - Card container component
- **`input.tsx`** - Form input component
- **`alert.tsx`** - Alert and error notification component
- **`spinner.tsx`** - Loading spinner component

### Utilities and Libraries (`lib/`)

- **`lib/db.ts`** - Database connection and query utilities
  - Connection pool management
  - `executeQuery` function for database operations
  - MySQL2 integration

- **`lib/auth.ts`** - Authentication utilities
  - `hashPassword()` - Bcrypt password hashing
  - `verifyPassword()` - Password verification
  - `signToken()` - JWT token generation
  - `verifyToken()` - JWT token verification
  - Cookie management functions
  - `getCurrentUser()` - Get authenticated user from cookie

- **`lib/validation.ts`** - Zod validation schemas
  - `registerSchema` - Registration form validation
  - `loginSchema` - Login form validation
  - `profileSchema` - Profile update validation
  - TypeScript type exports

- **`lib/utils.ts`** - Utility functions
  - `cn()` - Tailwind CSS class merging

### Configuration Files

- **`middleware.ts`** - Next.js middleware
  - Protects routes requiring authentication
  - Redirects unauthenticated users to login
  - Handles redirect of authenticated users from auth pages

- **`.env.example`** - Environment variables template
  - Database credentials
  - JWT secret
  - Node environment

- **`app/globals.css`** - Global styles
  - Tailwind CSS configuration
  - Design tokens
  - Global typography

### Database Scripts (`scripts/`)

- **`init-db.js`** - Database initialization script
  - Creates database and tables
  - Sets up users table
  - Sets up sessions table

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

## Technology Stack

### Frontend
- React 19.2.4
- Next.js 16.1.6
- TypeScript 5.7.3
- Tailwind CSS 4.1.9
- shadcn/ui Components
- React Hook Form 7.54.1
- Zod 3.24.1

### Backend
- Next.js API Routes
- MySQL2 3.9.0
- bcryptjs 2.4.3
- jose (JWT)

### Development
- Node.js v18+
- pnpm (package manager)
- Lucide Icons
- PostCSS 8.5
- ESLint

## Key Features

### Authentication
- User registration with validation
- Secure login with password verification
- JWT-based authentication
- HTTP-only cookie storage
- Session management

### Profile Management
- View user information
- Edit profile details
- Update bio and profile image
- View account creation date

### Security
- Password hashing with bcryptjs (10 salt rounds)
- JWT token expiration (7 days)
- HTTP-only secure cookies
- Input validation with Zod
- Protected routes via middleware
- CSRF protection via next/navigation

### UI/UX
- Responsive design (mobile-first)
- Clean, modern interface
- Loading states with spinners
- Error notifications with alerts
- Success notifications
- Navigation between pages

## API Documentation

### Register Endpoint
```
POST /api/auth/register
Content-Type: application/json

{
  "username": "string",
  "email": "string",
  "password": "string",
  "confirmPassword": "string"
}

Response: 201 Created
{
  "message": "User registered successfully",
  "user": {
    "id": number,
    "username": "string",
    "email": "string"
  }
}
```

### Login Endpoint
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "string",
  "password": "string"
}

Response: 200 OK
{
  "message": "Login successful",
  "user": {
    "id": number,
    "username": "string",
    "email": "string"
  }
}
```

### Get Profile Endpoint
```
GET /api/users/profile
Authorization: Bearer <JWT_TOKEN>

Response: 200 OK
{
  "user": {
    "id": number,
    "username": "string",
    "email": "string",
    "firstName": "string",
    "lastName": "string",
    "bio": "string",
    "profileImage": "string",
    "createdAt": "ISO8601_DATE"
  }
}
```

### Update Profile Endpoint
```
PUT /api/users/profile
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json

{
  "firstName": "string (optional)",
  "lastName": "string (optional)",
  "bio": "string (optional)",
  "profileImage": "string (optional)"
}

Response: 200 OK
{
  "message": "Profile updated successfully",
  "user": { ... }
}
```

## Development Workflow

1. **Start Dev Server**: `pnpm dev`
2. **Register User**: Navigate to `/register`
3. **Login**: Navigate to `/login`
4. **View Dashboard**: Automatically redirected to `/dashboard`
5. **Edit Profile**: Click "Edit Profile" or navigate to `/profile`
6. **Logout**: Click "Logout" button

## Environment Variables

```env
# Database
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=user_management

# JWT
JWT_SECRET=your_secret_key_here

# Node
NODE_ENV=development
```

## Commands Reference

```bash
# Development
pnpm dev              # Start dev server
pnpm build            # Build for production
pnpm start            # Start production server
pnpm lint             # Run ESLint

# Database
pnpm db:init          # Initialize database
pnpm db:reset         # Reset database
```

## File Statistics

- **Pages**: 5 (home, register, login, dashboard, profile)
- **Components**: 9 (6 custom + 3 forms)
- **API Routes**: 4 (register, login, logout, profile)
- **Utilities**: 4 (db, auth, validation, utils)
- **UI Components**: 5 (button, card, input, alert, spinner)

## Getting Started

1. Read **[QUICKSTART.md](./QUICKSTART.md)** for quick setup
2. Follow **[SETUP_GUIDE.md](./SETUP_GUIDE.md)** for detailed instructions
3. Run `pnpm dev` to start the application
4. Open `http://localhost:3000` in your browser
5. Create an account and explore!

## Support & Troubleshooting

See **[SETUP_GUIDE.md](./SETUP_GUIDE.md#troubleshooting)** for common issues and solutions.

---

Built with ❤️ using React, Next.js, Node.js, and MySQL
