import { useState, useCallback, useEffect } from 'react'

export interface Post {
  id: string
  user_id: string
  title: string
  slug: string
  content: string
  excerpt?: string
  published: boolean
  created_at: string
  updated_at: string
}

export interface UsePostsResult {
  posts: Post[]
  loading: boolean
  error: string | null
  createPost: (post: Omit<Post, 'id' | 'user_id' | 'created_at' | 'updated_at'>) => Promise<Post>
  updatePost: (id: string, post: Partial<Post>) => Promise<Post>
  deletePost: (id: string) => Promise<void>
  fetchPosts: (userId?: string) => Promise<void>
}

export function usePosts(): UsePostsResult {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchPosts = useCallback(async (userId?: string) => {
    try {
      setLoading(true)
      setError(null)
      const url = userId ? `/api/posts?userId=${userId}` : '/api/posts'
      const response = await fetch(url)

      if (!response.ok) {
        throw new Error('Failed to fetch posts')
      }

      const data = await response.json()
      setPosts(data || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setLoading(false)
    }
  }, [])

  const createPost = useCallback(async (post: Omit<Post, 'id' | 'user_id' | 'created_at' | 'updated_at'>) => {
    try {
      setError(null)
      const response = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(post),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || 'Failed to create post')
      }

      const newPost = await response.json()
      setPosts((prev) => [newPost, ...prev])
      return newPost
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error'
      setError(message)
      throw err
    }
  }, [])

  const updatePost = useCallback(async (id: string, updates: Partial<Post>) => {
    try {
      setError(null)
      const response = await fetch(`/api/posts/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || 'Failed to update post')
      }

      const updatedPost = await response.json()
      setPosts((prev) =>
        prev.map((p) => (p.id === id ? updatedPost : p))
      )
      return updatedPost
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error'
      setError(message)
      throw err
    }
  }, [])

  const deletePost = useCallback(async (id: string) => {
    try {
      setError(null)
      const response = await fetch(`/api/posts/${id}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || 'Failed to delete post')
      }

      setPosts((prev) => prev.filter((p) => p.id !== id))
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error'
      setError(message)
      throw err
    }
  }, [])

  return {
    posts,
    loading,
    error,
    createPost,
    updatePost,
    deletePost,
    fetchPosts,
  }
}
