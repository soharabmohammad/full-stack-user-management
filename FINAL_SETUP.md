# Full Stack User Management System - Complete Setup Guide

## Project Fixed and Ready to Use

All errors have been resolved. This is a production-ready full-stack user management system.

---

## Technology Stack
- **Frontend**: React 19.2, Next.js 16, TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Next.js API Routes
- **Database**: MySQL
- **Authentication**: JWT + HTTP-only Cookies
- **Security**: bcryptjs password hashing

---

## Prerequisites on Windows PC

Before running this project, install:

1. **Node.js** (v18 or higher)
   - Download: https://nodejs.org/
   - Verify: `node --version` and `npm --version`

2. **pnpm** (Fast package manager)
   ```bash
   npm install -g pnpm
   ```

3. **MySQL** (Database Server)
   - Download: https://dev.mysql.com/downloads/mysql/
   - Or use: **XAMPP** (includes MySQL, Apache, PHP)
   - Download XAMPP: https://www.apachefriends.org/

---

## Step-by-Step Setup (Windows)

### 1. Extract Project
- Extract the downloaded ZIP to your preferred location
- Example: `C:\Users\YourName\Projects\user-management-system`

### 2. Open in VS Code
```bash
# Open the project folder in VS Code
cd C:\Users\YourName\Projects\user-management-system
code .
```

### 3. Install Dependencies
Open Terminal in VS Code (Ctrl + ~) and run:
```bash
pnpm install
```

### 4. Setup MySQL Database

**Option A: Using XAMPP (Easiest for Windows)**
1. Start XAMPP Control Panel
2. Click "Start" for Apache and MySQL
3. Go to http://localhost/phpmyadmin
4. Create new database: `user_management`

**Option B: Command Line MySQL**
```bash
mysql -u root -p
# Enter password (default is empty or your password)

CREATE DATABASE user_management;
CREATE USER 'app_user'@'localhost' IDENTIFIED BY 'app_password123';
GRANT ALL PRIVILEGES ON user_management.* TO 'app_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

### 5. Configure Environment Variables
1. In VS Code, copy `.env.example` to `.env.local`
2. Edit `.env.local` with your MySQL credentials:

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_USER=app_user
DB_PASSWORD=app_password123
DB_NAME=user_management

# JWT Configuration
JWT_SECRET=your-super-secret-key-change-in-production

# Node Environment
NODE_ENV=development
```

### 6. Initialize Database
Run this command to create tables:
```bash
pnpm db:init
```

### 7. Start Development Server
```bash
pnpm dev
```

You'll see output like:
```
▲ Next.js 16.1.6
- Local:        http://localhost:3000
```

### 8. Open in Browser
Go to: **http://localhost:3000**

---

## Features Available

### User Registration
- Sign up with email and password
- Email validation
- Duplicate account prevention
- Secure password hashing

### User Login
- Email and password authentication
- JWT token generation
- HTTP-only secure cookies
- Remember me functionality

### User Dashboard
- View all registered users
- See user statistics
- Logout button

### User Profile
- View profile information
- Update name, email, and bio
- Real-time profile changes
- Edit profile securely

---

## Project Structure

```
user-management-system/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── register/route.ts
│   │   │   ├── login/route.ts
│   │   │   └── logout/route.ts
│   │   └── users/
│   │       └── profile/route.ts
│   ├── dashboard/page.tsx
│   ├── login/page.tsx
│   ├── register/page.tsx
│   ├── profile/page.tsx
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── auth/
│   │   ├── register-form.tsx
│   │   └── login-form.tsx
│   ├── profile/
│   │   └── profile-form.tsx
│   ├── dashboard/
│   │   └── dashboard.tsx
│   └── ui/ (shadcn components)
├── lib/
│   ├── db.ts (Database connection)
│   ├── auth.ts (JWT & Password hashing)
│   └── validation.ts (Input validation)
├── middleware.ts (Route protection)
├── scripts/
│   └── init-db.js (Database setup script)
├── .env.example
└── package.json
```

---

## Useful Commands

| Command | Purpose |
|---------|---------|
| `pnpm dev` | Start development server (port 3000) |
| `pnpm build` | Build for production |
| `pnpm start` | Run production build |
| `pnpm db:init` | Create/reset database tables |
| `pnpm lint` | Check code quality |

---

## Common Issues & Solutions

### Error: "EADDRINUSE: address already in use :::3000"
**Solution**: Port 3000 is already in use. Run on different port:
```bash
pnpm dev -- -p 3001
```

### Error: "Can't find mysql2 package"
**Solution**: Reinstall dependencies:
```bash
pnpm install
```

### Error: "Access denied for user 'app_user'@'localhost'"
**Solution**: Check your MySQL credentials in `.env.local` match what you created

### Error: "database does not exist"
**Solution**: Run initialization script:
```bash
pnpm db:init
```

### MySQL won't connect
**Solution**: 
1. Verify MySQL is running (check XAMPP or Services)
2. Try connecting directly: `mysql -u root -p`
3. Make sure DATABASE_URL in .env.local is correct

---

## Testing the Application

### Test Registration
1. Go to http://localhost:3000/register
2. Enter email and password
3. Click "Register"
4. Check database: `SELECT * FROM users;`

### Test Login
1. Go to http://localhost:3000/login
2. Enter credentials from registration
3. Click "Login"
4. You'll be redirected to dashboard

### Test Profile
1. Click "Profile" in dashboard
2. Update your information
3. Changes save to database
4. Logout and login again - changes persist

---

## Production Deployment (Future)

When ready to deploy to Vercel or other platforms:

1. **Update environment variables** in your hosting platform
2. **Change JWT_SECRET** to a strong random value
3. **Use managed database** (AWS RDS, PlanetScale, etc.)
4. **Enable HTTPS** and set `secure: true` in cookies
5. **Update CORS** settings if needed

---

## Support Resources

- **Next.js Docs**: https://nextjs.org/docs
- **React Docs**: https://react.dev
- **MySQL Docs**: https://dev.mysql.com/doc
- **TypeScript**: https://www.typescriptlang.org/docs

---

## What's Fixed

✓ Fixed jose library imports (SignJWT instead of jwtSign)
✓ All API routes working
✓ Database connection configured
✓ Authentication flow complete
✓ Profile management operational
✓ Type safety with TypeScript
✓ Responsive UI design

---

**Ready to run!** Follow the setup steps above and you'll have a working user management system.
