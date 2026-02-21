# Running the User Management System in VS Code

## Prerequisites

Before running the project, ensure you have the following installed:
- **Node.js** (v18+ recommended) - [Download](https://nodejs.org/)
- **pnpm** (v8+) - Install globally: `npm install -g pnpm`
- **MySQL Server** (v5.7+) - [Download](https://dev.mysql.com/downloads/mysql/)

---

## Step 1: Clone/Open Project in VS Code

```bash
# If cloning from GitHub
git clone <repository-url>
cd user-management-system

# Or simply open the project folder in VS Code
# File → Open Folder → Select the project directory
```

---

## Step 2: Install Dependencies

Open the integrated terminal in VS Code (`Ctrl + `` ` on Windows/Linux or `Cmd + `` ` on Mac) and run:

```bash
pnpm install
```

This will install all required packages including:
- Next.js
- React
- TypeScript
- MySQL client
- bcryptjs for password hashing

---

## Step 3: Configure Environment Variables

1. Create a `.env.local` file in the project root (copy from `.env.example`):

```bash
# Windows (PowerShell)
Copy-Item .env.example .env.local

# Mac/Linux
cp .env.example .env.local
```

2. Edit `.env.local` with your MySQL credentials:

```env
MYSQL_HOST=localhost
MYSQL_USER=root
MYSQL_PASSWORD=your_mysql_password
MYSQL_DATABASE=user_management
MYSQL_PORT=3306
```

3. Generate a JWT secret (run this in terminal):

```bash
# Linux/Mac
openssl rand -base64 32

# Windows PowerShell
[Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes((1..32 | % {[char](Random -Min 33 -Max 126))} | join "")))
```

Copy the output and add to `.env.local`:
```env
JWT_SECRET=your_generated_secret_here
```

---

## Step 4: Setup MySQL Database

### Option A: Using MySQL Command Line

1. Start MySQL service:

```bash
# Windows
net start MySQL80

# Mac (if installed via Homebrew)
brew services start mysql

# Linux
sudo systemctl start mysql
```

2. Create database and run initialization script:

```bash
# Open MySQL CLI
mysql -u root -p

# In MySQL CLI, run:
CREATE DATABASE user_management;
EXIT;

# Back in terminal, run initialization script
pnpm db:init
```

### Option B: Using GUI (MySQL Workbench)

1. Open MySQL Workbench
2. Create new connection to `localhost:3306`
3. Execute the script from `scripts/init-db.js` manually
4. Or run `pnpm db:init` from terminal

---

## Step 5: Start Development Server

In VS Code terminal, run:

```bash
pnpm dev
```

You should see:
```
> next dev

  ▲ Next.js 16.1.6
  - Local:        http://localhost:3000
  - Environments: .env.local

✓ Ready in 2.5s
```

---

## Step 6: Access the Application

1. Open your browser and go to: `http://localhost:3000`
2. You should see the home page with links to:
   - **Register** - Create new user account
   - **Login** - Sign in with existing credentials
   - **Dashboard** - View user info (requires login)
   - **Profile** - Update user profile (requires login)

---

## Common Workflows in VS Code

### Building for Production

```bash
pnpm build
pnpm start
```

### Reset Database (Delete all data)

```bash
pnpm db:reset
```

### Linting Code

```bash
pnpm lint
```

### Stop Development Server

Press `Ctrl + C` in the terminal

---

## Debugging in VS Code

### Enable Debug Mode

Create `.vscode/launch.json`:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Next.js",
      "type": "node",
      "request": "launch",
      "program": "${workspaceFolder}/node_modules/.bin/next",
      "args": ["dev"],
      "console": "integratedTerminal",
      "internalConsoleOptions": "neverOpen"
    }
  ]
}
```

Then press `F5` to start debugging.

### View Console Logs

- Open DevTools in browser: `F12`
- Go to **Console** tab to see client-side logs
- Check VS Code terminal for server-side logs

---

## Testing the Application

### Test Registration
1. Go to `http://localhost:3000/register`
2. Fill in:
   - Email: `test@example.com`
   - Password: `Password123!`
   - Confirm Password: `Password123!`
3. Click "Register"
4. You'll be redirected to login

### Test Login
1. Go to `http://localhost:3000/login`
2. Enter credentials from registration
3. Click "Login"
4. You'll be redirected to dashboard

### Test Profile
1. From dashboard, click "Go to Profile"
2. Update your information
3. Click "Save Changes"
4. Changes should be reflected immediately

---

## Troubleshooting

### Issue: "Cannot find module 'mysql2'"

**Solution**: Run `pnpm install` again to ensure all dependencies are installed

```bash
pnpm install
```

### Issue: "connect ECONNREFUSED 127.0.0.1:3306"

**Solution**: MySQL is not running. Start MySQL:

```bash
# Windows
net start MySQL80

# Mac
brew services start mysql

# Linux
sudo systemctl start mysql
```

### Issue: "Access denied for user 'root'@'localhost'"

**Solution**: Check your MySQL password in `.env.local`:

```bash
mysql -u root -p
# Enter the password you set during MySQL installation
```

### Issue: "Database 'user_management' doesn't exist"

**Solution**: Run the initialization script:

```bash
pnpm db:init
```

### Issue: Port 3000 already in use

**Solution**: Run on a different port:

```bash
pnpm dev -- -p 3001
```

Then access at `http://localhost:3001`

---

## Useful VS Code Extensions

Install these extensions for better development experience:

1. **ES7+ React/Redux/React-Native snippets** - dsznajder.es7-react-js-snippets
2. **Tailwind CSS IntelliSense** - bradlc.vscode-tailwindcss
3. **Thunder Client** - rangav.vscode-thunder-client (for API testing)
4. **MySQL** - cweijan.vscode-mysql-client2
5. **TypeScript Vue Plugin** - Vue.vscode-typescript-vue-plugin

---

## Project Structure Quick Reference

```
project-root/
├── app/
│   ├── api/                 # Backend API routes
│   ├── dashboard/           # Dashboard page
│   ├── login/              # Login page
│   ├── profile/            # Profile page
│   ├── register/           # Register page
│   └── page.tsx            # Home page
├── components/
│   ├── auth/               # Auth components
│   ├── dashboard/          # Dashboard components
│   └── profile/            # Profile components
├── lib/
│   ├── auth.ts             # Authentication utilities
│   ├── db.ts               # Database connection
│   └── validation.ts       # Form validation schemas
├── scripts/
│   └── init-db.js          # Database initialization
└── middleware.ts           # Route protection middleware
```

---

## Next Steps

- Read `README.md` for full project documentation
- Check `SETUP_GUIDE.md` for detailed setup instructions
- Review `PROJECT_INDEX.md` for file structure and purposes
- View `IMPLEMENTATION_SUMMARY.md` for technical details

---

## Quick Commands Reference

| Command | Purpose |
|---------|---------|
| `pnpm install` | Install dependencies |
| `pnpm dev` | Start development server |
| `pnpm build` | Build for production |
| `pnpm start` | Start production server |
| `pnpm lint` | Run ESLint |
| `pnpm db:init` | Initialize database |
| `pnpm db:reset` | Reset database |

---

**Ready to develop!** 🚀 Start with `pnpm dev` and open `http://localhost:3000`
