import { DEPARTMENTS, FACTORIES } from './factories.js';
import { WHATSAPP_NUMBER } from './site-config.js';
const DEPARTMENT_LABELS = {
    tr: {
        accounting: 'Muhasebe', sales: 'Satış', office: 'Ofis',
        'aluminum-profile': 'Alüminyum Profil Üretim', workshop: 'İmalathane', field: 'Saha', assembly: 'Montaj'
    },
    en: {
        accounting: 'Accounting', sales: 'Sales', office: 'Office',
        'aluminum-profile': 'Aluminum Profile Production', workshop: 'Workshop', field: 'Field', assembly: 'Assembly'
    }
};
const STATUS_LABELS = {
    tr: { pilot: 'Pilot', active: 'Aktif', 'case-study': 'Vaka Çalışması' },
    en: { pilot: 'Pilot', active: 'Active', 'case-study': 'Case Study' }
};
const VERIFICATION_LABELS = {
    tr: { verified: 'Doğrulandı', estimated: 'Tahmini', pending: 'Bekliyor' },
    en: { verified: 'Verified', estimated: 'Estimated', pending: 'Pending' }
};
const COPY = {
    tr: {
        allDepartments: 'Tüm birimler',
        location: 'Lokasyon',
        details: 'Detayları görüntüle',
        viewCase: 'Örneği incele',
        workHeading: 'Süreç ve arayüz',
        impactHeading: 'Sonuçlar',
        costAvoided: 'Kurtarılan maliyet',
        gain: 'Tahmini / ölçülen kazanç',
        metric: 'Metrik',
        before: 'Önce',
        after: 'Sonra',
        change: 'Değişim',
        notEntered: 'Henüz girilmedi',
        factoryContact: 'Bu fabrika çalışması hakkında WhatsApp’tan yazın',
        financialPending: 'Bu bilgi henüz doğrulanmadı.'
    },
    en: {
        allDepartments: 'All departments',
        location: 'Location',
        details: 'View details',
        viewCase: 'View case',
        workHeading: 'Process and interface',
        impactHeading: 'Results',
        costAvoided: 'Cost avoided',
        gain: 'Estimated / measured gain',
        metric: 'Metric',
        before: 'Before',
        after: 'After',
        change: 'Change',
        notEntered: 'Not entered yet',
        factoryContact: 'Ask about this factory work on WhatsApp',
        financialPending: 'This information has not been verified yet.'
    }
};
const departmentRoot = document.getElementById('factory-systems');
const casesBlock = document.getElementById('factory-cases-block');
const factoryList = document.getElementById('factory-list');
const filterWrap = document.getElementById('factory-filter-wrap');
const unitFilter = document.getElementById('factory-unit-filter');
const detailDialog = document.getElementById('factory-detail-dialog');
const detailContent = document.getElementById('factory-dialog-content');
if (departmentRoot && casesBlock && factoryList && filterWrap && unitFilter && detailDialog && detailContent) {
    const factoryListElement = factoryList;
    const casesBlockElement = casesBlock;
    const filterWrapElement = filterWrap;
    const unitFilterElement = unitFilter;
    const detailContentElement = detailContent;
    let locale = document.documentElement.lang === 'en' ? 'en' : 'tr';
    let selectedDepartment = 'all';
    let openFactoryId = null;
    const copy = (key) => COPY[locale][key] ?? key;
    const localize = (value) => value[locale] || value.tr;
    function makeElement(tag, className = '', text = '') {
        const element = document.createElement(tag);
        if (className)
            element.className = className;
        if (text)
            element.textContent = text;
        return element;
    }
    function makeTag(text, className = 'factory-tag') {
        return makeElement('span', className, text);
    }
    function buildWhatsAppUrl(context) {
        const isFactoryContext = context === 'factory-inquiry' || context.startsWith('factory:');
        const factoryName = context.startsWith('factory:')
            ? FACTORIES.find(item => item.id === context.slice('factory:'.length))?.companyName
            : undefined;
        const message = isFactoryContext
            ? locale === 'tr'
                ? factoryName
                    ? `Merhaba, ${factoryName} örneğini inceledim. Kendi fabrikamız için de benzer bir sistem tasarımı hakkında görüşmek isterim. Şirketimizin adı ____, fabrikamız ____ konumunda. Önceliğimiz ____ süreçlerini iyileştirmek. Uygun olduğunuzda görüşebilir miyiz?`
                    : 'Merhaba, fabrika sistem tasarımı çalışmalarınızı inceledim. Kendi fabrikamız için de uygun bir yaklaşım hakkında görüşmek isterim. Şirketimizin adı ____, fabrikamız ____ konumunda. Önceliğimiz ____ süreçlerini iyileştirmek. Uygun olduğunuzda görüşebilir miyiz?'
                : factoryName
                    ? `Hello, I looked at your ${factoryName} case study and would like to discuss a similar system for our factory. Our company is ____, based in ____. We’re looking to improve ____ first. Would you be available to talk?`
                    : 'Hello, I’ve seen your factory systems design work and would like to discuss an approach for our factory. Our company is ____, based in ____. We’re looking to improve ____ first. Would you be available to talk?'
            : locale === 'tr'
                ? 'Merhaba, portfolyonuzu inceledim ve ____ hakkında sizinle görüşmek isterim. Uygun olduğunuzda konuşabilir miyiz?'
                : 'Hello, I’ve been looking through your portfolio and would like to discuss ____. Would you be available to talk?';
        return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    }
    function updateWhatsAppLinks() {
        departmentRoot?.querySelectorAll('[data-whatsapp-context]').forEach(link => {
            const context = link.dataset.whatsappContext;
            if (context)
                link.href = buildWhatsAppUrl(context);
        });
        document.querySelectorAll('#contact [data-whatsapp-context]').forEach(link => {
            const context = link.dataset.whatsappContext;
            if (context)
                link.href = buildWhatsAppUrl(context);
        });
        if (/^\d{12}$/.test(WHATSAPP_NUMBER)) {
            const phone = WHATSAPP_NUMBER;
            const formattedPhone = `+${phone.slice(0, 2)} ${phone.slice(2, 5)} ${phone.slice(5, 8)} ${phone.slice(8, 10)} ${phone.slice(10, 12)}`;
            document.querySelectorAll('[data-whatsapp-number]').forEach(el => {
                el.textContent = formattedPhone;
            });
        }
    }
    function renderFilter() {
        filterWrapElement.hidden = FACTORIES.length < 2;
        if (FACTORIES.length < 2)
            return;
        const options = [];
        const allOption = makeElement('option', '', copy('allDepartments'));
        allOption.value = 'all';
        options.push(allOption);
        DEPARTMENTS.filter(department => FACTORIES.some(factory => factory.coveredDepartments.includes(department)))
            .forEach(department => {
            const option = makeElement('option', '', DEPARTMENT_LABELS[locale][department]);
            option.value = department;
            options.push(option);
        });
        unitFilterElement.replaceChildren(...options);
        unitFilterElement.value = selectedDepartment;
    }
    function renderFactoryCard(factory) {
        const card = factory.detailUrl
            ? makeElement('a', 'factory-card')
            : makeElement('article', 'factory-card');
        if (card instanceof HTMLAnchorElement && factory.detailUrl) {
            card.href = factory.detailUrl;
            card.setAttribute('aria-label', `${copy('viewCase')}: ${factory.companyName}`);
        }
        else {
            card.tabIndex = 0;
            card.setAttribute('role', 'button');
            card.setAttribute('aria-haspopup', 'dialog');
            card.setAttribute('aria-label', `${copy('details')}: ${factory.companyName}`);
            card.dataset.factoryId = factory.id;
        }
        const header = makeElement('div', 'factory-card-header');
        const title = makeElement('h4', 'factory-card-title', factory.companyName);
        const status = makeTag(STATUS_LABELS[locale][factory.status], `factory-status factory-status--${factory.status}`);
        header.append(title, status);
        const sectorLocation = makeElement('p', 'factory-card-meta', `${localize(factory.sector)} · ${localize(factory.location)}`);
        const summary = makeElement('p', 'factory-card-summary', localize(factory.summary));
        const tags = makeElement('div', 'factory-tag-list');
        if (!factory.detailUrl) {
            factory.coveredDepartments.forEach(department => tags.append(makeTag(DEPARTMENT_LABELS[locale][department])));
        }
        const visual = factory.detailUrl ? factory.uiUx.visuals[0] : undefined;
        if (visual) {
            const thumbnail = makeElement('img', 'factory-card-image');
            thumbnail.src = visual.src;
            thumbnail.alt = localize(visual.alt);
            thumbnail.loading = 'lazy';
            card.append(thumbnail);
        }
        const prompt = makeElement('span', 'factory-card-button', copy(factory.detailUrl ? 'viewCase' : 'details'));
        card.append(header, sectorLocation, summary);
        if (!factory.detailUrl)
            card.append(tags);
        card.append(prompt);
        return card;
    }
    function renderFactoryList() {
        factoryListElement.replaceChildren();
        const matches = FACTORIES.filter(factory => selectedDepartment === 'all'
            || factory.coveredDepartments.includes(selectedDepartment));
        matches.forEach(factory => factoryListElement.append(renderFactoryCard(factory)));
    }
    function verificationTag(state) {
        return makeTag(VERIFICATION_LABELS[locale][state], `factory-verification factory-verification--${state}`);
    }
    function formatAmount(amount) {
        if (amount.amount === null)
            return copy('notEntered');
        return new Intl.NumberFormat(locale === 'tr' ? 'tr-TR' : 'en-US', {
            style: 'currency',
            currency: amount.currency,
            maximumFractionDigits: 2
        }).format(amount.amount);
    }
    function renderBenefit(label, amount) {
        const item = makeElement('article', 'factory-benefit-card');
        const header = makeElement('div', 'factory-benefit-header');
        header.append(makeElement('h4', 'factory-detail-subtitle', label), verificationTag(amount.verification));
        item.append(header, makeElement('p', 'factory-benefit-amount', formatAmount(amount)));
        item.append(makeElement('p', 'factory-detail-note', localize(amount.note) || copy('financialPending')));
        return item;
    }
    function formatMetricValue(value, unit) {
        if (value === null)
            return copy('notEntered');
        const formatted = new Intl.NumberFormat(locale === 'tr' ? 'tr-TR' : 'en-US', {
            maximumFractionDigits: 2
        }).format(value);
        return unit ? `${formatted} ${unit}` : formatted;
    }
    function renderMetricRow(metric) {
        const row = makeElement('tr');
        const name = makeElement('th', '', localize(metric.label));
        name.scope = 'row';
        const before = makeElement('td', 'factory-numeric', formatMetricValue(metric.before, metric.unit));
        const after = makeElement('td', 'factory-numeric', formatMetricValue(metric.after, metric.unit));
        const changeText = metric.changePercent === null
            ? copy('notEntered')
            : `${metric.changePercent > 0 ? '+' : ''}${new Intl.NumberFormat(locale === 'tr' ? 'tr-TR' : 'en-US', { maximumFractionDigits: 1 }).format(metric.changePercent)}%`;
        const change = makeElement('td', 'factory-numeric', changeText);
        const verification = makeElement('td');
        verification.append(verificationTag(metric.verification));
        row.append(name, before, after, change, verification);
        return row;
    }
    function renderMetricTable(metrics) {
        if (metrics.length === 0)
            return makeElement('p', 'factory-detail-copy', copy('notEntered'));
        const wrapper = makeElement('div', 'factory-metric-table-wrap');
        const table = makeElement('table', 'factory-metric-table');
        const head = makeElement('thead');
        const headingRow = makeElement('tr');
        [copy('metric'), copy('before'), copy('after'), copy('change'), ''].forEach((label, index) => {
            const cell = makeElement('th', '', label);
            cell.scope = 'col';
            if (index === 4)
                cell.setAttribute('aria-label', locale === 'tr' ? 'Doğrulama' : 'Verification');
            headingRow.append(cell);
        });
        head.append(headingRow);
        const body = makeElement('tbody');
        metrics.forEach(metric => body.append(renderMetricRow(metric)));
        table.append(head, body);
        wrapper.append(table);
        return wrapper;
    }
    function renderVisuals(factory) {
        const gallery = makeElement('div', 'factory-visual-grid');
        if (factory.uiUx.visuals.length === 0)
            return null;
        factory.uiUx.visuals.forEach(visual => {
            const figure = makeElement('figure', 'factory-visual');
            const image = makeElement('img');
            image.src = visual.src;
            image.alt = localize(visual.alt);
            image.loading = 'lazy';
            const caption = makeElement('figcaption', '', localize(visual.caption));
            figure.append(image, caption);
            gallery.append(figure);
        });
        return gallery;
    }
    function renderFactoryDetails(factory) {
        detailContentElement.replaceChildren();
        const heading = makeElement('h2', 'factory-detail-title', factory.companyName);
        heading.id = 'factory-dialog-title';
        const summary = makeElement('p', 'factory-detail-lead', localize(factory.summary));
        const metadata = makeElement('div', 'factory-detail-meta');
        metadata.append(makeTag(localize(factory.sector)), makeTag(`${copy('location')}: ${localize(factory.location)}`), makeTag(STATUS_LABELS[locale][factory.status], `factory-status factory-status--${factory.status}`));
        const departments = makeElement('div', 'factory-tag-list factory-detail-departments');
        factory.coveredDepartments.forEach(department => departments.append(makeTag(DEPARTMENT_LABELS[locale][department])));
        const workSection = makeElement('section', 'factory-detail-section');
        workSection.append(makeElement('h3', 'factory-detail-heading', copy('workHeading')));
        workSection.append(makeElement('p', 'factory-detail-copy', localize(factory.whatIDid.overview)));
        const uxOverview = localize(factory.uiUx.overview);
        if (uxOverview)
            workSection.append(makeElement('p', 'factory-detail-copy', uxOverview));
        const workItems = [
            ...factory.whatIDid.workflowAutomation,
            ...factory.whatIDid.processSimplification,
            ...factory.uiUx.screensAndFlows,
            ...factory.uiUx.fieldSpeedImprovements
        ];
        if (workItems.length > 0) {
            const list = makeElement('ul', 'factory-detail-list');
            workItems.forEach(item => list.append(makeElement('li', '', localize(item))));
            workSection.append(list);
        }
        const visuals = renderVisuals(factory);
        if (visuals)
            workSection.append(visuals);
        const impactSection = makeElement('section', 'factory-detail-section');
        impactSection.append(makeElement('h3', 'factory-detail-heading', copy('impactHeading')));
        const benefits = makeElement('div', 'factory-benefits-grid');
        benefits.append(renderBenefit(copy('costAvoided'), factory.costBenefit.costAvoided), renderBenefit(copy('gain'), factory.costBenefit.gain));
        impactSection.append(benefits, renderMetricTable(factory.efficiencyMetrics));
        const contact = makeElement('a', 'factory-detail-contact', copy('factoryContact'));
        contact.href = 'mailto:m.saiduludag@gmail.com';
        contact.target = '_blank';
        contact.rel = 'noopener noreferrer';
        contact.dataset.whatsappContext = `factory:${factory.id}`;
        detailContentElement.append(heading, summary, metadata, departments, workSection, impactSection, contact);
        updateWhatsAppLinks();
    }
    function render() {
        casesBlockElement.hidden = FACTORIES.length === 0;
        renderFilter();
        renderFactoryList();
        updateWhatsAppLinks();
        if (openFactoryId) {
            const factory = FACTORIES.find(item => item.id === openFactoryId);
            if (factory)
                renderFactoryDetails(factory);
        }
    }
    unitFilterElement.addEventListener('change', () => {
        selectedDepartment = unitFilterElement.value;
        renderFactoryList();
    });
    factoryListElement.addEventListener('click', event => {
        const target = event.target;
        if (!(target instanceof Element))
            return;
        const card = target.closest('[data-factory-id]');
        if (!card || !detailDialog)
            return;
        const factory = FACTORIES.find(item => item.id === card.dataset.factoryId);
        if (!factory)
            return;
        openFactoryId = factory.id;
        renderFactoryDetails(factory);
        detailDialog.showModal();
    });
    factoryListElement.addEventListener('keydown', event => {
        const target = event.target;
        if (!(target instanceof HTMLElement) || !['Enter', ' '].includes(event.key))
            return;
        const card = target.closest('.factory-card[data-factory-id]');
        if (!card)
            return;
        event.preventDefault();
        const factory = FACTORIES.find(item => item.id === card.dataset.factoryId);
        if (!factory)
            return;
        openFactoryId = factory.id;
        renderFactoryDetails(factory);
        detailDialog.showModal();
    });
    detailDialog.querySelector('[data-factory-dialog-close]')?.addEventListener('click', () => detailDialog.close());
    detailDialog.addEventListener('click', event => {
        if (event.target === detailDialog)
            detailDialog.close();
    });
    detailDialog.addEventListener('close', () => { openFactoryId = null; });
    document.addEventListener('site:languagechange', event => {
        const selected = event.detail?.lang;
        locale = selected === 'en' ? 'en' : 'tr';
        render();
    });
    render();
}
