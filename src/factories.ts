export type Locale = 'tr' | 'en';
export type LocalizedText = Record<Locale, string>;

export const DEPARTMENTS = ['accounting', 'sales', 'office', 'aluminum-profile', 'workshop', 'field', 'assembly'] as const;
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
  detailUrl?: string;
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
export const FACTORIES: FactoryRecord[] = [
  {
    id: 'deniz-cam',
    detailUrl: '/projects/deniz-cam.html?from=factory-systems',
    companyName: 'Deniz Cam Dekorasyon',
    sector: { tr: 'Cam üretimi ve dekorasyonu', en: 'Glass manufacturing and decoration' },
    location: { tr: 'Kâğıthane, İstanbul', en: 'Kâğıthane, Istanbul' },
    status: 'case-study',
    coveredDepartments: ['accounting', 'sales', 'office', 'aluminum-profile', 'workshop', 'field', 'assembly'],
    summary: {
      tr: 'Deniz Cam’da özel siparişleri atölye talimatlarına bağlayan ERP akışı ve kullanıcı ekranları üzerine çalışıyorum.',
      en: 'I’m designing the ERP workflow and team interfaces that carry Deniz Cam’s custom orders into workshop instructions.'
    },
    whatIDid: {
      overview: {
        tr: 'Sipariş ve üretim süreçlerini dijitalleştiren .NET uygulamaları geliştiriyorum. Ortak API servisi kullanıcı girişini ve veri yedeklemeyi yönetiyor.',
        en: 'I am building .NET applications to digitize ordering and production workflows. A shared API service manages sign-in and data backups.'
      },
      workflowAutomation: [{
        tr: 'Cam türü, ölçü, malzeme ve kenar işlemi seçimlerini imalathane formuna aktarıyorum.',
        en: 'I carry glass type, dimensions, material, and edge-finish selections into the workshop sheet.'
      }],
      processSimplification: [{
        tr: 'Sipariş, parça listesi, 3B önizleme ve üretim talimatlarını aynı akışta topluyorum.',
        en: 'I bring the order, part list, 3D preview, and production instructions into one workflow.'
      }]
    },
    uiUx: {
      overview: {
        tr: 'Satış ekibinin sipariş girdiği, ofisin çizimler üzerinden ürün geliştirdiği, alüminyum profil ekibinin hazırlık bilgilerini paylaştığı ve atölyenin üretim talimatlarını izlediği ekranlar tasarlıyorum.',
        en: 'I design screens for sales to enter orders, the office to develop products from drawings, the aluminum profile team to share preparation details, and the workshop to follow production instructions.'
      },
      screensAndFlows: [{
        tr: 'Cam ürününü yapılandırma, ölçüleri düzenleme ve 3B önizlemede kontrol etme akışı.',
        en: 'A flow for configuring a glass product, editing dimensions, and checking the 3D preview.'
      }, {
        tr: 'Kesim ölçülerini, malzemeyi ve kenar işlemlerini gösteren yazdırılabilir imalathane formu.',
        en: 'A printable workshop sheet showing cut dimensions, material, and edge finishes.'
      }],
      fieldSpeedImprovements: [],
      visuals: [{
        src: '/assets/img/deniz-cam/box-edges.jpg',
        alt: { tr: 'Kenar işlemleri seçilmiş cam kutunun 3B önizlemesi', en: '3D preview of a glass box with selected edge finishes' },
        caption: { tr: 'Ürün seçenekleri ve üretim işlemleri önizlemede birlikte görünür.', en: 'Product options and production operations appear together in the preview.' }
      }]
    },
    costBenefit: {
      costAvoided: {
        amount: null, currency: 'TRY', verification: 'pending',
        note: { tr: 'Finansal ölçüm henüz paylaşılmadı.', en: 'Financial measurements have not been shared.' }
      },
      gain: {
        amount: null, currency: 'TRY', verification: 'pending',
        note: { tr: 'Finansal ölçüm henüz paylaşılmadı.', en: 'Financial measurements have not been shared.' }
      }
    },
    efficiencyMetrics: []
  }
];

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
