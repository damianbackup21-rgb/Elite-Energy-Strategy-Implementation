'use client';

import Link from 'next/link';
import { Zap, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
import styles from './Footer.module.css';

const footerLinks = {
  produkte: [
    { label: 'Wärmepumpe', href: '/waermepumpe' },
    { label: 'Photovoltaik', href: '/photovoltaik' },
    { label: 'Batteriespeicher', href: '/batteriespeicher' },
    { label: 'Energetische Sanierung', href: '/sanierung' },
    { label: 'Energieberatung', href: '/energieberatung' },
  ],
  foerderung: [
    { label: 'BAFA BEG EM', href: '/foerderung/bafa' },
    { label: 'KfW Programme', href: '/foerderung/kfw' },
    { label: 'Steuerbonus §35c', href: '/foerderung/steuer' },
    { label: 'Landesförderungen', href: '/foerderung/laender' },
    { label: 'Förderrechner', href: '/rechner' },
  ],
  ratgeber: [
    { label: 'Wärmepumpe Ratgeber', href: '/ratgeber/waermepumpe' },
    { label: 'PV Ratgeber', href: '/ratgeber/photovoltaik' },
    { label: 'Energieausweis', href: '/ratgeber/energieausweis' },
    { label: 'Heizkosten senken', href: '/ratgeber/heizkosten' },
    { label: 'Häufige Fragen', href: '/faq' },
  ],
  unternehmen: [
    { label: 'Über uns', href: '/ueber-uns' },
    { label: 'Karriere', href: '/karriere' },
    { label: 'Presse', href: '/presse' },
    { label: 'Impressum', href: '/impressum' },
    { label: 'Datenschutz', href: '/datenschutz' },
  ],
};

const trustBadges = [
  { label: 'TÜV geprüft', value: '✓' },
  { label: 'BAFA zertifiziert', value: '✓' },
  { label: 'GEG konform', value: '✓' },
  { label: 'DSGVO konform', value: '✓' },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      {/* Trust Bar */}
      <div className={styles.trustBar}>
        <div className="container">
          <div className={styles.trustBarInner}>
            <span className={styles.trustBarLabel}>Vertrauen & Zertifizierung:</span>
            {trustBadges.map((badge) => (
              <div key={badge.label} className={styles.trustBadge}>
                <span className={styles.trustCheck}>{badge.value}</span>
                <span>{badge.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className={styles.main}>
        <div className="container">
          <div className={styles.grid}>
            {/* Brand Column */}
            <div className={styles.brand}>
              <Link href="/" className={styles.logo}>
                <div className={styles.logoIcon}><Zap size={18} /></div>
                <span>Energie<span className={styles.accent}>kompass</span></span>
              </Link>
              <p className={styles.tagline}>
                Deutschlands führende Plattform für digitale Energieberatung.
                Wir helfen Ihnen, die besten Förderungen zu sichern und Energiekosten dauerhaft zu senken.
              </p>
              <div className={styles.contact}>
                <a href="tel:+4980012345678" className={styles.contactItem}>
                  <Phone size={15} />
                  <span>0800 1234-5678</span>
                </a>
                <a href="mailto:beratung@energiekompass.de" className={styles.contactItem}>
                  <Mail size={15} />
                  <span>beratung@energiekompass.de</span>
                </a>
                <div className={styles.contactItem}>
                  <MapPin size={15} />
                  <span>München, Berlin, Hamburg</span>
                </div>
              </div>
            </div>

            {/* Link Columns */}
            <div className={styles.linkColumn}>
              <h4 className={styles.columnTitle}>Produkte</h4>
              <ul className={styles.linkList}>
                {footerLinks.produkte.map((link) => (
                  <li key={link.href}><Link href={link.href} className={styles.footerLink}>{link.label}</Link></li>
                ))}
              </ul>
            </div>

            <div className={styles.linkColumn}>
              <h4 className={styles.columnTitle}>Förderung</h4>
              <ul className={styles.linkList}>
                {footerLinks.foerderung.map((link) => (
                  <li key={link.href}><Link href={link.href} className={styles.footerLink}>{link.label}</Link></li>
                ))}
              </ul>
            </div>

            <div className={styles.linkColumn}>
              <h4 className={styles.columnTitle}>Ratgeber</h4>
              <ul className={styles.linkList}>
                {footerLinks.ratgeber.map((link) => (
                  <li key={link.href}><Link href={link.href} className={styles.footerLink}>{link.label}</Link></li>
                ))}
              </ul>
            </div>

            <div className={styles.linkColumn}>
              <h4 className={styles.columnTitle}>Unternehmen</h4>
              <ul className={styles.linkList}>
                {footerLinks.unternehmen.map((link) => (
                  <li key={link.href}><Link href={link.href} className={styles.footerLink}>{link.label}</Link></li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className={styles.bottom}>
            <p className={styles.copyright}>
              © {new Date().getFullYear()} Energiekompass GmbH. Alle Rechte vorbehalten.
            </p>
            <p className={styles.disclaimer}>
              Alle Angaben zu Förderungen und Einsparungen sind Richtwerte. Individuelle Beratung empfohlen.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
