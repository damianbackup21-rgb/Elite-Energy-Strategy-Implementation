'use client';

import Link from 'next/link';
import { Thermometer, Sun, Battery, Home, ArrowRight, TrendingUp, Euro } from 'lucide-react';
import styles from './ProductHub.module.css';

const products = [
  {
    id: 'waermepumpe',
    icon: Thermometer,
    label: 'Wärmepumpe',
    tagline: 'Heizen mit 400% Effizienz',
    description:
      'Ersetzen Sie Ihre Gas- oder Ölheizung und reduzieren Sie Ihre Heizkosten um bis zu 70%. Nutzen Sie BAFA-Förderungen bis zu 40% der Investitionskosten.',
    highlights: [
      { icon: Euro, text: 'BAFA bis 40% Förderung' },
      { icon: TrendingUp, text: 'Bis zu 70% Heizkosten-Ersparnis' },
    ],
    cta: 'Wärmepumpe berechnen',
    href: '/waermepumpe',
    color: '#00C896',
    foerderung: 'Bis zu € 21.000',
    amortisation: '8–12 Jahre',
    featured: true,
  },
  {
    id: 'photovoltaik',
    icon: Sun,
    label: 'Photovoltaik',
    tagline: 'Eigener Strom, eigene Rendite',
    description:
      'Produzieren Sie Ihren eigenen Strom und senken Sie Ihre Stromrechnung dauerhaft. 0% Mehrwertsteuer seit 2023. Rendite bis 8% p.a.',
    highlights: [
      { icon: Euro, text: '0% MwSt. seit 2023' },
      { icon: TrendingUp, text: 'Rendite bis 8% p.a.' },
    ],
    cta: 'PV-Anlage berechnen',
    href: '/photovoltaik',
    color: '#F59E0B',
    foerderung: 'MwSt. + Vergütung',
    amortisation: '9–13 Jahre',
    featured: false,
  },
  {
    id: 'batteriespeicher',
    icon: Battery,
    label: 'Batteriespeicher',
    tagline: 'Maximale Unabhängigkeit',
    description:
      'Speichern Sie überschüssigen Solarstrom und erhöhen Sie Ihren Eigenverbrauchsanteil auf bis zu 80%. Ideal in Kombination mit PV.',
    highlights: [
      { icon: Euro, text: 'KfW Finanzierung möglich' },
      { icon: TrendingUp, text: 'Bis 80% Eigenverbrauch' },
    ],
    cta: 'Speicher berechnen',
    href: '/batteriespeicher',
    color: '#3B82F6',
    foerderung: 'Landesförderungen',
    amortisation: '10–14 Jahre',
    featured: false,
  },
  {
    id: 'sanierung',
    icon: Home,
    label: 'Energetische Sanierung',
    tagline: 'Mehr Wert, weniger Kosten',
    description:
      'Steigern Sie den Wert Ihrer Immobilie und senken Sie Ihre Energiekosten dauerhaft. KfW Tilgungszuschuss bis 37.500 €.',
    highlights: [
      { icon: Euro, text: 'KfW bis € 37.500 Zuschuss' },
      { icon: TrendingUp, text: 'Immobilienwert +15–25%' },
    ],
    cta: 'Sanierung planen',
    href: '/sanierung',
    color: '#8B5CF6',
    foerderung: 'Bis zu € 37.500',
    amortisation: '12–18 Jahre',
    featured: false,
  },
];

export default function ProductHub() {
  return (
    <section className={`section ${styles.section}`} id="produkte">
      <div className="container">
        <div className="section-header">
          <div className="section-label">Produkte & Lösungen</div>
          <h2 className="section-title">
            Die <span className="text-gradient">richtigen Technologien</span> für Ihr Zuhause
          </h2>
          <p className="section-subtitle">
            Wir analysieren Ihr Gebäude und zeigen Ihnen, welche Investitionen sich für Sie am meisten lohnen.
          </p>
        </div>

        <div className={styles.grid}>
          {products.map((product) => {
            const Icon = product.icon;
            return (
              <div
                key={product.id}
                className={`${styles.card} ${product.featured ? styles.featured : ''}`}
                style={{ '--accent': product.color } as React.CSSProperties}
              >
                {product.featured && (
                  <div className={styles.featuredBadge}>Beliebteste Wahl</div>
                )}

                <div className={styles.cardHeader}>
                  <div className={styles.iconWrap} style={{ backgroundColor: `${product.color}18` }}>
                    <Icon size={28} style={{ color: product.color }} />
                  </div>
                  <div className={styles.cardMeta}>
                    <div className={styles.cardLabel}>{product.label}</div>
                    <div className={styles.cardTagline}>{product.tagline}</div>
                  </div>
                </div>

                <p className={styles.cardDesc}>{product.description}</p>

                <div className={styles.highlights}>
                  {product.highlights.map((h, i) => {
                    const HIcon = h.icon;
                    return (
                      <div key={i} className={styles.highlight}>
                        <HIcon size={14} style={{ color: product.color }} />
                        <span>{h.text}</span>
                      </div>
                    );
                  })}
                </div>

                <div className={styles.cardStats}>
                  <div className={styles.cardStat}>
                    <div className={styles.cardStatLabel}>Förderung</div>
                    <div className={styles.cardStatValue} style={{ color: product.color }}>{product.foerderung}</div>
                  </div>
                  <div className={styles.cardStatDivider} />
                  <div className={styles.cardStat}>
                    <div className={styles.cardStatLabel}>Amortisation</div>
                    <div className={styles.cardStatValue}>{product.amortisation}</div>
                  </div>
                </div>

                <Link href={product.href} className={styles.cardCta} style={{ background: `linear-gradient(135deg, ${product.color}22, ${product.color}08)`, borderColor: `${product.color}30` }}>
                  <span>{product.cta}</span>
                  <ArrowRight size={16} style={{ color: product.color }} />
                </Link>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className={styles.bottomCta}>
          <p>Nicht sicher, was für Sie am besten ist?</p>
          <Link href="/rechner" className="btn btn-primary">
            <span>Kostenlose Analyse starten</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
