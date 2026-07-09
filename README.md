# Community Connect — Local Services & Marketplace Platform

> **Teyzix Core Internship · Task ID: FSWD-3**

A production-grade full-stack web application that lets community members offer professional services, list products for sale, manage bookings, communicate in real-time, and maintain public reputation through a review and rating system. Built with modern, industry-standard tooling and architecture throughout.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Feature Summary](#feature-summary)
3. [Tech Stack](#tech-stack)
4. [Project Structure](#project-structure)
5. [Prerequisites](#prerequisites)
6. [Environment Variables](#environment-variables)
7. [Setup & Running Locally](#setup--running-locally)
8. [Seeding Demo Data](#seeding-demo-data)
9. [API Documentation](#api-documentation)
10. [Database Schema](#database-schema)
11. [Deployment Guide](#deployment-guide)
12. [Assumptions & Design Decisions](#assumptions--design-decisions)
13. [Demo Accounts](#demo-accounts)

---

## Project Overview

Community Connect connects people within their local community. Service providers can list their skills (graphic design, web development, photography, home services, tutoring, etc.), set pricing, and accept bookings. Buyers browse a curated marketplace, search by category/price/location, favorite listings, and chat directly with sellers — all backed by verified reviews.

An **Admin Panel** provides full platform governance: moderation of listings (approve / reject / remove), user management (suspend / delete), and a reporting pipeline for problematic content.

Real-time messaging and in-app notifications are delivered over Socket.IO, so every booking request, status change, and message arrives instantly.

---

## Feature Summary

| Module | What's implemented |
|---|---|
| **Authentication** | JWT register / login / logout, forgot-password (token-email flow), reset-password, bcrypt hashing, protected & admin-only routes |
| **User Profiles** | Avatar upload, bio, skills, location, ratings, public profile page, edit profile, change password |
| **Product Marketplace** | Full CRUD with multi-image upload, category/price/location/keyword search, pagination, favorites |
| **Service Marketplace** | Full CRUD with portfolio images, fixed/hourly pricing, delivery time, availability status, search + filters + rating filter |
| **Booking System** | Request → Accept/Reject → Complete/Cancel flow with status history, date/time picker, provider & buyer views |
| **Real-Time Chat** | Socket.IO-powered conversations, typing indicators, image sharing, unread tracking, linked to listings |
| **Reviews & Ratings** | Star rating + comment per listing/provider, aggregate recalculation on User and Service, one review per user per listing |
| **Notifications** | In-app bell with unread badge, real-time push via socket, mark-read, mark-all-read |
| **Smart Search** | Text search (MongoDB text index), category, price range, city, rating filter, sort (latest / price / rating) |
| **User Dashboard** | Overview stats, active listings, bookings (as buyer & provider), favorites, notifications, profile editing |
| **Admin Panel** | Platform stats, user list + suspend/delete, listing approval/rejection/removal, reported-content moderation |
| **Dark Mode** | System-preference aware, persisted to localStorage, toggle in nav |
| **3D Hero** | Lightweight React Three Fiber scene (no textures / HDR), lazy-loaded chunk |
| **Responsive UI** | Mobile → tablet → desktop breakpoints, animated transitions via Framer Motion, glassmorphism design system |

---

## Tech Stack

### Frontend
- **React 18** with Vite
- **Tailwind CSS** (custom design tokens: `primary`, `secondary`, `accent`, `neutral` palette)
- **Framer Motion** for page/card/modal animations
- **React Three Fiber + @react-three/drei** for the hero 3D scene
- **Socket.IO Client** for real-time chat & notifications
- **Axios** for API calls (with JWT interceptor)
- **react-hot-toast** for toasts
- **lucide-react** for icons
- **react-router-dom v6** for routing

### Backend
- **Node.js + Express.js** (MVC / layered architecture)
- **Mongoose + MongoDB** for the database
- **Socket.IO** for WebSocket server
- **JWT** authentication (`jsonwebtoken`)
- **bcryptjs** for password hashing
- **multer** for local file uploads
- **express-validator** for input validation
- **helmet, cors, express-rate-limit, express-mongo-sanitize, xss-clean** for security
- **nodemailer** for email (logs to console if SMTP is not configured)

---

## Project Structure

```
community-connect-platform/
├── README.md
├── backend/
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── src/
│       ├── server.js          # HTTP + Socket.IO server
│       ├── app.js             # Express app (middleware, routes)
│       ├── config/
│       │   ├── db.js
│       │   └── constants.js
│       ├── controllers/       # Request handlers (thin)
│       ├── services/          # Business logic
│       ├── models/            # Mongoose schemas
│       ├── routes/            # Express routers
│       ├── middlewares/       # auth, errorHandler, upload, validate
│       ├── validators/        # express-validator rule sets
│       ├── utils/             # ApiError, ApiResponse, generateToken, sendEmail
│       ├── sockets/           # Socket.IO setup (auth, rooms, typing)
│       └── seeders/           # seed.js (populate + destroy)
└── frontend/
    ├── .env.example
    ├── .gitignore
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── index.css
        ├── context/           # AuthContext, ThemeContext, SocketContext
        ├── services/          # Axios wrappers (one per API domain)
        ├── routes/            # ProtectedRoute, AdminRoute
        ├── layouts/           # MainLayout, AuthLayout, DashboardLayout, AdminLayout
        ├── components/
        │   ├── common/        # Button, Input, Card, Modal, Badge, StarRating, etc.
        │   ├── layout/        # Navbar, Footer, NotificationBell
        │   ├── product/       # ProductCard
        │   ├── service/       # ServiceCard
        │   ├── booking/       # BookingCard, BookingRequestModal
        │   ├── chat/          # ChatWindow, MessageBubble, ConversationListItem
        │   ├── dashboard/     # StatCard
        │   └── Hero3D.jsx     # React Three Fiber scene
        ├── pages/
        │   ├── auth/          # Login, Register, ForgotPassword, ResetPassword
        │   ├── products/      # ProductsPage, ProductDetailPage, ProductFormPage
        │   ├── services/      # ServicesPage, ServiceDetailPage, ServiceFormPage
        │   ├── bookings/      # BookingDetailPage
        │   ├── messages/      # MessagesPage
        │   ├── profile/       # ProfilePage, EditProfilePage
        │   ├── dashboard/     # DashboardOverview, MyProducts, MyServices, ...
        │   ├── admin/         # AdminOverview, AdminUsers, AdminListings, AdminReports
        │   └── Home.jsx / NotFound.jsx
        ├── hooks/             # useDebounce, useClickOutside
        ├── utils/             # formatters (currency, date, timeAgo, initials)
        └── constants/         # PRODUCT_CATEGORIES, SERVICE_CATEGORIES, etc.
```

---

## Prerequisites

| Tool | Version |
|---|---|
| Node.js | ≥ 18 |
| npm | ≥ 9 |
| MongoDB | ≥ 6 (local) OR a MongoDB Atlas connection string |

---

## Environment Variables

### Backend — `backend/.env`

```env
# Server
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:5173

# MongoDB
MONGO_URI=mongodb://127.0.0.1:27017/smart_community_platform

# JWT
JWT_SECRET=replace_with_a_long_random_secret_min_32_chars
JWT_EXPIRES_IN=7d
JWT_COOKIE_EXPIRES_DAYS=7

# Bcrypt
BCRYPT_SALT_ROUNDS=10

# Email — leave blank to log reset emails to the console (works without SMTP)
SMTP_HOST=
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=
EMAIL_FROM=Localio <no-reply@localio.local>

# File uploads
MAX_UPLOAD_SIZE_MB=5
UPLOAD_DIR=uploads

# Rate limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX=300
```

### Frontend — `frontend/.env`

```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

---

## Setup & Running Locally

### 1 — Clone and install dependencies

```bash
# backend
cd smart-community-platform/backend
cp .env.example .env          # then edit .env (at minimum set MONGO_URI + JWT_SECRET)
npm install

# frontend
cd ../frontend
cp .env.example .env
npm install
```

### 2 — Start MongoDB

```bash
# If running MongoDB locally (macOS with Homebrew):
brew services start mongodb-community

# Or use Docker:
docker run -d -p 27017:27017 --name mongo mongo:7
```

### 3 — Seed the database

```bash
cd backend
npm run seed
```

This creates 6 demo users, sample products, services, bookings, reviews, conversations, and notifications. See **Demo Accounts** below for credentials.

### 4 — Start the servers

```bash
# Backend (port 5000) — from backend/
npm run dev

# Frontend (port 5173) — from frontend/ in a second terminal
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 5 — Build for production (frontend)

```bash
cd frontend
npm run build       # outputs to frontend/dist/
npm run preview     # preview the production build locally
```

---

## Seeding Demo Data

```bash
cd backend
npm run seed            # populate with demo data
npm run seed:destroy    # wipe all collections (no repopulate)
```

Re-running `npm run seed` calls `--destroy` internally before inserting fresh data, so it is idempotent.

---

## API Documentation

All endpoints are prefixed with `/api`. The server responds with a consistent JSON shape:

```json
{
  "success": true,
  "statusCode": 200,
  "message": "Resource fetched",
  "data": { ... },
  "meta": { "total": 100, "page": 1, "pages": 9, "limit": 12 }
}
```

Errors follow the same envelope with `"success": false` and an `"errors"` array for validation failures.

### Auth — `/api/auth`

| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/register` | — | Register a new user |
| POST | `/login` | — | Login, returns JWT |
| POST | `/logout` | ✓ | Stateless (client discards token) |
| GET | `/me` | ✓ | Get authenticated user |
| POST | `/forgot-password` | — | Send password reset email |
| POST | `/reset-password/:token` | — | Reset password with token |

### Users — `/api/users`

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/:id` | — | Get public profile + listings + reviews |
| GET | `/dashboard` | ✓ | Get personal dashboard data |
| PUT | `/me` | ✓ | Update profile fields |
| PUT | `/me/password` | ✓ | Change password |

### Products — `/api/products`

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/` | Optional | List / search products (pagination) |
| GET | `/:id` | Optional | Get single product |
| POST | `/` | ✓ | Create product (multipart, images field) |
| PUT | `/:id` | ✓ Owner | Update product (resubmits for approval) |
| DELETE | `/:id` | ✓ Owner | Delete product |

**Query params for GET /**: `keyword`, `category`, `minPrice`, `maxPrice`, `city`, `sort` (`latest`\|`price_asc`\|`price_desc`), `page`, `limit`, `mine` (boolean), `status`

### Services — `/api/services`

Same CRUD surface as products. Additional query param: `minRating`. Additional sort value: `rating`.

### Bookings — `/api/bookings`

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/` | ✓ | My bookings (`?role=buyer\|provider`, `?status=`) |
| GET | `/:id` | ✓ Party | Get single booking |
| POST | `/` | ✓ | Create booking request |
| PATCH | `/:id/status` | ✓ Party | Update booking status |

### Reviews — `/api/reviews`

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/:targetType/:targetId` | — | List reviews for a listing |
| POST | `/` | ✓ | Submit review |
| POST | `/:id/report` | ✓ | Report a review |

### Favorites — `/api/favorites`

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/` | ✓ | My favorite products & services |
| POST | `/toggle` | ✓ | Toggle favorite on/off |

### Chat — `/api/chat`

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/conversations` | ✓ | List my conversations |
| POST | `/conversations` | ✓ | Find or create 1:1 conversation |
| GET | `/conversations/:id/messages` | ✓ | Get messages (marks as read) |
| POST | `/messages` | ✓ | Send message (multipart, optional image) |

### Notifications — `/api/notifications`

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/` | ✓ | My notifications (paginated) |
| PATCH | `/:id/read` | ✓ | Mark one as read |
| PATCH | `/read-all` | ✓ | Mark all as read |

### Upload — `/api/upload`

| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/` | ✓ | Upload a single image (returns URL) |

### Admin — `/api/admin` *(admin role only)*

| Method | Path | Description |
|---|---|---|
| GET | `/stats` | Platform statistics |
| GET | `/users` | List all users |
| PATCH | `/users/:id/suspend` | Toggle suspend/reinstate |
| DELETE | `/users/:id` | Delete user |
| GET | `/listings/pending` | Pending products & services |
| GET | `/listings` | All listings (`?type=product\|service&status=`) |
| PATCH | `/listings/:type/:id/approve` | Approve listing |
| PATCH | `/listings/:type/:id/reject` | Reject listing (with reason) |
| PATCH | `/listings/:type/:id/remove` | Remove active listing |
| GET | `/reports` | Open reported-content items |
| PATCH | `/reports/:id` | Resolve or dismiss report |

### WebSocket Events (Socket.IO)

Authenticate by sending `{ auth: { token: "<jwt>" } }` during handshake.

| Event | Direction | Payload |
|---|---|---|
| `conversation:join` | Client → Server | `conversationId` |
| `conversation:leave` | Client → Server | `conversationId` |
| `typing:start` | Client → Server | `{ conversationId }` |
| `typing:stop` | Client → Server | `{ conversationId }` |
| `message:new` | Server → Room | Populated message object |
| `typing:start` | Server → Room | `{ userId, conversationId }` |
| `typing:stop` | Server → Room | `{ userId, conversationId }` |
| `notification:new` | Server → User | Notification document |

---

## Database Schema

```
User            — name, email, password, role, avatar, bio, phone, location, skills,
                  ratingAvg, ratingCount, isSuspended, isEmailVerified,
                  resetPasswordToken, resetPasswordExpires

Product         — seller→User, title, description, images[], price, category,
                  condition, location, status, rejectionReason, favoritesCount, viewsCount

Service         — provider→User, title, description, category, price, priceType,
                  deliveryTimeDays, availability, portfolioImages[], location,
                  status, rejectionReason, ratingAvg, ratingCount, favoritesCount, viewsCount

Booking         — service→Service, buyer→User, provider→User, preferredDate,
                  preferredTime, notes, priceAtBooking, status, statusHistory[]

Review          — reviewer→User, targetUser→User, targetType(Product|Service),
                  targetId, booking→Booking, rating, comment, isReported, reportReason
                  (unique: reviewer + targetType + targetId)

Favorite        — user→User, targetType, targetId
                  (unique: user + targetType + targetId)

Conversation    — participants[→User], lastMessage, lastMessageAt,
                  relatedType(Product|Service|null), relatedId

Message         — conversation→Conversation, sender→User, text, image, readBy[→User]

Notification    — user→User, type, message, link, isRead

Report          — reporter→User, targetType(Product|Service|Review|User),
                  targetId, reason, status(open|resolved|dismissed), resolutionNote
```

---

## Deployment Guide

### Backend on Render (free tier)

1. Push `backend/` to a GitHub repo.
2. Create a new **Web Service** on [render.com](https://render.com).
3. Set **Build command**: `npm install`
4. Set **Start command**: `node src/server.js`
5. Add all environment variables from `.env.example` in the Render dashboard.
6. Use a **MongoDB Atlas** connection string for `MONGO_URI`.

### Frontend on Vercel

1. Push `frontend/` to a GitHub repo.
2. Import the project on [vercel.com](https://vercel.com).
3. Vercel auto-detects Vite. Set these environment variables:
   - `VITE_API_BASE_URL=https://your-render-backend.onrender.com/api`
   - `VITE_SOCKET_URL=https://your-render-backend.onrender.com`
4. Deploy.

### MongoDB Atlas

1. Create a free M0 cluster on [cloud.mongodb.com](https://cloud.mongodb.com).
2. Create a database user and whitelist `0.0.0.0/0` (or Render's IP range).
3. Copy the connection string and set it as `MONGO_URI` in both local `.env` and Render's env vars.

### Uploaded files in production

The current setup stores uploads on the local filesystem. In production you should integrate **Cloudinary** or **AWS S3**. The `upload` middleware and `uploadController` are the only files that need updating — all other code consumes the returned URL string.

---

## Assumptions & Design Decisions

| Decision | Reason |
|---|---|
| Listings require admin approval before becoming `active` | Matches the PDF's "Listing Approvals" notification requirement and is standard marketplace practice |
| Editing a listing resets it to `pending` | Prevents approved-then-modified-to-violate-policy listings |
| Earnings figure on dashboard uses dummy calculation | The PDF explicitly states "Earnings (Dummy Data Allowed)" |
| No external storage service (Cloudinary/S3) | Task spec lists it as optional; local `multer` keeps the project self-contained and runnable offline |
| Password reset logs to console when SMTP is unconfigured | Allows the full auth flow to be tested locally without needing email credentials |
| One review per user per listing | Prevents review-bombing; enforced by a unique MongoDB index |
| Booking status transitions are server-enforced | Both sides cannot arbitrarily jump to any status — valid transitions are validated in `bookingService.js` |
| Socket.IO falls back to polling | `transports: ['websocket', 'polling']` ensures compatibility across all deployment targets |

---

## Demo Accounts

After running `npm run seed` (from `backend/`):

| Role | Email | Password |
|---|---|---|
| Admin | `admin@smartcommunity.local` | `Admin@123` |
| Designer (provider) | `amelia@example.com` | `Password@123` |
| Developer (provider) | `ravi@example.com` | `Password@123` |
| Photographer (provider) | `sofia@example.com` | `Password@123` |
| Handyman (provider) | `daniel@example.com` | `Password@123` |
| Buyer | `priya@example.com` | `Password@123` |

The admin account has access to `/admin` and can approve/reject listings, manage users, and view platform statistics.

---

## License

MIT — built as an internship task for Teyzix Core (June Batch 2026).
