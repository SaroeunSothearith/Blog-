'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { PostForm } from '@/components/post-form'
import { usePosts, type Post } from '@/hooks/use-posts'

export default function EditPostPage() {
  const { id } = useParams() as { id: string }
  const { posts, fetchPosts, updatePost } = usePosts()
  const [isLoading, setIsLoading] = useState(false)
  const [post, setPost] = useState<Post | undefined>(undefined)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const loadPost = async () => {
      try {
        const response = await fetch(`/api/posts/${id}`)
        if (!response.ok) throw new Error('Failed to load post')
        const data = await response.json()
        setPost(data)
      } catch (error) {
        console.error('Failed to load post:', error)
        router.push('/dashboard')
      } finally {
        setLoading(false)
      }
    }

    loadPost()
  }, [id, router])

  const handleSubmit = async (updates: {
    title: string
    slug: string
    content: string
    excerpt: string
    published: boolean
  }) => {
    setIsLoading(true)
    try {
      await updatePost(id, updates)
      router.push('/dashboard')
    } finally {
      setIsLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-gray-600">Loading post...</div>
      </div>
    )
  }

  if (!post) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-gray-600">Post not found</div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Edit Post</h1>
      <PostForm post={post} onSubmit={handleSubmit} isLoading={isLoading} />
    </div>
  )
}
