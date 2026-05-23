'use client'

import Link from 'next/link'
import { formatDistanceToNow } from 'date-fns'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import type { Post } from '@/hooks/use-posts'

interface PostListProps {
  posts: Post[]
  onDelete?: (id: string) => Promise<void>
  isPublic?: boolean
}

export function PostList({ posts, onDelete, isPublic = false }: PostListProps) {
  if (posts.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6 text-center text-gray-500">
          {isPublic ? 'No published posts yet' : 'No posts yet. Create your first post!'}
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <Card key={post.id}>
          <CardContent className="pt-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0 flex-1">
                <Link
                  href={isPublic ? `/blog/${post.slug}` : `/dashboard/posts/${post.id}`}
                  className="block"
                >
                  <h3 className="font-semibold text-lg hover:text-blue-600">
                    {post.title}
                  </h3>
                </Link>
                {post.excerpt && (
                  <p className="mt-2 text-sm text-gray-600 line-clamp-2">
                    {post.excerpt}
                  </p>
                )}
                <div className="mt-3 flex flex-wrap gap-2 text-xs text-gray-500">
                  <span>
                    {formatDistanceToNow(new Date(post.created_at), {
                      addSuffix: true,
                    })}
                  </span>
                  {!isPublic && (
                    <span className={`px-2 py-1 rounded ${
                      post.published
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {post.published ? 'Published' : 'Draft'}
                    </span>
                  )}
                </div>
              </div>
              {!isPublic && (
                <div className="flex gap-2">
                  <Link href={`/dashboard/posts/${post.id}/edit`}>
                    <Button variant="outline" size="sm">
                      Edit
                    </Button>
                  </Link>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => onDelete?.(post.id)}
                  >
                    Delete
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
