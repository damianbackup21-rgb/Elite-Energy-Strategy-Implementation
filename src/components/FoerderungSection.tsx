'use client';

import Link from 'next/link';
import { ArrowRight, CheckCircle, ExternalLink, Info } from 'lucide-react';
import styles from './FoerderungSection.module.css';

const foerderungen = [
  {
    id: 'bafa-beg',
    name: 'BAFA BEG EM',
    subtitle: 'Bundesförderung Einzelmaßnahmen',
    maxBetrag: '€ 21.000',
    foerderquote: 'bis zu 40%',
    beschreibung:
      'Die wichtigste Förderung für Wärmepumpen und Heizungsoptimierung. Zusätzlicher Klimabonus bei Austausch von Öl- oder Gasheizung.',
    fuerWen: ['Hauseigentümer', 'Wohnungseigentümer', 'Vermieter'],
    produkte: ['Wärmepumpe', 'Solarthermie', 'Biomasse', 'Heizungsoptimierung'],
    color: '#00C896',
    hot: true,
  },
  {
    id: 'kfw-261',
    name: 'KfW 261',
    subtitle: 'Bundesförderung Effizienzgebäude',
    maxBetrag: '€ 75.000',
    foerderquote: 'bis zu 20% Tilgungszuschuss',
    beschreibung:
      'Günstiger Kredit plus Tilgungszuschuss für die energetische Gesamtsanierung zum Effizienzhaus. Höchste Förderung für umfassende Sanierungen.',
    fuerWen: ['Hauseigentümer', 'Wohnungsunternehmen'],
    produkte: ['Gesamtsanierung', 'Dämmung', 'Fenster', 'Lüftung'],
    color: '#3B82F6',
    hot: false,
  },
  {
    id: 'steuer-35c',
    name: 'Steuerbonus §35c',
    subtitle: 'Einkommensteuerermäßigung',
    maxBetrag: '€ 40.000',
    foerderquote: '20% direkte Steuererstattung',
    beschreibung:
      'Direkter Steuerbonus für energetische Sanierungsmaßnahmen. Wird über 3 Jahre verteilt und direkt von der Steuerschuld abgezogen.',
    fuerWen: ['Selbstnutzende Eigentümer', 'Steuerpflichtige Personen'],
    produkte: ['Dämmung', 'Fenster', 'Heizung', 'Lüftung', 'Türen'],
    color: '#F59E0B',
    hot: false,
  },
  {
    id: 'pv-steuer',
    name: 'PV Steuerbefreiung',
    subtitle: '0% Mehrwertsteuer & Einkommensteuer',
    maxBetrag: '19% MwSt.',
    foerderquote: '0% Steuersatz',
    beschreibung:
      'Seit Januar 2023: 0% Mehrwertsteuer auf PV-Anlagen bis 30 kWp. Zusätzlich Steuerbefreiung der Einnahmen aus der Einspeisung.',
    fuerWen: ['Alle Immobilieneigentümer'],
    produkte: ['Photovoltaik', 'Batteriespeicher'],
    color: '#F59E0B',
    hot: true,
  },
];

export default function FoerderungSection() {
  return (
    <section className={`section ${styles.section}`} id="foerderung">
      <div className="container">
        <div className="section-header">
          <div className="section-label">Fördermittel 2025</div>
          <h2 className="section-title">
            Bis zu <span className="text-gradient-gold">€ 75.000 Förderung</span> sichern
          </h2>
          <p className="section-subtitle">
            Nutzen Sie staatliche Förderungen, bevor die Programme geändert werden.
            Wir berechnen Ihre maximale Förderung in wenigen Minuten.
          </p>
        </div>

        {/* Urgency Banner */}
        <div className={styles.urgencyBanner}>
          <Info size={16} />
          <span>
            <strong>Wichtig:</strong> Förderprogramme ändern sich regelmäßig. Antragstellung muss
            <strong> vor Beauftragung</strong> erfolgen. Jetzt berechnen und sichern.
          </span>
        </div>

        <div className={styles.grid}>
          {foerderungen.map((f) => (
            <div
              key={f.id}
              className={`${styles.card} ${f.hot ? styles.hot : ''}`}
              style={{ '--color': f.color } as React.CSSProperties}
            >
              {f.hot && <div className={styles.hotBadge}>🔥 Jetzt besonders attraktiv</div>}

              <div className={styles.cardTop}>
                <div>
                  <div className={styles.programName}>{f.name}</div>
                  <div className={styles.programSub}>{f.subtitle}</div>
                </div>
                <div className={styles.maxBetrag}>
                  <div className={styles.maxBetragLabel}>Max. Förderung</div>
                  <div className={styles.maxBetragValue} style={{ color: f.color }}>{f.maxBetrag}</div>
                  <div className={styles.foerderquote}>{f.foerderquote}</div>
                </div>
              </div>

              <p className={styles.beschreibung}>{f.beschreibung}</p>

              <div className={styles.tags}>
                {f.produkte.map((p) => (
                  <span key={p} className={styles.tag} style={{ borderColor: `${f.color}30`, color: f.color }}>{p}</span>
                ))}
              </div>

              <div className={styles.fuerWen}>
                {f.fuerWen.map((w) => (
                  <div key={w} className={styles.fuerWenItem}>
                    <CheckCircle size={13} style={{ color: f.color }} />
                    <span>{w}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className={styles.ctaBlock}>
          <div className={styles.ctaText}>
            <h3>Welche Förderung steht Ihnen zu?</h3>
            <p>Unser Rechner berechnet Ihre maximale Förderung in 4 Minuten – individuell für Ihre Situation.</p>
          </div>
          <div className={styles.ctaButtons}>
            <Link href="/rechner" className="btn btn-gold btn-lg">
              Förderung jetzt berechnen
              <ArrowRight size={18} />
            </Link>
            <Link href="/foerderung" className="btn btn-secondary">
              Alle Programme ansehen
              <ExternalLink size={14} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
