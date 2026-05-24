import { NextRequest, NextResponse } from 'next/server';
import getDb from '@/lib/db';
import { getSession } from '@/lib/auth';
import { rowToPost, PostRow } from '@/lib/types';
import slugify from 'slugify';

// GET /api/posts - list posts
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const status = searchParams.get('status'); // 'published' | 'draft' | null (all)
  const mine = searchParams.get('mine') === 'true';

  const db = getDb();
  const session = await getSession();

  let query = `
    SELECT p.*, u.name as author_name, u.avatar as author_avatar
    FROM posts p
    JOIN users u ON u.id = p.author_id
    WHERE 1=1
  `;
  const params: any[] = [];

  if (status) {
    query += ' AND p.status = ?';
    params.push(status);
  }

  if (mine && session) {
    query += ' AND p.author_id = ?';
    params.push(session.userId);
  } else if (!mine) {
    // Public listing: only published
    if (!status) {
      query += ' AND p.status = ?';
      params.push('published');
    }
  }

  query += ' ORDER BY p.created_at DESC';

  const rows = db.prepare(query).all(...params) as PostRow[];
  const posts = rows.map(rowToPost);

  return NextResponse.json({ posts });
}

// POST /api/posts - create post
export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { title, excerpt, content, tags, status, cover_image } = await req.json();

    if (!title || !content) {
      return NextResponse.json({ error: 'Title and content are required' }, { status: 400 });
    }

    const db = getDb();
    let slug = slugify(title, { lower: true, strict: true });

    // Ensure unique slug
    const existing = db.prepare('SELECT id FROM posts WHERE slug = ?').get(slug);
    if (existing) {
      slug = `${slug}-${Date.now()}`;
    }

    const published_at = status === 'published' ? new Date().toISOString() : null;

    const result = db.prepare(`
      INSERT INTO posts (title, slug, excerpt, content, cover_image, tags, status, author_id, published_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      title, slug, excerpt || null, content,
      cover_image || null,
      JSON.stringify(tags || []),
      status || 'draft',
      session.userId,
      published_at
    );

    const post = db.prepare(`
      SELECT p.*, u.name as author_name, u.avatar as author_avatar
      FROM posts p JOIN users u ON u.id = p.author_id
      WHERE p.id = ?
    `).get(result.lastInsertRowid) as PostRow;

    return NextResponse.json({ post: rowToPost(post) }, { status: 201 });
  } catch (error) {
    console.error('Create post error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
