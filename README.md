# CodeTrack — Coding Platform Analysis Dashboard

A full-stack developer analytics platform to track competitive programming progress across LeetCode, CodeChef, and Codeforces.

---

## Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Frontend   | React.js, React Router v6, Tailwind CSS, Recharts, Axios |
| Backend    | Node.js, Express.js, JWT, bcryptjs  |
| Database   | MySQL                               |

---

## Project Structure

```
codetrack/
├── backend/
│   ├── config/
│   │   ├── db.js               # MySQL connection pool
│   │   └── schema.sql          # Database schema
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── userController.js
│   │   ├── profileController.js
│   │   ├── progressController.js
│   │   ├── goalController.js
│   │   ├── noteController.js
│   │   ├── topicController.js
│   │   └── searchController.js
│   ├── middleware/
│   │   ├── auth.js             # JWT verification
│   │   ├── validate.js         # express-validator middleware
│   │   └── errorHandler.js     # Centralized error handling
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── profileRoutes.js
│   │   ├── progressRoutes.js
│   │   ├── goalRoutes.js
│   │   ├── noteRoutes.js
│   │   └── otherRoutes.js      # Topics + Search
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── layout/
    │   │   │   └── Layout.jsx      # Sidebar + main layout
    │   │   └── ui/
    │   │       └── index.jsx       # Reusable UI components
    │   ├── context/
    │   │   └── AuthContext.js      # Auth state management
    │   ├── pages/
    │   │   ├── LoginPage.jsx
    │   │   ├── RegisterPage.jsx
    │   │   ├── DashboardPage.jsx
    │   │   ├── CodingProfilesPage.jsx
    │   │   ├── ProgressPage.jsx
    │   │   ├── GoalsPage.jsx
    │   │   ├── NotesPage.jsx
    │   │   ├── TopicsPage.jsx
    │   │   ├── SearchPage.jsx
    │   │   └── ProfilePage.jsx
    │   ├── services/
    │   │   └── api.js              # Axios instance + all API calls
    │   ├── App.js
    │   ├── index.js
    │   └── index.css
    ├── .env
    ├── package.json
    └── tailwind.config.js
```

---

## Setup Instructions

### Prerequisites

- Node.js v18+
- MySQL 8+
- npm or yarn

---

### 1. Database Setup

Open MySQL and run:

```sql
CREATE DATABASE codetrack_db;
```

Then run the schema file:

```bash
mysql -u root -p codetrack_db < backend/config/schema.sql
```

Or paste the contents of `schema.sql` directly into your MySQL client.

---

### 2. Backend Setup

```bash
cd backend
npm install
```

Copy the example env file and fill in your values:

```bash
cp .env.example .env
```

Edit `.env`:

```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=codetrack_db
JWT_SECRET=pick_a_long_random_string_here
JWT_EXPIRES_IN=7d
```

Start the backend:

```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

The API will be live at `http://localhost:5000`.

Health check: `GET http://localhost:5000/api/health`

---

### 3. Frontend Setup

```bash
cd frontend
npm install
```

The `.env` file is already configured:

```
REACT_APP_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm start
```

The app will open at `http://localhost:3000`.

---

## API Documentation

### Base URL
```
http://localhost:5000/api
```

All protected routes require:
```
Authorization: Bearer <token>
```

---

### Auth

| Method | Route               | Auth | Description       |
|--------|---------------------|------|-------------------|
| POST   | /auth/register      | No   | Create account    |
| POST   | /auth/login         | No   | Login             |
| GET    | /auth/me            | Yes  | Get current user  |

**POST /auth/register**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "secret123",
  "experience_level": "beginner"
}
```

**POST /auth/login**
```json
{
  "email": "john@example.com",
  "password": "secret123"
}
```

Response includes `{ user, token }`.

---

### Users

| Method | Route            | Auth | Description         |
|--------|------------------|------|---------------------|
| GET    | /users/profile   | Yes  | Get profile         |
| PUT    | /users/profile   | Yes  | Update profile      |
| GET    | /users/stats     | Yes  | Dashboard stats     |

---

### Coding Profiles

| Method | Route           | Auth | Description         |
|--------|-----------------|------|---------------------|
| GET    | /profiles       | Yes  | List all platforms  |
| POST   | /profiles       | Yes  | Add platform        |
| PUT    | /profiles/:id   | Yes  | Update platform     |
| DELETE | /profiles/:id   | Yes  | Delete platform     |

**POST /profiles body:**
```json
{
  "platform": "leetcode",
  "username": "john_doe",
  "profile_url": "https://leetcode.com/john_doe",
  "problems_solved": 150,
  "rating": 1800,
  "contests_participated": 12
}
```

Platform values: `leetcode` | `codechef` | `codeforces`

---

### Progress

| Method | Route           | Auth | Description         |
|--------|-----------------|------|---------------------|
| GET    | /progress       | Yes  | Get progress log    |
| POST   | /progress       | Yes  | Add entry           |
| PUT    | /progress/:id   | Yes  | Update entry        |
| DELETE | /progress/:id   | Yes  | Delete entry        |

Query params: `?period=weekly` or `?period=monthly`

---

### Goals

| Method | Route        | Auth | Description    |
|--------|--------------|------|----------------|
| GET    | /goals       | Yes  | List goals     |
| POST   | /goals       | Yes  | Create goal    |
| PUT    | /goals/:id   | Yes  | Update goal    |
| DELETE | /goals/:id   | Yes  | Delete goal    |

**POST /goals body:**
```json
{
  "title": "Solve 500 LeetCode problems",
  "description": "Focus on medium difficulty",
  "target": 500,
  "completed": 150,
  "category": "problems",
  "deadline": "2025-12-31"
}
```

Category values: `problems` | `rating` | `contests` | `streak` | `other`

---

### Notes

| Method | Route        | Auth | Description    |
|--------|--------------|------|----------------|
| GET    | /notes       | Yes  | List notes     |
| POST   | /notes       | Yes  | Create note    |
| PUT    | /notes/:id   | Yes  | Update note    |
| DELETE | /notes/:id   | Yes  | Delete note    |

Query params: `?topic=arrays&search=two+pointer`

Topic values: `arrays` | `strings` | `linked-list` | `trees` | `graphs` | `dynamic-programming` | `sorting` | `searching` | `math` | `other`

---

### Topics

| Method | Route              | Auth | Description         |
|--------|--------------------|------|---------------------|
| GET    | /topics            | Yes  | Get all topics      |
| PUT    | /topics/:topic     | Yes  | Update topic stats  |

**PUT /topics/arrays body:**
```json
{
  "problems_solved": 45,
  "total_problems": 60
}
```

---

### Search

| Method | Route      | Auth | Description           |
|--------|------------|------|-----------------------|
| GET    | /search    | Yes  | Search all data       |

Query params: `?q=two+pointer` (min 2 chars)

Returns: `{ profiles, notes, goals, total }`

---

## Database Tables

### `users`
Stores account information. Passwords are bcrypt hashed (cost factor 12).

| Column           | Type         | Notes                        |
|------------------|--------------|------------------------------|
| id               | INT PK       | Auto increment               |
| name             | VARCHAR(100) |                              |
| email            | VARCHAR(150) | Unique                       |
| password         | VARCHAR(255) | bcrypt hashed                |
| profile_image    | VARCHAR(500) | Optional URL                 |
| bio              | TEXT         | Optional                     |
| experience_level | ENUM         | beginner/intermediate/advanced/expert |
| created_at       | TIMESTAMP    |                              |
| updated_at       | TIMESTAMP    |                              |

### `coding_profiles`
One row per platform per user. Unique constraint on `(user_id, platform)`.

| Column                | Type   | Notes                        |
|-----------------------|--------|------------------------------|
| id                    | INT PK |                              |
| user_id               | INT FK | References users.id          |
| platform              | ENUM   | leetcode/codechef/codeforces |
| username              | VARCHAR|                              |
| profile_url           | VARCHAR| Optional                     |
| problems_solved       | INT    |                              |
| rating                | INT    |                              |
| contests_participated | INT    |                              |

### `progress`
Daily progress log entries.

| Column          | Type   | Notes               |
|-----------------|--------|---------------------|
| id              | INT PK |                     |
| user_id         | INT FK |                     |
| platform        | ENUM   | includes 'general'  |
| problems_solved | INT    |                     |
| rating          | INT    |                     |
| date            | DATE   |                     |
| notes           | VARCHAR| Optional            |

### `goals`
Coding goals with progress tracking.

| Column      | Type    | Notes                              |
|-------------|---------|------------------------------------|
| id          | INT PK  |                                    |
| user_id     | INT FK  |                                    |
| title       | VARCHAR |                                    |
| description | TEXT    | Optional                           |
| target      | INT     | Goal target number                 |
| completed   | INT     | Current progress                   |
| category    | ENUM    | problems/rating/contests/streak/other |
| deadline    | DATE    | Optional                           |
| is_achieved | BOOLEAN | Auto-set when completed >= target  |

### `notes`
Revision notes organized by DSA topic.

| Column      | Type    | Notes         |
|-------------|---------|---------------|
| id          | INT PK  |               |
| user_id     | INT FK  |               |
| title       | VARCHAR |               |
| description | TEXT    |               |
| topic       | ENUM    | arrays, strings, etc. |
| created_at  | TIMESTAMP |             |
| updated_at  | TIMESTAMP |             |

### `topic_progress`
Aggregated topic-wise stats. Upserted on update.

| Column          | Type  | Notes                          |
|-----------------|-------|--------------------------------|
| id              | INT PK|                                |
| user_id         | INT FK|                                |
| topic           | ENUM  | 10 topics                      |
| problems_solved | INT   |                                |
| total_problems  | INT   |                                |
| Unique constraint: (user_id, topic)          |       |

---

## Features Overview

- **Auth** — Register/login with JWT. Passwords hashed with bcrypt.
- **Dashboard** — Stats summary, weekly progress area chart, platform overview, goal previews.
- **Platforms** — Add/edit/delete LeetCode, CodeChef, Codeforces profiles with stats.
- **Progress** — Log daily problems & rating. View as area chart (weekly) or bar chart (monthly).
- **Goals** — Create goals with targets, categories, deadlines, and progress bars. Separate active vs achieved views.
- **Notes** — Create, filter, and search coding notes organized by DSA topic.
- **Topics** — Track problems solved per topic. View a radar chart of skill distribution.
- **Search** — Global search across profiles, notes, and goals with debouncing.
- **Profile** — Edit name, bio, avatar URL, and experience level.

---

## Common Issues

**MySQL connection error** — Check your `.env` credentials. Make sure MySQL is running and the database exists.

**CORS error** — Make sure the backend is running on port 5000 and the frontend on 3000. The CORS config in `server.js` allows `http://localhost:3000`.

**JWT error** — Make sure `JWT_SECRET` is set in `.env` and is the same across restarts.

**Port already in use** — Change `PORT` in the backend `.env`, and update `REACT_APP_API_URL` in the frontend `.env` to match.
