'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { BlogPost } from '@/data/blog';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

const initials = (name: string) =>
  name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

function Card({ post, featured }: { post: BlogPost; featured: boolean }) {
  return (
    <a
      className={`bl-card${featured ? ' bl-card-feat' : ''}`}
      href={post.href}
      target="_blank"
      rel="noopener noreferrer"
    >
      <div
        className={`bl-cover${post.imageFit === 'contain' ? ' bl-cover-contain' : ''}`}
        style={post.imageBg ? { background: post.imageBg } : undefined}
      >
        {post.image ? (
          <Image
            src={post.image}
            alt=""
            fill
            sizes={featured ? '(max-width: 760px) 100vw, 55vw' : '(max-width: 760px) 100vw, 33vw'}
          />
        ) : (
          <div className="bl-cover-brand" aria-hidden="true">
            <span>{post.topic ?? 'RootStock'}</span>
          </div>
        )}
      </div>

      <div className="bl-body">
        <div className="bl-top">
          {post.topic && <span className="bl-tag">{post.topic}</span>}
          <span className="bl-src">on {post.source} ↗</span>
        </div>

        <h2 className="bl-ptitle">
          {post.title}
          <span className="bl-sr"> (opens {post.source} in a new tab)</span>
        </h2>

        {post.excerpt && <p className="bl-excerpt">{post.excerpt}</p>}

        <div className="bl-meta">
          {post.authorImage ? (
            <Image className="bl-av" src={post.authorImage} alt="" width={64} height={64} />
          ) : (
            <span className="bl-av bl-ini" aria-hidden="true">
              {initials(post.author)}
            </span>
          )}
          <b>{post.author}</b>
          {post.date && (
            <>
              <span aria-hidden="true">·</span>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
            </>
          )}
          {post.readTime && (
            <>
              <span aria-hidden="true">·</span>
              <span>{post.readTime} read</span>
            </>
          )}
        </div>
      </div>
    </a>
  );
}

export default function BlogGrid({ posts }: { posts: BlogPost[] }) {
  const topics = Array.from(new Set(posts.map((p) => p.topic).filter(Boolean))) as string[];
  const [topic, setTopic] = useState('All');

  if (posts.length === 0) {
    return <p className="bl-empty">New posts are on their way.</p>;
  }

  const shown = topic === 'All' ? posts : posts.filter((p) => p.topic === topic);

  return (
    <>
      {topics.length > 1 && (
        <div className="bl-chips" role="group" aria-label="Filter by topic">
          {['All', ...topics].map((t) => (
            <button
              key={t}
              type="button"
              className="bl-chip"
              aria-pressed={topic === t}
              onClick={() => setTopic(t)}
            >
              {t}
            </button>
          ))}
        </div>
      )}

      <div className={`bl-grid${shown.length === 1 ? ' bl-grid-one' : ''}`}>
        {shown.map((post, i) => (
          <Card key={post.id} post={post} featured={i === 0 && topic === 'All'} />
        ))}
      </div>
    </>
  );
}
