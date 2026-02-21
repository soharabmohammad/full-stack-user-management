# User Management System - Visual Overview

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                          USER BROWSER                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────────┐  │
│  │  Home Page   │  │  Auth Pages   │  │  Protected Pages         │  │
│  │  - Features  │  │  - Register   │  │  - Dashboard             │  │
│  │  - Links     │  │  - Login      │  │  - Profile               │  │
│  └──────────────┘  └──────────────┘  └──────────────────────────┘  │
└──────────────────────────┬──────────────────────────────────────────┘
                           │ HTTP/HTTPS
                    ┌──────┴──────┐
                    │   Cookies   │
                    │  JWT Token  │
                    └──────┬──────┘
                           │
┌──────────────────────────┴──────────────────────────────────────────┐
│                      NEXT.JS SERVER                                 │
│  ┌────────────────────────────────────────────────────────────┐    │
│  │              MIDDLEWARE (Route Protection)                 │    │
│  │  - Check JWT Token in Cookie                              │    │
│  │  - Redirect Unauthenticated Users                         │    │
│  └────────────────────────────────────────────────────────────┘    │
│  ┌────────────────────────────────────────────────────────────┐    │
│  │                   API ROUTES                               │    │
│  │  ┌──────────────────┐  ┌──────────────────────────────┐   │    │
│  │  │  Auth Routes     │  │  User Routes                │   │    │
│  │  │  - POST register │  │  - GET profile              │   │    │
│  │  │  - POST login    │  │  - PUT profile              │   │    │
│  │  │  - POST logout   │  │                             │   │    │
│  │  └──────────────────┘  └──────────────────────────────┘   │    │
│  └────────────────────────────────────────────────────────────┘    │
│  ┌────────────────────────────────────────────────────────────┐    │
│  │               REACT COMPONENTS                             │    │
│  │  ┌────────────────┐  ┌────────────────────────────────┐   │    │
│  │  │ Auth Forms     │  │ User Pages                     │   │    │
│  │  │ - Register     │  │ - Dashboard                    │   │    │
│  │  │ - Login        │  │ - Profile                      │   │    │
│  │  └────────────────┘  └────────────────────────────────┘   │    │
│  └────────────────────────────────────────────────────────────┘    │
│  ┌────────────────────────────────────────────────────────────┐    │
│  │              UTILITIES & LIBRARIES                         │    │
│  │  ┌──────────┐  ┌────────────┐  ┌──────────────────────┐   │    │
│  │  │ Database │  │ Auth Utils │  │ Validation Schemas   │   │    │
│  │  └──────────┘  └────────────┘  └──────────────────────┘   │    │
│  └────────────────────────────────────────────────────────────┘    │
└──────────────────────────┬──────────────────────────────────────────┘
                           │ TCP/IP (Port 3306)
                           │
┌──────────────────────────┴──────────────────────────────────────────┐
│                      MYSQL DATABASE                                 │
│  ┌────────────────────────────────────────────────────────────┐    │
│  │                    DATABASES                               │    │
│  │  └─ user_management                                        │    │
│  │     ├─ users table (user accounts & profiles)             │    │
│  │     └─ sessions table (session management)                │    │
│  └────────────────────────────────────────────────────────────┘    │
└──────────────────────────────────────────────────────────────────────┘
```

## Data Flow Diagram

### Registration Flow
```
User Input Form
     │
     ├─> Validation (Zod Schema)
     │        │
     │        ├─> Error? ──> Show Error Message
     │        │
     │        └─> Valid
     │             │
     ├─> API POST /api/auth/register
     │        │
     │        ├─> Check Existing User (DB Query)
     │        │        │
     │        │        ├─> User Exists? ──> Return Error
     │        │        │
     │        │        └─> New User
     │        │             │
     │        ├─> Hash Password (bcryptjs)
     │        │        │
     │        ├─> Create User (DB Insert)
     │        │        │
     │        ├─> Generate JWT Token
     │        │        │
     │        ├─> Set HTTP-Only Cookie
     │        │        │
     │        └─> Return User Data
     │
     └─> Redirect to Dashboard
```

### Login Flow
```
User Email & Password
     │
     ├─> Validation (Zod Schema)
     │        │
     │        ├─> Error? ──> Show Error Message
     │        │
     │        └─> Valid
     │             │
     ├─> API POST /api/auth/login
     │        │
     │        ├─> Find User by Email (DB Query)
     │        │        │
     │        │        ├─> User Not Found? ──> Error
     │        │        │
     │        │        └─> User Found
     │        │             │
     │        ├─> Verify Password (bcryptjs)
     │        │        │
     │        │        ├─> Invalid? ──> Error
     │        │        │
     │        │        └─> Valid
     │        │             │
     │        ├─> Generate JWT Token
     │        │        │
     │        ├─> Set HTTP-Only Cookie
     │        │        │
     │        └─> Return User Data
     │
     └─> Redirect to Dashboard
```

### Profile Update Flow
```
User Profile Form
     │
     ├─> Check Authentication (Middleware/Cookie)
     │        │
     │        ├─> No Token? ──> Redirect to Login
     │        │
     │        └─> Valid Token
     │             │
     ├─> Validation (Zod Schema)
     │        │
     │        ├─> Error? ──> Show Error Message
     │        │
     │        └─> Valid
     │             │
     ├─> API PUT /api/users/profile
     │        │
     │        ├─> Verify JWT Token
     │        │        │
     │        │        ├─> Invalid? ──> Return Error
     │        │        │
     │        │        └─> Valid
     │        │             │
     │        ├─> Update User Data (DB Update)
     │        │        │
     │        ├─> Fetch Updated User
     │        │        │
     │        └─> Return Updated User Data
     │
     └─> Show Success Message
```

## Database Schema Diagram

```
┌─────────────────────────────────────────────────┐
│                    users                        │
├─────────────────────────────────────────────────┤
│ PK │ id              INT AUTO_INCREMENT         │
├────┼─────────────────────────────────────────────┤
│ UQ │ username        VARCHAR(255) UNIQUE        │
├────┼─────────────────────────────────────────────┤
│ UQ │ email           VARCHAR(255) UNIQUE        │
├────┼─────────────────────────────────────────────┤
│    │ password        VARCHAR(255) (hashed)      │
├────┼─────────────────────────────────────────────┤
│    │ firstName       VARCHAR(255) NULLABLE      │
├────┼─────────────────────────────────────────────┤
│    │ lastName        VARCHAR(255) NULLABLE      │
├────┼─────────────────────────────────────────────┤
│    │ profileImage    VARCHAR(500) NULLABLE      │
├────┼─────────────────────────────────────────────┤
│    │ bio             TEXT NULLABLE              │
├────┼─────────────────────────────────────────────┤
│    │ createdAt       TIMESTAMP DEFAULT NOW()    │
├────┼─────────────────────────────────────────────┤
│    │ updatedAt       TIMESTAMP ON UPDATE NOW()  │
└─────────────────────────────────────────────────┘
                       1 │
                         │ (has many)
                         │
              ┌──────────┴────────────┐
              │                       │
┌─────────────────────────────────────────────────┐
│                  sessions                       │
├─────────────────────────────────────────────────┤
│ PK │ id              VARCHAR(255)               │
├────┼─────────────────────────────────────────────┤
│ FK │ userId          INT REFERENCES users(id)  │
├────┼─────────────────────────────────────────────┤
│    │ expiresAt       DATETIME                   │
├────┼─────────────────────────────────────────────┤
│    │ createdAt       TIMESTAMP DEFAULT NOW()    │
└─────────────────────────────────────────────────┘
```

## File Structure Tree

```
user-management-system/
│
├── 📁 app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── login/route.ts        (POST login)
│   │   │   ├── register/route.ts     (POST register)
│   │   │   └── logout/route.ts       (POST logout)
│   │   └── users/
│   │       └── profile/route.ts      (GET/PUT profile)
│   │
│   ├── dashboard/
│   │   └── page.tsx                  (Protected dashboard)
│   ├── profile/
│   │   └── page.tsx                  (Protected profile)
│   ├── login/
│   │   └── page.tsx                  (Login page)
│   ├── register/
│   │   └── page.tsx                  (Registration page)
│   │
│   ├── page.tsx                      (Home page)
│   ├── layout.tsx                    (Root layout)
│   └── globals.css                   (Global styles)
│
├── 📁 components/
│   ├── auth/
│   │   ├── login-form.tsx            (Login form)
│   │   └── register-form.tsx         (Registration form)
│   ├── dashboard/
│   │   └── dashboard.tsx             (Dashboard component)
│   ├── profile/
│   │   └── profile-form.tsx          (Profile form)
│   └── ui/                           (shadcn components)
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       ├── alert.tsx
│       └── spinner.tsx
│
├── 📁 lib/
│   ├── db.ts                         (Database utilities)
│   ├── auth.ts                       (Auth utilities)
│   ├── validation.ts                 (Zod schemas)
│   └── utils.ts                      (Helper functions)
│
├── 📁 scripts/
│   └── init-db.js                    (DB initialization)
│
├── 📁 docs/ (Documentation)
│   ├── README.md                     (Main docs)
│   ├── SETUP_GUIDE.md                (Setup guide)
│   ├── QUICKSTART.md                 (Quick start)
│   ├── PROJECT_INDEX.md              (File index)
│   ├── IMPLEMENTATION_SUMMARY.md     (Summary)
│   ├── SYSTEM_OVERVIEW.md            (This file)
│   ├── FILES_CREATED.md              (Created files)
│   └── .env.example                  (Env template)
│
├── middleware.ts                     (Route protection)
├── package.json                      (Dependencies)
├── tsconfig.json                     (TypeScript config)
├── next.config.mjs                   (Next.js config)
├── tailwind.config.ts                (Tailwind config)
└── README.md                         (Project overview)
```

## Authentication Flow (Sequence)

```
┌────────┐                ┌──────────────┐              ┌──────────┐
│ Client │                │  Next.js     │              │  MySQL   │
│        │                │  Server      │              │ Database │
└────────┘                └──────────────┘              └──────────┘
    │                           │                            │
    │  1. Fill Form             │                            │
    ├──────────────────────────>│                            │
    │                           │                            │
    │  2. POST /api/auth/login  │                            │
    ├──────────────────────────>│                            │
    │                           │  3. Validate Input         │
    │                           │  (Zod Schema)             │
    │                           │                            │
    │                           │  4. Query User by Email    │
    │                           ├───────────────────────────>│
    │                           │<───────────────────────────│
    │                           │  5. Return User Data       │
    │                           │                            │
    │                           │  6. Verify Password        │
    │                           │  (bcryptjs)               │
    │                           │                            │
    │                           │  7. Generate JWT Token     │
    │                           │  8. Create HTTP-only       │
    │                           │     Cookie                 │
    │                           │                            │
    │  9. 200 OK + Cookie       │                            │
    │<──────────────────────────┤                            │
    │                           │                            │
    │  10. Store Cookie         │                            │
    │  (Automatic)              │                            │
    │                            │                            │
```

## Component Hierarchy

```
Root Layout
│
├── Home Page
│   └── Navigation Links
│       ├── Login Link
│       ├── Register Link
│       └── Features Display
│
├── Register Page
│   └── RegisterForm
│       ├── Input Fields
│       ├── Validation
│       ├── Error Alert
│       └── Submit Button
│
├── Login Page
│   └── LoginForm
│       ├── Email Input
│       ├── Password Input
│       ├── Error Alert
│       └── Submit Button
│
├── Dashboard (Protected)
│   └── Dashboard Component
│       ├── User Info Card
│       ├── Quick Actions
│       ├── Features Display
│       └── Logout Button
│
└── Profile (Protected)
    └── ProfileForm
        ├── Account Info (Read-only)
        ├── Edit Form
        │   ├── First Name Input
        │   ├── Last Name Input
        │   ├── Bio Textarea
        │   ├── Profile Image Input
        │   └── Save Button
        ├── Success Alert
        ├── Error Alert
        └── Logout Button
```

## Security Layers

```
┌─────────────────────────────────────┐
│   Layer 1: HTTPS/TLS Transport      │
│   (Secure data transmission)        │
└────────────────┬────────────────────┘
                 │
┌─────────────────────────────────────┐
│   Layer 2: Input Validation         │
│   (Zod schema validation)           │
└────────────────┬────────────────────┘
                 │
┌─────────────────────────────────────┐
│   Layer 3: Authentication           │
│   (JWT tokens in HTTP-only cookies) │
└────────────────┬────────────────────┘
                 │
┌─────────────────────────────────────┐
│   Layer 4: Route Protection         │
│   (Middleware authorization check)  │
└────────────────┬────────────────────┘
                 │
┌─────────────────────────────────────┐
│   Layer 5: Password Security        │
│   (Bcryptjs hashing & verification) │
└────────────────┬────────────────────┘
                 │
┌─────────────────────────────────────┐
│   Layer 6: Database Security        │
│   (Parameterized queries, FK refs)  │
└─────────────────────────────────────┘
```

## Response Types

### Success Response (Login)
```json
{
  "message": "Login successful",
  "user": {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com"
  }
}
Headers: {
  "Set-Cookie": "auth_token=<JWT>; HttpOnly; Secure; SameSite=Strict"
}
```

### Error Response
```json
{
  "error": "Invalid email or password"
}
HTTP Status: 401
```

### Profile Response
```json
{
  "user": {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "bio": "Software developer",
    "profileImage": "https://...",
    "createdAt": "2024-02-18T10:00:00Z"
  }
}
```

## Performance Considerations

```
┌─────────────────────────────────────┐
│  Database Connection Pooling        │
│  (10 connections max)               │
└────────────────┬────────────────────┘
                 │
┌─────────────────────────────────────┐
│  Query Optimization                 │
│  (Indexed username & email)         │
└────────────────┬────────────────────┘
                 │
┌─────────────────────────────────────┐
│  Response Compression               │
│  (Gzip enabled by Next.js)          │
└────────────────┬────────────────────┘
                 │
┌─────────────────────────────────────┐
│  Client-Side Caching                │
│  (React hooks for state)            │
└─────────────────────────────────────┘
```

---

This visual overview provides a comprehensive understanding of the User Management System architecture, data flow, and components organization.
