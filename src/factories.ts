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

export interface FactoryPackage {
  id: 'office-sales' | 'workshop-planning' | 'integrated-field-assembly';
  title: LocalizedText;
  summary: LocalizedText;
  departments: Department[];
  inclusions: LocalizedText[];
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

export const FACTORY_PACKAGES: FactoryPackage[] = [
  {
    id: 'office-sales',
    title: { tr: 'Ofis & Satış', en: 'Office & Sales' },
    summary: {
      tr: 'Teklif, sipariş, müşteri takibi ve ofis iş akışlarını tek bir arayüzde birleştirin.',
      en: 'Bring quoting, orders, customer follow-up, and office workflows into one interface.'
    },
    departments: ['accounting', 'sales', 'office'],
    inclusions: [
      { tr: 'Teklif ve sipariş akışı', en: 'Quote and order workflow' },
      { tr: 'Ekipler arası ortak kayıt', en: 'Shared records across teams' },
      { tr: 'İş ihtiyacına göre UI/UX', en: 'UI/UX shaped around the work' }
    ]
  },
  {
    id: 'workshop-planning',
    title: { tr: 'İmalathane & Planlama', en: 'Workshop & Planning' },
    summary: {
      tr: 'İş emirlerini, üretim bilgisini ve kapasite planını atölyenin kullanacağı akışa taşıyın.',
      en: 'Connect work orders, production details, and capacity planning to the workshop workflow.'
    },
    departments: ['office', 'workshop'],
    inclusions: [
      { tr: 'İmalathane formları ve talimatlar', en: 'Workshop forms and instructions' },
      { tr: 'Üretim durumu görünürlüğü', en: 'Production status visibility' },
      { tr: 'Makine ve süreç verisine hazır yapı', en: 'A structure ready for machine and process data' }
    ]
  },
  {
    id: 'integrated-field-assembly',
    title: { tr: 'Tam Entegre Saha & Montaj', en: 'Integrated Field & Assembly' },
    summary: {
      tr: 'Saha ölçülerini, montaj planını ve tamamlanma bilgisini ofis ve imalathaneye bağlayın.',
      en: 'Connect field measurements, assembly plans, and completion updates with the office and workshop.'
    },
    departments: ['office', 'workshop', 'field', 'assembly'],
    inclusions: [
      { tr: 'Saha verisi ve iş takibi', en: 'Field data and job tracking' },
      { tr: 'Montaj adımları ve durum güncellemeleri', en: 'Assembly steps and status updates' },
      { tr: 'Uçtan uca iş akışı tasarımı', en: 'End-to-end workflow design' }
    ]
  }
];
