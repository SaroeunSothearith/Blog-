'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Nav from '@/components/Nav';
import { Post } from '@/lib/types';
import Link from 'next/link';

interface Props {
  post?: Post;
}

export default function PostEditor({ post }: Props) {
  const isEdit = !!post;
  const router = useRouter();

  const [title, setTitle] = useState(post?.title || '');
  const [excerpt, setExcerpt] = useState(post?.excerpt || '');
  const [content, setContent] = useState(post?.content || '');
  const [tagsStr, setTagsStr] = useState((post?.tags || []).join(', '));
  const [status, setStatus] = useState<'draft' | 'published'>(post?.status || 'draft');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState('');

  const save = async (saveStatus: 'draft' | 'published') => {
    if (!title.trim()) { setError('Title is required'); return; }
    if (!content.trim()) { setError('Content is required'); return; }

    setError('');
    setSaving(true);
    setSuccess('');

    const tags = tagsStr.split(',').map(t => t.trim()).filter(Boolean);
    const body = { title, excerpt, content, tags, status: saveStatus };

    try {
      const res = await fetch(
        isEdit ? `/api/posts/${post!.id}` : '/api/posts',
        {
          method: isEdit ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        }
      );
      const data = await res.json();
      if (!res.ok) { setError(data.error || 'Save failed'); return; }
      setStatus(saveStatus);
      setSuccess(saveStatus === 'published' ? 'Post published!' : 'Draft saved!');
      if (!isEdit) {
        setTimeout(() => router.push('/dashboard'), 800);
      }
    } catch {
      setError('Something went wrong.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <Nav />
      <div className="page">
        <div className="container">
          <div className="page-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <Link href="/dashboard" className="btn btn-ghost btn-sm">← Back</Link>
              <h1 style={{ fontSize: '1.5rem' }}>{isEdit ? 'Edit Post' : 'New Post'}</h1>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button onClick={() => save('draft')} className="btn btn-outline" disabled={saving}>
                {saving ? 'Saving…' : 'Save Draft'}
              </button>
              <button onClick={() => save('published')} className="btn btn-primary" disabled={saving}>
                {saving ? 'Publishing…' : 'Publish'}
              </button>
            </div>
          </div>

          {error && <div className="alert alert-error">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          <div className="editor-layout">
            <div className="editor-main">
              <div className="form-group">
                <label className="form-label">Title *</label>
                <input
                  type="text"
                  className="form-input"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  placeholder="Your post title…"
                  style={{ fontSize: '1.1rem', padding: '0.75rem 1rem' }}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Excerpt</label>
                <textarea
                  className="form-textarea"
                  value={excerpt}
                  onChange={e => setExcerpt(e.target.value)}
                  placeholder="A short summary of your post (optional)…"
                  rows={3}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Content * <span style={{ color: 'var(--muted)', fontWeight: 400 }}>(Markdown supported)</span></label>
                <textarea
                  className="form-textarea"
                  value={content}
                  onChange={e => setContent(e.target.value)}
                  placeholder="Write your post content in Markdown…"
                  style={{ minHeight: 400, fontFamily: 'monospace', fontSize: '0.9rem' }}
                />
              </div>
            </div>

            <div className="editor-sidebar">
              <h3>Post Settings</h3>
              <div className="form-group">
                <label className="form-label">Status</label>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  {(['draft', 'published'] as const).map(s => (
                    <button
                      key={s}
                      onClick={() => setStatus(s)}
                      className={`btn btn-sm ${status === s ? 'btn-primary' : 'btn-outline'}`}
                      style={{ flex: 1, justifyContent: 'center' }}
                    >
                      {s === 'draft' ? 'Draft' : 'Published'}
                    </button>
                  ))}
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Tags</label>
                <input
                  type="text"
                  className="form-input"
                  value={tagsStr}
                  onChange={e => setTagsStr(e.target.value)}
                  placeholder="Next.js, React, TypeScript"
                />
                <p style={{ fontSize: '0.78rem', color: 'var(--muted)', marginTop: '0.35rem' }}>Separate with commas</p>
              </div>

              <hr className="divider" />

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <button onClick={() => save('draft')} className="btn btn-outline" disabled={saving} style={{ justifyContent: 'center' }}>
                  Save Draft
                </button>
                <button onClick={() => save('published')} className="btn btn-primary" disabled={saving} style={{ justifyContent: 'center' }}>
                  {status === 'published' ? 'Update Post' : 'Publish Now'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
