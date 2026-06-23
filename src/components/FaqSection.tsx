'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import styles from './FaqSection.module.css';

const faqs = [
  {
    question: 'Was kostet eine Wärmepumpe inklusive Einbau?',
    answer: 'Die Kosten für eine Luft-Wasser-Wärmepumpe liegen inklusive Einbau typischerweise zwischen 25.000 € und 35.000 €. Durch die aktuelle BAFA-Förderung (bis zu 70% für Selbstnutzer mit geringem Einkommen, regulär oft 30-50%) reduzieren sich Ihre tatsächlichen Investitionskosten erheblich. Unser Rechner zeigt Ihnen Ihre exakte Förderquote.',
    category: 'Wärmepumpe'
  },
  {
    question: 'Lohnt sich eine PV-Anlage auch ohne Batteriespeicher?',
    answer: 'Ja, eine PV-Anlage lohnt sich auch ohne Speicher, da die Gestehungskosten für Ihren eigenen Sonnenstrom bei ca. 8-10 Cent/kWh liegen, während Sie beim Stromanbieter ca. 30-35 Cent/kWh zahlen. Ein Speicher erhöht jedoch Ihren Eigenverbrauchsanteil von ca. 30% auf bis zu 80%, was die Amortisation oft beschleunigt.',
    category: 'Photovoltaik'
  },
  {
    question: 'Welche Fördermittel stehen 2025 zur Verfügung?',
    answer: '2025 gibt es drei Hauptsäulen: 1. BAFA BEG EM (bis zu 70% Zuschuss für Heizungstausch), 2. KfW 261 (zinsgünstige Kredite mit bis zu 37.500 € Tilgungszuschuss für Komplettsanierungen), und 3. den Steuerbonus §35c (20% der Kosten über 3 Jahre von der Steuer absetzen). Für PV-Anlagen gilt weiterhin 0% Mehrwertsteuer.',
    category: 'Förderung'
  },
  {
    question: 'Ist mein Haus für eine Wärmepumpe geeignet?',
    answer: 'In den meisten Fällen ja. Auch Altbauten und Häuser mit Heizkörpern können effizient mit einer Wärmepumpe beheizt werden. Wichtig ist eine ordentliche Berechnung der Heizlast. Moderne Hochtemperatur-Wärmepumpen erreichen auch bei schlechterer Dämmung die nötigen Vorlauftemperaturen.',
    category: 'Wärmepumpe'
  },
  {
    question: 'Wie lange dauert die Installation?',
    answer: 'Die reine Installation einer PV-Anlage oder Wärmepumpe dauert meist nur 2-4 Tage. Die meiste Zeit (oft 2-4 Monate) nimmt der Vorlauf in Anspruch: Netzanschlussbegehren, Förderanträge (müssen VOR Beauftragung gestellt werden!) und Materialbeschaffung. Wir koordinieren diesen gesamten Prozess für Sie.',
    category: 'Allgemein'
  }
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className={`section ${styles.section}`} id="faq">
      <div className="container">
        <div className="section-header">
          <div className="section-label">Häufige Fragen</div>
          <h2 className="section-title">
            Ihre Fragen, <span className="text-gradient">unsere Antworten</span>
          </h2>
        </div>

        <div className={styles.faqList}>
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`${styles.faqItem} ${openIndex === index ? styles.open : ''}`}
            >
              <button 
                className={styles.faqTrigger} 
                onClick={() => toggle(index)}
                aria-expanded={openIndex === index}
              >
                <span className={styles.faqQuestion}>{faq.question}</span>
                <ChevronDown className={styles.faqIcon} size={20} />
              </button>
              
              <div 
                className={styles.faqContent}
                style={{ 
                  maxHeight: openIndex === index ? '500px' : '0',
                  opacity: openIndex === index ? 1 : 0
                }}
              >
                <div className={styles.faqAnswer}>
                  {faq.answer}
                  <div className={styles.faqCategory}>{faq.category}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
