import { NextRequest, NextResponse } from 'next/server';
import getDb from '@/lib/db';
import { getSession } from '@/lib/auth';
import { rowToPost, PostRow } from '@/lib/types';
import slugify from 'slugify';

// GET /api/posts/[id]
export async function GET(_: NextRequest, { params }: { params: { id: string } }) {
  const db = getDb();
  const idOrSlug = params.id;

  const isNum = /^\d+$/.test(idOrSlug);
  const query = `
    SELECT p.*, u.name as author_name, u.avatar as author_avatar
    FROM posts p JOIN users u ON u.id = p.author_id
    WHERE ${isNum ? 'p.id = ?' : 'p.slug = ?'}
  `;
  const row = db.prepare(query).get(isNum ? parseInt(idOrSlug) : idOrSlug) as PostRow | undefined;

  if (!row) {
    return NextResponse.json({ error: 'Post not found' }, { status: 404 });
  }

  return NextResponse.json({ post: rowToPost(row) });
}

// PUT /api/posts/[id]
export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const db = getDb();
  const post = db.prepare('SELECT * FROM posts WHERE id = ?').get(parseInt(params.id)) as any;

  if (!post) return NextResponse.json({ error: 'Post not found' }, { status: 404 });
  if (post.author_id !== session.userId) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

  try {
    const { title, excerpt, content, tags, status, cover_image } = await req.json();

    let slug = post.slug;
    if (title && title !== post.title) {
      slug = slugify(title, { lower: true, strict: true });
      const existing = db.prepare('SELECT id FROM posts WHERE slug = ? AND id != ?').get(slug, post.id);
      if (existing) slug = `${slug}-${Date.now()}`;
    }

    const wasPublished = post.status === 'published';
    const nowPublished = status === 'published';
    const published_at = nowPublished && !wasPublished
      ? new Date().toISOString()
      : post.published_at;

    db.prepare(`
      UPDATE posts SET
        title = ?, slug = ?, excerpt = ?, content = ?,
        cover_image = ?, tags = ?, status = ?,
        published_at = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(
      title || post.title,
      slug,
      excerpt ?? post.excerpt,
      content || post.content,
      cover_image ?? post.cover_image,
      JSON.stringify(tags || JSON.parse(post.tags || '[]')),
      status || post.status,
      published_at,
      post.id
    );

    const updated = db.prepare(`
      SELECT p.*, u.name as author_name, u.avatar as author_avatar
      FROM posts p JOIN users u ON u.id = p.author_id
      WHERE p.id = ?
    `).get(post.id) as PostRow;

    return NextResponse.json({ post: rowToPost(updated) });
  } catch (error) {
    console.error('Update post error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// DELETE /api/posts/[id]
export async function DELETE(_: NextRequest, { params }: { params: { id: string } }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const db = getDb();
  const post = db.prepare('SELECT * FROM posts WHERE id = ?').get(parseInt(params.id)) as any;

  if (!post) return NextResponse.json({ error: 'Post not found' }, { status: 404 });
  if (post.author_id !== session.userId) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

  db.prepare('DELETE FROM posts WHERE id = ?').run(post.id);
  return NextResponse.json({ message: 'Post deleted' });
}
