# HabitPulse

A modern habit tracking application that helps users build and maintain healthy habits with social features and gamification.

## Live Demo

🚀 **Deployed URL:** [https://habit-pulse-cyan.vercel.app/](https://habit-pulse-cyan.vercel.app/)

## Features

- **Habit Management** - Create, track, and manage your daily habits
- **Dashboard** - Visualize your progress, daily checkins help follow discipline
- **Social Feed** - Follow friends and see their habit achievements
- **Leaderboard** - Compete with others and stay motivated
- **User Authentication** - Secure login and signup with JWT
- **Responsive Design** - Works seamlessly on desktop and mobile devices

## Tech Stack

- **Frontend:** Next.js 16, React 19, TypeScript
- **Styling:** Tailwind CSS 4
- **Database:** PostgreSQL (Neon)
- **ORM:** Prisma
- **Authentication:** JWT (jsonwebtoken)
- **Icons:** Lucide React
- **Password Hashing:** bcrypt

## Prerequisites

Before running this project, make sure you have:

- Node.js (v18 or higher)
- npm or yarn package manager
- PostgreSQL database (or use the provided Neon database URL)

## Getting Started

### 1. Clone the Repository

git clone <your-repo-url>
cd HabitPulse

### 2. Install Dependencies

npm install

### 3. Environment Variables

Create a `.env` file in the root directory and add the following variables:

# Database
DATABASE_URL=your_postgresql_database_url

# JWT Secret (use a strong random string)
JWT_SECRET=your_jwt_secret_key

# API Configuration
NEXT_PUBLIC_API_URL=/api
PORT=3000
NODE_ENV=development
```

**Important:**
- Replace `your_postgresql_database_url` with your PostgreSQL connection string
- Replace `your_jwt_secret_key` with a secure random string
- The deployed version uses Neon PostgreSQL database

### 4. Setup Database

Run Prisma migrations to set up your database schema:

```bash
npx prisma generate
npx prisma db push
```

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the application for production
- `npm start` - Start the production server
- `npm run lint` - Run ESLint for code linting

## Project Structure

```
HabitPulse/
├── app/
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # User dashboard and habit management
│   ├── feed/              # Social feed features
│   ├── leaderboard/       # Leaderboard page
│   └── api/               # API routes
├── prisma/
│   └── schema.prisma      # Database schema
├── public/                # Static assets
└── .env                   # Environment variables (not in git)
```

## Database Schema

The application uses Prisma ORM with PostgreSQL. Key models include:
- **User** - User accounts and profiles
- **Habit** - User habits and tracking data
- **Follow** - Social following relationships
- **Activity** - User activity feed

Run `npx prisma studio` to explore your database with a GUI.

## Deployment

This application is deployed on Vercel. 
