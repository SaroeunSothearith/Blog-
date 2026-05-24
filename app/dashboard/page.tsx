'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Nav from '@/components/Nav';
import { Post } from '@/lib/types';

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    Promise.all([
      fetch('/api/auth/me').then(r => r.json()),
      fetch('/api/posts?mine=true').then(r => r.json()),
    ]).then(([userData, postsData]) => {
      if (!userData.user) { router.push('/login'); return; }
      setUser(userData.user);
      setPosts(postsData.posts || []);
    }).catch(() => router.push('/login'))
    .finally(() => setLoading(false));
  }, [router]);

  const deletePost = async (id: number) => {
    if (!confirm('Delete this post permanently?')) return;
    const res = await fetch(`/api/posts/${id}`, { method: 'DELETE' });
    if (res.ok) setPosts(p => p.filter(post => post.id !== id));
  };

  if (loading) return (
    <>
      <Nav />
      <div className="loading-center"><div className="spinner" /></div>
    </>
  );

  const published = posts.filter(p => p.status === 'published');
  const drafts = posts.filter(p => p.status === 'draft');

  return (
    <>
      <Nav />
      <div className="page">
        <div className="container">
          {/* Header */}
          <div className="page-header">
            <div>
              <h1>Dashboard</h1>
              <p style={{ color: 'var(--muted)', marginTop: '0.25rem' }}>Welcome back, {user?.name}</p>
            </div>
            <Link href="/dashboard/new" className="btn btn-primary">+ New Post</Link>
          </div>

          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '2.5rem' }}>
            {[
              { label: 'Total Posts', value: posts.length },
              { label: 'Published', value: published.length },
              { label: 'Drafts', value: drafts.length },
            ].map(stat => (
              <div key={stat.label} style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '1.5rem' }}>
                <div style={{ fontSize: '2rem', fontWeight: 700, fontFamily: 'Playfair Display, serif' }}>{stat.value}</div>
                <div style={{ color: 'var(--muted)', fontSize: '0.875rem', marginTop: '0.25rem' }}>{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Posts Table */}
          <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 'var(--radius)', overflow: 'hidden' }}>
            <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ fontSize: '1.1rem', fontFamily: 'DM Sans, sans-serif', fontWeight: 600 }}>Your Posts</h2>
            </div>

            {posts.length === 0 ? (
              <div className="empty-state">
                <h3>No posts yet</h3>
                <p>Write your first blog post to get started.</p>
                <Link href="/dashboard/new" className="btn btn-primary">Write First Post</Link>
              </div>
            ) : (
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Status</th>
                    <th>Tags</th>
                    <th>Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {posts.map(post => (
                    <tr key={post.id}>
                      <td style={{ fontWeight: 500, maxWidth: 280 }}>
                        <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {post.title}
                        </div>
                      </td>
                      <td>
                        <span className={`badge badge-${post.status}`}>
                          {post.status === 'published' ? 'Published' : 'Draft'}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '0.25rem', flexWrap: 'wrap' }}>
                          {post.tags.slice(0, 2).map(t => <span key={t} className="tag">{t}</span>)}
                          {post.tags.length > 2 && <span className="tag">+{post.tags.length - 2}</span>}
                        </div>
                      </td>
                      <td style={{ color: 'var(--muted)', whiteSpace: 'nowrap' }}>
                        {formatDate(post.updated_at)}
                      </td>
                      <td>
                        <div className="dashboard-actions">
                          {post.status === 'published' && (
                            <Link href={`/blog/${post.slug}`} className="btn btn-ghost btn-sm">View</Link>
                          )}
                          <Link href={`/dashboard/edit/${post.id}`} className="btn btn-outline btn-sm">Edit</Link>
                          <button onClick={() => deletePost(post.id)} className="btn btn-danger btn-sm">Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
