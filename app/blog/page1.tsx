import Link from 'next/link';
import Nav from '@/components/Nav';
import getDb from '@/lib/db';
import { rowToPost, PostRow, Post } from '@/lib/types';

function getPosts(): Post[] {
  try {
    const db = getDb();
    const rows = db.prepare(`
      SELECT p.*, u.name as author_name, u.avatar as author_avatar
      FROM posts p JOIN users u ON u.id = p.author_id
      WHERE p.status = 'published'
      ORDER BY p.created_at DESC
    `).all() as PostRow[];
    return rows.map(rowToPost);
  } catch {
    return [];
  }
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

export default function BlogPage() {
  const posts = getPosts();

  return (
    <>
      <Nav />
      <div className="page">
        <div className="container">
          <div className="page-header">
            <h1>The Blog</h1>
            <p style={{ color: 'var(--muted)', fontSize: '0.95rem' }}>
              {posts.length} post{posts.length !== 1 ? 's' : ''} published
            </p>
          </div>

          {posts.length === 0 ? (
            <div className="empty-state">
              <h3>No posts yet</h3>
              <p>Check back soon for new content.</p>
              <Link href="/signup" className="btn btn-primary">Start Writing</Link>
            </div>
          ) : (
            <div className="posts-grid">
              {posts.map(post => (
                <Link href={`/blog/${post.slug}`} key={post.id} className="post-card" style={{ display: 'block' }}>
                  <div className="post-card-body">
                    <div className="post-card-meta">
                      <span>{post.author_name}</span>
                      <span>·</span>
                      <span>{formatDate(post.published_at || post.created_at)}</span>
                    </div>
                    <h2>{post.title}</h2>
                    {post.excerpt && <p>{post.excerpt}</p>}
                  </div>
                  {post.tags.length > 0 && (
                    <div className="post-card-footer">
                      {post.tags.map(tag => (
                        <span key={tag} className="tag">{tag}</span>
                      ))}
                    </div>
                  )}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
