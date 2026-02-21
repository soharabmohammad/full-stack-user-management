# Setup Checklist - User Management System

Print this out or follow along on your computer!

---

## PRE-INSTALLATION CHECKLIST

Before you start, make sure you have:

### System Requirements
- [ ] Windows 10 or later
- [ ] At least 2GB free disk space
- [ ] Internet connection (to download dependencies)

### Required Software
- [ ] **Node.js v18+** - Download from https://nodejs.org/
  - [ ] Verify installation: `node --version`
  - [ ] Verify npm: `npm --version`
  
- [ ] **pnpm** - Package manager
  - [ ] Install: `npm install -g pnpm`
  - [ ] Verify: `pnpm --version`
  
- [ ] **MySQL Server** - Database
  - [ ] Option A: XAMPP (https://www.apachefriends.org/)
  - [ ] Option B: MySQL standalone (https://dev.mysql.com/downloads/mysql/)
  - [ ] Verify MySQL is running
  
- [ ] **VS Code** - Code editor
  - [ ] Download from https://code.visualstudio.com/
  - [ ] Install extensions (optional):
    - [ ] ES7+ React/Redux/React-Native snippets
    - [ ] Prettier - Code formatter
    - [ ] Thunder Client (for API testing)

---

## STEP 1: Extract Project

- [ ] Locate the downloaded ZIP file
- [ ] Right-click on ZIP file
- [ ] Select "Extract All..."
- [ ] Choose destination folder (e.g., `C:\Users\YourName\Projects\`)
- [ ] Click "Extract"
- [ ] Wait for extraction to complete
- [ ] Verify folder contains: `app`, `components`, `lib`, `scripts`, `package.json`, etc.

**Time**: 2-3 minutes

---

## STEP 2: Open in VS Code

- [ ] Open VS Code
- [ ] Click: File → Open Folder
- [ ] Navigate to extracted project folder
- [ ] Click: "Select Folder"
- [ ] Wait for VS Code to load project
- [ ] Verify file explorer shows project structure

**Time**: 1 minute

---

## STEP 3: Install Dependencies

- [ ] Open Terminal in VS Code (Ctrl + ~)
- [ ] Terminal should show: `PS C:\path\to\project>`
- [ ] Run command: `pnpm install`
- [ ] Watch for messages as dependencies install
- [ ] Do NOT close the terminal while running
- [ ] Wait for completion (messages will say "done" or "packages installed")

**Expected output**:
```
Progress: resolved 150, reused 145, downloaded 5, added 42, built 0, [time]
```

**Time**: 2-3 minutes

---

## STEP 4: Create Environment File

- [ ] In file explorer, locate `.env.example` file
- [ ] Right-click `.env.example`
- [ ] Select: Copy
- [ ] Right-click in same folder
- [ ] Select: Paste
- [ ] Rename new file from `.env.example - Copy` to `.env.local`
- [ ] Verify file is named exactly `.env.local`

**Alternative - Terminal method**:
```bash
copy .env.example .env.local
```

---

## STEP 5: Configure Environment Variables

- [ ] Open `.env.local` file in VS Code (double-click)
- [ ] You should see:
```
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=user_management
JWT_SECRET=your-secret-key-change-in-production
NODE_ENV=development
```

### MySQL Configuration

**If using XAMPP (MySQL default)**:
- [ ] DB_HOST: `localhost` (already correct)
- [ ] DB_PORT: `3306` (already correct)
- [ ] DB_USER: `root` (already correct)
- [ ] DB_PASSWORD: Leave empty or your password
- [ ] DB_NAME: `user_management` (already correct)

**If using custom MySQL**:
- [ ] DB_HOST: Your MySQL host (usually `localhost`)
- [ ] DB_PORT: Your MySQL port (usually `3306`)
- [ ] DB_USER: Your MySQL username
- [ ] DB_PASSWORD: Your MySQL password
- [ ] DB_NAME: `user_management` (leave as is)

**JWT Configuration**:
- [ ] JWT_SECRET: Keep as is for development (change in production)

- [ ] Save file (Ctrl + S)

**Time**: 2 minutes

---

## STEP 6: Verify MySQL is Running

### If using XAMPP:
- [ ] Open XAMPP Control Panel
- [ ] Look for MySQL row
- [ ] Check if "Start" button exists next to MySQL
  - [ ] If "Stop" button shows → MySQL is running ✓
  - [ ] If "Start" button shows → Click "Start"
- [ ] Wait for MySQL to start
- [ ] Verify status shows running

### If using MySQL standalone:
- [ ] Open Windows Services (Services.msc)
- [ ] Find "MySQL80" or "MySQL Server"
- [ ] Check if status shows "Running"
- [ ] If not running, right-click and select "Start"

**To verify connection - open Terminal and run**:
```bash
mysql -u root -p
# Press Enter if no password, or enter your password
# If successful, you'll see: mysql>
# Type: EXIT
# And press Enter
```

- [ ] Connection successful

**Time**: 2 minutes

---

## STEP 7: Initialize Database

- [ ] Open Terminal in VS Code (Ctrl + ~)
- [ ] Make sure you're in project directory
- [ ] Run command: `pnpm db:init`
- [ ] Watch terminal output
- [ ] Look for success message: "Database initialized successfully" or similar
- [ ] Do NOT close terminal while running

**Expected output**:
```
Creating database...
✓ Database created
Creating tables...
✓ Users table created
✓ Sessions table created
✓ Database initialized successfully
```

**If error occurs**:
- [ ] Check MySQL is running
- [ ] Check `.env.local` credentials
- [ ] Try connecting manually: `mysql -u root -p`

**Time**: 1-2 minutes

---

## STEP 8: Start Development Server

- [ ] Open Terminal in VS Code (or use existing)
- [ ] Run command: `pnpm dev`
- [ ] Watch for output showing server started
- [ ] Look for: "▲ Next.js 16.1.6" and "ready - started server on 0.0.0.0:3000"
- [ ] Do NOT close terminal (keep server running)

**Expected output**:
```
▲ Next.js 16.1.6
- Local:        http://localhost:3000

✓ Ready in 2.3s
```

**If error about port 3000**:
```bash
# Stop current server (Ctrl + C)
# Start on different port
pnpm dev -- -p 3001
# Then visit http://localhost:3001
```

**Time**: 1 minute

---

## STEP 9: Open in Browser

- [ ] Open your web browser (Chrome, Edge, Firefox)
- [ ] Go to: **http://localhost:3000**
- [ ] Wait for page to load
- [ ] You should see the home page with "Register" and "Login" buttons
- [ ] If blank page, wait 5 seconds and refresh

**Time**: 30 seconds

---

## STEP 10: Test Registration

- [ ] Click "Register" button
- [ ] Enter test email: `test@example.com`
- [ ] Enter password: `TestPassword123!`
- [ ] Enter confirm password: `TestPassword123!`
- [ ] Click "Register" button
- [ ] Wait for response
- [ ] Should see success message or redirect to login

**Troubleshooting**:
- [ ] If error: "User already exists" - try different email
- [ ] If error: "Network error" - make sure pnpm dev is running
- [ ] If error: "Database connection error" - check MySQL is running

**Time**: 1 minute

---

## STEP 11: Test Login

- [ ] Click "Login" link/button
- [ ] Enter email: `test@example.com`
- [ ] Enter password: `TestPassword123!`
- [ ] Click "Login" button
- [ ] Wait for redirect
- [ ] Should see Dashboard page with user list

**Troubleshooting**:
- [ ] If error: "Invalid credentials" - check email/password
- [ ] If error: "Network error" - check server is still running

**Time**: 1 minute

---

## STEP 12: Test Dashboard

- [ ] You should now be on the Dashboard page
- [ ] You should see:
  - [ ] A list of registered users
  - [ ] User count statistics
  - [ ] "View Profile" button
  - [ ] "Logout" button

- [ ] Click "View Profile"
- [ ] You should see your profile information

**Time**: 1 minute

---

## STEP 13: Test Profile

- [ ] On Profile page, click "Edit Profile"
- [ ] Update your name or bio
- [ ] Click "Save Changes"
- [ ] Wait for response
- [ ] Should see success message
- [ ] Go back to see updated information

**Time**: 1 minute

---

## STEP 14: Test Logout

- [ ] Click "Logout" button
- [ ] Should be redirected to home page
- [ ] Try to access http://localhost:3000/dashboard
- [ ] Should redirect to login page (not accessible when logged out)

**Time**: 30 seconds

---

## FINAL VERIFICATION

- [ ] Registration works ✓
- [ ] Login works ✓
- [ ] Dashboard displays users ✓
- [ ] Profile shows correct info ✓
- [ ] Profile updates persist ✓
- [ ] Logout works ✓
- [ ] Protected routes work ✓

---

## TROUBLESHOOTING SUMMARY

| Issue | Solution |
|-------|----------|
| "pnpm not found" | `npm install -g pnpm` |
| "MySQL not found" | Start XAMPP or MySQL service |
| "Port 3000 in use" | `pnpm dev -- -p 3001` |
| "Database error" | Run `pnpm db:init` again |
| "Cannot login" | Check MySQL is running |
| "Blank page" | Wait 10 seconds, refresh, check Terminal |
| "CORS error" | Restart `pnpm dev` |

---

## NEXT STEPS

Once verified, you can:

1. **Customize the UI** - Edit components in `/components`
2. **Add features** - Create new API routes in `/app/api`
3. **Modify database** - Update schema in `scripts/init-db.js`
4. **Deploy** - Use FINAL_SETUP.md for production deployment

---

## ADDITIONAL RESOURCES

- `START_HERE.md` - Quick overview
- `FINAL_SETUP.md` - Detailed setup guide
- `QUICK_START.txt` - Command reference
- `README.md` - Full documentation
- `ERRORS_FIXED.md` - What was fixed

---

## TIME SUMMARY

| Step | Time |
|------|------|
| Setup (Prereqs) | 30 min (one time) |
| Extract | 3 min |
| VS Code | 1 min |
| Install Dependencies | 3 min |
| Environment Setup | 2 min |
| MySQL Setup | 2 min |
| DB Init | 2 min |
| Start Server | 1 min |
| Testing | 5 min |
| **TOTAL** | **22 minutes** |

---

## ✅ COMPLETION

- [ ] All steps completed
- [ ] Application running at http://localhost:3000
- [ ] Can register, login, view profile, logout
- [ ] Ready to use!

**Congratulations!** Your full-stack user management system is up and running! 🎉

---

**Keep this terminal running** with `pnpm dev` to continue using the app.

When done, press `Ctrl + C` to stop the server.

To run again next time, just open Terminal and type: `pnpm dev`
