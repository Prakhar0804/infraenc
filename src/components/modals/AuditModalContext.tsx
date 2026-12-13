'use client';

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  type ReactNode,
} from 'react';
import dynamic from 'next/dynamic';

const loadModal = () =>
  import('./AuditEnquiryModal').then((m) => m.AuditEnquiryModal);

const LazyAuditModal = dynamic(loadModal, { ssr: false });

interface AuditModalContextValue {
  open: boolean;
  defaultArea: string;
  openModal: (area?: string) => void;
  closeModal: () => void;
}

const AuditModalContext = createContext<AuditModalContextValue | null>(null);

export function AuditModalProvider({ children }: { children: ReactNode }) {
  const [hasOpened, setHasOpened] = useState(false);
  const [open, setOpen] = useState(false);
  const [defaultArea, setDefaultArea] = useState('Not sure');

  useEffect(() => {
    const prefetch = () => {
      void loadModal();
    };
    window.addEventListener('pointerdown', prefetch, { once: true, passive: true });
    window.addEventListener('keydown', prefetch, { once: true, passive: true });
    return () => {
      window.removeEventListener('pointerdown', prefetch);
      window.removeEventListener('keydown', prefetch);
    };
  }, []);

  const openModal = useCallback((area?: string) => {
    setDefaultArea(area || 'Not sure');
    setHasOpened(true);
    setOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setOpen(false);
  }, []);

  return (
    <AuditModalContext.Provider value={{ open, defaultArea, openModal, closeModal }}>
      {children}
      {hasOpened ? <LazyAuditModal /> : null}
    </AuditModalContext.Provider>
  );
}

export function useAuditModal() {
  const ctx = useContext(AuditModalContext);
  if (!ctx) {
    throw new Error('useAuditModal must be used inside AuditModalProvider');
  }
  return ctx;
}

