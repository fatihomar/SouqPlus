<div align="center">

# SouqPlus (Souq+)

**Full-Stack Marketplace for Real Estate & Cars (Sale & Rent)**

A modern, multilingual (**Arabic RTL · English · Turkish**) marketplace built with **Next.js**, **Express**, **PostgreSQL (Prisma)**, and **Cloudinary**.

![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=for-the-badge&logo=express&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-7-2D3748?style=for-the-badge&logo=prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Neon-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)

</div>

---

## About the Project

**SouqPlus** connects buyers and sellers in two core categories — **Real Estate** and **Cars** — supporting both **Sale** and **Rent** listings.

It includes everything needed for a real marketplace workflow:
- Browse, search, and filter listings by category, location, price, and vehicle/property specs
- Publish, edit, save drafts locally, and manage personal listings with view/offer/favorite analytics
- Upload and optimize listing images automatically (**Sharp → WebP → Cloudinary**)
- Send and negotiate price offers with atomic deal completion (`PENDING → ACCEPTED → COMPLETED`)
- Chat directly between buyers and sellers with notifications and unread counts
- Moderate users, listings, reports, and platform settings via a role-protected **Admin Dashboard**

---

## Core Features

| Area | What's Included |
| :--- | :--- |
| **Marketplace** | Real Estate & Cars (Sale / Rent), advanced filters, sorting, pagination, and RTL/LTR support (AR / EN / TR) |
| **Listings** | Create, edit, soft-delete, `localStorage` draft saving, image carousel, view counter, and performance stats |
| **Offers & Deals** | Submit offers, accept/reject by seller, confirm/cancel by buyer, automatic `SOLD`/`RENTED` transition |
| **Communication** | Direct buyer–seller messaging, favorites list, real-time notifications, and WhatsApp contact button |
| **Admin Panel** | Dashboard metrics, user ban/unban, listing approval/moderation, abuse reports, system settings, and audit logs |

---

## Security Built-In

- **Authentication**: `HttpOnly` JWT cookies with server-side `tokenVersion` revocation on logout and password reset
- **Authorization**: Role-Based Access Control (`BUYER`, `SELLER`, `ADMIN`) and ownership checks preventing IDOR attacks
- **Request Protection**: CSRF token protection (`csurf`), Helmet headers, CORS allowlist, and IPv6-safe rate limiting
- **Input & Media Validation**: Strict Zod v4 schemas rejecting invalid/extra fields, plus `sharp` image verification, EXIF stripping, and WebP conversion

---

## Tech Stack

- **Frontend**: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, `next-intl`, Zustand, SWR, Axios, Zod
- **Backend**: Node.js (ESM), Express 5, Prisma 7, PostgreSQL (Neon), Cloudinary, Sharp, Multer, Bcrypt, JWT, Winston
- **Testing**: Jest 30 & Supertest (input validation, auth, RBAC, and IDOR security tests)

---

## Project Structure

```text
SouqPlus/
├── frontend/     # Next.js 16 client (pages, components, services, i18n, Zustand stores)
└── backend/      # Express 5 API (routes, controllers, services, Prisma schema, Jest tests)
```

---

## Quick Start (Local Setup)

### 1. Clone the repository
```bash
git clone https://github.com/fatihomar/SouqPlus.git
cd SouqPlus
```

### 2. Run the Backend
```bash
cd backend
npm install
npx prisma generate
```

Create `backend/.env`:
```env
PORT=5000
DATABASE_URL="postgresql://<user>:<password>@<host>/<db>?sslmode=require"
JWT_SECRET="your-secret-key"

CLOUDINARY_CLOUD_NAME="your-cloud-name"
CLOUDINARY_API_KEY="your-api-key"
CLOUDINARY_API_SECRET="your-api-secret"
```

Start the API server (`http://localhost:5000`):
```bash
npm run dev
```

### 3. Run the Frontend
```bash
cd ../frontend
npm install
```

Create `frontend/.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Start the web app (`http://localhost:3000`):
```bash
npm run dev
```

---

## Running Tests & Build

```bash
# Backend security & validation tests
cd backend
NODE_ENV=test npm test -- --forceExit

# Frontend production build check
cd ../frontend
npm run build
```

---

## Deployment

- **Frontend**: Deployed on **Vercel** (`Root Directory: frontend`, env: `NEXT_PUBLIC_API_URL`)
- **Backend**: Deployed on **Render** (`Root Directory: backend`, build: `npm install && npx prisma generate`, start: `npm start`)
- **Database & Media**: **Neon PostgreSQL** + **Cloudinary**

---

<div align="center">
  Built by <strong>Fatih Omar</strong> · <a href="https://github.com/fatihomar">GitHub</a>
</div>
