import { RechnerProvider } from '@/lib/RechnerContext';

export default function RechnerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RechnerProvider>{children}</RechnerProvider>;
}
