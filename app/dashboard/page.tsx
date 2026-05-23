'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { usePosts } from '@/hooks/use-posts'
import { PostList } from '@/components/post-list'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/hooks/use-auth'
import Link from 'next/link'

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth()
  const { posts, loading, fetchPosts, deletePost } = usePosts()
  const router = useRouter()

  useEffect(() => {
    if (!authLoading && user) {
      fetchPosts(user.id)
    }
  }, [user, authLoading, fetchPosts])

  if (authLoading || loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-gray-600">Loading...</div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">My Posts</h1>
          <p className="text-gray-600 mt-2">
            Manage and publish your blog posts
          </p>
        </div>
        <Link href="/dashboard/posts/new">
          <Button>Create New Post</Button>
        </Link>
      </div>

      <PostList
        posts={posts}
        onDelete={async (id) => {
          await deletePost(id)
        }}
      />
    </div>
  )
}
