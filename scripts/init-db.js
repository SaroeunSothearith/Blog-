const Database = require('better-sqlite3');
const bcrypt = require('bcryptjs');
const path = require('path');
const fs = require('fs');

const dbDir = path.join(process.cwd(), 'data');
if (!fs.existsSync(dbDir)) fs.mkdirSync(dbDir, { recursive: true });

const db = new Database(path.join(dbDir, 'blogcms.db'));

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    avatar TEXT,
    bio TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    excerpt TEXT,
    content TEXT NOT NULL,
    cover_image TEXT,
    tags TEXT DEFAULT '[]',
    status TEXT DEFAULT 'draft' CHECK(status IN ('draft','published')),
    author_id INTEGER NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    published_at DATETIME,
    FOREIGN KEY (author_id) REFERENCES users(id)
  );

  CREATE INDEX IF NOT EXISTS idx_posts_slug ON posts(slug);
  CREATE INDEX IF NOT EXISTS idx_posts_status ON posts(status);
  CREATE INDEX IF NOT EXISTS idx_posts_author ON posts(author_id);
`);

// Seed demo user
const demoPassword = bcrypt.hashSync('demo1234', 10);
const existing = db.prepare('SELECT id FROM users WHERE email = ?').get('demo@blogcms.com');
if (!existing) {
  const user = db.prepare(`
    INSERT INTO users (name, email, password_hash, bio)
    VALUES (?, ?, ?, ?)
  `).run('Demo User', 'demo@blogcms.com', demoPassword, 'A passionate blogger sharing thoughts on technology and creativity.');

  const posts = [
    {
      title: 'Getting Started with Next.js 14',
      slug: 'getting-started-with-nextjs-14',
      excerpt: 'A comprehensive guide to building modern web applications with Next.js 14 and the App Router.',
      content: `# Getting Started with Next.js 14\n\nNext.js 14 introduces powerful new features that make building full-stack web applications easier than ever.\n\n## What's New\n\nThe App Router is now the default way to build Next.js applications. It brings:\n\n- **Server Components** by default\n- **Streaming** with Suspense\n- **Nested layouts** for better code organization\n- **Server Actions** for form handling\n\n## Installation\n\n\`\`\`bash\nnpx create-next-app@latest my-app\ncd my-app\nnpm run dev\n\`\`\`\n\n## Project Structure\n\nThe new App Router uses a file-system based router inside the \`app\` directory.\n\n## Conclusion\n\nNext.js 14 is a major step forward for web development. Start building today!`,
      cover_image: null,
      tags: JSON.stringify(['Next.js', 'React', 'Web Dev']),
      status: 'published',
      author_id: user.lastInsertRowid,
      published_at: new Date().toISOString(),
    },
    {
      title: 'Building REST APIs with Next.js API Routes',
      slug: 'building-rest-apis-nextjs',
      excerpt: 'Learn how to create powerful backend APIs using Next.js API routes with authentication and database integration.',
      content: `# Building REST APIs with Next.js API Routes\n\nNext.js allows you to build a full-stack application within the same project.\n\n## Why API Routes?\n\n- No separate backend server needed\n- Shared TypeScript types between frontend and backend\n- Automatic code splitting\n- Easy deployment\n\n## Creating an API Route\n\n\`\`\`typescript\n// app/api/hello/route.ts\nexport async function GET() {\n  return Response.json({ message: 'Hello World' });\n}\n\`\`\`\n\n## Authentication\n\nUse JWT tokens stored in HTTP-only cookies for secure authentication.\n\n## Database Integration\n\nConnect to SQLite, PostgreSQL, or any other database directly from your API routes.\n\n## Conclusion\n\nAPI routes make Next.js a powerful full-stack framework.`,
      cover_image: null,
      tags: JSON.stringify(['API', 'Backend', 'TypeScript']),
      status: 'published',
      author_id: user.lastInsertRowid,
      published_at: new Date().toISOString(),
    },
    {
      title: 'Mastering SQLite for Web Applications',
      slug: 'mastering-sqlite-web-applications',
      excerpt: 'SQLite is an underrated powerhouse for web applications. Learn how to use it effectively with better-sqlite3.',
      content: `# Mastering SQLite for Web Applications\n\nSQLite is often overlooked for web development, but it's incredibly powerful for many use cases.\n\n## Why SQLite?\n\n- **Zero configuration** - no server to set up\n- **File-based** - easy backups and deployment\n- **ACID compliant** - reliable transactions\n- **Fast reads** - excellent for read-heavy workloads\n\n## Setup with better-sqlite3\n\n\`\`\`bash\nnpm install better-sqlite3\n\`\`\`\n\n## Creating Tables\n\n\`\`\`javascript\nconst db = new Database('./data/app.db');\ndb.exec(\`CREATE TABLE IF NOT EXISTS users (\n  id INTEGER PRIMARY KEY AUTOINCREMENT,\n  name TEXT NOT NULL,\n  email TEXT UNIQUE NOT NULL\n);\`);\n\`\`\`\n\n## Conclusion\n\nSQLite is perfect for small to medium applications and prototypes.`,
      cover_image: null,
      tags: JSON.stringify(['SQLite', 'Database', 'Backend']),
      status: 'published',
      author_id: user.lastInsertRowid,
      published_at: new Date().toISOString(),
    },
    {
      title: 'Draft: My Thoughts on TypeScript',
      slug: 'draft-thoughts-on-typescript',
      excerpt: 'A personal take on using TypeScript in modern web development.',
      content: `# TypeScript Thoughts\n\nThis is a draft post about TypeScript...`,
      cover_image: null,
      tags: JSON.stringify(['TypeScript']),
      status: 'draft',
      author_id: user.lastInsertRowid,
      published_at: null,
    },
  ];

  const insertPost = db.prepare(`
    INSERT INTO posts (title, slug, excerpt, content, cover_image, tags, status, author_id, published_at)
    VALUES (@title, @slug, @excerpt, @content, @cover_image, @tags, @status, @author_id, @published_at)
  `);
  posts.forEach(p => insertPost.run(p));
  console.log('✅ Database initialized with demo data');
  console.log('📧 Demo login: demo@blogcms.com');
  console.log('🔑 Demo password: demo1234');
} else {
  console.log('✅ Database already initialized');
}

db.close();
