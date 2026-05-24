import Link from 'next/link';
import Nav from '@/components/Nav';
import getDb from '@/lib/db';
import { rowToPost, PostRow } from '@/lib/types';
import { marked } from 'marked';

function getPost(slug: string) {
  try {
    const db = getDb();
    const row = db.prepare(`
      SELECT p.*, u.name as author_name, u.avatar as author_avatar
      FROM posts p JOIN users u ON u.id = p.author_id
      WHERE p.slug = ?
    `).get(slug) as PostRow | undefined;
    return row ? rowToPost(row) : null;
  } catch {
    return null;
  }
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  if (!post || post.status !== 'published') {
    return (
      <>
        <Nav />
        <main style={{ padding: '2rem', textAlign: 'center' }}>
          <p>Post not found.</p>
        </main>
      </>
    );
  }

  const htmlContent = marked(post.content) as string;

  return (
    <>
      <Nav />
      <article>
        <div className="post-hero">
          <div style={{ marginBottom: '1rem' }}>
            <Link href="/blog" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.875rem', textDecoration: 'underline' }}>
              ← Back to Blog
            </Link>
          </div>
          <h1>{post.title}</h1>
          <div className="meta" style={{ marginTop: '1rem', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <span>By {post.author_name}</span>
            <span>·</span>
            <span>{formatDate(post.published_at || post.created_at)}</span>
          </div>
          {post.tags.length > 0 && (
            <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              {post.tags.map(tag => (
                <span key={tag} style={{ background: 'rgba(255,255,255,0.15)', color: 'white', padding: '0.2rem 0.65rem', borderRadius: '100px', fontSize: '0.8rem' }}>
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        <div
          className="post-content"
          dangerouslySetInnerHTML={{ __html: htmlContent }}
        />
      </article>
    </>
  );
}
