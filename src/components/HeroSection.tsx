'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, Zap, Shield, TrendingDown, Star, ChevronDown, Play } from 'lucide-react';
import styles from './HeroSection.module.css';

const stats = [
  { value: '47.000+', label: 'Energieanalysen' },
  { value: '€ 12.400', label: 'Ø Förderung gesichert' },
  { value: '4,9 / 5', label: 'Kundenbewertung' },
  { value: '92%', label: 'Weiterpfehlung' },
];

const trustLogos = [
  'BAFA', 'KfW', 'DENA', 'TÜV', 'VDE', 'GEG 2024',
];

const rotatingWords = ['Wärmepumpe', 'PV-Anlage', 'Energiekosten', 'Förderung'];

export default function HeroSection() {
  const [wordIndex, setWordIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [counted, setCounted] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  // Rotating words animation
  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setWordIndex((prev) => (prev + 1) % rotatingWords.length);
        setIsTransitioning(false);
      }, 300);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className={styles.hero}>
      {/* Background Elements */}
      <div className={styles.bg}>
        <div className={styles.bgGlow1} />
        <div className={styles.bgGlow2} />
        <div className={styles.bgGrid} />
      </div>

      <div className={`container ${styles.content}`}>
        {/* Badge */}
        <div className={styles.badge}>
          <span className={styles.badgeDot} />
          <span>Deutschlands #1 Energieberatung – 100% kostenlos & unverbindlich</span>
        </div>

        {/* Headline */}
        <h1 className={styles.headline}>
          Wie viel lohnt sich Ihre
          <span className={styles.headlineBreak}>
            <span
              className={`${styles.rotatingWord} ${isTransitioning ? styles.wordOut : styles.wordIn}`}
            >
              {rotatingWords[wordIndex]}
            </span>
            ?
          </span>
        </h1>

        {/* Subheadline */}
        <p className={styles.subheadline}>
          Erhalten Sie in <strong>4 Minuten</strong> Ihre persönliche Analyse:
          Förderhöhe, Einsparungen, Amortisationszeit und den optimalen nächsten Schritt.
          Kostenlos. Unverbindlich. Präzise.
        </p>

        {/* CTAs */}
        <div className={styles.ctas}>
          <Link href="/rechner" className={`btn btn-primary btn-lg ${styles.ctaPrimary}`}>
            <Zap size={20} />
            Jetzt kostenlos berechnen
            <ArrowRight size={18} />
          </Link>
          <button className={`btn btn-secondary btn-lg ${styles.ctaSecondary}`}>
            <Play size={16} />
            So funktioniert's
          </button>
        </div>

        {/* Trust Micro Copy */}
        <div className={styles.microtrust}>
          <div className={styles.microtrustItem}>
            <Shield size={14} />
            <span>Keine Kosten, kein Risiko</span>
          </div>
          <div className={styles.microtrustDot} />
          <div className={styles.microtrustItem}>
            <Star size={14} />
            <span>4,9 Sterne Bewertung</span>
          </div>
          <div className={styles.microtrustDot} />
          <div className={styles.microtrustItem}>
            <TrendingDown size={14} />
            <span>Ø € 12.400 Förderung</span>
          </div>
        </div>

        {/* Stats */}
        <div className={styles.stats} ref={statsRef}>
          {stats.map((stat, i) => (
            <div key={i} className={styles.stat}>
              <div className={styles.statValue}>{stat.value}</div>
              <div className={styles.statLabel}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Scroll Indicator */}
        <div className={styles.scrollIndicator}>
          <span>Mehr erfahren</span>
          <ChevronDown size={16} className={styles.scrollIcon} />
        </div>
      </div>

      {/* Trust Logos Bar */}
      <div className={styles.logoBar}>
        <div className="container">
          <div className={styles.logoBarInner}>
            <span className={styles.logoBarLabel}>Anerkannt von:</span>
            {trustLogos.map((logo) => (
              <div key={logo} className={styles.logoItem}>{logo}</div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
