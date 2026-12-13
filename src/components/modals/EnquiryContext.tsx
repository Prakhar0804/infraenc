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

const loadModal = () => import('./EnquiryModal').then((m) => m.EnquiryModal);

const LazyEnquiryModal = dynamic(loadModal, { ssr: false });

interface EnquiryContextValue {
  open: boolean;
  defaultArea: string;
  openModal: (area?: string) => void;
  closeModal: () => void;
}

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [hasOpened, setHasOpened] = useState(false);
  const [open, setOpen] = useState(false);
  const [defaultArea, setDefaultArea] = useState('Not sure');

  useEffect(() => {
    const preload = () => {
      void loadModal();
    };
    window.addEventListener('pointerdown', preload, { once: true, passive: true });
    window.addEventListener('keydown', preload, { once: true, passive: true });
    return () => {
      window.removeEventListener('pointerdown', preload);
      window.removeEventListener('keydown', preload);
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
    <EnquiryContext.Provider value={{ open, defaultArea, openModal, closeModal }}>
      {children}
      {hasOpened ? <LazyEnquiryModal /> : null}
    </EnquiryContext.Provider>
  );
}

export function useEnquiryModal() {
  const ctx = useContext(EnquiryContext);
  if (!ctx) {
    throw new Error('useEnquiryModal must be used inside EnquiryProvider');
  }
  return ctx;
}
