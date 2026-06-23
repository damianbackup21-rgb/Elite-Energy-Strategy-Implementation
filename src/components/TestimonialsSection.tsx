'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Star, Quote, ArrowLeft, ArrowRight, MapPin, Euro, Leaf } from 'lucide-react';
import styles from './TestimonialsSection.module.css';

const testimonials = [
  {
    name: 'Michael Brunner',
    location: 'München, Bayern',
    type: 'Einfamilienhaus, Bj. 1978',
    image: 'MB',
    rating: 5,
    text: 'Wir haben unsere alte Ölheizung durch eine Wärmepumpe ersetzt. Energiekompass hat uns durch den gesamten Förderprozess begleitet und wir haben tatsächlich €18.400 BAFA-Förderung erhalten. Die Heizkosten sind jetzt 65% niedriger.',
    produkte: ['Wärmepumpe', 'BAFA Förderung'],
    einsparung: '€ 2.100 / Jahr',
    foerderung: '€ 18.400',
    amortisation: '9 Jahre',
    color: '#00C896',
  },
  {
    name: 'Sandra & Thomas Kellner',
    location: 'Hamburg, Hamburg',
    type: 'Doppelhaushälfte, Bj. 1992',
    image: 'SK',
    rating: 5,
    text: 'Die Analyse war präzise und sehr hilfreich. Wir haben eine 12 kWp PV-Anlage mit Batteriespeicher installiert. Heute produzieren wir 80% unseres Stroms selbst. Der Rechner hat alles auf den Cent genau vorausgesagt.',
    produkte: ['Photovoltaik 12 kWp', 'Batteriespeicher 10 kWh'],
    einsparung: '€ 1.840 / Jahr',
    foerderung: '0% MwSt.',
    amortisation: '11 Jahre',
    color: '#F59E0B',
  },
  {
    name: 'Dr. Klaus Hofmann',
    location: 'Frankfurt, Hessen',
    type: 'Einfamilienhaus, Bj. 1965',
    image: 'KH',
    rating: 5,
    text: 'Als Arzt bin ich skeptisch bei Versprechen. Aber Energiekompass hat geliefert: Vollständige Energetische Sanierung, KfW-Kredit von €120.000 mit €24.000 Tilgungszuschuss, plus Steuerbonus §35c. Absolut professionell.',
    produkte: ['KfW 261', 'Vollsanierung', 'Steuerbonus'],
    einsparung: '€ 3.400 / Jahr',
    foerderung: '€ 24.000 KfW',
    amortisation: '14 Jahre',
    color: '#3B82F6',
  },
  {
    name: 'Familie Maier-Schmidt',
    location: 'Stuttgart, BW',
    type: 'Reihenhaus, Bj. 2001',
    image: 'MS',
    rating: 5,
    text: 'Innerhalb von 4 Minuten hatte ich mein vollständiges Ergebnis. Wärmepumpe + 8 kWp PV-Anlage. Total-Förderung von €15.200. Unser Berater war superkompetent und hat alles koordiniert. Kann ich nur empfehlen!',
    produkte: ['Wärmepumpe', 'Photovoltaik 8 kWp'],
    einsparung: '€ 2.700 / Jahr',
    foerderung: '€ 15.200',
    amortisation: '10 Jahre',
    color: '#8B5CF6',
  },
];

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const current = testimonials[active];

  return (
    <section className={`section ${styles.section}`} id="referenzen">
      <div className="container">
        <div className="section-header">
          <div className="section-label">Kundenerfolge</div>
          <h2 className="section-title">
            Echte Zahlen. <span className="text-gradient">Echte Einsparungen.</span>
          </h2>
          <p className="section-subtitle">
            Sehen Sie, was unsere Kunden tatsächlich gespart haben –
            mit konkreten Zahlen zu Förderung, Einsparung und Amortisationszeit.
          </p>
        </div>

        {/* Rating Bar */}
        <div className={styles.ratingBar}>
          <div className={styles.stars}>
            {[1,2,3,4,5].map(i => (
              <Star key={i} size={20} fill="#F59E0B" color="#F59E0B" />
            ))}
          </div>
          <span className={styles.ratingText}>
            <strong>4,9 / 5,0</strong> – basierend auf 2.847 verifizierten Bewertungen
          </span>
        </div>

        {/* Main Testimonial */}
        <div className={styles.mainCard}>
          <Quote size={48} className={styles.quoteIcon} />

          <div className={styles.testimonialContent}>
            <div className={styles.authorInfo}>
              <div className={styles.avatar}>{current.image}</div>
              <div>
                <div className={styles.authorName}>{current.name}</div>
                <div className={styles.authorLocation}>
                  <MapPin size={13} />
                  {current.location} · {current.type}
                </div>
              </div>
              <div className={styles.stars}>
                {[1,2,3,4,5].map(i => (
                  <Star key={i} size={14} fill="#F59E0B" color="#F59E0B" />
                ))}
              </div>
            </div>

            <p className={styles.testimonialText}>"{current.text}"</p>

            <div className={styles.resultStats}>
              <div className={styles.resultStat}>
                <Euro size={16} className={styles.resultIcon} style={{ color: '#00C896' }} />
                <div>
                  <div className={styles.resultValue} style={{ color: '#00C896' }}>{current.einsparung}</div>
                  <div className={styles.resultLabel}>Jahreseinsparung</div>
                </div>
              </div>
              <div className={styles.resultDivider} />
              <div className={styles.resultStat}>
                <Star size={16} className={styles.resultIcon} style={{ color: '#F59E0B' }} />
                <div>
                  <div className={styles.resultValue} style={{ color: '#F59E0B' }}>{current.foerderung}</div>
                  <div className={styles.resultLabel}>Erhaltene Förderung</div>
                </div>
              </div>
              <div className={styles.resultDivider} />
              <div className={styles.resultStat}>
                <Leaf size={16} className={styles.resultIcon} style={{ color: '#3B82F6' }} />
                <div>
                  <div className={styles.resultValue} style={{ color: '#3B82F6' }}>{current.amortisation}</div>
                  <div className={styles.resultLabel}>Amortisationszeit</div>
                </div>
              </div>
            </div>

            <div className={styles.produktTags}>
              {current.produkte.map(p => (
                <span key={p} className={styles.produktTag}>{p}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className={styles.nav}>
          <button
            className={styles.navBtn}
            onClick={() => setActive((active - 1 + testimonials.length) % testimonials.length)}
          >
            <ArrowLeft size={18} />
          </button>

          <div className={styles.dots}>
            {testimonials.map((_, i) => (
              <button
                key={i}
                className={`${styles.dot} ${i === active ? styles.dotActive : ''}`}
                onClick={() => setActive(i)}
              />
            ))}
          </div>

          <button
            className={styles.navBtn}
            onClick={() => setActive((active + 1) % testimonials.length)}
          >
            <ArrowRight size={18} />
          </button>
        </div>

        {/* Mini Cards */}
        <div className={styles.miniCards}>
          {testimonials.map((t, i) => (
            <button
              key={i}
              className={`${styles.miniCard} ${i === active ? styles.miniCardActive : ''}`}
              onClick={() => setActive(i)}
            >
              <div className={styles.miniAvatar}>{t.image}</div>
              <div>
                <div className={styles.miniName}>{t.name}</div>
                <div className={styles.miniLocation}>{t.location}</div>
              </div>
            </button>
          ))}
        </div>

        {/* Social Proof Numbers */}
        <div className={styles.proofNumbers}>
          <div className={styles.proofNumber}>
            <div className="stat-number">47.000+</div>
            <div className={styles.proofLabel}>Energieanalysen durchgeführt</div>
          </div>
          <div className={styles.proofDivider} />
          <div className={styles.proofNumber}>
            <div className="stat-number">€ 580 Mio.</div>
            <div className={styles.proofLabel}>Förderung gesichert (gesamt)</div>
          </div>
          <div className={styles.proofDivider} />
          <div className={styles.proofNumber}>
            <div className="stat-number">94%</div>
            <div className={styles.proofLabel}>maximale Förderquote erreicht</div>
          </div>
        </div>
      </div>
    </section>
  );
}
