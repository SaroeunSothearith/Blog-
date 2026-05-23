# Blog CMS Platform

A full-stack blog platform built with Next.js 16, Supabase, and TypeScript.

## Architecture Overview

### Frontend (Next.js)
- **App Router**: Modern file-based routing with app directory
- **Pages**:
  - `/` - Landing page
  - `/blog` - Public blog feed
  - `/blog/[slug]` - Individual post pages
  - `/dashboard` - User dashboard (protected)
  - `/dashboard/posts/new` - Create new post
  - `/dashboard/posts/[id]/edit` - Edit post
  - `/auth/login` - Login page
  - `/auth/sign-up` - Sign up page

### Backend (API Routes)
- **GET /api/posts** - Fetch published posts or user's posts
- **POST /api/posts** - Create a new post
- **GET /api/posts/[id]** - Fetch a single post
- **PUT /api/posts/[id]** - Update a post
- **DELETE /api/posts/[id]** - Delete a post

### Database (Supabase PostgreSQL)
**Posts Table:**
- `id` - UUID primary key
- `user_id` - Foreign key to auth.users
- `title` - Post title
- `slug` - URL-friendly identifier
- `content` - Post body
- `excerpt` - Short summary
- `published` - Boolean flag
- `created_at` - Timestamp
- `updated_at` - Timestamp

**Row Level Security (RLS) Policies:**
- Anyone can view published posts
- Users can view their own posts (published or draft)
- Users can insert/update/delete their own posts

### Authentication
- **Supabase Auth** with email/password
- Session management via middleware
- Protected routes with auth guards
- Email confirmation required for signup

## Key Features

1. **User Authentication**
   - Secure signup and login
   - Email verification
   - Session management

2. **Post Management**
   - Create, read, update, delete posts
   - Draft and publish functionality
   - SEO-friendly slugs

3. **Public Blog**
   - View published posts
   - Search and filter
   - Individual post pages

4. **User Dashboard**
   - View all user's posts
   - Create new posts
   - Edit existing posts
   - Delete posts

## Technology Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Backend**: Next.js API Routes
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Styling**: Tailwind CSS
- **Components**: shadcn/ui
- **Date Formatting**: date-fns

## Directory Structure

```
app/
  ├── page.tsx                    # Landing page
  ├── layout.tsx                  # Root layout
  ├── api/
  │   └── posts/
  │       ├── route.ts            # GET/POST posts
  │       └── [id]/route.ts       # GET/PUT/DELETE single post
  ├── auth/
  │   ├── login/page.tsx
  │   ├── sign-up/page.tsx
  │   ├── callback/route.ts
  │   └── error/page.tsx
  ├── blog/
  │   ├── page.tsx                # Public blog feed
  │   └── [slug]/page.tsx         # Individual post page
  └── dashboard/
      ├── layout.tsx              # Dashboard layout
      ├── page.tsx                # Posts list
      └── posts/
          ├── new/page.tsx        # Create post
          └── [id]/edit/page.tsx  # Edit post

components/
  ├── post-form.tsx              # Form for creating/editing posts
  ├── post-list.tsx              # List component for displaying posts
  └── logout-button.tsx          # Logout button component

hooks/
  ├── use-posts.ts               # Custom hook for post operations
  └── use-auth.ts                # Custom hook for auth state

lib/
  └── supabase/
      ├── client.ts              # Browser client
      ├── server.ts              # Server client
      └── proxy.ts               # Session proxy

middleware.ts                     # Auth middleware
```

## Getting Started

1. **Setup Supabase**
   - Add your Supabase project URL and key to environment variables
   - The database schema is already created via migrations

2. **Install Dependencies**
   ```bash
   pnpm install
   ```

3. **Run Development Server**
   ```bash
   pnpm dev
   ```

4. **Visit the Application**
   - Landing page: `http://localhost:3000`
   - Blog: `http://localhost:3000/blog`
   - Sign up: `http://localhost:3000/auth/sign-up`

## Key Implementation Details

### Row Level Security (RLS)
All data operations are protected by RLS policies. Users can only:
- View published posts from anyone
- View, create, update, and delete their own posts

### Authentication Flow
1. User signs up with email/password
2. Email confirmation required
3. Session established via Supabase Auth
4. Protected routes check authentication via middleware

### API Design
- RESTful endpoints for CRUD operations
- Client-side authentication checks
- Server-side authorization via Supabase RLS
- Proper error handling and status codes

## Security Features

- ✅ Row Level Security (RLS) on all tables
- ✅ Email verification for new accounts
- ✅ Secure session management
- ✅ HTTP-only cookies for session storage
- ✅ Protected API endpoints
- ✅ User data isolation

## Future Enhancements

- Add comments system
- Implement post categories/tags
- Add full-text search
- User profile pages
- Draft auto-save
- Post scheduling
- Analytics dashboard
- Social sharing
# Blog-
