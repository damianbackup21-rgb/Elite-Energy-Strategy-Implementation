'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Zap, ChevronDown } from 'lucide-react';
import styles from './Navigation.module.css';

const navLinks = [
  {
    label: 'Produkte',
    children: [
      { label: 'Wärmepumpe', href: '/waermepumpe', desc: 'Bis zu 40% BAFA-Förderung' },
      { label: 'Photovoltaik', href: '/photovoltaik', desc: '0% Mehrwertsteuer' },
      { label: 'Batteriespeicher', href: '/batteriespeicher', desc: 'Maximale Eigenversorgung' },
      { label: 'Energet. Sanierung', href: '/sanierung', desc: 'KfW bis 75.000 €' },
    ],
  },
  { label: 'Fördermittel', href: '/foerderung' },
  { label: 'Ratgeber', href: '/ratgeber' },
  { label: 'Über uns', href: '/ueber-uns' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`${styles.container} container`}>
        {/* Logo */}
        <Link href="/" className={styles.logo}>
          <div className={styles.logoIcon}>
            <Zap size={18} strokeWidth={2.5} />
          </div>
          <span className={styles.logoText}>
            Energie<span className={styles.logoAccent}>kompass</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className={styles.desktopNav}>
          {navLinks.map((link) => (
            <div
              key={link.label}
              className={styles.navItem}
              onMouseEnter={() => link.children && setActiveDropdown(link.label)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              {link.href ? (
                <Link href={link.href} className={styles.navLink}>
                  {link.label}
                </Link>
              ) : (
                <button className={styles.navLink}>
                  {link.label}
                  <ChevronDown
                    size={14}
                    className={`${styles.chevron} ${activeDropdown === link.label ? styles.chevronOpen : ''}`}
                  />
                </button>
              )}

              {/* Dropdown */}
              {link.children && activeDropdown === link.label && (
                <div className={styles.dropdown}>
                  {link.children.map((child) => (
                    <Link key={child.href} href={child.href} className={styles.dropdownItem}>
                      <span className={styles.dropdownLabel}>{child.label}</span>
                      <span className={styles.dropdownDesc}>{child.desc}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className={styles.navCta}>
          <Link href="/rechner" className="btn btn-primary btn-sm">
            <Zap size={14} />
            Jetzt berechnen
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className={styles.mobileToggle}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menü öffnen"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className={styles.mobileMenu}>
          <div className={styles.mobileMenuInner}>
            {navLinks.map((link) => (
              <div key={link.label}>
                {link.href ? (
                  <Link
                    href={link.href}
                    className={styles.mobileLink}
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                ) : (
                  <>
                    <span className={styles.mobileLinkGroup}>{link.label}</span>
                    {link.children?.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className={styles.mobileLinkSub}
                        onClick={() => setMobileOpen(false)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </>
                )}
              </div>
            ))}
            <Link
              href="/rechner"
              className="btn btn-primary"
              style={{ marginTop: '16px', width: '100%', justifyContent: 'center' }}
              onClick={() => setMobileOpen(false)}
            >
              Jetzt kostenlos berechnen
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
