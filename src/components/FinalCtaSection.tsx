'use client';

import Link from 'next/link';
import { ArrowRight, ShieldCheck, Clock } from 'lucide-react';
import styles from './FinalCtaSection.module.css';

export default function FinalCtaSection() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.card}>
          <div className={styles.glow} />
          
          <div className={styles.content}>
            <div className={styles.badge}>Kostenfrei & Unverbindlich</div>
            
            <h2 className={styles.title}>
              Bereit für Ihre persönliche <br/>
              <span className="text-gradient">Energie-Strategie?</span>
            </h2>
            
            <p className={styles.subtitle}>
              Finden Sie in unter 4 Minuten heraus, welche Lösung am besten zu Ihrem Haus passt und wie viel Förderung Sie erhalten können.
            </p>
            
            <div className={styles.ctaWrapper}>
              <Link href="/rechner" className={`btn btn-primary btn-lg ${styles.ctaBtn}`}>
                Jetzt Analyse starten
                <ArrowRight size={20} />
              </Link>
            </div>
            
            <div className={styles.trustMarks}>
              <div className={styles.trustItem}>
                <Clock size={16} />
                <span>Dauert nur 4 Minuten</span>
              </div>
              <div className={styles.trustItem}>
                <ShieldCheck size={16} />
                <span>100% kostenlos</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
