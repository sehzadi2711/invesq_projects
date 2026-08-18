import React from 'react';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { CurvedArrow } from '@/components/ui/icons/CurvedArrow';
import { BlogCard } from '@/components/ui/BlogCard';
import { BLOG_CONTENT } from '@/lib/constants';

export const LatestThinkingSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-white pb-16 md:pb-24">
      <Container>
        <div className="mb-10 flex flex-col gap-4 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-4 inline-flex items-center gap-2.5">
              <CurvedArrow className="h-[9px] w-[17px] text-[#219AD6]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500 md:text-xs">
                {BLOG_CONTENT.label}
              </span>
            </div>

            <h2 className="font-display text-[1.75rem] font-bold leading-tight text-navy sm:text-3xl md:text-[2.15rem]">
              {BLOG_CONTENT.headline}
            </h2>
          </div>

          <Link
            href={BLOG_CONTENT.viewAllHref}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-navy"
          >
            View All Posts
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {BLOG_CONTENT.posts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </Container>
    </section>
  );
};
