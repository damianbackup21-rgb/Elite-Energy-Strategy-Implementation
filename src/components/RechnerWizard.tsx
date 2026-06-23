'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useRechner } from '@/lib/RechnerContext';
import { 
  Home, Building, Flame, Zap, Sun, Battery, 
  ArrowRight, ArrowLeft, CheckCircle2, ChevronRight, Euro, Shield
} from 'lucide-react';
import styles from './RechnerWizard.module.css';

const STEPS = [
  { id: 1, title: 'Interesse', subtitle: 'Wofür interessieren Sie sich?' },
  { id: 2, title: 'Gebäude', subtitle: 'Um welche Art von Gebäude handelt es sich?' },
  { id: 3, title: 'Heizung', subtitle: 'Wie heizen Sie aktuell?' },
  { id: 4, title: 'Details', subtitle: 'Ein paar technische Details' },
  { id: 5, title: 'Zeitplan', subtitle: 'Wann möchten Sie das Projekt umsetzen?' },
  { id: 6, title: 'Auswertung', subtitle: 'Ihre persönliche Analyse wird erstellt...' },
  { id: 7, title: 'Kontakt', subtitle: 'Wohin dürfen wir Ihr Ergebnis senden?' },
];

export default function RechnerWizard() {
  const router = useRouter();
  const { data, updateData, currentStep, nextStep, prevStep, setCurrentStep } = useRechner();
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Handlers for Option Selection
  const handleSelectInteresse = (item: 'waermepumpe' | 'photovoltaik' | 'batteriespeicher' | 'sanierung') => {
    const current = data.interesse || [];
    let newInteresse;
    if (current.includes(item)) {
      newInteresse = current.filter(i => i !== item);
    } else {
      newInteresse = [...current, item];
    }
    updateData({ interesse: newInteresse });
  };

  const submitAnalysis = () => {
    // In real app, save to backend here
    router.push('/ergebnis');
  };

  const handleNext = () => {
    if (currentStep === 5) {
      // Transition to Analyzing step
      nextStep();
      setIsAnalyzing(true);
      setTimeout(() => {
        setIsAnalyzing(false);
        nextStep(); // Go to Kontakt step
      }, 2500);
    } else if (currentStep === 7) {
      submitAnalysis();
    } else {
      nextStep();
    }
  };

  // Step 1: Interesse
  const renderStep1 = () => (
    <div className={styles.stepContent}>
      <div className="grid-2">
        {[
          { id: 'waermepumpe', label: 'Wärmepumpe', icon: Flame, color: '#00C896' },
          { id: 'photovoltaik', label: 'Photovoltaik', icon: Sun, color: '#F59E0B' },
          { id: 'batteriespeicher', label: 'Batteriespeicher', icon: Battery, color: '#3B82F6' },
          { id: 'sanierung', label: 'Energetische Sanierung', icon: Home, color: '#8B5CF6' }
        ].map((opt) => (
          <button
            key={opt.id}
            className={`${styles.optionCard} ${data.interesse?.includes(opt.id as any) ? styles.optionSelected : ''}`}
            onClick={() => handleSelectInteresse(opt.id as any)}
          >
            <div className={styles.optionIcon} style={{ color: opt.color, backgroundColor: `${opt.color}15` }}>
              <opt.icon size={28} />
            </div>
            <div className={styles.optionLabel}>{opt.label}</div>
            {data.interesse?.includes(opt.id as any) && (
              <div className={styles.checkIcon}><CheckCircle2 size={20} color="#00C896" /></div>
            )}
          </button>
        ))}
      </div>
    </div>
  );

  // Step 2: Gebäude
  const renderStep2 = () => (
    <div className={styles.stepContent}>
      <div className="grid-2">
        {[
          { id: 'efh', label: 'Einfamilienhaus', icon: Home },
          { id: 'dh', label: 'Doppelhaushälfte', icon: Building },
          { id: 'rh', label: 'Reihenhaus', icon: Building },
          { id: 'mfh', label: 'Mehrfamilienhaus', icon: Building }
        ].map((opt) => (
          <button
            key={opt.id}
            className={`${styles.optionCard} ${data.gebaeudetyp === opt.id ? styles.optionSelected : ''}`}
            onClick={() => {
              updateData({ gebaeudetyp: opt.id as any });
              setTimeout(handleNext, 300);
            }}
          >
            <div className={styles.optionIcon}>
              <opt.icon size={28} />
            </div>
            <div className={styles.optionLabel}>{opt.label}</div>
          </button>
        ))}
      </div>
      
      <div className={styles.formGroup} style={{ marginTop: '24px' }}>
        <label className={styles.formLabel}>Eigentumsverhältnis</label>
        <div className={styles.radioGroup}>
          {['eigentuemer', 'kaeufer', 'mieter'].map(status => (
            <button
              key={status}
              className={`${styles.radioBtn} ${data.eigentuemerStatus === status ? styles.radioSelected : ''}`}
              onClick={() => updateData({ eigentuemerStatus: status as any })}
            >
              {status === 'eigentuemer' ? 'Eigentümer' : status === 'kaeufer' ? 'Hauskauf geplant' : 'Mieter'}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  // Step 3: Heizung
  const renderStep3 = () => (
    <div className={styles.stepContent}>
      <div className="grid-2">
        {[
          { id: 'gas', label: 'Gasheizung' },
          { id: 'oel', label: 'Ölheizung' },
          { id: 'elektro', label: 'Elektroheizung' },
          { id: 'waermepumpe', label: 'Wärmepumpe' },
          { id: 'fernwaerme', label: 'Fernwärme' },
          { id: 'sonstiges', label: 'Sonstiges' }
        ].map((opt) => (
          <button
            key={opt.id}
            className={`${styles.optionCard} ${data.heizsystem === opt.id ? styles.optionSelected : ''}`}
            onClick={() => {
              updateData({ heizsystem: opt.id as any });
              setTimeout(handleNext, 300);
            }}
          >
            <div className={styles.optionLabel}>{opt.label}</div>
          </button>
        ))}
      </div>
    </div>
  );

  // Step 4: Details
  const renderStep4 = () => (
    <div className={styles.stepContent}>
      <div className={styles.formGroup}>
        <label className={styles.formLabel}>Baujahr des Hauses (ca.)</label>
        <div className={styles.sliderWrap}>
          <input 
            type="range" 
            min="1900" max="2025" step="1"
            className="range-slider"
            value={data.baujahr || 1990}
            onChange={(e) => updateData({ baujahr: parseInt(e.target.value) })}
          />
          <div className={styles.sliderValue}>{data.baujahr || 1990}</div>
        </div>
      </div>

      <div className={styles.formGroup} style={{ marginTop: '24px' }}>
        <label className={styles.formLabel}>Wohnfläche (m²)</label>
        <div className={styles.sliderWrap}>
          <input 
            type="range" 
            min="40" max="400" step="10"
            className="range-slider"
            value={data.wohnflaeche || 120}
            onChange={(e) => updateData({ wohnflaeche: parseInt(e.target.value) })}
          />
          <div className={styles.sliderValue}>{data.wohnflaeche || 120} m²</div>
        </div>
      </div>

      <div className={styles.formGroup} style={{ marginTop: '24px' }}>
        <label className={styles.formLabel}>Jährlicher Energieverbrauch</label>
        <div className={styles.inputWithUnit}>
          <input 
            type="number" 
            className="form-input"
            placeholder="z.B. 15000"
            value={data.jahresenergieverbrauch || ''}
            onChange={(e) => updateData({ jahresenergieverbrauch: parseInt(e.target.value) || undefined })}
          />
          <span className={styles.unit}>kWh</span>
        </div>
        <p className={styles.formHint}>Schätzen Sie grob, falls nicht genau bekannt.</p>
      </div>
    </div>
  );

  // Step 5: Zeitplan
  const renderStep5 = () => (
    <div className={styles.stepContent}>
      <div className={styles.formGroup}>
        <label className={styles.formLabel}>Wann möchten Sie das Projekt umsetzen?</label>
        <div className={styles.radioGroupVertical}>
          {[
            { id: 'sofort', label: 'So schnell wie möglich' },
            { id: '3monate', label: 'In den nächsten 3 Monaten' },
            { id: '6monate', label: 'In den nächsten 6 Monaten' },
            { id: '1jahr', label: 'Nächstes Jahr' },
            { id: 'spaeter', label: 'Noch unklar, nur informieren' }
          ].map(opt => (
            <button
              key={opt.id}
              className={`${styles.radioBtnFull} ${data.zeitrahmen === opt.id ? styles.radioSelected : ''}`}
              onClick={() => {
                updateData({ zeitrahmen: opt.id as any });
                setTimeout(handleNext, 300);
              }}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  // Step 6: Auswertung (Animated)
  const renderStep6 = () => (
    <div className={styles.analysisContent}>
      <div className={styles.spinner}>
        <Zap size={40} className="animate-pulse-glow" style={{ color: '#00C896' }} />
      </div>
      <h3 className={styles.analysisTitle}>Analysiere Ihre Angaben...</h3>
      <div className={styles.analysisSteps}>
        <div className={styles.analysisItem}>
          <CheckCircle2 size={16} color="#00C896" />
          <span>Berechne Gebäudepotenzial</span>
        </div>
        <div className={styles.analysisItem}>
          <CheckCircle2 size={16} color="#00C896" />
          <span>Ermittle Fördersätze (BAFA/KfW)</span>
        </div>
        <div className={styles.analysisItem}>
          <CheckCircle2 size={16} color="#00C896" />
          <span>Kalkuliere Amortisationszeit</span>
        </div>
      </div>
      <div className="progress-bar" style={{ marginTop: '30px' }}>
        <div className="progress-bar-fill" style={{ width: '100%', transitionDuration: '2.5s' }} />
      </div>
    </div>
  );

  // Step 7: Kontakt
  const renderStep7 = () => (
    <div className={styles.stepContent}>
      <div className="highlight-box" style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
          <CheckCircle2 size={24} color="#00C896" />
          <h4 style={{ fontSize: '18px', color: '#F0F4F8' }}>Ihre Analyse ist fertig!</h4>
        </div>
        <p style={{ fontSize: '14px', color: '#94A3B8' }}>
          Wir haben eine individuelle Förderung von bis zu <strong>70%</strong> und mögliche jährliche Einsparungen von <strong>€ 2.400</strong> für Ihr Gebäude berechnet.
        </p>
      </div>

      <div className={styles.formGroup}>
        <label className={styles.formLabel}>Vor- & Nachname</label>
        <input type="text" className="form-input" placeholder="Max Mustermann" />
      </div>
      
      <div className={styles.formGroup} style={{ marginTop: '16px' }}>
        <label className={styles.formLabel}>E-Mail Adresse</label>
        <input type="email" className="form-input" placeholder="max@beispiel.de" />
      </div>
      
      <div className={styles.formGroup} style={{ marginTop: '16px' }}>
        <label className={styles.formLabel}>Telefonnummer (Für Rückfragen zum Ergebnis)</label>
        <input type="tel" className="form-input" placeholder="0170 1234567" />
      </div>

      <div className={styles.trustFooter}>
        <Shield size={14} />
        <span>Ihre Daten sind sicher. 100% DSGVO-konform.</span>
      </div>
    </div>
  );

  const stepDef = STEPS.find(s => s.id === currentStep) || STEPS[0];

  return (
    <div className={styles.wizardContainer}>
      {/* Step Indicator */}
      {currentStep < 6 && (
        <div className={styles.header}>
          <div className="step-indicator">
            {STEPS.filter(s => s.id < 6).map((step, index) => {
              const isPast = step.id < currentStep;
              const isActive = step.id === currentStep;
              return (
                <React.Fragment key={step.id}>
                  <div className={`step-dot ${isActive ? 'step-dot-active' : isPast ? 'step-dot-done' : 'step-dot-pending'}`}>
                    {isPast ? <CheckCircle2 size={16} /> : step.id}
                  </div>
                  {index < 4 && (
                    <div className={`step-line ${isPast ? 'step-line-done' : ''}`} />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      )}

      {/* Main Card */}
      <div className={styles.card}>
        <div className={styles.cardInner}>
          {!isAnalyzing && currentStep !== 6 && (
            <div className={styles.stepHeader}>
              <h2 className={styles.title}>{stepDef.title}</h2>
              <p className={styles.subtitle}>{stepDef.subtitle}</p>
            </div>
          )}

          <div className={styles.stepBody}>
            {currentStep === 1 && renderStep1()}
            {currentStep === 2 && renderStep2()}
            {currentStep === 3 && renderStep3()}
            {currentStep === 4 && renderStep4()}
            {currentStep === 5 && renderStep5()}
            {currentStep === 6 && renderStep6()}
            {currentStep === 7 && renderStep7()}
          </div>
        </div>

        {/* Footer Actions */}
        {!isAnalyzing && currentStep !== 6 && (
          <div className={styles.cardFooter}>
            <button 
              className={`btn ${styles.btnBack}`} 
              onClick={prevStep}
              style={{ visibility: currentStep > 1 ? 'visible' : 'hidden' }}
            >
              <ArrowLeft size={16} /> Zurück
            </button>
            
            <button 
              className={`btn btn-primary ${styles.btnNext}`} 
              onClick={handleNext}
            >
              {currentStep === 7 ? 'Ergebnis jetzt ansehen' : 'Weiter'}
              {currentStep !== 7 && <ArrowRight size={16} />}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
