'use client';

import { RechnerProvider } from '@/lib/RechnerContext';

export default function ClientProvider({ children }: { children: React.ReactNode }) {
  return <RechnerProvider>{children}</RechnerProvider>;
}
