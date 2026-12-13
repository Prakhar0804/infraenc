'use client';

import type { ReactNode } from 'react';
import { useEnquiryModal } from './EnquiryContext';

interface OpenAuditButtonProps {
  children: ReactNode;
  area?: string;
  className?: string;
}

export function OpenAuditButton({
  children,
  area,
  className = 'rounded-[8px] bg-accent px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-hover',
}: OpenAuditButtonProps) {
  const { openModal } = useEnquiryModal();

  return (
    <button
      type="button"
      onClick={() => openModal(area)}
      className={className}
    >
      {children}
    </button>
  );
}

