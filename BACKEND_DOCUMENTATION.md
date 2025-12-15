# HabitPulse Backend Documentation

**Last Updated:** December 15, 2025
**Purpose:** Complete documentation of the Express + TypeScript backend architecture for future conversion to Next.js

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Technology Stack](#technology-stack)
3. [Folder Structure](#folder-structure)
4. [Configuration](#configuration)
5. [Database Schema](#database-schema)
6. [API Endpoints Reference](#api-endpoints-reference)
7. [Authentication & Security](#authentication--security)
8. [Request Flow Architecture](#request-flow-architecture)
9. [Controllers Deep Dive](#controllers-deep-dive)
10. [Business Logic & Utilities](#business-logic--utilities)
11. [Middleware](#middleware)
12. [Error Handling](#error-handling)
13. [Key Features](#key-features)
14. [Deployment Considerations](#deployment-considerations)
15. [Next.js Conversion Notes](#nextjs-conversion-notes)

---

## Project Overview

HabitPulse is a habit-tracking application with social features. The backend is built with Express.js and TypeScript, using Prisma ORM with PostgreSQL for data persistence.

### Core Features
- User authentication (signup/login/logout)
- Habit creation and management (CRUD operations)
- Daily and weekly habit tracking
- Streak calculation and progress tracking
- Social features: follow/unfollow users, activity feed
- Leaderboard rankings based on streaks and completions

---

## Technology Stack

### Core Dependencies
- **Express** (v5.2.1) - Web framework
- **TypeScript** (v5.9.3) - Type safety
- **Prisma** (v6.19.1) - ORM and database toolkit
- **PostgreSQL** - Database (hosted on Neon)

### Authentication & Security
- **jsonwebtoken** (v9.0.3) - JWT token generation/verification
- **bcrypt** (v6.0.0) - Password hashing
- **helmet** (v8.1.0) - Security headers
- **cors** (v2.8.5) - Cross-origin resource sharing
- **cookie-parser** (v1.4.7) - Cookie parsing middleware

### Utilities
- **date-fns** (v4.1.0) - Date manipulation for streak calculations
- **dotenv** (v17.2.3) - Environment variable management

### Development Tools
- **ts-node-dev** (v2.0.0) - Development server with auto-reload
- **@types/** packages - TypeScript definitions

---

## Folder Structure

```
Backend/
├── src/                              # TypeScript source code
│   ├── controllers/                  # Request handlers (business logic)
│   │   ├── authController.ts         # Authentication operations
│   │   ├── habitController.ts        # Habit CRUD & check-ins
│   │   ├── userController.ts         # User search, follow, feed
│   │   └── leaderBoardController.ts  # Leaderboard rankings
│   │
│   ├── routes/                       # Express route definitions
│   │   ├── auth.ts                   # /auth routes
│   │   ├── habit.ts                  # /habits routes
│   │   └── users.ts                  # /users routes
│   │
│   ├── middlewares/                  # Express middleware
│   │   └── auth.ts                   # JWT authentication middleware
│   │
│   ├── utils/                        # Utility functions
│   │   └── crypto.ts                 # Password hashing & JWT signing
│   │
│   ├── db/                           # Database configuration
│   │   └── prismaClient.ts           # Prisma client instance
│   │
│   ├── services/                     # Business logic layer (empty)
│   │   └── habitService.ts           # Placeholder service file
│   │
│   └── index.ts                      # Express app entry point
│
├── prisma/                           # Database schema & migrations
│   ├── schema.prisma                 # Prisma schema definition
│   └── migrations/                   # Database migration files
│       ├── 20251212170013_init/
│       │   └── migration.sql         # Initial schema SQL
│       └── migration_lock.toml       # Migration lock file
│
├── dist/                             # Compiled JavaScript output
├── node_modules/                     # Dependencies
├── package.json                      # Project dependencies & scripts
├── tsconfig.json                     # TypeScript configuration
├── .env                              # Environment variables
└── .gitignore                        # Git ignore rules
```

### Folder Purposes

- **controllers/** - Handle HTTP requests, validate input, call database operations, return responses
- **routes/** - Define API endpoints and map them to controller functions
- **middlewares/** - Process requests before they reach controllers (auth, logging, etc.)
- **utils/** - Reusable helper functions (crypto, date calculations)
- **db/** - Database client initialization
- **services/** - Intended for business logic abstraction (currently unused)

---

## Configuration

### package.json Scripts

```json
{
  "dev": "ts-node-dev --respawn --transpile-only src/index.ts",
  "build": "tsc",
  "start": "node dist/index.js",
  "prisma:generate": "prisma generate",
  "prisma:migrate:push": "prisma db push"
}
```

- **dev** - Start development server with hot reload
- **build** - Compile TypeScript to JavaScript (outputs to dist/)
- **start** - Run production server from compiled code
- **prisma:generate** - Regenerate Prisma client after schema changes
- **prisma:migrate:push** - Push schema changes to database without migrations

### TypeScript Configuration (tsconfig.json)

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "outDir": "dist",
    "rootDir": "src",
    "strict": true,
    "esModuleInterop": true,
    "forceConsistentCasingInFileNames": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "moduleResolution": "node"
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

### Environment Variables (.env)

```env
DATABASE_URL=postgresql://[connection-string-to-neon]
JWT_SECRET=[long-secret-key]
PORT=4000
NODE_ENV=development
```

**Required Variables:**
- `DATABASE_URL` - PostgreSQL connection string (Neon cloud database)
- `JWT_SECRET` - Secret key for JWT token signing/verification
- `PORT` - Server port (default: 4000)
- `NODE_ENV` - Environment mode (development/production)

---

## Database Schema

### Entity Relationship Diagram

```
User (1) ──────< (N) Habit (1) ──────< (N) Completion
 │                                              │
 │                                              │
 │ (N)                                       (N)│
 └────< Follow >────┘                           │
        (M:N)                                   │
                                                │
User (1) ─────────────────────────────────< (N)┘
```

### Prisma Schema Details

#### User Model
```prisma
model User {
  id           String       @id @default(uuid())
  username     String       @unique
  email        String       @unique
  passwordHash String
  displayName  String?
  createdAt    DateTime     @default(now())
  habits       Habit[]
  completions  Completion[]
  followers    Follow[]     @relation("followers")
  following    Follow[]     @relation("following")
}
```

**Fields:**
- `id` - UUID primary key
- `username` - Unique username (used for login)
- `email` - Unique email address
- `passwordHash` - Bcrypt hashed password (never stored in plain text)
- `displayName` - Optional display name
- `createdAt` - Account creation timestamp

**Relations:**
- One-to-many with Habit (user can have multiple habits)
- One-to-many with Completion (user can have multiple completions)
- Many-to-many with User via Follow (followers/following)

#### Habit Model
```prisma
model Habit {
  id          String       @id @default(uuid())
  user        User         @relation(fields: [userId], references: [id], onDelete: Cascade)
  userId      String
  name        String
  frequency   Frequency    # Enum: daily | weekly
  category    String?
  createdAt   DateTime     @default(now())
  completions Completion[]

  @@unique([userId, name])
}
```

**Fields:**
- `id` - UUID primary key
- `userId` - Foreign key to User (cascade delete)
- `name` - Habit name (unique per user)
- `frequency` - Enum: 'daily' or 'weekly'
- `category` - Optional category/tag
- `createdAt` - Habit creation timestamp

**Constraints:**
- Unique constraint on (userId, name) - Users cannot have duplicate habit names

#### Completion Model
```prisma
model Completion {
  id         String   @id @default(uuid())
  habit      Habit    @relation(fields: [habitId], references: [id], onDelete: Cascade)
  habitId    String
  user       User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  userId     String
  checkedAt  DateTime @default(now())
  periodDate DateTime

  @@unique([habitId, periodDate])
}
```

**Fields:**
- `id` - UUID primary key
- `habitId` - Foreign key to Habit (cascade delete)
- `userId` - Foreign key to User (cascade delete)
- `checkedAt` - Actual timestamp of check-in
- `periodDate` - Normalized period start date (used for deduplication)

**Constraints:**
- Unique constraint on (habitId, periodDate) - Prevents duplicate check-ins for the same period

**Important:** `periodDate` is normalized based on frequency:
- **Daily habits:** Start of day (UTC midnight)
- **Weekly habits:** Start of week (Monday at UTC midnight)

#### Follow Model
```prisma
model Follow {
  id          String   @id @default(uuid())
  follower    User     @relation("followers", fields: [followerId], references: [id], onDelete: Cascade)
  followerId  String
  following   User     @relation("following", fields: [followingId], references: [id], onDelete: Cascade)
  followingId String
  createdAt   DateTime @default(now())

  @@unique([followerId, followingId])
}
```

**Fields:**
- `id` - UUID primary key
- `followerId` - User who is following
- `followingId` - User being followed
- `createdAt` - Follow relationship timestamp

**Constraints:**
- Unique constraint on (followerId, followingId) - Cannot follow same user twice

#### Frequency Enum
```prisma
enum Frequency {
  daily
  weekly
}
```

---

## API Endpoints Reference

### Authentication Routes (`/auth`)

#### POST `/auth/signup`
**Purpose:** Register a new user
**Protected:** No
**Request Body:**
```json
{
  "username": "string (required)",
  "email": "string (required)",
  "password": "string (required)",
  "displayName": "string (optional)"
}
```
**Success Response (201):**
```json
{
  "user": {
    "id": "uuid",
    "username": "string",
    "email": "string",
    "displayName": "string | null"
  }
}
```
**Cookie Set:** `token` (httpOnly, 7 days)

**Validation:**
- Checks if username or email already exists
- Password is hashed with bcrypt (10 rounds)
- JWT token is signed and set in cookie

---

#### POST `/auth/login`
**Purpose:** Authenticate existing user
**Protected:** No
**Request Body:**
```json
{
  "username": "string (required if email not provided)",
  "email": "string (required if username not provided)",
  "password": "string (required)"
}
```
**Success Response (200):**
```json
{
  "user": {
    "id": "uuid",
    "username": "string",
    "email": "string",
    "displayName": "string | null"
  }
}
```
**Cookie Set:** `token` (httpOnly, 7 days)

**Flow:**
1. Find user by username OR email
2. Compare password with stored hash
3. Generate JWT token
4. Set token in httpOnly cookie

---

#### GET `/auth/me`
**Purpose:** Get authenticated user info
**Protected:** Yes (requires valid JWT)
**Success Response (200):**
```json
{
  "user": {
    "id": "uuid",
    "username": "string",
    "email": "string",
    "displayName": "string | null"
  }
}
```

---

#### POST `/auth/logout`
**Purpose:** Logout user
**Protected:** No
**Success Response (200):**
```json
{
  "ok": true
}
```
**Action:** Clears the `token` cookie

---

### Habit Routes (`/habits`)

All habit routes are protected with authentication middleware.

#### POST `/habits/`
**Purpose:** Create a new habit
**Protected:** Yes
**Request Body:**
```json
{
  "name": "string (required)",
  "frequency": "daily | weekly (required)",
  "category": "string (optional)"
}
```
**Success Response (200):**
```json
{
  "habit": {
    "id": "uuid",
    "userId": "uuid",
    "name": "string",
    "frequency": "daily | weekly",
    "category": "string | null",
    "createdAt": "ISO timestamp"
  }
}
```

**Validation:**
- Prevents duplicate habit names for the same user
- User can only create habits for themselves

---

#### GET `/habits/`
**Purpose:** List all user's habits with stats
**Protected:** Yes
**Success Response (200):**
```json
{
  "habits": [
    {
      "id": "uuid",
      "name": "string",
      "frequency": "daily | weekly",
      "category": "string | null",
      "completed": boolean,      // Completed today?
      "streak": number,           // Consecutive periods
      "progress": number          // Percentage (0-100)
    }
  ]
}
```

**Calculated Fields:**
- `completed` - Boolean indicating if completed today (uses startOfDay/endOfDay)
- `streak` - Consecutive periods completed (calculated from completions)
- `progress` - Percentage toward target (21 for daily, 12 for weekly)

---

#### POST `/habits/:id/checkin`
**Purpose:** Check in / complete habit for current period
**Protected:** Yes
**Success Response (200):**
```json
{
  "completion": {
    "id": "uuid",
    "habitId": "uuid",
    "userId": "uuid",
    "checkedAt": "ISO timestamp",
    "periodDate": "ISO timestamp"
  }
}
```

**Flow:**
1. Verify habit exists and belongs to user
2. Calculate normalized periodDate based on frequency
3. Create completion record
4. Unique constraint prevents duplicate check-ins

**Error (400):** "Already checked-in for current period" (Prisma P2002 error)

---

#### PUT `/habits/:id/edit`
**Purpose:** Update habit details
**Protected:** Yes
**Request Body:**
```json
{
  "name": "string (optional)",
  "frequency": "daily | weekly (optional)",
  "category": "string (optional)"
}
```
**Success Response (200):**
```json
{
  "habit": {
    "id": "uuid",
    "userId": "uuid",
    "name": "string",
    "frequency": "daily | weekly",
    "category": "string | null",
    "createdAt": "ISO timestamp"
  }
}
```

**Validation:**
- Verifies habit ownership
- Checks for duplicate habit name

---

#### DELETE `/habits/:id/delete`
**Purpose:** Delete a habit
**Protected:** Yes
**Success Response (200):**
```json
{
  "message": "Habit deleted successfully"
}
```

**Side Effects:**
- All completions for the habit are cascade deleted
- Cannot be undone

---

### User Routes (`/users`)

All user routes are protected with authentication middleware.

#### GET `/users/search?q=query`
**Purpose:** Search for users by username or displayName
**Protected:** Yes
**Query Parameters:**
- `q` - Search query string
**Success Response (200):**
```json
{
  "users": [
    {
      "id": "uuid",
      "username": "string",
      "displayName": "string | null"
    }
  ]
}
```

**Features:**
- Case-insensitive search
- Searches both username and displayName fields
- Limit: 20 results

---

#### POST `/users/:id/follow`
**Purpose:** Follow a user
**Protected:** Yes
**Success Response (200):**
```json
{
  "message": "Now following user"
}
```

**Validation:**
- Prevents self-following
- Unique constraint prevents duplicate follows

---

#### DELETE `/users/:id/follow`
**Purpose:** Unfollow a user
**Protected:** Yes
**Success Response (200):**
```json
{
  "ok": true
}
```

---

#### GET `/users/feed`
**Purpose:** Get activity feed from followed users
**Protected:** Yes
**Success Response (200):**
```json
{
  "feed": [
    {
      "id": "uuid",
      "habitId": "uuid",
      "userId": "uuid",
      "checkedAt": "ISO timestamp",
      "periodDate": "ISO timestamp",
      "habit": {
        "id": "uuid",
        "name": "string",
        "frequency": "daily | weekly",
        "category": "string | null"
      },
      "user": {
        "id": "uuid",
        "username": "string",
        "displayName": "string | null"
      }
    }
  ]
}
```

**Features:**
- Shows last 100 completions from followed users
- Ordered by checkedAt descending (most recent first)
- Includes habit and user details

---

#### GET `/users/leaderboard`
**Purpose:** Get top 50 users ranked by streaks
**Protected:** Yes
**Success Response (200):**
```json
{
  "leaderboard": [
    {
      "id": "uuid",
      "username": "string",
      "displayName": "string | null",
      "maxStreak": number,
      "totalCompletions": number
    }
  ]
}
```

**Ranking Logic:**
1. Calculate max streak across all habits for each user
2. Count total completions for each user
3. Filter users with maxStreak > 0
4. Sort by:
   - maxStreak (descending)
   - totalCompletions (descending)
   - username (alphabetically)
5. Return top 50 users

---

## Authentication & Security

### JWT Token-Based Authentication

#### Token Generation
- **Location:** [src/utils/crypto.ts:16](src/utils/crypto.ts#L16)
- **Algorithm:** HS256 (default)
- **Expiration:** 7 days
- **Payload:** `{ id: string, username: string }`

```typescript
export function signToken(payload: object) {
  return jwt.sign(payload, process.env.JWT_SECRET as string, {
    expiresIn: '7d'
  });
}
```

#### Token Storage
- **Method:** httpOnly cookies
- **Cookie Name:** `token`
- **Cookie Options:**
  - `httpOnly: true` - Prevents JavaScript access (XSS protection)
  - `secure: true` (production only) - HTTPS only
  - `sameSite: 'lax'` - CSRF protection
  - `maxAge: 7 days` - Auto-expires after 7 days

#### Authentication Middleware
- **Location:** [src/middlewares/auth.ts](src/middlewares/auth.ts)
- **Function:** Validates JWT token from cookie

**Flow:**
1. Extract token from `req.cookies.token`
2. Verify token with JWT_SECRET
3. Extract payload (id, username)
4. Attach user to request object
5. Call next() to proceed to controller

**Error Responses:**
- 401 "Unauthorized" - Token missing
- 401 "Invalid token" - Token expired or invalid

```typescript
export interface AuthRequest extends Request {
  user?: { id: string; username: string };
}
```

### Password Security

#### Password Hashing
- **Algorithm:** bcrypt
- **Salt Rounds:** 10
- **Location:** [src/utils/crypto.ts:8](src/utils/crypto.ts#L8)

```typescript
export async function hashPassword(password: string) {
  return bcrypt.hash(password, SALT_ROUNDS);
}
```

#### Password Verification
```typescript
export async function comparePassword(password: string, hash: string) {
  return bcrypt.compare(password, hash);
}
```

### CORS Configuration
- **Origin:** `true` (allows all origins with credentials)
- **Credentials:** `true` (allows cookies)

**Production Consideration:** Should restrict origin to specific frontend domain

### Security Headers (Helmet)
Helmet middleware adds various HTTP headers for security:
- X-Content-Type-Options
- X-Frame-Options
- X-XSS-Protection
- Strict-Transport-Security (HSTS)
- etc.

---

## Request Flow Architecture

### High-Level Flow

```
Client Request
    ↓
Express Server (index.ts)
    ↓
Middleware Stack
    ├─ Helmet (security headers)
    ├─ express.json() (body parsing)
    ├─ cookieParser() (cookie parsing)
    └─ CORS
    ↓
Route Matching (/auth, /habits, /users)
    ↓
Authentication Middleware (if protected)
    ├─ Extract JWT from cookie
    ├─ Verify token
    └─ Attach user to request
    ↓
Controller Function
    ├─ Validate input
    ├─ Business logic
    ├─ Database operations (Prisma)
    └─ Format response
    ↓
Response to Client
```

### Detailed Example: Creating a Habit

**Request:**
```
POST /habits
Cookie: token=<jwt-token>
Body: { name: "Morning Exercise", frequency: "daily", category: "Health" }
```

**Flow:**

1. **Server Entry** ([src/index.ts:29](src/index.ts#L29))
   ```typescript
   app.use("/habits", habitRoutes);
   ```

2. **Route Matching** ([src/routes/habit.ts:13-14](src/routes/habit.ts#L13-L14))
   ```typescript
   router.use(auth);  // All routes protected
   router.post("/", createHabit);
   ```

3. **Authentication Middleware** ([src/middlewares/auth.ts:8-33](src/middlewares/auth.ts#L8-L33))
   - Extract token from cookie
   - Verify with JWT_SECRET
   - Attach `user: { id, username }` to request

4. **Controller** ([src/controllers/habitController.ts:69-98](src/controllers/habitController.ts#L69-L98))
   ```typescript
   export const createHabit = async (req: AuthRequest, res: Response) => {
     const userId = req.user!.id;  // From middleware
     const { name, frequency, category } = req.body;

     // Validation
     if (!name || !frequency) {
       return res.status(400).json({ error: "Name and frequency are required." });
     }

     // Check duplicates
     const dub = await prisma.habit.findFirst({ where: { userId, name } });
     if (dub) {
       return res.status(400).json({ error: "Habit with the same name already exists." });
     }

     // Create habit
     const habit = await prisma.habit.create({
       data: {
         name,
         frequency,
         category,
         user: { connect: { id: userId } }
       }
     });

     res.status(200).json({ habit });
   }
   ```

5. **Database Operation** (Prisma)
   - INSERT INTO habits (id, userId, name, frequency, category, createdAt)
   - Return created habit object

6. **Response**
   ```json
   {
     "habit": {
       "id": "uuid",
       "userId": "uuid",
       "name": "Morning Exercise",
       "frequency": "daily",
       "category": "Health",
       "createdAt": "2025-12-15T10:00:00Z"
     }
   }
   ```

---

## Controllers Deep Dive

### authController.ts

**Responsibilities:**
- User registration (signup)
- User authentication (login)
- Get authenticated user info (me)

**Key Functions:**

#### signUp
- Validates required fields (username, email, password)
- Checks for existing username/email (prevents duplicates)
- Hashes password with bcrypt
- Creates user in database
- Generates JWT token
- Sets token in httpOnly cookie
- Returns user object (without passwordHash)

#### login
- Accepts username OR email + password
- Finds user by username or email
- Compares password with stored hash
- Generates JWT token
- Sets token in httpOnly cookie
- Returns user object

#### ownerInfo
- Protected by auth middleware
- Gets userId from request (attached by middleware)
- Queries user from database
- Returns user object

---

### habitController.ts

**Responsibilities:**
- Create, read, update, delete habits
- Check-in (complete) habits
- Calculate streaks and progress

**Key Functions:**

#### createHabit
- Gets userId from auth middleware
- Validates name and frequency
- Checks for duplicate habit names (per user)
- Creates habit with user relation
- Returns created habit

#### listHabits
- Gets all habits for authenticated user
- Includes all completions for each habit
- Calculates for each habit:
  - **completed**: Boolean - completed today?
  - **streak**: Number - consecutive periods completed
  - **progress**: Number - percentage toward target (21 for daily, 12 for weekly)
- Returns habits with calculated stats

#### checkin
- Verifies habit exists and belongs to user
- Calculates normalized periodDate:
  - Daily: Start of current day (UTC midnight)
  - Weekly: Start of current week (Monday UTC midnight)
- Creates completion record
- Unique constraint on (habitId, periodDate) prevents duplicates
- Returns completion record

#### editHabit
- Verifies ownership
- Updates name, frequency, category
- Handles duplicate name error

#### deleteHabit
- Verifies ownership
- Deletes habit (cascade deletes completions)
- Returns success message

**Utility Functions:**

#### getPeriodDate(frequency, date)
Normalizes date to period start:
```typescript
function getPeriodDate(frequency: "daily" | "weekly", date = new Date()): Date {
  const d = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));

  if (frequency === "daily") {
    return d;  // Start of day
  } else {
    // Calculate Monday of current week
    const day = d.getUTCDay();
    const diffToMonday = (day + 6) % 7;
    const monday = new Date(Date.UTC(
      d.getUTCFullYear(),
      d.getUTCMonth(),
      d.getUTCDate() - diffToMonday
    ));
    return monday;
  }
}
```

#### calculateStreak(completions, frequency)
Calculates consecutive periods completed:
```typescript
function calculateStreak(
  completions: { periodDate: Date }[],
  frequency: "daily" | "weekly"
) {
  if (completions.length === 0) return 0;

  // Sort by date descending
  const sorted = completions
    .map(c => new Date(c.periodDate))
    .sort((a, b) => b.getTime() - a.getTime());

  let streak = 1;

  for (let i = 1; i < sorted.length; i++) {
    const diff = frequency === "daily"
      ? daysBetween(sorted[i - 1], sorted[i])
      : differenceInWeeks(sorted[i - 1], sorted[i]);

    if (diff === 1) streak++;
    else break;  // Streak broken
  }

  return streak;
}
```

#### calculateProgress(totalCompletions, frequency)
Calculates percentage toward target:
```typescript
function calculateProgress(totalCompletions: number, frequency: "daily" | "weekly") {
  const target = frequency === "daily" ? 21 : 12;
  return Math.min(Math.round((totalCompletions / target) * 100), 100);
}
```

---

### userController.ts

**Responsibilities:**
- User search
- Follow/unfollow functionality
- Activity feed generation

**Key Functions:**

#### searchUsers
- Accepts query parameter `q`
- Searches username AND displayName (case-insensitive)
- Uses Prisma `contains` filter with `mode: "insensitive"`
- Limits results to 20
- Returns user objects (id, username, displayName)

#### followUser
- Gets authenticated user id (follower)
- Gets target user id from params (following)
- Prevents self-following
- Creates Follow record
- Handles duplicate follow error (P2002)

#### unfollowUser
- Deletes Follow record where followerId = me AND followingId = target
- Uses deleteMany (safe even if not following)

#### feed
- Gets all users the authenticated user is following
- Queries last 100 completions from those users
- Includes habit and user details
- Orders by checkedAt descending
- Returns empty array if not following anyone

---

### leaderBoardController.ts

**Responsibilities:**
- Generate leaderboard rankings

**Key Functions:**

#### leaderboard
- Fetches ALL users with their habits and completions
- For each user:
  - Calculate max streak across all habits
  - Calculate total completions
- Filter users with maxStreak > 0
- Sort by:
  1. maxStreak (descending)
  2. totalCompletions (descending)
  3. username (alphabetically)
- Return top 50 users

**Performance Note:** This currently fetches all users - could be optimized with database-level aggregation for large datasets.

---

## Business Logic & Utilities

### crypto.ts

**Functions:**

#### hashPassword(password: string)
- Uses bcrypt.hash() with 10 salt rounds
- Returns hashed password string
- Used during signup

#### comparePassword(password: string, hash: string)
- Uses bcrypt.compare()
- Returns boolean (password matches hash)
- Used during login

#### signToken(payload: object)
- Uses jwt.sign() with JWT_SECRET
- Expires in 7 days
- Returns JWT token string
- Used after signup/login

---

### Date & Streak Utilities (in habitController.ts)

#### daysBetween(a: Date, b: Date)
```typescript
function daysBetween(a: Date, b: Date) {
  return Math.floor((a.getTime() - b.getTime()) / (1000 * 60 * 60 * 24));
}
```
Calculates integer days between two dates.

#### getPeriodDate(frequency, date)
Normalizes date to period start:
- **Daily:** UTC midnight of the given day
- **Weekly:** UTC midnight of the Monday of the week

This ensures:
- Daily habits can only be completed once per day
- Weekly habits can only be completed once per week

#### calculateStreak(completions, frequency)
Algorithm:
1. Sort completions by periodDate descending (most recent first)
2. Start with streak = 1
3. Iterate through sorted completions
4. Calculate difference between consecutive periods
5. If diff = 1 (consecutive periods), increment streak
6. If diff ≠ 1, break (streak ends)
7. Return final streak

**Important:** Only counts consecutive periods, not total completions.

#### calculateProgress(totalCompletions, frequency)
- **Daily target:** 21 completions (3 weeks)
- **Weekly target:** 12 completions (3 months)
- Returns percentage (capped at 100%)

---

## Middleware

### authMiddleware (src/middlewares/auth.ts)

**Type Extension:**
```typescript
export interface AuthRequest extends Request {
  user?: { id: string; username: string };
}
```

**Function:**
```typescript
export default function authMiddleware(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  const token = req.cookies?.token;
  if (!token) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET as string) as any;
    (req as AuthRequest).user = {
      id: payload.id,
      username: payload.username
    };
    next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid token" });
  }
}
```

**Usage:**
- Applied to individual routes: `router.get("/me", authMiddleware, ownerInfo)`
- Applied to all routes in a router: `router.use(authMiddleware)`

**Effect:**
- All controllers can access `req.user.id` and `req.user.username`
- TypeScript type is `AuthRequest` instead of `Request`

---

## Error Handling

### Error Handling Strategy

**Pattern:** Try-catch blocks in all controllers

```typescript
try {
  // Business logic
} catch (err) {
  console.error(err);
  res.status(500).json({ error: "Server error" });
}
```

### HTTP Status Codes Used

- **200 OK** - Successful GET, PUT, DELETE requests
- **201 Created** - Successful POST requests (signup)
- **400 Bad Request** - Validation errors, business logic errors
- **401 Unauthorized** - Missing or invalid JWT token
- **403 Forbidden** - Resource exists but user doesn't own it
- **404 Not Found** - Resource doesn't exist
- **500 Internal Server Error** - Unexpected errors

### Prisma Error Handling

**P2002 - Unique Constraint Violation**

Used in multiple places:
```typescript
catch (err: any) {
  if (err.code === "P2002") {
    return res.status(400).json({ error: "Specific error message" });
  }
  // ...
}
```

**Examples:**
- **Signup:** Username or email already exists
- **Create Habit:** Habit name already exists for user
- **Checkin:** Already checked-in for current period
- **Follow:** Already following user

### Input Validation

**Strategy:** Manual validation in controllers

```typescript
if (!name || !frequency) {
  return res.status(400).json({ error: "Name and frequency are required." });
}
```

**Could be improved with:** Validation library (Zod, Joi, express-validator)

---

## Key Features

### Streak Calculation

**Algorithm:**
1. Get all completions for a habit, sorted by periodDate descending
2. Start with streak = 1 (if any completions exist)
3. Iterate through consecutive completions
4. For each pair, calculate time difference:
   - Daily: Check if exactly 1 day apart
   - Weekly: Check if exactly 1 week apart
5. If consecutive, increment streak
6. If gap found, break (streak ends)

**Example (Daily Habit):**
```
Completions: Dec 15, Dec 14, Dec 13, Dec 10
Differences:  1 day,   1 day,   3 days
Streak: 3 (breaks at Dec 10 gap)
```

### Progress Tracking

**Targets:**
- **Daily habits:** 21 completions (science-backed habit formation)
- **Weekly habits:** 12 completions (3 months)

**Formula:**
```typescript
progress = Math.min(Math.round((totalCompletions / target) * 100), 100)
```

### Activity Feed

**Features:**
- Shows completions from followed users only
- Includes habit details and user details
- Ordered by most recent first
- Limited to 100 items (prevents huge responses)

**Query:**
```typescript
const feed = await prisma.completion.findMany({
  where: { userId: { in: followingIds } },
  include: {
    habit: true,
    user: { select: { id: true, username: true, displayName: true } }
  },
  orderBy: { checkedAt: "desc" },
  take: 100
});
```

### Leaderboard

**Ranking Criteria:**
1. **Primary:** Max streak across all user's habits
2. **Secondary:** Total completions count
3. **Tertiary:** Username (alphabetically)

**Features:**
- Only includes users with streak > 0
- Top 50 users only
- Calculates max streak per user (not sum)

---

## Deployment Considerations

### Environment Setup

**Required:**
- Node.js (v18+ recommended)
- PostgreSQL database (or Neon serverless Postgres)
- Environment variables set

### Build Process

```bash
npm run build           # Compile TypeScript
npm start              # Run compiled JavaScript
```

### Database Migrations

```bash
npx prisma migrate deploy   # Production migrations
npx prisma generate          # Generate Prisma client
```

### Security Checklist

- [ ] Set strong JWT_SECRET (minimum 32 characters)
- [ ] Enable HTTPS in production (secure cookies)
- [ ] Restrict CORS origin to frontend domain
- [ ] Set NODE_ENV=production
- [ ] Use connection pooling for database
- [ ] Implement rate limiting (not currently implemented)
- [ ] Add request logging (not currently implemented)

### Current Deployment

- **Database:** Neon (serverless PostgreSQL)
- **Platform:** Likely Render or similar (based on git commits)

---

## Next.js Conversion Notes

### Recommended Conversion Strategy

#### 1. API Routes Structure

Convert Express routes to Next.js API routes:

```
Backend/src/routes/auth.ts
  → app/api/auth/signup/route.ts
  → app/api/auth/login/route.ts
  → app/api/auth/me/route.ts
  → app/api/auth/logout/route.ts

Backend/src/routes/habit.ts
  → app/api/habits/route.ts                  (GET, POST)
  → app/api/habits/[id]/checkin/route.ts     (POST)
  → app/api/habits/[id]/edit/route.ts        (PUT)
  → app/api/habits/[id]/delete/route.ts      (DELETE)

Backend/src/routes/users.ts
  → app/api/users/search/route.ts            (GET)
  → app/api/users/[id]/follow/route.ts       (POST, DELETE)
  → app/api/users/feed/route.ts              (GET)
  → app/api/users/leaderboard/route.ts       (GET)
```

#### 2. Middleware Conversion

**Current Express Middleware:**
```typescript
function authMiddleware(req: AuthRequest, res: Response, next: NextFunction)
```

**Convert to Next.js Middleware:**
```typescript
// middleware.ts
import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('token');
  // Verify token, return NextResponse.redirect() or NextResponse.next()
}
```

**OR use per-route authentication:**
```typescript
// app/api/habits/route.ts
import { cookies } from 'next/headers';

export async function GET(request: Request) {
  const cookieStore = cookies();
  const token = cookieStore.get('token');
  // Verify token
}
```

#### 3. Database Client

**Keep Prisma as-is:**
- Prisma works perfectly with Next.js
- Keep schema.prisma unchanged
- Keep [src/db/prismaClient.ts](src/db/prismaClient.ts) or move to lib/prisma.ts

**Recommended location:**
```typescript
// lib/prisma.ts
import { PrismaClient } from '@prisma/client';

const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma = globalForPrisma.prisma || new PrismaClient();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
```

#### 4. Controllers → Route Handlers

**Current:**
```typescript
export const createHabit = async (req: AuthRequest, res: Response) => {
  const userId = req.user!.id;
  const { name, frequency } = req.body;
  // ...
  res.status(200).json({ habit });
}
```

**Convert to:**
```typescript
// app/api/habits/route.ts
export async function POST(request: Request) {
  const user = await verifyAuth(request);  // Custom auth helper
  const { name, frequency } = await request.json();
  // ...
  return Response.json({ habit }, { status: 200 });
}
```

#### 5. Utilities & Helpers

**Keep as-is:**
- [src/utils/crypto.ts](src/utils/crypto.ts) → lib/crypto.ts
- Date utilities in habitController → lib/habits.ts or lib/utils.ts

#### 6. Environment Variables

**Rename:**
- `.env` → `.env.local`

**Keep variables:**
- DATABASE_URL
- JWT_SECRET
- (Remove PORT - Next.js manages this)

#### 7. Authentication Flow

**Current:** Cookie-based JWT (perfect for Next.js)

**Options:**
1. **Keep cookie-based JWT** (recommended for simplicity)
2. **Use NextAuth.js** (recommended for production)

**If keeping JWT:**
```typescript
// lib/auth.ts
import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';

export async function getUser() {
  const cookieStore = cookies();
  const token = cookieStore.get('token')?.value;
  if (!token) return null;

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET!) as any;
    return { id: payload.id, username: payload.username };
  } catch {
    return null;
  }
}
```

#### 8. TypeScript Types

**Keep:**
- Prisma generated types
- Custom interfaces (AuthRequest, etc.)

**Move:**
- Create `types/` folder for shared types

#### 9. Error Handling

**Current:** Manual try-catch with status codes

**Consider:** Next.js error boundaries and error.tsx files

#### 10. Testing Strategy

**Before conversion:**
1. Document all API endpoints (✅ done in this README)
2. Create API test suite (Postman/Insomnia collection)
3. Note all expected behaviors

**During conversion:**
1. Convert one route at a time
2. Test each converted route
3. Ensure database queries remain identical

**After conversion:**
1. Run full integration tests
2. Verify authentication flows
3. Check CORS and cookie settings

---

## Summary

This Express + TypeScript backend is a well-structured REST API with:

✅ **Strengths:**
- Clear separation of concerns (routes → controllers → database)
- Type-safe with TypeScript and Prisma
- Secure authentication (JWT + bcrypt + httpOnly cookies)
- Comprehensive habit tracking features
- Social features (follow, feed, leaderboard)
- Good error handling with Prisma error detection

⚠️ **Areas for Improvement:**
- Empty services layer (business logic in controllers)
- No rate limiting
- No request logging
- Leaderboard query fetches all users (inefficient at scale)
- Manual input validation (could use validation library)
- CORS allows all origins (should restrict in production)

📊 **Code Statistics:**
- **4 Route files** - 22 lines total
- **4 Controller files** - 365 lines total
- **1 Middleware file** - 34 lines
- **2 Utility files** - 24 lines
- **1 Database client** - 5 lines
- **1 Entry point** - 36 lines

**Total:** ~486 lines of business logic (excluding Prisma schema)

This backend is ready for conversion to Next.js API routes with minimal changes to business logic.
