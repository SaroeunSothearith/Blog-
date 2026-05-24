'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import PostEditor from '@/components/PostEditor';
import Nav from '@/components/Nav';
import { Post } from '@/lib/types';

export default function EditPostPage({ params }: { params: { id: string } }) {
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const router = useRouter();

  useEffect(() => {
    fetch(`/api/posts/${params.id}`)
      .then(r => r.json())
      .then(data => {
        if (!data.post) { setError('Post not found'); return; }
        setPost(data.post);
      })
      .catch(() => setError('Failed to load post'))
      .finally(() => setLoading(false));
  }, [params.id]);

  if (loading) return (
    <>
      <Nav />
      <div className="loading-center"><div className="spinner" /></div>
    </>
  );

  if (error) return (
    <>
      <Nav />
      <div className="page"><div className="container"><div className="alert alert-error">{error}</div></div></div>
    </>
  );

  return <PostEditor post={post!} />;
}
