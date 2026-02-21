# Quick Start Guide

Get up and running with the User Management System in 5 minutes!

## Prerequisites
- Node.js v18+
- MySQL Server running
- pnpm or npm

## Installation

### 1. Install Dependencies
```bash
pnpm install
```

### 2. Set Up Environment
```bash
cp .env.example .env.local
```

Edit `.env.local`:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=user_management
JWT_SECRET=your_secret_key
NODE_ENV=development
```

### 3. Initialize Database
```bash
pnpm db:init
```

### 4. Start Development Server
```bash
pnpm dev
```

Visit: `http://localhost:3000`

## Test the Application

1. **Register**: Click "Create Account" and fill out the form
2. **Dashboard**: You'll be automatically redirected to your dashboard
3. **Profile**: Click "Edit Profile" to update your information
4. **Logout**: Click "Logout" to sign out

## Project Structure

```
├── app/
│   ├── api/              # Backend API endpoints
│   ├── dashboard/        # Dashboard page
│   ├── login/            # Login page
│   ├── register/         # Registration page
│   └── profile/          # Profile management
├── components/           # React components
├── lib/                  # Utilities (auth, db, validation)
└── scripts/              # Database initialization
```

## Common Commands

```bash
# Start dev server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start

# Initialize database
pnpm db:init

# Lint code
pnpm lint
```

## Features

✓ User Registration
✓ Secure Login
✓ Profile Management
✓ Password Encryption (Bcrypt)
✓ JWT Authentication
✓ Protected Routes
✓ Responsive Design

## Need Help?

See `SETUP_GUIDE.md` for detailed setup instructions or `README.md` for comprehensive documentation.

---

Happy coding! 🚀
