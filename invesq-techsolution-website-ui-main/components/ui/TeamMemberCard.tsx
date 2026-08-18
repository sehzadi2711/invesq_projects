'use client';

import React from 'react';
import { SoftImage } from '@/components/ui/SoftImage';
import { TeamMember } from '@/lib/about/types';

interface TeamMemberCardProps {
  member: TeamMember;
}

export const TeamMemberCard: React.FC<TeamMemberCardProps> = ({ member }) => {
  return (
    <article className="relative h-[360px] w-[220px] shrink-0 snap-start overflow-hidden rounded-[1.75rem] bg-slate-200 sm:h-[400px] sm:w-[240px] md:h-[440px] md:w-[260px]">
      <SoftImage
        src={member.image}
        alt={member.imageAlt}
        className="object-cover object-top"
        sizes="(max-width: 640px) 220px, (max-width: 768px) 240px, 260px"
      />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-4 pb-5 pt-16 text-center">
        <h3 className="text-sm font-semibold text-white sm:text-[15px]">{member.name}</h3>
        <p className="mt-1 text-xs text-white/75 sm:text-[13px]">{member.role}</p>
      </div>
    </article>
  );
};
