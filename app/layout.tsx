import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'BlogCMS — Start Your Blog Today',
  description: 'A modern, full-stack blog platform built with Next.js, SQLite, and TypeScript.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
