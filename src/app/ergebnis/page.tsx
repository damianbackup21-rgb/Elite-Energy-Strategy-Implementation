'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRechner } from '@/lib/RechnerContext';
import { calculateLeadScore, calculateFoerderung, calculateEinsparung } from '@/lib/leadScoring';
import { Zap, Euro, TrendingDown, Leaf, ArrowRight, ShieldCheck } from 'lucide-react';
import styles from './Ergebnis.module.css';

export default function ErgebnisPage() {
  const { data } = useRechner();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  // Berechnungen
  const foerderung = calculateFoerderung(data);
  const einsparung = calculateEinsparung(data);
  const score = calculateLeadScore(data);

  return (
    <main className={styles.main}>
      {/* Header */}
      <header className={styles.header}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link href="/" className={styles.logo}>
            <div className={styles.logoIcon}><Zap size={18} /></div>
            <span>Energie<span style={{ color: '#00C896' }}>kompass</span></span>
          </Link>
          <div className={styles.headerRight}>
            <ShieldCheck size={16} color="#00C896" />
            <span>Ihre persönliche Analyse</span>
          </div>
        </div>
      </header>

      <div className={`container ${styles.content}`}>
        <div className={styles.welcomeBox}>
          <h1 className={styles.title}>Ihre individuelle Energie-Strategie</h1>
          <p className={styles.subtitle}>
            Basierend auf Ihren Angaben zu Ihrem {data.baujahr ? `Haus (Bj. ${data.baujahr})` : 'Gebäude'} 
            haben wir Ihr Potenzial analysiert.
          </p>
        </div>

        <div className={styles.grid}>
          {/* Main Results */}
          <div className={styles.mainResults}>
            
            {/* Förder-Highlight */}
            <div className={`${styles.card} ${styles.cardGold}`}>
              <div className={styles.cardHeader}>
                <Euro size={24} color="#F59E0B" />
                <h2>Mögliche Förderung</h2>
              </div>
              <div className={styles.bigNumber} style={{ color: '#F59E0B' }}>
                € {foerderung.gesamt.toLocaleString('de-DE')}
              </div>
              <div className={styles.detailsList}>
                {foerderung.details.map((d, i) => (
                  <div key={i} className={styles.detailRow}>
                    <span>{d.name}</span>
                    <strong>€ {d.betrag.toLocaleString('de-DE')}</strong>
                  </div>
                ))}
                {foerderung.details.length === 0 && (
                  <p style={{ color: '#94A3B8', fontSize: '14px' }}>Keine spezifischen Förderungen anhand der aktuellen Auswahl ermittelt. Eine detaillierte Beratung wird empfohlen.</p>
                )}
              </div>
            </div>

            {/* Einsparungs-Highlight */}
            <div className={`${styles.card} ${styles.cardAccent}`}>
              <div className={styles.cardHeader}>
                <TrendingDown size={24} color="#00C896" />
                <h2>Jährliche Einsparung</h2>
              </div>
              <div className={styles.bigNumber} style={{ color: '#00C896' }}>
                € {einsparung.jaehrlicheEinsparung.toLocaleString('de-DE')}
              </div>
              <div className={styles.detailsList}>
                <div className={styles.detailRow}>
                  <span>Ersparnis in 25 Jahren</span>
                  <strong>€ {einsparung.gesamteinsparung25Jahre.toLocaleString('de-DE')}</strong>
                </div>
                <div className={styles.detailRow}>
                  <span>Amortisationszeit</span>
                  <strong>{einsparung.amortisationszeit > 0 ? `${einsparung.amortisationszeit} Jahre` : 'Beratung empfohlen'}</strong>
                </div>
              </div>
            </div>

          </div>

          {/* Sidebar / Next Steps */}
          <div className={styles.sidebar}>
            <div className={styles.card}>
              <h3 className={styles.sidebarTitle}>Ihre nächsten Schritte</h3>
              
              <div className={styles.stepItem}>
                <div className={styles.stepNum}>1</div>
                <div>
                  <h4>Kostenloses Erstgespräch</h4>
                  <p>Unser Experte ruft Sie zeitnah an, um die Ergebnisse zu besprechen.</p>
                </div>
              </div>
              
              <div className={styles.stepItem}>
                <div className={styles.stepNum}>2</div>
                <div>
                  <h4>Vor-Ort Termin</h4>
                  <p>Ein Techniker prüft die Gegebenheiten an Ihrem Gebäude.</p>
                </div>
              </div>

              <div className={styles.stepItem}>
                <div className={styles.stepNum}>3</div>
                <div>
                  <h4>Angebot & Förderung</h4>
                  <p>Wir erstellen ein Festpreis-Angebot und beantragen Ihre Förderung.</p>
                </div>
              </div>

              <button className={`btn btn-primary ${styles.fullBtn}`}>
                Termin vereinbaren <ArrowRight size={16} />
              </button>
            </div>

            {/* Environmental Impact */}
            <div className={styles.card} style={{ marginTop: '24px' }}>
              <div className={styles.cardHeader}>
                <Leaf size={20} color="#3B82F6" />
                <h3 style={{ fontSize: '18px', margin: 0 }}>Umwelt-Impact</h3>
              </div>
              <p style={{ fontSize: '14px', color: '#94A3B8', marginTop: '12px' }}>
                Durch Ihre geplante Modernisierung reduzieren Sie Ihren CO₂-Ausstoß um ca. <strong>{einsparung.co2Einsparung.toLocaleString('de-DE')} kg</strong> pro Jahr.
              </p>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
