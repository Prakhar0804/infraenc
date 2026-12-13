import Link from 'next/link';
import { Band, Eyebrow } from '@/components/ui/Band';

export default function NotFound() {
  return (
    <Band tone="light">
      <div className="mx-auto max-w-xl py-10 text-center">
        <Eyebrow>404</Eyebrow>
        <h1 className="mt-2 font-heading text-4xl font-bold text-dark">
          Page not found
        </h1>
        <p className="mt-3 text-sm text-ink-secondary">
          The page you requested could not be found or is currently unavailable.
        </p>
        <div className="mt-6">
          <Link
            href="/"
            className="inline-flex rounded-[12px] bg-dark px-6 py-3 text-sm font-semibold text-white hover:bg-dark-card"
          >
            Return home
          </Link>
        </div>
      </div>
    </Band>
  );
}

