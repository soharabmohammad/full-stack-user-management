# Setup Guide - User Management System

This guide will walk you through setting up the User Management System on your local machine.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **MySQL Server** (v5.7 or higher) - [Download](https://dev.mysql.com/downloads/mysql/)
- **pnpm** (recommended) or npm - Install with: `npm install -g pnpm`
- **Git** - [Download](https://git-scm.com/)

## Step 1: Clone and Install

```bash
# Clone the repository
git clone <repository-url>
cd user-management-system

# Install dependencies
pnpm install
```

## Step 2: MySQL Setup

### On macOS (using Homebrew):
```bash
# Install MySQL
brew install mysql

# Start MySQL
brew services start mysql

# Secure installation (optional but recommended)
mysql_secure_installation
```

### On Windows:
Download and run the MySQL installer from https://dev.mysql.com/downloads/mysql/

### On Linux (Ubuntu/Debian):
```bash
sudo apt-get install mysql-server
sudo mysql_secure_installation
```

### Verify MySQL is Running:
```bash
mysql -u root -p
# Enter your root password
```

## Step 3: Configure Environment Variables

Create a `.env.local` file in the project root:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your database credentials:

```env
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_root_password_here
DB_NAME=user_management

# JWT Secret (use a strong random string in production)
JWT_SECRET=your_super_secret_jwt_key_12345

# Node Environment
NODE_ENV=development
```

### Generate a Strong JWT Secret (optional):
```bash
# On macOS/Linux:
openssl rand -base64 32

# This will generate a random string to use as JWT_SECRET
```

## Step 4: Initialize Database

Run the database initialization script:

```bash
node scripts/init-db.js
```

This will:
- Create the `user_management` database
- Create the `users` table
- Create the `sessions` table

**Output should look like:**
```
Creating database...
Database created successfully
Creating users table...
Users table created successfully
Creating sessions table...
Sessions table created successfully
Database initialization completed successfully
```

### Verify Database Creation:
```bash
mysql -u root -p

# After entering password:
SHOW DATABASES;
USE user_management;
SHOW TABLES;
DESCRIBE users;
```

## Step 5: Start Development Server

```bash
pnpm dev
```

The application will start on `http://localhost:3000`

**Output should show:**
```
▲ Next.js 16.1.6
  - Local:        http://localhost:3000
  - Environments: .env.local

✓ Ready in XXms
```

## Step 6: Test the Application

### 1. Open in Browser
Navigate to `http://localhost:3000`

### 2. Create an Account
- Click "Create Account" on the home page
- Fill in the registration form:
  - Username: `testuser`
  - Email: `test@example.com`
  - Password: `Password123`
  - Confirm Password: `Password123`
- Click "Create Account"

### 3. Access Dashboard
You should be automatically redirected to the dashboard. If not, click "Dashboard" in the navigation.

### 4. Update Profile
- Click "Edit Profile" on the dashboard or go to `/profile`
- Update your profile information:
  - First Name: `John`
  - Last Name: `Doe`
  - Bio: `This is my bio`
  - Profile Image: Leave empty or paste a valid image URL
- Click "Save Changes"

### 5. Test Logout
- Click "Logout" button
- You should be redirected to the login page

### 6. Login Again
- Use the same email and password from step 2
- You should be redirected to the dashboard

## Troubleshooting

### Error: "ECONNREFUSED" - MySQL Connection Failed
**Solution:**
```bash
# Check if MySQL is running
brew services list  # macOS
sudo systemctl status mysql  # Linux
mysql -u root -p  # Try to connect manually

# Start MySQL if it's not running
brew services start mysql  # macOS
sudo systemctl start mysql  # Linux
```

### Error: "Access denied for user 'root'@'localhost'"
**Solution:**
- Check your MySQL password in `.env.local`
- Verify you entered the correct password during MySQL installation
- Reset MySQL root password:
  ```bash
  mysqld_safe --skip-grant-tables
  mysql -u root
  FLUSH PRIVILEGES;
  ALTER USER 'root'@'localhost' IDENTIFIED BY 'new_password';
  ```

### Error: "Database already exists"
**Solution:**
- This is normal if you've run the script before
- To reset: Drop the database first
  ```bash
  mysql -u root -p
  DROP DATABASE user_management;
  ```
- Then run the init script again

### Port 3000 Already in Use
**Solution:**
```bash
# On macOS/Linux:
lsof -i :3000
kill -9 <PID>

# On Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Can't Login After Registration
**Solution:**
- Clear browser cookies
- Check `.env.local` JWT_SECRET is set
- Verify database has the user:
  ```bash
  mysql -u root -p
  USE user_management;
  SELECT * FROM users;
  ```

## Development Tips

### Access MySQL Database Directly
```bash
mysql -u root -p
USE user_management;

# View all users
SELECT * FROM users;

# View specific user
SELECT * FROM users WHERE email = 'test@example.com';

# Delete a user (for testing)
DELETE FROM users WHERE email = 'test@example.com';
```

### Enable Debug Logging
In your browser console, you can see API responses:
```javascript
// Check in Network tab to see API responses
```

### Reset Everything
```bash
# Stop the dev server (Ctrl+C)

# Drop the database
mysql -u root -p
DROP DATABASE user_management;

# Reinitialize
node scripts/init-db.js

# Start dev server
pnpm dev
```

## Next Steps

1. **Customize the Application**
   - Edit components in `components/` folder
   - Modify API routes in `app/api/` folder
   - Update styling in `app/globals.css`

2. **Deploy to Production**
   - Deploy to Vercel (recommended for Next.js)
   - Use a managed database (AWS RDS, PlanetScale)
   - Set up environment variables in your hosting platform

3. **Add More Features**
   - Email verification
   - Password reset functionality
   - User roles and permissions
   - Social login integration
   - Two-factor authentication

## Support

If you encounter any issues:
1. Check the troubleshooting section above
2. Review the README.md for more information
3. Check browser console for error messages
4. Check Terminal output for server errors

Good luck with your User Management System! 🚀
