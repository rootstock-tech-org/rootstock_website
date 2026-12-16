import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { blogPosts } from '@/data/blog';
import BlogGrid from './BlogGrid';
import './blog.css';

export const metadata: Metadata = {
  title: 'Blog | RootStock Technology',
  description:
    'Engineering write-ups, research notes and lessons from shipping AI, written by the RootStock Technology team.',
  alternates: { canonical: '/blog' },
};

export default function BlogPage() {
  return (
    <div className="home-page bl">
      <Header activeSection="blog" />

      <main>
        <section className="bl-hero" aria-labelledby="blog-heading">
          <div className="b2b-container">
            <nav className="bl-crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Blog</span>
            </nav>

            <p className="bl-eyebrow">Blog</p>
            <h1 id="blog-heading" className="bl-title">
              Ideas, experiments and lessons learned
            </h1>
            <p className="bl-lede">
              Written by the RootStock team, from the work we build and ship.
            </p>
          </div>
        </section>

        <section className="bl-list" aria-label="Posts">
          <div className="b2b-container">
            <BlogGrid posts={blogPosts} />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
