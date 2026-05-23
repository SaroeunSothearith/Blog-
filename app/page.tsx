import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <nav className="border-b">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="font-semibold text-lg">BlogCMS</div>
            <div className="flex gap-4">
              <Link href="/blog">
                <Button variant="ghost">Read Blog</Button>
              </Link>
              <Link href="/auth/login">
                <Button variant="outline">Login</Button>
              </Link>
              <Link href="/auth/sign-up">
                <Button>Sign Up</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-5xl font-bold tracking-tight text-gray-900 sm:text-6xl">
            Start Your Blog Today
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-xl text-gray-600">
            A modern, full-stack blog platform built with Next.js, Supabase, and TypeScript. Create, manage, and publish your posts with ease.
          </p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <Link href="/auth/sign-up">
              <Button size="lg">Get Started</Button>
            </Link>
            <Link href="/blog">
              <Button variant="outline" size="lg">
                View Blog
              </Button>
            </Link>
          </div>
        </div>

        <div className="mt-24 grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div className="rounded-lg bg-white p-8 shadow-sm border">
            <h3 className="text-lg font-semibold mb-4">Full-Stack Solution</h3>
            <p className="text-gray-600">
              Built with Next.js 16, Supabase, and TypeScript for a modern, scalable platform.
            </p>
          </div>
          <div className="rounded-lg bg-white p-8 shadow-sm border">
            <h3 className="text-lg font-semibold mb-4">Easy to Use</h3>
            <p className="text-gray-600">
              Intuitive dashboard to create, edit, and publish your posts with just a few clicks.
            </p>
          </div>
          <div className="rounded-lg bg-white p-8 shadow-sm border">
            <h3 className="text-lg font-semibold mb-4">Secure & Private</h3>
            <p className="text-gray-600">
              Built-in authentication and row-level security to keep your data safe.
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
