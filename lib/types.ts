export interface User {
  id: number;
  name: string;
  email: string;
  avatar?: string;
  bio?: string;
  created_at: string;
}

export interface Post {
  id: number;
  title: string;
  slug: string;
  excerpt?: string;
  content: string;
  cover_image?: string;
  tags: string[];
  status: 'draft' | 'published';
  author_id: number;
  author_name?: string;
  author_avatar?: string;
  created_at: string;
  updated_at: string;
  published_at?: string;
}

export interface PostRow {
  id: number;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  cover_image: string | null;
  tags: string;
  status: 'draft' | 'published';
  author_id: number;
  author_name: string;
  author_avatar: string | null;
  created_at: string;
  updated_at: string;
  published_at: string | null;
}

export function rowToPost(row: PostRow): Post {
  return {
    ...row,
    excerpt: row.excerpt || undefined,
    cover_image: row.cover_image || undefined,
    tags: JSON.parse(row.tags || '[]'),
    author_name: row.author_name,
    author_avatar: row.author_avatar || undefined,
    published_at: row.published_at || undefined,
  };
}
