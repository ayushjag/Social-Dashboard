# Social Dashboard - Separated Frontend & Backend

A social media dashboard with React frontend and Node.js/Express/MongoDB backend.

## Project Structure

```
Social-dashboard/
├── frontend/          # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Charts.tsx
│   │   │   ├── PostCard.tsx
│   │   │   └── PostForm.tsx
│   │   ├── services/
│   │   │   └── api.ts
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── types.ts
│   ├── package.json
│   └── vite.config.ts
└── backend/           # Node.js backend
    ├── models/
    │   └── Post.js
    ├── routes/
    │   └── posts.js
    ├── server.js
    ├── package.json
    └── .env
```

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (local installation or MongoDB Atlas)

## Setup Instructions

### 1. Backend Setup

```bash
cd backend
npm install
```

**Configure MongoDB:**
- For local MongoDB: Make sure MongoDB is running on `mongodb://localhost:27017`
- For MongoDB Atlas: Update `MONGODB_URI` in `.env` file

**Start the backend:**
```bash
npm run dev
```

Backend will run on `http://localhost:5000`

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend will run on `http://localhost:3000`

## API Endpoints

- `GET /api/posts` - Get all posts
- `POST /api/posts` - Create new post
- `GET /api/health` - Health check

## Features

- Create social media posts with platform, content, and engagement metrics
- View all posts in a clean dashboard interface
- Charts showing analytics by platform
- MongoDB persistence
- CORS enabled for cross-origin requests
- Real-time form submission

## Usage

1. Start MongoDB service
2. Run backend server: `cd backend && npm run dev`
3. Run frontend: `cd frontend && npm run dev`
4. Open `http://localhost:3000` in your browser
5. Use the form to add new posts and view them in the dashboard
