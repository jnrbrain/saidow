export type Locale = 'tr' | 'en';
export type LocalizedText = Record<Locale, string>;

export const DEPARTMENTS = ['accounting', 'sales', 'office', 'workshop', 'field', 'assembly'] as const;
export type Department = typeof DEPARTMENTS[number];

export type FactoryStatus = 'pilot' | 'active' | 'case-study';
export type VerificationState = 'verified' | 'estimated' | 'pending';
export type Currency = 'TRY' | 'USD' | 'EUR';

export interface MeasuredAmount {
  amount: number | null;
  currency: Currency;
  verification: VerificationState;
  note: LocalizedText;
}

export interface EfficiencyMetric {
  label: LocalizedText;
  before: number | null;
  after: number | null;
  unit: string;
  changePercent: number | null;
  verification: VerificationState;
  note: LocalizedText;
}

export interface FactoryVisual {
  src: string;
  alt: LocalizedText;
  caption: LocalizedText;
}

export interface FactoryRecord {
  id: string;
  companyName: string;
  sector: LocalizedText;
  location: LocalizedText;
  status: FactoryStatus;
  coveredDepartments: Department[];
  summary: LocalizedText;
  whatIDid: {
    overview: LocalizedText;
    workflowAutomation: LocalizedText[];
    processSimplification: LocalizedText[];
  };
  uiUx: {
    overview: LocalizedText;
    screensAndFlows: LocalizedText[];
    fieldSpeedImprovements: LocalizedText[];
    visuals: FactoryVisual[];
  };
  costBenefit: {
    costAvoided: MeasuredAmount;
    gain: MeasuredAmount;
  };
  efficiencyMetrics: EfficiencyMetric[];
}

// Add factory records here. The commented shape below is an entry template,
// not a published or measured case study.
export const FACTORIES: FactoryRecord[] = [];

/*
const factoryTemplate: FactoryRecord = {
  id: 'company-slug',
  companyName: 'Company name',
  sector: { tr: 'Sektör', en: 'Industry' },
  location: { tr: 'İstanbul, Türkiye', en: 'Istanbul, Türkiye' },
  status: 'pilot', // pilot | active | case-study
  coveredDepartments: ['accounting', 'sales', 'office', 'workshop', 'field', 'assembly'],
  summary: { tr: 'Kısa vaka özeti', en: 'Short case summary' },
  whatIDid: {
    overview: { tr: 'Yapılan çalışmanın özeti', en: 'Summary of the work' },
    workflowAutomation: [{ tr: 'Otomasyon maddesi', en: 'Automation item' }],
    processSimplification: [{ tr: 'Süreç sadeleştirme maddesi', en: 'Process improvement item' }]
  },
  uiUx: {
    overview: { tr: 'Arayüz ve kullanıcı deneyimi özeti', en: 'UI and UX summary' },
    screensAndFlows: [{ tr: 'Ekran veya akış notu', en: 'Screen or workflow note' }],
    fieldSpeedImprovements: [{ tr: 'Klavye veya saha hızı iyileştirmesi', en: 'Keyboard or field-speed improvement' }],
    visuals: [{
      src: '/assets/img/factories/company-slug/mockup-01.jpg',
      alt: { tr: 'Görsel açıklaması', en: 'Visual description' },
      caption: { tr: 'Ekran veya mockup başlığı', en: 'Screen or mockup caption' }
    }]
  },
  costBenefit: {
    costAvoided: { amount: null, currency: 'TRY', verification: 'pending', note: { tr: 'Doğrulama notu', en: 'Verification note' } },
    gain: { amount: null, currency: 'TRY', verification: 'pending', note: { tr: 'Tahmin/ölçüm notu', en: 'Estimate/measurement note' } }
  },
  efficiencyMetrics: [{
    label: { tr: 'Teklif hazırlama süresi', en: 'Quote preparation time' },
    before: null,
    after: null,
    unit: 'min',
    changePercent: null,
    verification: 'pending',
    note: { tr: 'Ölçüm yöntemi ve tarih', en: 'Measurement method and date' }
  }]
};
*/
