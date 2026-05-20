# 🖋 Inkwell — Full-Stack MERN Blog Platform

<div align="center">

![Inkwell Banner](https://via.placeholder.com/900x300/0a0a14/f59e0b?text=Inkwell+%E2%80%93+MERN+Blog+Platform)

[![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://mongodb.com)
[![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com)
[![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=json-web-tokens&logoColor=white)](https://jwt.io)

**A modern, full-featured blog platform built with the MERN stack.**  
Write, publish, comment, and engage — all in one beautiful dark-themed app.

[Live Demo](#) · [Report Bug](#) · [Request Feature](#)

</div>

---

## 📸 Screenshots

| Home Page | Post Detail | Dashboard |
|-----------|-------------|-----------|
| ![Home](#) | ![Post](#) | ![Dashboard](#) |

| Login | Register | Profile |
|-------|----------|---------|
| ![Login](#) | ![Register](#) | ![Profile](#) |

---

## ✨ Features

### 🔐 Authentication
- User registration & login with JWT
- Password hashing with bcrypt (12 salt rounds)
- Protected routes (frontend & backend)
- Persistent sessions via localStorage
- Auto token refresh on app load

### 📝 Blog Posts
- Create, read, update, delete posts
- Rich content with Markdown support
- Cover image URL support
- Category system (8 categories)
- Tag system (up to 5 tags per post)
- Excerpt auto-generation
- Draft / Published toggle
- View counter
- Like / unlike system
- Full-text search
- Pagination (9 posts per page)
- Featured post display

### 💬 Comments
- Add comments on any post
- Edit your own comments
- Delete your own comments
- Real-time style display (newest first)
- Timestamp with relative time

### 👤 User Profiles
- Public author profiles
- Edit username, bio, avatar
- View all posts by author
- Join date display

### 🎨 UI / UX
- Dark editorial theme (Inkwell design system)
- Fully responsive (mobile, tablet, desktop)
- Sticky navbar with scroll detection
- Animated page transitions
- Stagger animations on lists
- Loading skeletons
- Toast notifications
- Password strength indicator
- Live word count & read time

---

## 🏗 Project Structure

```
blog-platform/
├── backend/                    # Node.js + Express API
│   ├── config/
│   │   └── db.js               # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js   # Register, login, profile
│   │   ├── postController.js   # CRUD + like + search
│   │   └── commentController.js# Comment CRUD
│   ├── middleware/
│   │   └── auth.js             # JWT protect + optionalAuth
│   ├── models/
│   │   ├── User.js             # User schema + bcrypt
│   │   ├── Post.js             # Post schema + virtuals
│   │   └── Comment.js          # Comment schema
│   ├── routes/
│   │   ├── auth.js             # /api/auth/*
│   │   ├── posts.js            # /api/posts/*
│   │   └── comments.js         # /api/comments/*
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   ├── render.yaml             # Render deployment
│   └── server.js               # Entry point
│
└── frontend/                   # React + Vite + Tailwind
    ├── public/
    ├── src/
    │   ├── components/
    │   │   ├── CommentSection.jsx
    │   │   ├── LoadingScreen.jsx
    │   │   ├── Navbar.jsx
    │   │   ├── Pagination.jsx
    │   │   ├── PostCard.jsx
    │   │   └── Sidebar.jsx
    │   ├── context/
    │   │   └── AuthContext.jsx  # Global auth state
    │   ├── pages/
    │   │   ├── CreatePost.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── EditPost.jsx
    │   │   ├── Home.jsx
    │   │   ├── Login.jsx
    │   │   ├── NotFound.jsx
    │   │   ├── PostDetail.jsx
    │   │   ├── Profile.jsx
    │   │   └── Register.jsx
    │   ├── utils/
    │   │   └── api.js           # Axios instance
    │   ├── App.jsx
    │   ├── index.css            # Tailwind + custom classes
    │   └── main.jsx
    ├── .env.example
    ├── .gitignore
    ├── index.html
    ├── package.json
    ├── postcss.config.js
    ├── tailwind.config.js
    ├── vercel.json              # Vercel deployment
    └── vite.config.js
```

---

## 🚀 Quick Start (Local Development)

### Prerequisites

| Tool | Version |
|------|---------|
| Node.js | ≥ 18.0.0 |
| npm | ≥ 9.0.0 |
| MongoDB | Local or Atlas |
| Git | Any recent |

---

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/inkwell-blog.git
cd inkwell-blog
```

---

### 2️⃣ Set Up the Backend

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env
```

Open `backend/.env` and fill in your values:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/inkwell
JWT_SECRET=your_super_secret_key_at_least_32_chars
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

> **MongoDB Atlas (recommended for production):**  
> Replace `MONGO_URI` with your Atlas connection string:  
> `mongodb+srv://<user>:<pass>@cluster.mongodb.net/inkwell?retryWrites=true&w=majority`

```bash
# Start backend in development mode (with hot reload)
npm run dev

# OR start in production mode
npm start
```

Backend runs on → `http://localhost:5000`  
Health check → `http://localhost:5000/` (returns `{ status: "ok" }`)

---

### 3️⃣ Set Up the Frontend

Open a **new terminal**:

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env
```

Open `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

```bash
# Start frontend dev server
npm run dev
```

Frontend runs on → `http://localhost:5173`

---

### 4️⃣ Open the App

Visit [http://localhost:5173](http://localhost:5173) — register an account and start writing!

---

## 📡 API Reference

### Authentication — `/api/auth`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/register` | ❌ | Register new user |
| `POST` | `/login` | ❌ | Login, receive JWT |
| `GET` | `/me` | ✅ | Get current user |
| `PUT` | `/profile` | ✅ | Update username/bio/avatar |
| `PUT` | `/change-password` | ✅ | Change password |

**Register body:**
```json
{ "username": "jane", "email": "jane@example.com", "password": "secret123" }
```

**Login body:**
```json
{ "email": "jane@example.com", "password": "secret123" }
```

**Response (both):**
```json
{ "success": true, "token": "eyJ...", "user": { "_id": "...", "username": "jane", ... } }
```

---

### Posts — `/api/posts`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/` | ❌ | Get all posts (paginated) |
| `GET` | `/:id` | ❌ | Get single post (increments views) |
| `GET` | `/recent` | ❌ | Get 5 most recent posts |
| `GET` | `/user/:userId` | ❌ | Get posts by user |
| `POST` | `/` | ✅ | Create post |
| `PUT` | `/:id` | ✅ | Update own post |
| `DELETE` | `/:id` | ✅ | Delete own post |
| `POST` | `/:id/like` | ✅ | Toggle like |

**Query params for GET `/`:**
- `page` (default: 1)
- `limit` (default: 9)
- `search` (full-text search)
- `category` (e.g. `Technology`)
- `tag` (e.g. `javascript`)
- `author` (userId)

**Create post body:**
```json
{
  "title": "My Post Title",
  "content": "Full post content here...",
  "excerpt": "Short description (optional)",
  "coverImage": "https://...",
  "category": "Technology",
  "tags": ["javascript", "react"],
  "published": true
}
```

---

### Comments — `/api/comments`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/:postId` | ❌ | Get all comments for a post |
| `POST` | `/:postId` | ✅ | Add comment to post |
| `PUT` | `/:commentId` | ✅ | Edit own comment |
| `DELETE` | `/:commentId` | ✅ | Delete own comment |

---

## 🌐 Deployment Guide

### Backend → Render

1. Push your code to GitHub.

2. Go to [render.com](https://render.com) → **New Web Service**.

3. Connect your GitHub repository.

4. Set the **Root Directory** to `backend`.

5. Configure:
   - **Build Command:** `npm install`
   - **Start Command:** `node server.js`
   - **Node Version:** 18

6. Add **Environment Variables** in the Render dashboard:

   | Key | Value |
   |-----|-------|
   | `NODE_ENV` | `production` |
   | `PORT` | `5000` |
   | `MONGO_URI` | your MongoDB Atlas URI |
   | `JWT_SECRET` | a long random secret string |
   | `JWT_EXPIRES_IN` | `7d` |
   | `CLIENT_URL` | your Vercel frontend URL |

7. Deploy — Render gives you a URL like `https://inkwell-api.onrender.com`.

---

### Frontend → Vercel

1. Go to [vercel.com](https://vercel.com) → **New Project**.

2. Import your GitHub repository.

3. Set the **Root Directory** to `frontend`.

4. Framework preset: **Vite** (auto-detected).

5. Add **Environment Variable**:

   | Key | Value |
   |-----|-------|
   | `VITE_API_URL` | `https://inkwell-api.onrender.com/api` |

6. Deploy — Vercel gives you a URL like `https://inkwell-blog.vercel.app`.

7. **Important:** Go back to Render and update `CLIENT_URL` to your Vercel URL.

---

### MongoDB Atlas Setup

1. Go to [cloud.mongodb.com](https://cloud.mongodb.com).
2. Create a free **M0** cluster.
3. Create a database user (username + password).
4. Whitelist `0.0.0.0/0` in Network Access (allows Render IPs).
5. Get your connection string from **Connect → Drivers**:
   ```
   mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/inkwell?retryWrites=true&w=majority
   ```
6. Paste it as `MONGO_URI` in Render.

---

## 🔧 Available Scripts

### Backend
```bash
npm run dev    # Start with nodemon (hot reload)
npm start      # Start for production
```

### Frontend
```bash
npm run dev      # Start Vite dev server
npm run build    # Build for production → dist/
npm run preview  # Preview production build locally
npm run lint     # ESLint check
```

---

## 🛠 Tech Stack

### Backend
| Package | Purpose |
|---------|---------|
| `express` | Web framework |
| `mongoose` | MongoDB ODM |
| `bcryptjs` | Password hashing |
| `jsonwebtoken` | JWT auth |
| `express-validator` | Input validation |
| `cors` | Cross-origin requests |
| `dotenv` | Environment variables |
| `morgan` | HTTP request logger |
| `nodemon` *(dev)* | Auto-restart on changes |

### Frontend
| Package | Purpose |
|---------|---------|
| `react` + `react-dom` | UI library |
| `react-router-dom` | Client-side routing |
| `axios` | HTTP client |
| `tailwindcss` | Utility-first CSS |
| `react-hot-toast` | Toast notifications |
| `react-icons` | Icon library |
| `date-fns` | Date formatting |
| `vite` | Build tool |

---

## 🎨 Design System

The Inkwell design system uses a custom `ink` color palette layered over a dark base:

| Token | Color | Usage |
|-------|-------|-------|
| `ink-950` | `#06060c` | Deepest background |
| `ink-900` | `#0a0a14` | Page background |
| `ink-800` | `#10101e` | Card background |
| `ink-700` | `#16162a` | Elevated surfaces |
| `amber-500` | `#f59e0b` | Primary accent |
| `violet-500` | `#8b5cf6` | Secondary accent |

Fonts: **Playfair Display** (headings) · **DM Sans** (body)

---

## 🔒 Security Considerations

- Passwords hashed with bcrypt (12 rounds)
- JWT tokens expire in 7 days
- JWT stored in localStorage (suitable for portfolio use; for production consider httpOnly cookies)
- Input validation on all API endpoints via `express-validator`
- Authorization checks ensure users can only edit/delete their own content
- CORS restricted to `CLIENT_URL`
- MongoDB injection prevented by Mongoose

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

## 👨‍💻 Author

Built with ❤️ as a portfolio project demonstrating full-stack MERN development.

**Skills demonstrated:**
- RESTful API design
- JWT authentication flow
- MongoDB schema design with Mongoose
- React state management with Context API
- Responsive UI with Tailwind CSS
- Deployment pipeline (Vercel + Render + MongoDB Atlas)
- Clean code architecture & separation of concerns

---

<div align="center">
  <p>⭐ Star this repo if you found it helpful!</p>
  <p>Made with <strong>MongoDB · Express · React · Node.js</strong></p>
</div>
