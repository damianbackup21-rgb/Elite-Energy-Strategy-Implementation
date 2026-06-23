// ============================================================
// ENERGIEKOMPASS – ELITE LEAD SCORING SYSTEM
// ============================================================

export interface LeadData {
  // Gebäude
  gebaeudetyp: 'efh' | 'dh' | 'rh' | 'mfh' | '';
  baujahr: number;
  wohnflaeche: number;
  eigentuemerStatus: 'eigentuemer' | 'kaeufer' | 'mieter' | '';

  // Energie
  heizsystem: 'gas' | 'oel' | 'elektro' | 'fernwaerme' | 'waermepumpe' | 'sonstiges' | '';
  jahresenergieverbrauch: number;
  stromverbrauch: number;

  // Dach (für PV)
  dachflaeche: number;
  dachausrichtung: 'sued' | 'suedost' | 'suedwest' | 'ost_west' | 'nord' | '';
  dachneigung: number;
  dachzustand: 'gut' | 'mittel' | 'schlecht' | '';

  // Interesse
  interesse: ('waermepumpe' | 'photovoltaik' | 'batteriespeicher' | 'sanierung' | 'energieberatung')[];
  zeitrahmen: 'sofort' | '3monate' | '6monate' | '1jahr' | 'spaeter' | '';
  budget: 'unter10k' | '10-20k' | '20-40k' | 'ueber40k' | 'unbekannt' | '';

  // Förderung
  foerderungBekannt: boolean;
  bafaAntrag: boolean;

  // Kaufbereitschaft
  angebotGewuenscht: boolean;
  beratungGewuenscht: boolean;
}

export interface LeadScore {
  total: number;
  grade: 'A' | 'B' | 'C' | 'D';
  priority: 'sofort' | 'heute' | 'nurturing' | 'newsletter';
  label: string;
  color: string;
  routing: string;
  breakdown: {
    immobilie: number;
    eigentum: number;
    investitionsbereitschaft: number;
    zeitrahmen: number;
    technischePotenzial: number;
    kaufabsicht: number;
    foerderungseignung: number;
  };
  estimatedDealValue: number;
  recommendedProducts: string[];
}

export function calculateLeadScore(data: Partial<LeadData>): LeadScore {
  let score = 0;
  const breakdown = {
    immobilie: 0,
    eigentum: 0,
    investitionsbereitschaft: 0,
    zeitrahmen: 0,
    technischePotenzial: 0,
    kaufabsicht: 0,
    foerderungseignung: 0,
  };

  // ─── IMMOBILIENART (max 15 Punkte) ───────────────────────
  const gebaeudeScores: Record<string, number> = {
    efh: 15,  // Einfamilienhaus = Premium
    dh: 12,
    rh: 10,
    mfh: 8,   // Mehrfamilienhaus = komplexer, aber wertvoll
  };
  breakdown.immobilie = gebaeudeScores[data.gebaeudetyp || ''] || 0;

  // ─── EIGENTÜMERSTATUS (max 20 Punkte) ────────────────────
  const eigentumScores: Record<string, number> = {
    eigentuemer: 20,   // Bereits Eigentümer = kauft wahrscheinlich
    kaeufer: 15,       // Kauf geplant = hohe Motivation
    mieter: 0,         // Mieter kann nicht kaufen
  };
  breakdown.eigentum = eigentumScores[data.eigentuemerStatus || ''] || 0;

  // ─── HEIZSYSTEM (Förderpotenzial) (max 15 Punkte) ────────
  const heizsystemScores: Record<string, number> = {
    oel: 15,           // Ölheizung = höchstes Förderpotenzial
    gas: 12,           // Gas = starkes Förderpotenzial
    elektro: 8,
    fernwaerme: 5,
    waermepumpe: 3,    // Hat bereits WP
    sonstiges: 5,
  };
  const heizsystemPunkte = heizsystemScores[data.heizsystem || ''] || 0;
  breakdown.foerderungseignung = heizsystemPunkte;

  // ─── INVESTITIONSBEREITSCHAFT (max 20 Punkte) ────────────
  const budgetScores: Record<string, number> = {
    'ueber40k': 20,
    '20-40k': 15,
    '10-20k': 10,
    'unter10k': 5,
    'unbekannt': 3,
  };
  breakdown.investitionsbereitschaft = budgetScores[data.budget || ''] || 0;

  // ─── ZEITRAHMEN (max 15 Punkte) ──────────────────────────
  const zeitrahmenScores: Record<string, number> = {
    sofort: 15,
    '3monate': 12,
    '6monate': 8,
    '1jahr': 5,
    spaeter: 2,
  };
  breakdown.zeitrahmen = zeitrahmenScores[data.zeitrahmen || ''] || 0;

  // ─── TECHNISCHES POTENZIAL (max 10 Punkte) ───────────────
  let technischePotenzial = 0;
  if (data.dachflaeche && data.dachflaeche >= 40) technischePotenzial += 3;
  if (data.dachflaeche && data.dachflaeche >= 80) technischePotenzial += 2;
  if (data.dachausrichtung === 'sued') technischePotenzial += 3;
  else if (data.dachausrichtung === 'suedost' || data.dachausrichtung === 'suedwest') technischePotenzial += 2;
  if (data.wohnflaeche && data.wohnflaeche >= 120) technischePotenzial += 2;
  breakdown.technischePotenzial = Math.min(technischePotenzial, 10);

  // ─── KAUFABSICHT (max 10 Punkte) ─────────────────────────
  let kaufabsicht = 0;
  if (data.angebotGewuenscht) kaufabsicht += 6;
  if (data.beratungGewuenscht) kaufabsicht += 4;
  if (data.foerderungBekannt) kaufabsicht += 2;
  breakdown.kaufabsicht = Math.min(kaufabsicht, 10);

  // ─── GESAMTSCORE ─────────────────────────────────────────
  score = Object.values(breakdown).reduce((a, b) => a + b, 0);

  // ─── GRADE & ROUTING ─────────────────────────────────────
  let grade: 'A' | 'B' | 'C' | 'D';
  let priority: 'sofort' | 'heute' | 'nurturing' | 'newsletter';
  let label: string;
  let color: string;
  let routing: string;

  if (score >= 75) {
    grade = 'A';
    priority = 'sofort';
    label = 'Premium Lead – Sofortanruf';
    color = '#00C896';
    routing = 'SOFORTANRUF – Vertriebsleiter';
  } else if (score >= 55) {
    grade = 'B';
    priority = 'heute';
    label = 'Qualifizierter Lead – Heute kontaktieren';
    color = '#3B82F6';
    routing = 'Vertrieb – Anruf heute';
  } else if (score >= 35) {
    grade = 'C';
    priority = 'nurturing';
    label = 'Mittelfristiger Lead – E-Mail Nurturing';
    color = '#F59E0B';
    routing = 'CRM – E-Mail Sequence starten';
  } else {
    grade = 'D';
    priority = 'newsletter';
    label = 'Newsletter Lead – Langfristig pflegen';
    color = '#6B7280';
    routing = 'Newsletter – Monatlicher Kontakt';
  }

  // ─── DEAL VALUE SCHÄTZUNG ────────────────────────────────
  let estimatedDealValue = 0;
  const products = data.interesse || [];
  if (products.includes('waermepumpe')) estimatedDealValue += 18000;
  if (products.includes('photovoltaik')) {
    const kWp = data.dachflaeche ? Math.min(data.dachflaeche / 7, 20) : 10;
    estimatedDealValue += kWp * 1400;
  }
  if (products.includes('batteriespeicher')) estimatedDealValue += 8000;
  if (products.includes('sanierung')) estimatedDealValue += 25000;

  // Standardwert wenn kein Interesse angegeben
  if (estimatedDealValue === 0) estimatedDealValue = 15000;

  // ─── EMPFOHLENE PRODUKTE ─────────────────────────────────
  const recommendedProducts: string[] = [];

  if (data.heizsystem === 'oel' || data.heizsystem === 'gas') {
    recommendedProducts.push('Wärmepumpe');
  }
  if (data.dachflaeche && data.dachflaeche >= 30 && data.dachausrichtung !== 'nord') {
    recommendedProducts.push('Photovoltaik');
  }
  if (recommendedProducts.includes('Photovoltaik')) {
    recommendedProducts.push('Batteriespeicher');
  }
  if (data.baujahr && data.baujahr < 1990) {
    recommendedProducts.push('Energetische Sanierung');
  }

  return {
    total: score,
    grade,
    priority,
    label,
    color,
    routing,
    breakdown,
    estimatedDealValue,
    recommendedProducts,
  };
}

// ─── FÖRDERUNGSBERECHNUNG ───────────────────────────────────
export interface FoerderungResult {
  bafa: number;
  kfw: number;
  steuervorteil: number;
  gesamt: number;
  details: {
    name: string;
    betrag: number;
    beschreibung: string;
  }[];
}

export function calculateFoerderung(data: Partial<LeadData>): FoerderungResult {
  const details: FoerderungResult['details'] = [];
  let bafa = 0;
  let kfw = 0;
  let steuervorteil = 0;

  // ─── WÄRMEPUMPE BAFA ─────────────────────────────────────
  if (data.interesse?.includes('waermepumpe')) {
    const waermepumpeKosten = 20000;
    let bafaQuote = 0.30; // Basis 30%

    if (data.heizsystem === 'oel') bafaQuote = 0.40; // Öl-Austauschbonus
    if (data.heizsystem === 'gas') bafaQuote = 0.35;

    const bafaBetrag = Math.round(waermepumpeKosten * bafaQuote);
    bafa += bafaBetrag;
    details.push({
      name: 'BAFA Wärmepumpe',
      betrag: bafaBetrag,
      beschreibung: `${Math.round(bafaQuote * 100)}% Förderung für Wärmepumpe (BEG EM)`,
    });
  }

  // ─── PHOTOVOLTAIK ────────────────────────────────────────
  if (data.interesse?.includes('photovoltaik')) {
    const pvKosten = 14000;
    // MwSt. 0% seit 2023
    const mehrwertsteuer = pvKosten * 0.19;
    steuervorteil += Math.round(mehrwertsteuer);
    details.push({
      name: 'MwSt.-Befreiung PV',
      betrag: Math.round(mehrwertsteuer),
      beschreibung: '0% Mehrwertsteuer auf PV-Anlage seit 01.01.2023',
    });
  }

  // ─── BATTERIESPEICHER ────────────────────────────────────
  if (data.interesse?.includes('batteriespeicher')) {
    // KfW 270 / Landesförderprogramme
    const speicherFoerderung = 500;
    kfw += speicherFoerderung;
    details.push({
      name: 'KfW Speicherförderung',
      betrag: speicherFoerderung,
      beschreibung: 'KfW 270 günstige Finanzierung für Batteriespeicher',
    });
  }

  // ─── SANIERUNG ───────────────────────────────────────────
  if (data.interesse?.includes('sanierung')) {
    const sanierungskosten = 30000;
    const kfwBetrag = Math.round(sanierungskosten * 0.20); // 20% Tilgungszuschuss
    kfw += kfwBetrag;
    details.push({
      name: 'KfW Sanierung (261)',
      betrag: kfwBetrag,
      beschreibung: 'Bis zu 20% Tilgungszuschuss bei Sanierung auf Effizienzhaus-Standard',
    });

    // Steuerbonus §35c
    const steuerbonus = Math.round(sanierungskosten * 0.20);
    steuervorteil += steuerbonus;
    details.push({
      name: 'Steuerbonus §35c',
      betrag: steuerbonus,
      beschreibung: '20% der Sanierungskosten als Steuerbonus über 3 Jahre',
    });
  }

  const gesamt = bafa + kfw + steuervorteil;

  return { bafa, kfw, steuervorteil, gesamt, details };
}

// ─── EINSPARUNGSBERECHNUNG ─────────────────────────────────
export interface EinsparungResult {
  jaehrlicheEinsparung: number;
  co2Einsparung: number; // kg/Jahr
  amortisationszeit: number; // Jahre
  gesamteinsparung25Jahre: number;
  investitionskosten: number;
}

export function calculateEinsparung(data: Partial<LeadData>): EinsparungResult {
  let jaehrlicheEinsparung = 0;
  let co2Einsparung = 0;
  let investitionskosten = 0;

  // Wärmepumpe: Heizkosten 60-70% günstiger als Gas/Öl
  if (data.interesse?.includes('waermepumpe') && data.jahresenergieverbrauch) {
    const heizkostenGas = data.jahresenergieverbrauch * 0.12; // €/kWh Gas
    const heizkostenWP = (data.jahresenergieverbrauch / 3.5) * 0.32; // COP 3.5, Strom 32ct
    jaehrlicheEinsparung += Math.round(heizkostenGas - heizkostenWP);
    co2Einsparung += Math.round(data.jahresenergieverbrauch * 0.2); // kg CO2
    investitionskosten += 18000;
  }

  // PV: Stromkosten senken + Einspeisevergütung
  if (data.interesse?.includes('photovoltaik') && data.dachflaeche) {
    const kWp = Math.min(data.dachflaeche / 7, 15);
    const jahresertrag = kWp * 950; // kWh/Jahr (Deutschland Durchschnitt)
    const eigenverbrauch = jahresertrag * 0.3; // 30% Eigenverbrauch
    const einspeisung = jahresertrag * 0.7;
    const eigenverbrauchsersparnis = eigenverbrauch * 0.32; // 32ct/kWh
    const einspeiseverguetung = einspeisung * 0.082; // 8.2ct/kWh (2025)
    jaehrlicheEinsparung += Math.round(eigenverbrauchsersparnis + einspeiseverguetung);
    co2Einsparung += Math.round(jahresertrag * 0.38); // 380g CO2 pro kWh vermieden
    investitionskosten += Math.round(kWp * 1400);
  }

  // Amortisation
  const foerderung = investitionskosten * 0.3; // ~30% durchschnittliche Förderung
  const nettoinvestition = investitionskosten - foerderung;
  const amortisationszeit = jaehrlicheEinsparung > 0
    ? Math.round(nettoinvestition / jaehrlicheEinsparung)
    : 0;

  const gesamteinsparung25Jahre = jaehrlicheEinsparung * 25;

  return {
    jaehrlicheEinsparung,
    co2Einsparung,
    amortisationszeit,
    gesamteinsparung25Jahre,
    investitionskosten,
  };
}
