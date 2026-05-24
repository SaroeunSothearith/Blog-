import Link from 'next/link';
import Nav from '@/components/Nav';

export default function HomePage() {
  return (
    <>
      <Nav />
      <main>
        {/* HERO */}
        <section className="hero">
          <div className="hero-bg" />
          <div className="hero-content">
            <h1>Start Your Blog Today</h1>
            <p>
              A modern, full-stack blog platform built with Next.js, SQLite, and
              TypeScript. Create, manage, and publish your posts with ease.
            </p>
            <div className="hero-cta">
              <Link href="/signup" className="btn btn-primary btn-lg">Get Started</Link>
              <Link href="/blog" className="btn btn-outline btn-lg" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.5)' }}>View Blog</Link>
            </div>
          </div>

          <div className="hero-cards">
            <div className="feature-card">
              <h3>Full-Stack Solution</h3>
              <p>Built with Next.js 14, SQLite via better-sqlite3, and TypeScript for a modern, scalable platform.</p>
            </div>
            <div className="feature-card">
              <h3>Easy to Use</h3>
              <p>Intuitive dashboard to create, edit, and publish your posts with just a few clicks.</p>
            </div>
            <div className="feature-card">
              <h3>Secure &amp; Private</h3>
              <p>Built-in JWT authentication and password hashing to keep your data safe.</p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
