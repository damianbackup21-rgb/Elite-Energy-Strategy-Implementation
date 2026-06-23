import Link from 'next/link';
import { Zap } from 'lucide-react';
import RechnerWizard from '@/components/RechnerWizard';

export const metadata = {
  title: 'Energierechner – Potenzial berechnen | Energiekompass',
};

export default function RechnerPage() {
  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#080C12' }}>
      {/* Simple Header for Rechner */}
      <header style={{ padding: '24px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'center' }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
            <div style={{
              width: '32px', height: '32px', borderRadius: '8px', 
              background: 'linear-gradient(135deg, #00C896, #0A4B6E)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white'
            }}>
              <Zap size={16} />
            </div>
            <span style={{ fontFamily: 'Outfit', fontWeight: 700, fontSize: '18px', color: '#F0F4F8' }}>
              Energie<span style={{ color: '#00C896' }}>kompass</span>
            </span>
          </Link>
        </div>
      </header>

      {/* Rechner Body */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 20px' }}>
        <RechnerWizard />
      </div>
    </main>
  );
}
