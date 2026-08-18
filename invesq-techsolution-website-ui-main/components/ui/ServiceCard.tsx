import React from 'react';
import { ServiceItem } from '@/lib/types';
import { ServiceIllustrationGraphic } from '@/components/ui/ServiceIllustrationGraphic';

interface ServiceCardProps {
  service: ServiceItem;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  return (
    <article className="flex h-full min-h-[420px] w-[280px] shrink-0 flex-col rounded-2xl border border-slate-200 bg-[#F7F8FA] p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:w-[300px] sm:p-6 md:min-h-[440px]">
      <div className="mb-2 flex items-start justify-between">
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 text-[11px] font-semibold text-slate-600">
          {service.number}
        </span>
      </div>

      <div className="mb-5 flex h-24 items-center justify-center">
        <ServiceIllustrationGraphic type={service.illustration} className="h-full w-full max-w-[160px]" />
      </div>

      <h3 className="mb-2.5 text-base font-semibold leading-snug text-navy">{service.title}</h3>

      <p className="mb-5 text-[13px] leading-relaxed text-slate-500">{service.description}</p>

      <ul className="mt-auto space-y-2">
        {service.features.map((feature) => (
          <li
            key={feature}
            className="flex items-center gap-2.5 rounded-lg bg-[#E8F4FB] px-3 py-2 text-[12px] font-medium text-slate-700"
          >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#219AD6]" aria-hidden="true" />
            {feature}
          </li>
        ))}
      </ul>
    </article>
  );
};
