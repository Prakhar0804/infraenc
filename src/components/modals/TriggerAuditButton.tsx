'use client';

import type { ReactNode } from 'react';
import { useAuditModal } from './AuditModalContext';

export function TriggerAuditButton({
  children = 'Request an audit',
  area = 'Not sure',
  variant = 'primary',
  className = '',
}: {
  children?: ReactNode;
  area?: string;
  variant?: 'primary' | 'dark' | 'outline';
  className?: string;
}) {
  const { openModal } = useAuditModal();

  const styles =
    variant === 'dark'
      ? 'bg-dark text-white hover:bg-dark-card'
      : variant === 'outline'
        ? 'border border-dark text-dark hover:bg-tinted'
        : 'bg-cyan text-dark font-semibold hover:bg-cyan-hover';

  return (
    <button
      type="button"
      onClick={() => openModal(area)}
      className={`inline-flex items-center justify-center rounded-[12px] px-6 py-3.5 text-sm font-semibold transition-colors ${styles} ${className}`}
    >
      {children}
    </button>
  );
}

