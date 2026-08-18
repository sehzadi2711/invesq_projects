import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { BlogPost } from '@/lib/types';

interface BlogCardProps {
  post: BlogPost;
}

export const BlogCard: React.FC<BlogCardProps> = ({ post }) => {
  return (
    <article className="group flex h-full flex-col">
      <Link href={post.href} className="block overflow-hidden rounded-2xl bg-slate-100">
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          <Image
            src={post.image}
            alt={post.imageAlt}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
      </Link>

      <div className="mt-4 flex items-center gap-3">
        <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-medium text-slate-600">
          {post.category}
        </span>
        <span className="text-[12px] text-slate-400">{post.date}</span>
      </div>

      <h3 className="mt-3 text-base font-semibold leading-snug text-navy transition-colors group-hover:text-[#219AD6] md:text-[17px]">
        <Link href={post.href}>{post.title}</Link>
      </h3>
    </article>
  );
};
