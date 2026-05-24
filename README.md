# BlogCMS — Full-Stack Blog Platform

A complete, production-ready blog CMS built with **Next.js 14**, **SQLite** (better-sqlite3), and **TypeScript**.

## ✨ Features

- 🔐 **Authentication** — JWT via HTTP-only cookies, bcrypt password hashing
- 📝 **Blog Editor** — Markdown support, draft/publish workflow
- 🗄️ **SQLite Database** — Zero-config, file-based, ACID-compliant
- 🚀 **Next.js API Routes** — Full backend in same project
- 🎨 **Beautiful UI** — Nature-inspired hero, Playfair Display typography

## 🚀 Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Initialize the database (creates demo data)
```bash
npm run db:init
```

### 3. Start the development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Demo Login
- **Email:** `demo@blogcms.com`
- **Password:** `demo1234`

---

## 📁 Project Structure

```
blogcms/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── login/route.ts      # POST /api/auth/login
│   │   │   ├── logout/route.ts     # POST /api/auth/logout
│   │   │   ├── me/route.ts         # GET  /api/auth/me
│   │   │   └── signup/route.ts     # POST /api/auth/signup
│   │   └── posts/
│   │       ├── route.ts            # GET (list) / POST (create)
│   │       └── [id]/route.ts       # GET / PUT / DELETE
│   ├── blog/
│   │   ├── page.tsx                # Public blog listing
│   │   └── [slug]/page.tsx         # Individual post
│   ├── dashboard/
│   │   ├── page.tsx                # User dashboard
│   │   ├── new/page.tsx            # Create post
│   │   └── edit/[id]/page.tsx      # Edit post
│   ├── login/page.tsx
│   ├── signup/page.tsx
│   ├── page.tsx                    # Landing page
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── Nav.tsx
│   └── PostEditor.tsx
├── lib/
│   ├── auth.ts                     # JWT utilities
│   ├── db.ts                       # SQLite connection
│   └── types.ts                    # TypeScript interfaces
├── scripts/
│   └── init-db.js                  # Database seeder
└── data/
    └── blogcms.db                  # SQLite database (auto-created)
```

## 🔌 API Reference

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /api/auth/signup | ❌ | Create account |
| POST | /api/auth/login | ❌ | Login |
| POST | /api/auth/logout | ❌ | Logout |
| GET | /api/auth/me | ✅ | Current user |
| GET | /api/posts | ❌ | List published posts |
| GET | /api/posts?mine=true | ✅ | My posts |
| POST | /api/posts | ✅ | Create post |
| GET | /api/posts/[id] | ❌ | Get post |
| PUT | /api/posts/[id] | ✅ | Update post |
| DELETE | /api/posts/[id] | ✅ | Delete post |

## 🔒 Environment Variables

Create a `.env.local` file:
```env
JWT_SECRET=your-super-secret-key-change-this
NEXT_PUBLIC_URL=http://localhost:3000
```

## 🚢 Deploying to Production

1. Set `JWT_SECRET` to a secure random string
2. Set `NODE_ENV=production`
3. The `data/blogcms.db` file persists your database — back it up!

For platforms like **Railway**, **Render**, or **Fly.io**, mount a persistent volume at `/data`.

---

Built with ❤️ using Next.js 14 + SQLite
