'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { formatDistanceToNow } from 'date-fns'
import { Button } from '@/components/ui/button'
import type { Post } from '@/hooks/use-posts'

export default function BlogPostPage() {
  const { slug } = useParams() as { slug: string }
  const [post, setPost] = useState<Post | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchPost = async () => {
      try {
        // First, fetch all published posts and find the one with matching slug
        const response = await fetch('/api/posts')
        if (!response.ok) throw new Error('Failed to fetch posts')
        const posts = await response.json()
        const matchedPost = posts.find((p: Post) => p.slug === slug)
        
        if (matchedPost) {
          setPost(matchedPost)
        } else {
          setError('Post not found')
        }
      } catch (err) {
        setError('Failed to load post')
        console.error('Failed to fetch post:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchPost()
  }, [slug])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-600">Loading...</div>
      </div>
    )
  }

  if (error || !post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Post Not Found</h1>
          <Link href="/blog">
            <Button>Back to Blog</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="border-b bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center">
            <Link href="/blog" className="font-semibold text-lg">
              ← Back to Blog
            </Link>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <article>
          <header className="mb-8">
            <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
            <div className="text-gray-600 text-sm">
              Published{' '}
              {formatDistanceToNow(new Date(post.created_at), {
                addSuffix: true,
              })}
            </div>
          </header>

          <div className="prose prose-lg max-w-none">
            <div className="text-gray-900 whitespace-pre-wrap leading-relaxed">
              {post.content}
            </div>
          </div>
        </article>
      </main>
    </div>
  )
}
