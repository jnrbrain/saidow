import { DEPARTMENTS, FACTORIES, FACTORY_PACKAGES } from './factories.js';
import { WHATSAPP_NUMBER } from './site-config.js';
const DEPARTMENT_LABELS = {
    tr: {
        accounting: 'Muhasebe', sales: 'Satış', office: 'Ofis',
        workshop: 'İmalathane', field: 'Saha', assembly: 'Montaj'
    },
    en: {
        accounting: 'Accounting', sales: 'Sales', office: 'Office',
        workshop: 'Workshop', field: 'Field', assembly: 'Assembly'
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
        noMatchingFactories: 'Bu birimde henüz yayınlanmış fabrika çalışması yok.',
        location: 'Lokasyon',
        departments: 'Kapsanan birimler',
        details: 'Detayları görüntüle',
        workHeading: 'Neler yaptım',
        workflowHeading: 'İş akışı ve otomasyon',
        simplificationHeading: 'Süreç sadeleştirme',
        uxHeading: 'Arayüz & UX',
        screensHeading: 'Ekranlar ve akışlar',
        fieldHeading: 'Klavye ve saha hızı',
        visualsHeading: 'Arayüz örnekleri',
        visualsEmpty: 'Bu vaka için arayüz veya mockup görseli henüz eklenmedi.',
        financialHeading: 'Maliyet & kazanç',
        costAvoided: 'Kurtarılan maliyet',
        gain: 'Tahmini / ölçülen kazanç',
        metricsHeading: 'Verimlilik metrikleri',
        metric: 'Metrik',
        before: 'Önce',
        after: 'Sonra',
        change: 'Değişim',
        note: 'Doğrulama notu',
        notEntered: 'Henüz girilmedi',
        packageContact: 'Bu paket için WhatsApp’tan yazın',
        packageInclusions: 'Paket kapsamı',
        factoryContact: 'Bu fabrika çalışması hakkında WhatsApp’tan yazın',
        detailsTitle: 'Fabrika çalışma detayı',
        financialPending: 'Bu bilgi henüz doğrulanmadı.'
    },
    en: {
        allDepartments: 'All departments',
        noMatchingFactories: 'No published factory work is listed for this department yet.',
        location: 'Location',
        departments: 'Covered departments',
        details: 'View details',
        workHeading: 'What I did',
        workflowHeading: 'Workflow and automation',
        simplificationHeading: 'Process simplification',
        uxHeading: 'Interface & UX',
        screensHeading: 'Screens and workflows',
        fieldHeading: 'Keyboard and field speed',
        visualsHeading: 'Interface examples',
        visualsEmpty: 'No interface or mockup visuals have been added for this case yet.',
        financialHeading: 'Cost & benefit',
        costAvoided: 'Cost avoided',
        gain: 'Estimated / measured gain',
        metricsHeading: 'Efficiency metrics',
        metric: 'Metric',
        before: 'Before',
        after: 'After',
        change: 'Change',
        note: 'Verification note',
        notEntered: 'Not entered yet',
        packageContact: 'Ask about this package on WhatsApp',
        packageInclusions: 'Package scope',
        factoryContact: 'Ask about this factory work on WhatsApp',
        detailsTitle: 'Factory project details',
        financialPending: 'This information has not been verified yet.'
    }
};
const departmentRoot = document.getElementById('factory-systems');
const factoryList = document.getElementById('factory-list');
const packageGrid = document.getElementById('factory-packages');
const filterWrap = document.getElementById('factory-filter-wrap');
const unitFilter = document.getElementById('factory-unit-filter');
const detailDialog = document.getElementById('factory-detail-dialog');
const detailContent = document.getElementById('factory-dialog-content');
if (departmentRoot && factoryList && packageGrid && filterWrap && unitFilter && detailDialog && detailContent) {
    const factoryListElement = factoryList;
    const packageGridElement = packageGrid;
    const filterWrapElement = filterWrap;
    const unitFilterElement = unitFilter;
    const detailContentElement = detailContent;
    let locale = document.documentElement.lang === 'en' ? 'en' : 'tr';
    let selectedDepartment = 'all';
    let openDetail = null;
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
        const subject = context === 'factory-inquiry'
            ? (locale === 'tr' ? 'fabrika sistem tasarımı' : 'factory systems design')
            : context.startsWith('package:')
                ? FACTORY_PACKAGES.find(item => item.id === context.slice('package:'.length))?.title[locale]
                : context.startsWith('factory:')
                    ? FACTORIES.find(item => item.id === context.slice('factory:'.length))?.companyName
                    : (locale === 'tr' ? 'portfolyo ve iş birliği' : 'portfolio and collaboration');
        const message = locale === 'tr'
            ? `Merhaba, ${subject} hakkında görüşmek istiyorum. Fabrika ölçeği: ____. Optimize edilecek birimler: ____.`
            : `Hello, I’d like to discuss ${subject}. Factory size: ____. Teams to optimize: ____.`;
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
        filterWrapElement.hidden = FACTORIES.length === 0;
        if (FACTORIES.length === 0)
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
        const card = makeElement('article', 'factory-card');
        card.tabIndex = 0;
        card.setAttribute('role', 'button');
        card.setAttribute('aria-haspopup', 'dialog');
        card.setAttribute('aria-label', `${copy('details')}: ${factory.companyName}`);
        card.dataset.factoryId = factory.id;
        const header = makeElement('div', 'factory-card-header');
        const title = makeElement('h4', 'factory-card-title', factory.companyName);
        const status = makeTag(STATUS_LABELS[locale][factory.status], `factory-status factory-status--${factory.status}`);
        header.append(title, status);
        const sectorLocation = makeElement('p', 'factory-card-meta', `${localize(factory.sector)} · ${localize(factory.location)}`);
        const summary = makeElement('p', 'factory-card-summary', localize(factory.summary));
        const tags = makeElement('div', 'factory-tag-list');
        factory.coveredDepartments.forEach(department => tags.append(makeTag(DEPARTMENT_LABELS[locale][department])));
        const prompt = makeElement('span', 'factory-card-button', copy('details'));
        card.append(header, sectorLocation, summary, tags, prompt);
        return card;
    }
    function renderFactoryList() {
        factoryListElement.replaceChildren();
        const matches = FACTORIES.filter(factory => selectedDepartment === 'all'
            || factory.coveredDepartments.includes(selectedDepartment));
        if (matches.length === 0) {
            const empty = makeElement('p', 'factory-empty-state', FACTORIES.length === 0
                ? (locale === 'tr'
                    ? 'Yeni fabrika çalışmaları eklendikçe burada paylaşılacak. İhtiyacınızı birlikte netleştirebiliriz.'
                    : 'New factory projects will appear here as they are added. Let’s map out what your team needs.')
                : copy('noMatchingFactories'));
            factoryListElement.append(empty);
            return;
        }
        matches.forEach(factory => factoryListElement.append(renderFactoryCard(factory)));
    }
    function renderPackageCard(factoryPackage) {
        const card = makeElement('article', 'factory-package-card');
        card.tabIndex = 0;
        card.setAttribute('role', 'button');
        card.setAttribute('aria-haspopup', 'dialog');
        card.setAttribute('aria-label', `${copy('details')}: ${localize(factoryPackage.title)}`);
        card.dataset.factoryPackageId = factoryPackage.id;
        const title = makeElement('h4', 'factory-package-title', localize(factoryPackage.title));
        const summary = makeElement('p', 'factory-package-summary', localize(factoryPackage.summary));
        const tags = makeElement('div', 'factory-tag-list');
        factoryPackage.departments.forEach(department => tags.append(makeTag(DEPARTMENT_LABELS[locale][department])));
        const prompt = makeElement('span', 'factory-card-button', copy('details'));
        card.append(title, summary, tags, prompt);
        return card;
    }
    function renderPackages() {
        packageGridElement.replaceChildren(...FACTORY_PACKAGES.map(renderPackageCard));
    }
    function addListSection(parent, title, items) {
        const section = makeElement('div', 'factory-detail-subsection');
        section.append(makeElement('h4', 'factory-detail-subtitle', title));
        if (items.length === 0) {
            section.append(makeElement('p', 'factory-detail-copy', copy('notEntered')));
        }
        else {
            const list = makeElement('ul', 'factory-detail-list');
            items.forEach(item => list.append(makeElement('li', '', localize(item))));
            section.append(list);
        }
        parent.append(section);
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
        if (factory.uiUx.visuals.length === 0) {
            gallery.append(makeElement('p', 'factory-visual-placeholder', copy('visualsEmpty')));
            return gallery;
        }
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
        addListSection(workSection, copy('workflowHeading'), factory.whatIDid.workflowAutomation);
        addListSection(workSection, copy('simplificationHeading'), factory.whatIDid.processSimplification);
        const uxSection = makeElement('section', 'factory-detail-section');
        uxSection.append(makeElement('h3', 'factory-detail-heading', copy('uxHeading')));
        uxSection.append(makeElement('p', 'factory-detail-copy', localize(factory.uiUx.overview)));
        addListSection(uxSection, copy('screensHeading'), factory.uiUx.screensAndFlows);
        addListSection(uxSection, copy('fieldHeading'), factory.uiUx.fieldSpeedImprovements);
        const visualSubsection = makeElement('div', 'factory-detail-subsection');
        visualSubsection.append(makeElement('h4', 'factory-detail-subtitle', copy('visualsHeading')));
        visualSubsection.append(renderVisuals(factory));
        uxSection.append(visualSubsection);
        const benefitsSection = makeElement('section', 'factory-detail-section');
        benefitsSection.append(makeElement('h3', 'factory-detail-heading', copy('financialHeading')));
        const benefits = makeElement('div', 'factory-benefits-grid');
        benefits.append(renderBenefit(copy('costAvoided'), factory.costBenefit.costAvoided), renderBenefit(copy('gain'), factory.costBenefit.gain));
        benefitsSection.append(benefits);
        const metricsSection = makeElement('section', 'factory-detail-section');
        metricsSection.append(makeElement('h3', 'factory-detail-heading', copy('metricsHeading')));
        metricsSection.append(renderMetricTable(factory.efficiencyMetrics));
        const contact = makeElement('a', 'factory-detail-contact', copy('factoryContact'));
        contact.href = 'mailto:m.saiduludag@gmail.com';
        contact.target = '_blank';
        contact.rel = 'noopener noreferrer';
        contact.dataset.whatsappContext = `factory:${factory.id}`;
        detailContentElement.append(heading, summary, metadata, departments, workSection, uxSection, benefitsSection, metricsSection, contact);
        updateWhatsAppLinks();
    }
    function renderPackageDetails(factoryPackage) {
        detailContentElement.replaceChildren();
        const heading = makeElement('h2', 'factory-detail-title', localize(factoryPackage.title));
        heading.id = 'factory-dialog-title';
        const summary = makeElement('p', 'factory-detail-lead', localize(factoryPackage.summary));
        const departments = makeElement('div', 'factory-tag-list factory-detail-departments');
        factoryPackage.departments.forEach(department => departments.append(makeTag(DEPARTMENT_LABELS[locale][department])));
        const scope = makeElement('section', 'factory-detail-section');
        scope.append(makeElement('h3', 'factory-detail-heading', copy('packageInclusions')));
        const list = makeElement('ul', 'factory-detail-list');
        factoryPackage.inclusions.forEach(item => list.append(makeElement('li', '', localize(item))));
        scope.append(list);
        const contact = makeElement('a', 'factory-detail-contact', copy('packageContact'));
        contact.href = 'mailto:m.saiduludag@gmail.com';
        contact.target = '_blank';
        contact.rel = 'noopener noreferrer';
        contact.dataset.whatsappContext = `package:${factoryPackage.id}`;
        detailContentElement.append(heading, summary, departments, scope, contact);
        updateWhatsAppLinks();
    }
    function render() {
        renderFilter();
        renderFactoryList();
        renderPackages();
        updateWhatsAppLinks();
        if (openDetail) {
            if (openDetail.kind === 'factory') {
                const factory = FACTORIES.find(item => item.id === openDetail?.id);
                if (factory)
                    renderFactoryDetails(factory);
            }
            else {
                const factoryPackage = FACTORY_PACKAGES.find(item => item.id === openDetail?.id);
                if (factoryPackage)
                    renderPackageDetails(factoryPackage);
            }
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
        openDetail = { kind: 'factory', id: factory.id };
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
        openDetail = { kind: 'factory', id: factory.id };
        renderFactoryDetails(factory);
        detailDialog.showModal();
    });
    packageGridElement.addEventListener('click', event => {
        const target = event.target;
        if (!(target instanceof Element))
            return;
        const card = target.closest('[data-factory-package-id]');
        if (!card || !detailDialog)
            return;
        const factoryPackage = FACTORY_PACKAGES.find(item => item.id === card.dataset.factoryPackageId);
        if (!factoryPackage)
            return;
        openDetail = { kind: 'package', id: factoryPackage.id };
        renderPackageDetails(factoryPackage);
        detailDialog.showModal();
    });
    packageGridElement.addEventListener('keydown', event => {
        const target = event.target;
        if (!(target instanceof HTMLElement) || !['Enter', ' '].includes(event.key))
            return;
        const card = target.closest('.factory-package-card[data-factory-package-id]');
        if (!card)
            return;
        event.preventDefault();
        const factoryPackage = FACTORY_PACKAGES.find(item => item.id === card.dataset.factoryPackageId);
        if (!factoryPackage || !detailDialog)
            return;
        openDetail = { kind: 'package', id: factoryPackage.id };
        renderPackageDetails(factoryPackage);
        detailDialog.showModal();
    });
    detailDialog.querySelector('[data-factory-dialog-close]')?.addEventListener('click', () => detailDialog.close());
    detailDialog.addEventListener('click', event => {
        if (event.target === detailDialog)
            detailDialog.close();
    });
    detailDialog.addEventListener('close', () => { openDetail = null; });
    document.addEventListener('site:languagechange', event => {
        const selected = event.detail?.lang;
        locale = selected === 'en' ? 'en' : 'tr';
        render();
    });
    render();
}
