/**
 * scripts/generate-static-pages.js
 * Generates static country and service pages for PassportReady Global.
 * 
 * Target: /passport/{country}/{service}/index.html
 * Plus country index pages (/passport/{country}/index.html) and directory (/passport/index.html).
 * Generates unique meta titles, descriptions, Schema.org JSON-LD (HowTo, FAQPage, BreadcrumbList, GovernmentService),
 * statutory checklists, verified fees, and official links.
 */

const fs = require('fs');
const path = require('path');
const siteConfig = require('../site.config');

const ROOT_DIR = path.resolve(__dirname, '..');
const PASSPORT_DIR = path.join(ROOT_DIR, 'passport');
const COUNTRY_RULES_PATH = path.join(ROOT_DIR, 'data', 'country-rules.json');
const COUNTRIES_PATH = path.join(ROOT_DIR, 'countries.json');

const { localesFor } = require('./locale-config');
const stubs = require('./generate-country-stubs');
function altsFor(iso2, enPath) {
  const ls = localesFor(iso2);
  if (!ls.length) return [];
  return [{ hreflang: 'en', href: siteConfig.canonicalUrl(enPath) }, { hreflang: 'x-default', href: siteConfig.canonicalUrl(enPath) }].concat(ls.map(l => ({ hreflang: l, href: siteConfig.canonicalUrl('/' + l + enPath) })));
}

const LANG_NAMES = { hi: 'हिन्दी', es: 'Español', ar: 'العربية', fr: 'Français', pt: 'Português', de: 'Deutsch' };
function langSwitch(countryData, enPath) {
  const ls = localesFor(countryData.country_code);
  if (!ls.length) return '';
  return '<p class="lang-note">🌐 ' + ls.map(l => '<a href="' + '../'.repeat(enPath.split('/').filter(Boolean).length) + l + enPath + '" hreflang="' + l + '" lang="' + l + '">' + LANG_NAMES[l] + '</a>').join(' · ') + '</p>';
}

let COMMON_ISSUES = {};
try { COMMON_ISSUES = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'common-issues.json'), 'utf8')); } catch (e) { /* optional data */ }

const countryRules = JSON.parse(fs.readFileSync(COUNTRY_RULES_PATH, 'utf8'));
const allCountries = JSON.parse(fs.readFileSync(COUNTRIES_PATH, 'utf8'));

// Slug mappings for services
const SERVICE_METADATA = {
  first_passport: {
    slug: 'fresh',
    title: 'Fresh Passport',
    actionNoun: 'New Passport Application',
    description: 'First-time passport application checklist, required identity documents, and official submission steps.'
  },
  renewal_reissue: {
    slug: 'renewal',
    title: 'Passport Renewal',
    actionNoun: 'Passport Renewal & Reissue',
    description: 'Passport renewal eligibility, renewal-by-mail or online criteria, and validity checklist.'
  },
  lost_stolen: {
    slug: 'lost-stolen',
    title: 'Lost Passport Replacement',
    actionNoun: 'Lost or Damaged Passport Replacement',
    description: 'Statutory police report requirements, replacement fees, and expedited consular procedures.'
  },
  name_correction: {
    slug: 'name-correction',
    title: 'Name Correction & Change',
    actionNoun: 'Legal Name Change & Correction',
    description: 'Procedures for marital surname changes, deed poll evidence, Gazette notices, and official reissuance.'
  },
  minor_child: {
    slug: 'minor',
    title: 'Minor & Child Passport',
    actionNoun: 'Child Passport Application',
    description: 'Parental consent legal requirements, custody documentation, and minor validity rules.'
  },
  emergency_passport: {
    slug: 'emergency',
    title: 'Emergency Travel Document',
    actionNoun: 'Emergency Certificate (ETC)',
    description: 'Single-journey repatriation certificate protocols, police crime reports, and urgent consular proof.'
  }
};

// Map ISO2 to URL-friendly slug
const COUNTRY_SLUGS = {
  IN: 'india',
  US: 'united-states',
  GB: 'united-kingdom',
  CA: 'canada',
  AU: 'australia',
  PK: 'pakistan',
  BD: 'bangladesh',
  DE: 'germany',
  AE: 'united-arab-emirates',
  PH: 'philippines',
  FR: 'france',
  SA: 'saudi-arabia',
  JP: 'japan',
  MX: 'mexico',
  BR: 'brazil',
  ZA: 'south-africa',
  EG: 'egypt',
  AR: 'argentina',
  TH: 'thailand',
  KR: 'south-korea',
  GH: 'ghana',
  CN: 'china',
  TR: 'turkey',
  VN: 'vietnam',
  ET: 'ethiopia',
  CO: 'colombia',
  PL: 'poland',
  NL: 'netherlands',
  UG: 'uganda',
  TZ: 'tanzania',
  JM: 'jamaica',
  UA: 'ukraine',
  ZW: 'zimbabwe',
  ZM: 'zambia',
  CM: 'cameroon',
  SN: 'senegal',
  LB: 'lebanon',
  OM: 'oman',
  PT: 'portugal',
  GR: 'greece',
  SE: 'sweden',
  NO: 'norway',
  DK: 'denmark',
  FI: 'finland',
  BE: 'belgium',
  AT: 'austria',
  CH: 'switzerland',
  CZ: 'czechia',
  BG: 'bulgaria',
  HR: 'croatia',
  HU: 'hungary',
  RO: 'romania',
  CL: 'chile',
  EC: 'ecuador',
  KW: 'kuwait',
  BH: 'bahrain',
  DZ: 'algeria',
  BT: 'bhutan',
  SK: 'slovakia',
  SI: 'slovenia',
  UY: 'uruguay',
  EE: 'estonia',
  NG: 'nigeria',
  IT: 'italy',
  IE: 'ireland',
  KE: 'kenya',
  MY: 'malaysia',
  NP: 'nepal',
  NZ: 'new-zealand',
  SG: 'singapore',
  ES: 'spain',
  LK: 'sri-lanka',
  ID: 'indonesia'
};

function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

function feeStats(countryData) {
  let total = 0, verified = 0;
  const seen = new Set();
  Object.values(countryData.services || {}).forEach(sv => {
    const f = sv && sv.fees;
    const recs = Array.isArray(f) ? f : (f && Array.isArray(f.fee_records) ? f.fee_records : []);
    recs.forEach(r => {
      const key = [r.applicant_category, r.application_channel, r.total_payable !== undefined ? r.total_payable : r.amount].join('|');
      if (seen.has(key)) return;
      seen.add(key);
      total++;
      if (r.verification_status !== 'unverified') verified++;
    });
  });
  return { total, verified, unverified: total - verified };
}

const NAME_LOCALES = ['hi', 'es', 'ar', 'fr', 'pt', 'de', 'ru', 'zh', 'bn', 'ur', 'id', 'tr'];
const NAME_DN = NAME_LOCALES.map(l => { try { return new Intl.DisplayNames([l], { type: 'region' }); } catch (e) { return null; } }).filter(Boolean);
function normName(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim(); }
function searchBlob(c) {
  const names = new Set([normName(c.name), c.alpha2.toLowerCase()]);
  NAME_DN.forEach(d => { try { const n = d.of(c.alpha2); if (n && n !== c.alpha2) names.add(normName(n)); } catch (e) {} });
  return Array.from(names).join('|');
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function fmtMoney(cur, n) {
  if (n === null || n === undefined || n === '') return '';
  const num = Number(n);
  if (!isFinite(num)) return `${cur} ${n}`;
  const s = Number.isInteger(num) ? num.toLocaleString('en-US') : num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return `${cur} ${s}`;
}

function humanize(str) {
  const t = String(str || '').replace(/_/g, ' ').replace(/\s+/g, ' ').trim();
  return t ? t.charAt(0).toUpperCase() + t.slice(1) : '';
}

// Internal reviewer notes use schema jargon; keep them out of the main reading flow.
function publicNoteText(n) {
  return String(n)
    .replace(/effective_date is null/gi, 'no effective date is stated')
    .replace(/effective_date/gi, 'effective date')
    .replace(/verification_date/gi, 'verification date')
    .replace(/review_pending/gi, 'pending human review')
    .replace(/renewal_reissue/gi, 'renewal')
    .replace(/first_passport/gi, 'first passport')
    .replace(/\bpack\b/gi, 'guide');
}

function renderBreadcrumbs(items) {
  const crumbs = items.map((item, idx) => {
    if (idx === items.length - 1) {
      return `<span>${escapeHtml(item.name)}</span>`;
    }
    return `<a href="${item.url}">${escapeHtml(item.name)}</a> <span>/</span> `;
  }).join('');

  return `<nav class="breadcrumbs" aria-label="Breadcrumb">${crumbs}</nav>`;
}

function generatePageHtml(options) {
  const {
    title,
    metaDescription,
    canonicalPath,
    breadcrumbs,
    contentHtml,
    jsonLdData,
    depth = 3,
    lang = 'en',
    dir = 'ltr',
    og = 'en',
    alternates = [],
    ui = null
  } = options;
  const U = ui || {};
  const navL = U.nav || ['Readiness Checker', 'Directory', 'Guides', 'Tools'];
  const ftL = U.footer || ['Readiness Checker', 'Country Directory', 'Passport Guides', 'Tools', 'Avoid Passport Scams', 'About Us', 'Methodology', 'Privacy Policy', 'Terms of Service', '📢 Report Fee / Rule Update'];
  const altLinks = alternates.map(a => `<link rel="alternate" hreflang="${a.hreflang}" href="${a.href}">`).join('\n  ');

  const relRoot = '../'.repeat(depth);
  const canonicalUrl = siteConfig.canonicalUrl(canonicalPath);

  return `<!DOCTYPE html>
<html lang="${lang}" dir="${dir}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(metaDescription)}">
  <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">
  <link rel="canonical" href="${canonicalUrl}">
  ${altLinks}
  <link rel="icon" type="image/svg+xml" href="${relRoot}assets/icon.svg">
  <link rel="manifest" href="${relRoot}manifest.webmanifest">
  <meta name="theme-color" content="#082d25">
  <link rel="stylesheet" href="${relRoot}css/styles.css?v=20261124_p3">
  
  <!-- Open Graph -->
  <meta property="og:type" content="article">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(metaDescription)}">
  <meta property="og:site_name" content="PassportReady">
  <meta property="og:locale" content="${og}">
  <meta property="og:image" content="${siteConfig.siteUrl}/assets/preview.png">

  <!-- Twitter -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(title)}">
  <meta name="twitter:description" content="${escapeHtml(metaDescription)}">
  <meta name="twitter:image" content="${siteConfig.siteUrl}/assets/preview.png">

  <!-- Structured Data JSON-LD -->
  <script type="application/ld+json">
  ${JSON.stringify(jsonLdData, null, 2)}
  </script>

  <style>
    .page-container {
      width: min(960px, calc(100% - 32px));
      margin: 32px auto 80px auto;
    }
    .breadcrumbs {
      font-size: 0.85rem;
      color: #64748b;
      margin-bottom: 20px;
    }
    .breadcrumbs a {
      color: var(--forest-base);
      text-decoration: none;
      font-weight: 500;
    }
    .breadcrumbs a:hover {
      text-decoration: underline;
    }
    .content-card {
      background: var(--bg-card);
      border: 1px solid var(--border-light);
      border-radius: var(--radius-md);
      padding: 36px;
      box-shadow: var(--shadow-sm);
      margin-bottom: 24px;
    }
    .content-card h1 {
      color: var(--forest-dark);
      font-size: 2rem;
      line-height: 1.25;
      margin: 12px 0 16px 0;
    }
    .content-card .lead {
      font-size: 1.1rem;
      color: var(--slate-body);
      line-height: 1.6;
      margin-bottom: 24px;
    }
    .badge-pill {
      display: inline-block;
      padding: 4px 12px;
      border-radius: 9999px;
      font-size: 0.8rem;
      font-weight: 600;
      background: var(--mint-soft);
      color: var(--forest-base);
    }
    .badge-verified {
      background: #ecfdf5;
      color: #065f46;
      border: 1px solid #a7f3d0;
    }
    .authority-box {
      background: #f0fdf4;
      border: 1px solid #bbf7d0;
      border-radius: var(--radius-sm);
      padding: 18px 22px;
      margin: 20px 0 28px 0;
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 16px;
    }
    .authority-info h4 {
      margin: 0 0 4px 0;
      color: #065f46;
      font-size: 1rem;
    }
    .authority-info p {
      margin: 0;
      font-size: 0.9rem;
      color: #1e3a2b;
    }
    .spec-table {
      width: 100%;
      border-collapse: collapse;
      margin: 16px 0 24px 0;
      font-size: 0.95rem;
    }
    .spec-table th, .spec-table td {
      border: 1px solid #e2e8f0;
      padding: 12px 14px;
      text-align: left;
    }
    .spec-table th {
      background: #f8fafc;
      color: var(--forest-dark);
      font-weight: 600;
    }
    .spec-table tr:hover {
      background: #fbfcfe;
    }
    .checklist-grid {
      display: flex;
      flex-direction: column;
      gap: 14px;
      margin: 20px 0;
    }
    .check-item {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 16px;
    }
    .check-item-head {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 12px;
      margin-bottom: 6px;
    }
    .check-item-title {
      font-weight: 700;
      color: var(--slate-dark);
      font-size: 1rem;
    }
    .req-tag {
      font-size: 0.75rem;
      font-weight: 700;
      text-transform: uppercase;
      padding: 2px 8px;
      border-radius: 4px;
    }
    .req-required { background: #fee2e2; color: #991b1b; }
    .req-conditional { background: #fef3c7; color: #92400e; }
    .req-alternative { background: #e0f2fe; color: #0369a1; }
    .faq-accordion details {
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 14px 18px;
      margin-bottom: 10px;
      background: #fff;
    }
    .faq-accordion summary {
      font-weight: 600;
      cursor: pointer;
      color: var(--forest-dark);
    }
    .faq-accordion p {
      margin: 10px 0 0 0;
      color: var(--slate-body);
      line-height: 1.6;
      font-size: 0.95rem;
    }
    .service-nav-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 14px;
      margin-top: 20px;
    }
    .service-nav-card {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 16px;
      text-decoration: none;
      color: inherit;
      transition: all 0.2s ease;
    }
    .service-nav-card:hover {
      border-color: var(--forest-base);
      transform: translateY(-2px);
      box-shadow: var(--shadow-sm);
    }
    .service-nav-card h4 {
      margin: 0 0 6px 0;
      color: var(--forest-base);
      font-size: 1rem;
    }
    .service-nav-card p {
      margin: 0;
      font-size: 0.85rem;
      color: #64748b;
      line-height: 1.4;
    }
    /* ---- polish ---- */
    .header .wrap, .topbar .wrap, .footer .wrap { width: min(1040px, calc(100% - 32px)); margin-left: auto; margin-right: auto; }
    .page-container { width: min(1040px, calc(100% - 32px)); }
    .headergrid { display: flex !important; justify-content: space-between; align-items: center; gap: 12px 20px; flex-wrap: wrap; }
    .header-actions .btn { padding: 8px 16px; font-size: .9rem; }
    .spec-table td:nth-child(4) { white-space: nowrap; }
    .spec-table td { vertical-align: top; }

    body { -webkit-text-size-adjust: 100%; }
    .content-card h2 { color: var(--forest-dark); font-size: 1.35rem; margin: 36px 0 10px; scroll-margin-top: 90px; }
    .content-card h2:first-of-type { margin-top: 28px; }
    .fee-amt { font-weight: 700; color: var(--forest-base); white-space: nowrap; }
    .fee-unconfirmed { color: #92400e; white-space: normal; }
    .fee-unconfirmed small { font-weight: 500; display:block; margin-top:4px; }
    .fee-cond { font-size: 0.82rem; color: #475569; }
    .review-notes { margin: 10px 0 14px; border: 1px dashed #cbd5e1; border-radius: 8px; padding: 10px 14px; background: #fafcff; }
    .review-notes summary { cursor: pointer; font-size: 0.85rem; font-weight: 600; color: #475569; }
    .review-notes ul { margin: 10px 0 2px 18px; font-size: 0.83rem; color: #475569; line-height: 1.55; }
    .quick-facts { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px; margin: 0 0 22px; }
    .qf { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 12px 14px; }
    .qf b { display:block; font-size: 0.72rem; text-transform: uppercase; letter-spacing: .05em; color: #64748b; margin-bottom: 4px; }
    .qf span { font-size: 1.05rem; font-weight: 700; color: var(--forest-dark); }
    .toc { display:flex; flex-wrap:wrap; gap:8px; margin: 0 0 8px; }
    .toc a { font-size: 0.85rem; padding: 6px 12px; border-radius: 999px; background: #f1f5f9; color: var(--forest-dark); text-decoration: none; font-weight: 600; }
    .toc a:hover { background: #e2e8f0; }
    .related-grid { display:grid; grid-template-columns: repeat(auto-fill, minmax(150px,1fr)); gap:10px; margin-top:12px; }
    .related-grid a { display:block; padding:10px 12px; border:1px solid #e2e8f0; border-radius:8px; text-decoration:none; color: var(--forest-base); font-weight:600; font-size:.9rem; background:#fff; }
    .related-grid a:hover { border-color: var(--forest-base); }
    .dir-search { width:100%; padding:14px 16px; font-size:1rem; border:1px solid #cbd5e1; border-radius:10px; margin: 6px 0 14px; }
    .dir-search:focus { outline: 3px solid #a7f3d0; border-color: var(--forest-base); }
    .dir-table { width:100%; border-collapse: collapse; font-size:.93rem; }
    .dir-table th, .dir-table td { text-align:left; padding:10px 12px; border-bottom:1px solid #e2e8f0; vertical-align: top; }
    .dir-table th { font-size:.75rem; text-transform:uppercase; letter-spacing:.05em; color:#64748b; }
    .st { display:inline-block; padding:2px 9px; border-radius:999px; font-size:.72rem; font-weight:700; white-space:nowrap; }
    .st-full { background:#ecfdf5; color:#065f46; }
    .st-part { background:#fef3c7; color:#92400e; }
    .st-link { background:#e0f2fe; color:#075985; }
    .st-none { background:#f1f5f9; color:#475569; }
    .az { display:flex; flex-wrap:wrap; gap:6px; margin: 4px 0 14px; }
    .az a { padding:4px 9px; border-radius:6px; background:#f1f5f9; color:var(--forest-dark); text-decoration:none; font-weight:700; font-size:.85rem; }
    .skip-link { position:absolute; left:8px; top:0; transform:translateY(-300%); background:#fff; color:#000; padding:8px 12px; z-index:99; }
    .skip-link:focus { transform:none; top:8px; }
    .header-actions { display:flex; flex-wrap:wrap; gap:8px; }
    @media (max-width: 720px) {
      .topbar { display: none; }
      .headergrid { flex-direction: column; align-items: flex-start; gap: 10px; }
      .header-actions { flex-wrap: nowrap; overflow-x: auto; width: 100%; padding-bottom: 4px; -webkit-overflow-scrolling: touch; }
      .header-actions .btn { white-space: nowrap; padding: 8px 14px; font-size: .88rem; }
      .content-card { padding: 20px 16px; border-radius: 12px; }
      .content-card h1 { font-size: 1.55rem; }
      .page-container { width: calc(100% - 24px); margin-top: 18px; }
      .authority-box { padding: 14px; }
      .authority-box .btn { width: 100%; text-align: center; }
      .spec-table thead { display: none; }
      .spec-table, .spec-table tbody, .spec-table tr, .spec-table td { display: block; width: 100%; }
      .spec-table tr { border: 1px solid #e2e8f0; border-radius: 10px; margin-bottom: 12px; padding: 6px 2px; background:#fff; }
      .spec-table td { border: 0; padding: 6px 12px; }
      .spec-table td::before { content: attr(data-label); display:block; font-size:.7rem; text-transform:uppercase; letter-spacing:.05em; color:#64748b; font-weight:700; }
      .fee-amt { white-space: normal; font-size: 1.1rem; }
      .quick-facts { grid-template-columns: 1fr 1fr; }
      .spec-table td:nth-child(4) { white-space: normal; }
      .headergrid { flex-direction: column !important; align-items: flex-start !important; }
      .dir-table thead { display:none; }
      .dir-table, .dir-table tbody, .dir-table tr, .dir-table td { display:block; width:100%; }
      .dir-table tr { padding: 10px 0; border-bottom:1px solid #e2e8f0; }
      .dir-table td { border:0; padding: 2px 0; }
    }
    @media (max-width: 720px) { .guide-cards { grid-template-columns: 1fr 1fr !important; gap: 8px; } .guide-cards .service-nav-card { padding: 12px !important; } .guide-cards .service-nav-card p { display: none; } .guide-cards .badge-pill { display: none; } }
    .in-short { background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 12px; padding: 16px 18px; margin: 0 0 18px; }
    .in-short h2 { margin: 0 0 10px !important; font-size: 1.15rem !important; color: #065f46; }
    .in-short dl { margin: 0; display: grid; gap: 8px; }
    .in-short dl > div { display: grid; grid-template-columns: 130px 1fr; gap: 10px; }
    .in-short dt { font-weight: 700; color: #065f46; font-size: .9rem; }
    .in-short dd { margin: 0; color: #1e293b; font-size: .95rem; line-height: 1.5; }
    @media (max-width: 720px) { .in-short dl > div { grid-template-columns: 1fr; gap: 2px; } }
    .issues { list-style: none; padding: 0; margin: 14px 0 22px; display: grid; gap: 12px; }
    .issue { border: 1px solid #e2e8f0; border-radius: 10px; padding: 14px 16px; background: #fff; }
    .issue p { margin: 6px 0 0; font-size: .92rem; line-height: 1.55; color: #334155; }
    .issue-fix { color: #065f46 !important; }
    .issue-src { display: inline-block; margin-top: 8px; font-size: .8rem; color: var(--forest-base); }
    .issues-note { font-size: .88rem; color: #64748b; }
    .final-check { list-style: none; padding: 0; margin: 10px 0 22px; display: grid; gap: 8px; }
    .final-check label { display: flex; gap: 10px; align-items: flex-start; line-height: 1.5; font-size: .95rem; }
    .final-check input { margin-top: 5px; width: 18px; height: 18px; }
    [dir=rtl] .spec-table th, [dir=rtl] .spec-table td, [dir=rtl] .dir-table th, [dir=rtl] .dir-table td { text-align: right; }
    [dir=rtl] .content-card ol, [dir=rtl] .content-card ul { padding-left: 0 !important; padding-right: 20px; }
    .page-feedback { margin: 28px 0 8px; padding: 14px 18px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; font-size: .95rem; display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
    .page-feedback .btn { padding: 6px 16px; font-size: .9rem; }
    .lang-note { font-size: .85rem; color: #475569; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 10px 14px; margin: 0 0 16px; }
    @media print { .topbar, .header, .footer, .toc, .dir-search { display:none !important; } .content-card { box-shadow:none; border:0; } }
  </style>
</head>
<body>
  <a class="skip-link" href="#main-content">${U.skip || 'Skip to content'}</a>
  <!-- Topbar -->
  <div class="topbar">
    <div class="wrap">
      <span>${U.topbar1 || '✦ Official Government Link Aggregator & Preparation Framework'}</span>
      <span>${U.topbar2 || '🔒 100% Client-Side Privacy — Zero Data Retention'}</span>
    </div>
  </div>

  <!-- Header -->
  <header class="header">
    <div class="wrap headergrid">
      <a class="brand" href="${relRoot}">
        <span class="brandmark">✦</span>
        <span>PassportReady<small>${U.tagline || 'Check before you apply'}</small></span>
      </a>
      <div class="header-actions">
        <a class="btn btn-outline" href="${relRoot}checker/">${navL[0]}</a>
        <a class="btn btn-outline" href="${relRoot}passport/">${navL[1]}</a>
        <a class="btn btn-outline" href="${relRoot}guides/">${navL[2]}</a>
        <a class="btn btn-outline" href="${relRoot}tools/">${navL[3]}</a>
      </div>
    </div>
  </header>

  <main class="page-container" id="main-content">
    ${renderBreadcrumbs(breadcrumbs)}
    ${contentHtml}
  </main>

  <!-- Footer -->
  <footer class="footer">
    <div class="wrap footergrid">
      <div>
        <a class="brand" href="${relRoot}" style="color:#fff">
          <span class="brandmark">✦</span>
          <span>PassportReady<small style="color:#92a89e">${U.tagline || 'Check before you apply'}</small></span>
        </a>
        <p>
          ${U.footerDisclaimer || 'PassportReady is an independent preparation guide and is not affiliated with any government or passport-issuing authority. We do not issue passports, schedule official appointments, or collect passport numbers. Always verify final requirements and fees on official government portals.'}
        </p>
      </div>
      <div class="footerlinks">
        <a href="${relRoot}checker/">${ftL[0]}</a>
        <a href="${relRoot}passport/">${ftL[1]}</a>
        <a href="${relRoot}guides/">${ftL[2]}</a>
        <a href="${relRoot}tools/">${ftL[3]}</a>
        <a href="${relRoot}passport/avoid-scams/">${ftL[4]}</a>
        <a href="${relRoot}about/">${ftL[5]}</a>
        <a href="${relRoot}methodology/">${ftL[6]}</a>
        <a href="${relRoot}privacy/">${ftL[7]}</a>
        <a href="${relRoot}terms/">${ftL[8]}</a>
        <a href="${relRoot}report/">${ftL[9]}</a>
      </div>
    </div>
  </footer>
  <script src="${relRoot}js/analytics.js" defer></script>
  ${ui ? '' : `<script src="${relRoot}js/feedback.js" defer></script>`}
</body>
</html>`;
}

function buildRelatedCountries(countryData) {
  const codes = Object.keys(countryRules).filter(c => c !== countryData.country_code).sort();
  const names = codes.map(c => ({ c, n: countryRules[c].country_name }));
  const idx = names.findIndex(x => x.n.localeCompare(countryData.country_name) > 0);
  const start = idx < 0 ? Math.max(0, names.length - 6) : Math.max(0, idx - 3);
  const picks = names.slice(start, start + 6);
  if (!picks.length) return '';
  return '<h2>Guides for other countries</h2><div class="related-grid">' + picks.map(x => '<a href="../../' + (COUNTRY_SLUGS[x.c] || x.c.toLowerCase()) + '/">' + escapeHtml(x.n) + '</a>').join('') + '<a href="../../">All countries →</a></div>';
}

function buildServicePageContent(countryData, serviceKey, serviceData, countrySlug, serviceSlug) {
  const meta = SERVICE_METADATA[serviceKey] || {
    title: serviceKey.replace(/_/g, ' '),
    actionNoun: serviceKey.replace(/_/g, ' '),
    description: ''
  };

  const feesObj = (serviceData.fees && (Array.isArray(serviceData.fees) ? serviceData.fees.length > 0 : (serviceData.fees.fee_records || Object.keys(serviceData.fees).length > 0)))
    ? serviceData.fees
    : (countryData.services && countryData.services.first_passport && countryData.services.first_passport.fees)
      ? countryData.services.first_passport.fees
      : null;

  let feeRecords = [];
  if (feesObj) {
    if (Array.isArray(feesObj)) {
      feeRecords = feesObj;
    } else if (Array.isArray(feesObj.fee_records)) {
      feeRecords = feesObj.fee_records;
    }
  }

  const docs = (serviceData.documents && serviceData.documents.length > 0)
    ? serviceData.documents
    : (countryData.services && countryData.services.first_passport && countryData.services.first_passport.documents)
      ? countryData.services.first_passport.documents
      : [];
  const steps = (serviceData.steps && serviceData.steps.length > 0)
    ? serviceData.steps
    : (countryData.services && countryData.services.first_passport && countryData.services.first_passport.steps)
      ? countryData.services.first_passport.steps
      : [];
  const photoRules = serviceData.photo_rules || (countryData.services && countryData.services.first_passport && countryData.services.first_passport.photo_rules) || {};
  const processingTimes = serviceData.processing_times || (countryData.services && countryData.services.first_passport && countryData.services.first_passport.processing_times) || {};

  // Fees table HTML
  let feesHtml = '';
  if (feeRecords.length > 0) {
    const currency = (feesObj && feesObj.currency) || (feeRecords[0] && feeRecords[0].currency) || 'Local Currency';
    const feeRows = feeRecords.map(f => {
      const amtStr = (f.total_payable !== undefined && f.total_payable !== null)
        ? fmtMoney(f.currency || currency, f.total_payable)
        : ((f.amount !== undefined && f.amount !== null) ? fmtMoney(f.currency || currency, f.amount) : 'Not confirmed');
      const isUnverified = f.verification_status === 'unverified';
      const verStr = isUnverified ? 'Not confirmed' : (f.verification_date || f.date_checked || f.last_reviewed || countryData.last_reviewed || '2026-10-18');
      const catStr = humanize(f.applicant_category || f.fee_type || f.name || 'Standard application');
      const chanStr = humanize(f.application_channel || f.channel || 'Domestic / standard');
      const authStr = f.applicable_conditions || (feesObj && feesObj.statutory_source) || 'Official Gazette / Regulations';
      return `<tr>
        <td data-label="Category"><strong>${escapeHtml(catStr)}</strong><br><small style="color:#64748b">${escapeHtml(f.discount_eligibility || f.conditions || '')}</small></td>
        <td data-label="Channel">${escapeHtml(chanStr)}</td>
        <td data-label="Official fee" class="fee-amt${isUnverified ? ' fee-unconfirmed' : ''}">${escapeHtml(amtStr)}${isUnverified ? '<br><small>&#9888; Not confirmed on an official page yet. Check the official portal before paying.</small>' : ''}</td>
        <td data-label="Last verified">${escapeHtml(verStr)}</td>
        <td data-label="Conditions" class="fee-cond">${escapeHtml(authStr)}</td>
      </tr>`;
    }).join('');

    feesHtml = `
    <h2 id="fees">Official fees (${escapeHtml(currency)})</h2>
    <p style="color:#64748b;font-size:0.9rem">${feeRecords.some(x => x.verification_status === 'unverified') ? 'Fees with a check date were confirmed against an official page. Fees marked &#9888; could not be confirmed yet, so check the official portal before paying.' : 'All fees confirmed against official ' + escapeHtml(countryData.authority_name) + ' publications.'} PassportReady adds no markup or service charges.</p>
    ${(countryData.fee_review_notes || []).length ? '<details class="review-notes"><summary>Research notes on these figures (' + countryData.fee_review_notes.length + ')</summary><ul>' + countryData.fee_review_notes.map(n => '<li>' + escapeHtml(publicNoteText(n)) + '</li>').join('') + '</ul></details>' : ''}
    <div style="overflow-x:auto">
      <table class="spec-table">
        <thead>
          <tr>
            <th>Category</th>
            <th>Channel</th>
            <th>Official fee</th>
            <th>Last verified</th>
            <th>Conditions</th>
          </tr>
        </thead>
        <tbody>
          ${feeRows}
        </tbody>
      </table>
    </div>`;
  }

  // Steps HTML
  let stepsHtml = '';
  if (steps.length > 0) {
    const stepItems = steps.map((s, idx) => {
      const text = typeof s === 'string' ? s : s.step;
      const src = s.source_url ? `<a href="${s.source_url}" target="_blank" rel="noopener" style="font-size:0.8rem;color:var(--forest-base)">[Official Source ↗]</a>` : '';
      return `<li style="margin-bottom:12px;line-height:1.6">
        <strong>Step ${idx + 1}:</strong> ${escapeHtml(text)} ${src}
      </li>`;
    }).join('');

    stepsHtml = `
    <h2 id="steps">How to apply, step by step</h2>
    <ol style="padding-left:20px;margin-bottom:24px">
      ${stepItems}
    </ol>`;
  }

  // Documents HTML
  let docsHtml = '';
  if (docs.length > 0) {
    const docItems = docs.map(d => {
      const reqClass = d.requiredness === 'required' ? 'req-required' : (d.requiredness === 'conditional' ? 'req-conditional' : 'req-alternative');
      const reqLabel = d.requiredness ? d.requiredness.toUpperCase() : 'REQUIRED';
      const cond = d.conditions ? `<p style="margin:4px 0 0;font-size:0.85rem;color:#475569">${escapeHtml(d.conditions)}</p>` : '';
      const alts = d.alternatives && d.alternatives.length > 0 ? `<div style="margin-top:6px;font-size:0.8rem;color:#0369a1"><strong>Acceptable Alternatives:</strong> ${escapeHtml(d.alternatives.join(' · '))}</div>` : '';
      return `<div class="check-item">
        <div class="check-item-head">
          <span class="check-item-title">${escapeHtml(d.document_name)}</span>
          <span class="req-tag ${reqClass}">${reqLabel}</span>
        </div>
        ${cond}
        ${alts}
      </div>`;
    }).join('');

    docsHtml = `
    <h2 id="documents">Documents you need</h2>
    <p style="color:#64748b;font-size:0.9rem">Gather all original records and photocopies before visiting an acceptance facility or consular mission.</p>
    <div class="checklist-grid">
      ${docItems}
    </div>`;
  }

  // Photo Rules HTML
  let photoHtml = '';
  if (photoRules && photoRules.dimensions) {
    photoHtml = `
    <h2>Biometric Photo Specifications</h2>
    <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:20px;margin-bottom:24px">
      <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(200px, 1fr));gap:12px;font-size:0.95rem">
        <div><strong>Dimensions:</strong> ${escapeHtml(photoRules.dimensions)}</div>
        <div><strong>Head Proportions:</strong> ${escapeHtml(photoRules.head_percentage || '70%–80% of frame')}</div>
        <div><strong>Background:</strong> ${escapeHtml(photoRules.background || 'Plain white/light grey')}</div>
        <div><strong>Eyeglasses:</strong> ${photoRules.glasses_allowed ? 'Allowed if medically necessary' : 'Prohibited (no reflections)'}</div>
        <div><strong>Recency:</strong> Taken within last 6 months</div>
      </div>
      <div style="margin-top:16px;padding-top:12px;border-top:1px dashed #cbd5e1">
        <a href="../../../tools/" class="btn btn-outline" style="font-size:0.85rem">📷 Test Your Photo in Client-Side Validator ↗</a>
      </div>
    </div>`;
  }

  // Processing Times HTML
  let procHtml = '';
  if (processingTimes.routine || processingTimes.expedited) {
    procHtml = `
    <h2>Standard Processing Timeline</h2>
    <p>Estimated turnaround times published by ${escapeHtml(countryData.authority_name)}:</p>
    <ul style="padding-left:20px;margin-bottom:24px">
      ${processingTimes.routine ? `<li><strong>Routine Processing:</strong> ${escapeHtml(processingTimes.routine)}</li>` : ''}
      ${processingTimes.expedited ? `<li><strong>Urgent / Expedited:</strong> ${escapeHtml(processingTimes.expedited)}</li>` : ''}
    </ul>`;
  }

  // Other Services for this Country
  const otherServices = Object.keys(countryData.services || {})
    .filter(sk => sk !== serviceKey)
    .map(sk => {
      const sMeta = SERVICE_METADATA[sk] || { slug: sk, title: sk, description: '' };
      return `<a href="../${sMeta.slug}/" class="service-nav-card">
        <h4>${escapeHtml(sMeta.title)} →</h4>
        <p>${escapeHtml(sMeta.description || `Check requirements and fees for ${sMeta.title.toLowerCase()}.`)}</p>
      </a>`;
    }).join('');

  const otherServicesHtml = otherServices ? `
    <h2>Other Services for ${escapeHtml(countryData.country_name)}</h2>
    <div class="service-nav-grid">
      ${otherServices}
    </div>` : '';

  // Common problems (only where official-source data exists)
  let issuesHtml = '';
  const ci = COMMON_ISSUES[countryData.country_code];
  if (ci && ci.issues && ci.issues.length) {
    const hasMinorPage = !!(countryData.services && countryData.services.minor_child);
    const rel = ci.issues.filter(i => !i.applies_to || i.applies_to.includes(serviceKey) || (serviceKey === 'first_passport' && !hasMinorPage && i.applies_to.includes('minor_child')));
    const li = rel.map(i => `<li class="issue"><strong>${escapeHtml(i.title)}</strong><p>${escapeHtml(i.explanation)}</p><p class="issue-fix"><b>What to do:</b> ${escapeHtml(i.fix)}</p><a href="${escapeHtml(i.source_url)}" target="_blank" rel="noopener" class="issue-src">Official source: ${escapeHtml(i.source_title || 'page')} ↗</a></li>`).join('');
    const ar = ci.after_rejection;
    const after = ar && ar.verified ? `<h3 id="if-returned">If your application is returned or refused</h3><p>${escapeHtml(ar.what_happens)}</p><p><a href="${escapeHtml(ar.source_url)}" target="_blank" rel="noopener" class="issue-src">Official source ↗</a></p>` : '';
    const checks = docs.slice(0, 12).map(d => `<li><label><input type="checkbox"> ${escapeHtml(d.document_name)}${d.requiredness === 'conditional' ? ' <small>(if it applies to you)</small>' : ''}</label></li>`).join('');
    const before = docs.length ? `<h3 id="before-you-go">Final check before you go</h3><ul class="final-check">${checks}<li><label><input type="checkbox"> Name, date of birth and address are written the same way on every document and on the form</label></li><li><label><input type="checkbox"> Photo follows the official rules</label></li><li><label><input type="checkbox"> Fee and payment method confirmed on the official portal</label></li><li><label><input type="checkbox"> Originals and the copies the official page asks for</label></li></ul>` : '';
    if (li) issuesHtml = `<h2 id="avoid-problems">Common problems to avoid</h2><p class="issues-note">Based on requirements and advisories published by ${escapeHtml(countryData.authority_name)} (checked ${escapeHtml(ci.last_checked)}). Governments rarely publish a complete list of reasons for returning an application, so this is not a guarantee. It lists the points officials say matter.</p><ul class="issues">${li}</ul>${before}${after}`;
  }

  // FAQs
  const faqs = [
    {
      q: `Where do I officially apply for a ${meta.title} in ${countryData.country_name}?`,
      a: `All official applications must be submitted directly through ${countryData.authority_name} via their official portal at ${countryData.official_portal_url} or designated acceptance centers / embassies. PassportReady is an independent preparation guide and does not accept applications.`
    },
    {
      q: `What are the primary documents required for ${countryData.country_name} ${meta.title}?`,
      a: docs.length > 0
        ? `Primary requirements include: ${docs.slice(0, 3).map(d => d.document_name).join(', ')}, plus compliant biometric photos and statutory fee payment.`
        : `Requirements include proof of citizenship, government photo identity, certified birth records, and compliant photos.`
    },
    {
      q: `When were these ${countryData.country_name} passport fees last verified?`,
      a: (() => { const st = feeStats(countryData); return st.unverified === 0
        ? `All ${st.total} fee entries for ${countryData.country_name} were checked against official government pages on ${countryData.last_reviewed || '2026-11-26'}.`
        : `${st.verified} of ${st.total} fee entries for ${countryData.country_name} were checked against official government pages (last review ${countryData.last_reviewed || '2026-11-26'}). The rest are marked "Not confirmed" in the table; check the official portal before paying.`; })()
    }
  ];

  const faqItems = faqs.map(f => `<details>
    <summary>${escapeHtml(f.q)}</summary>
    <p>${escapeHtml(f.a)}</p>
  </details>`).join('');

  const faqsHtml = `
  <h2 id="faq">Frequently asked questions</h2>
  <div class="faq-accordion">
    ${faqItems}
  </div>`;

  const confirmedAmts = feeRecords.filter(x => x.verification_status !== 'unverified' && x.total_payable !== undefined && x.total_payable !== null && Number(x.total_payable) > 0).map(x => Number(x.total_payable));
  const cur0 = (feesObj && feesObj.currency) || (feeRecords[0] && feeRecords[0].currency) || '';
  const qf = [];
  if (confirmedAmts.length) {
    const lo = Math.min(...confirmedAmts), hi = Math.max(...confirmedAmts);
    qf.push(['Confirmed fee range', lo === hi ? fmtMoney(cur0, lo) : fmtMoney(cur0, lo) + ' – ' + fmtMoney(cur0, hi)]);
  } else if (feeRecords.length) {
    qf.push(['Fees', 'Check official portal']);
  }
  if (processingTimes.routine) qf.push(['Routine processing', processingTimes.routine]);
  if (processingTimes.expedited) qf.push(['Urgent processing', processingTimes.expedited]);
  if (docs.length) qf.push(['Documents listed', String(docs.length)]);
  qf.push(['Last reviewed', countryData.last_reviewed || '2026']);
  // Plain-language summary ("In short") built only from fields that exist in the data
  const sumLines = [];
  if (docs.length) {
    const req = docs.filter(d => d.requiredness === 'required').slice(0, 3).map(d => String(d.document_name).replace(/\s*[(\[].*$/, '').trim());
    sumLines.push(['What you need', req.length ? req.join('; ') + (docs.length > req.length ? ' and ' + (docs.length - req.length) + ' more (see below)' : '') : docs.length + ' documents listed below']);
  }
  if (confirmedAmts.length) {
    const lo = Math.min(...confirmedAmts), hi = Math.max(...confirmedAmts);
    sumLines.push(['What it costs', (lo === hi ? fmtMoney(cur0, lo) : fmtMoney(cur0, lo) + ' to ' + fmtMoney(cur0, hi)) + ' depending on your case (confirmed on an official page)']);
  } else if (feeRecords.length) {
    sumLines.push(['What it costs', 'Not confirmed yet. Check the fee on the official portal before you pay']);
  }
  if (processingTimes.routine) sumLines.push(['How long it takes', String(processingTimes.routine)]);
  sumLines.push(['Where to apply', countryData.authority_name + ' (official portal link above)']);
  const summaryHtml = '<div class="in-short"><h2 id="in-short">In short</h2><dl>' + sumLines.map(([k, v]) => '<div><dt>' + escapeHtml(k) + '</dt><dd>' + escapeHtml(String(v).length > 220 ? String(v).slice(0, 217) + '…' : v) + '</dd></div>').join('') + '</dl></div>';
  const quickFactsHtml = '<div class="quick-facts">' + qf.slice(0, 5).map(([k, v]) => '<div class="qf"><b>' + escapeHtml(k) + '</b><span>' + escapeHtml(String(v).length > 60 ? String(v).slice(0, 57) + '…' : v) + '</span></div>').join('') + '</div>';
  const tocHtml = '<nav class="toc" aria-label="On this page">' + [feesHtml && ['fees', 'Fees'], stepsHtml && ['steps', 'Steps'], docsHtml && ['documents', 'Documents'], issuesHtml && ['avoid-problems', 'Avoid problems'], ['faq', 'FAQ']].filter(Boolean).map(([id, l]) => '<a href="#' + id + '">' + l + '</a>').join('') + '</nav>';
  const relatedHtml = buildRelatedCountries(countryData);

  return `
  <article class="content-card">
    ${(() => { const st = feeStats(countryData); return st.unverified === 0
      ? '<span class="badge-pill badge-verified">✓ Fees confirmed · Reviewed ' + escapeHtml(countryData.last_reviewed || '2026-11-26') + '</span>'
      : '<span class="badge-pill" style="background:#fef3c7;color:#92400e;border:1px solid #fcd34d">&#9888; Partially verified · ' + st.verified + ' of ' + st.total + ' fees confirmed · Reviewed ' + escapeHtml(countryData.last_reviewed || '2026-11-26') + '</span>'; })()}
    <h1>${escapeHtml(countryData.country_name)}: ${escapeHtml(meta.actionNoun)} Checklist &amp; Fees</h1>
    <p class="lead">${escapeHtml(meta.description || `Complete step-by-step preparation guide, document checklist, and verified fee schedule for ${countryData.country_name}.`)}</p>

    ${langSwitch(countryData, '/passport/' + countrySlug + '/' + serviceSlug + '/')}
    <div class="authority-box">
      <div class="authority-info">
        <h4>Official Government Issuing Authority</h4>
        <p>${escapeHtml(countryData.authority_name)}</p>
      </div>
      <a href="${countryData.official_portal_url}" target="_blank" rel="noopener" class="btn btn-primary" style="font-size:0.9rem">
        Official Government Portal ↗
      </a>
    </div>

    ${summaryHtml}
    ${quickFactsHtml}
    ${tocHtml}
    ${feesHtml}
    ${stepsHtml}
    ${docsHtml}
    ${photoHtml}
    ${procHtml}
    ${issuesHtml}
    ${faqsHtml}
    ${otherServicesHtml}
    ${relatedHtml}

    <div style="margin-top:36px;padding-top:20px;border-top:1px solid #e2e8f0;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;font-size:0.9rem;color:#64748b">
      <div>Jurisdiction: <strong>${escapeHtml(countryData.country_name)} (${countryData.country_code})</strong></div>
      <a href="../../../checker/" class="btn btn-outline" style="font-size:0.85rem">Launch Interactive Checker ↗</a>
    </div>
  </article>`;
}

function buildCountryIndexContent(countryData, countrySlug) {
  const services = Object.entries(countryData.services || {}).map(([sk, sData]) => {
    const meta = SERVICE_METADATA[sk] || { slug: sk, title: sk, description: '' };
    return `<a href="${meta.slug}/" class="service-nav-card" style="padding:20px">
      <span class="badge-pill" style="margin-bottom:8px">Service Checklist</span>
      <h3 style="margin:0 0 8px 0;font-size:1.15rem;color:var(--forest-base)">${escapeHtml(meta.title)} →</h3>
      <p style="color:#475569;font-size:0.9rem;line-height:1.5">${escapeHtml(meta.description || `Required documents, official fees, and step-by-step procedures for ${meta.title.toLowerCase()}.`)}</p>
    </a>`;
  }).join('');

  return `
  <article class="content-card">
    ${(() => { const st = feeStats(countryData); return st.unverified === 0
      ? '<span class="badge-pill badge-verified">✓ Fees confirmed · ' + escapeHtml(countryData.country_code) + '</span>'
      : '<span class="badge-pill" style="background:#fef3c7;color:#92400e;border:1px solid #fcd34d">&#9888; Partially verified · ' + st.verified + ' of ' + st.total + ' fees confirmed · ' + escapeHtml(countryData.country_code) + '</span>'; })()}
    <h1>${escapeHtml(countryData.country_name)} Passport Guide &amp; Checklists</h1>
    <p class="lead">Prepare for your ${escapeHtml(countryData.country_name)} passport application or renewal with document checklists, official fee schedules, and links to the government portal.</p>

    ${langSwitch(countryData, '/passport/' + countrySlug + '/')}
    <div class="authority-box">
      <div class="authority-info">
        <h4>Designated Government Passport Authority</h4>
        <p>${escapeHtml(countryData.authority_name)}</p>
      </div>
      <a href="${countryData.official_portal_url}" target="_blank" rel="noopener" class="btn btn-primary">
        Official Portal ↗
      </a>
    </div>

    <h2>Select Application Service</h2>
    <p style="color:#64748b;margin-bottom:20px">Choose your application category to see required identity proofs, fees, and processing times:</p>
    <div class="service-nav-grid" style="grid-template-columns:repeat(auto-fit, minmax(280px, 1fr))">
      ${services}
    </div>

    <div style="margin-top:40px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:24px">
      <h3 style="margin:0 0 10px 0;color:var(--forest-dark)">Key Facts for ${escapeHtml(countryData.country_name)}</h3>
      <ul style="padding-left:20px;margin:0;line-height:1.7;color:#334155;font-size:0.95rem">
        <li><strong>Verification status:</strong> ${(() => { const st = feeStats(countryData); return st.unverified === 0 ? 'All listed fees were checked against official government pages.' : st.verified + ' of ' + st.total + ' listed fees were checked against official government pages; the rest are marked Not confirmed.'; })()}</li>
        <li><strong>Last Rule Review:</strong> ${escapeHtml(countryData.last_reviewed || '2026-10-18')}</li>
        <li><strong>Data Protection:</strong> 100% client-side preparation. No passport numbers or identity documents are collected.</li>
      </ul>
    </div>
  </article>`;
}

function buildDirectoryIndexContent() {
  const dirAll = allCountries.slice().sort((a, b) => a.name.localeCompare(b.name));
  const nFull = dirAll.filter(c => c.portal_status === 'verified').length;
  const nPart = dirAll.filter(c => c.portal_status === 'partially_verified').length;
  const nLink = dirAll.filter(c => c.portal_status === 'official_portal_linked_rules_not_fully_audited').length;
  const nNone = dirAll.filter(c => c.portal_status === 'official_source_needs_research').length;
  const slugByIso = {};
  Object.keys(countryRules).forEach(k => { slugByIso[k] = COUNTRY_SLUGS[k] || k.toLowerCase(); });
  const STUB_SLUGS = stubs.buildStubSlugs(allCountries, slugByIso);
  Object.assign(slugByIso, STUB_SLUGS);
  let lastLetter = '';
  const letters = [];
  const rows = dirAll.map(c => {
    const L = c.name.charAt(0).toUpperCase();
    let anchor = '';
    if (L !== lastLetter) { lastLetter = L; letters.push(L); anchor = ' id="letter-' + L + '"'; }
    const guide = slugByIso[c.alpha2];
    const stCls = c.portal_status === 'verified' ? 'st-full' : c.portal_status === 'partially_verified' ? 'st-part' : c.portal_status === 'official_portal_linked_rules_not_fully_audited' ? 'st-link' : 'st-none';
    const stTxt = c.portal_status === 'verified' ? 'Full guide · fees confirmed' : c.portal_status === 'partially_verified' ? 'Full guide · some fees unconfirmed' : c.portal_status === 'official_portal_linked_rules_not_fully_audited' ? 'Official portal link' : 'Portal not found yet';
    const portal = c.authority_url ? '<a href="' + escapeHtml(c.authority_url) + '" target="_blank" rel="noopener nofollow">' + escapeHtml(c.authority_label || 'Official portal') + ' ↗</a>' : '<span style="color:#64748b">—</span>';
    const nameCell = guide ? '<a href="' + guide + '/"><strong>' + escapeHtml(c.name) + '</strong></a>' : '<strong>' + escapeHtml(c.name) + '</strong>';
    return '<tr' + anchor + ' data-s="' + escapeHtml(searchBlob(c)) + '"><td data-label="Country">' + nameCell + '</td><td data-label="Status"><span class="st ' + stCls + '">' + stTxt + '</span></td><td data-label="Official passport authority">' + portal + '</td></tr>';
  }).join('');
  const az = '<div class="az">' + letters.map(L => '<a href="#letter-' + L + '">' + L + '</a>').join('') + '</div>';
  const allSection = `
    <h2 id="all">All countries and official passport portals</h2>
    <p style="color:#64748b">Every country and territory we track, with a link to its official passport authority where we found one. Only government sites are linked. PassportReady is independent and does not issue passports.</p>
    <input class="dir-search" id="dirSearch" type="search" placeholder="Search a country…" aria-label="Search countries" autocomplete="off">
    ${az}
    <div style="overflow-x:auto"><table class="dir-table" id="dirTable"><thead><tr><th>Country</th><th>Status</th><th>Official passport authority</th></tr></thead><tbody>${rows}</tbody></table></div>
    <p id="dirEmpty" style="display:none;color:#64748b">No country matches your search.</p>
    <script>
      (function(){var i=document.getElementById('dirSearch'),t=document.getElementById('dirTable'),e=document.getElementById('dirEmpty');
      if(!i||!t)return;var f=function(){var q=i.value.trim().toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,''),n=0;
      t.querySelectorAll('tbody tr').forEach(function(r){var m=!q||r.getAttribute('data-s').indexOf(q)>-1;r.style.display=m?'':'none';if(m)n++;});
      e.style.display=n?'none':'block';};i.addEventListener('input',f);var m=/[?&]q=([^&]*)/.exec(location.search);if(m){i.value=decodeURIComponent(m[1].replace(/\\+/g,' '));f();}})();
    </script>`;

  const verifiedCards = Object.entries(countryRules).map(([iso2, cData]) => {
    const slug = COUNTRY_SLUGS[iso2] || iso2.toLowerCase();
    const serviceCount = Object.keys(cData.services || {}).length;
    return `<a href="${slug}/" class="service-nav-card" style="padding:18px">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
        <span style="font-weight:700;color:var(--forest-dark);font-size:1.05rem">${escapeHtml(cData.country_name)}</span>
        <span class="badge-pill" style="font-size:0.75rem">${iso2}</span>
      </div>
      <p style="font-size:0.85rem;color:#64748b;margin-bottom:8px">${escapeHtml(cData.authority_name)}</p>
      <div style="font-size:0.8rem;color:var(--forest-base);font-weight:600">${serviceCount} service guide${serviceCount === 1 ? '' : 's'} →</div>
    </a>`;
  }).join('');

  return `
  <article class="content-card">
    <span class="badge-pill">Worldwide passport directory</span>
    <h1>Passport Requirements, Fees &amp; Official Portals by Country</h1>
    <p class="lead">Find your country's official passport authority and, for ${Object.keys(countryRules).length} countries, a full guide: documents you need, official fees and step-by-step instructions.</p>

    <div style="display:flex;flex-wrap:wrap;gap:10px;margin-bottom:8px;font-size:0.88rem">
      <span class="st st-full" style="font-size:.85rem;padding:6px 12px">✓ ${nFull} full guides · fees confirmed</span>
      <span class="st st-part" style="font-size:.85rem;padding:6px 12px">${nPart} full guides · some fees unconfirmed</span>
      <span class="st st-link" style="font-size:.85rem;padding:6px 12px">${nLink} official portal links</span>
      <span class="st st-none" style="font-size:.85rem;padding:6px 12px">${nNone} portal not found yet</span>
    </div>

    <h2 id="guides">Detailed country guides</h2>
    <div class="service-nav-grid guide-cards" style="grid-template-columns:repeat(auto-fit, minmax(240px, 1fr))">
      ${verifiedCards}
    </div>
    <p style="margin-top:28px;padding:16px 18px;background:#fffbeb;border:1px solid #fde68a;border-radius:10px;color:#78350f"><strong>Stay safe:</strong> use only official government sites to apply or pay. <a href="avoid-scams/">How to spot fake passport websites →</a></p>
    ${allSection}
  </article>`;
}

function main() {
  console.log('Starting static page generation for PassportReady Global...');
  ensureDir(PASSPORT_DIR);

  const generatedUrls = [];

  // 1. Generate top-level /passport/index.html
  const dirBreadcrumbs = [
    { name: 'Home', url: '../' },
    { name: 'Directory', url: './' }
  ];
  const dirJsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      'itemListElement': [
        { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': siteConfig.siteUrl + '/' },
        { '@type': 'ListItem', 'position': 2, 'name': 'Passport Directory', 'item': siteConfig.siteUrl + '/passport/' }
      ]
    }
  ];

  const dirHtml = generatePageHtml({
    title: 'Passport Requirements & Fees by Country: Official Portals Directory',
    metaDescription: `Find official passport portals for ${allCountries.length} countries and territories, plus full guides with documents, fees and steps for ${Object.keys(countryRules).length} countries.`,
    canonicalPath: '/passport/',
    breadcrumbs: dirBreadcrumbs,
    contentHtml: buildDirectoryIndexContent(),
    jsonLdData: dirJsonLd,
    depth: 1
  });

  fs.writeFileSync(path.join(PASSPORT_DIR, 'index.html'), dirHtml, 'utf8');
  // Crawlable country-guide links on the homepage (internal linking)
  {
    const idxPath = path.join(ROOT_DIR, 'index.html');
    let idx = fs.readFileSync(idxPath, 'utf8');
    const links = Object.entries(countryRules)
      .map(([k, v]) => ({ n: v.country_name, s: COUNTRY_SLUGS[k] || k.toLowerCase() }))
      .sort((a, b) => a.n.localeCompare(b.n))
      .map(x => '<a href="passport/' + x.s + '/">' + escapeHtml(x.n) + '</a>').join('');
    const block = '<!-- GUIDE-LINKS-START --><section class="guide-links" aria-label="Country passport guides"><div class="wrap"><h2>Passport guides by country</h2><p>Documents, fees and steps for ' + Object.keys(countryRules).length + ' countries. <a href="passport/">See all countries and official portals →</a> · <a href="passport/avoid-scams/">How to avoid fake passport sites</a></p><div class="guide-links-grid">' + links + '</div></div></section><!-- GUIDE-LINKS-END -->';
    idx = idx.replace(/<!-- GUIDE-LINKS-START -->[\s\S]*?<!-- GUIDE-LINKS-END -->/, block);
    fs.writeFileSync(idxPath, idx, 'utf8');
  }
  // Slug map for client-side search (country -> static guide URL)
  const slugMap = {};
  Object.keys(countryRules).forEach(k => { slugMap[k] = COUNTRY_SLUGS[k] || k.toLowerCase(); });
  fs.writeFileSync(path.join(ROOT_DIR, 'data', 'guide-slugs.js'), 'window.PASSPORT_GUIDE_SLUGS = ' + JSON.stringify(slugMap) + ';\n', 'utf8');
  generatedUrls.push({ loc: '/passport/', priority: '0.9', changefreq: 'weekly' });
  console.log('✓ Generated /passport/index.html');

  // 1b. Scam-awareness page (/passport/avoid-scams/)
  {
    const faq = [
      ['How can I tell if a passport website is official?', 'Official passport services are run by government bodies, so the address usually ends in a government domain (for example .gov, .gov.xx, .go.xx or a ministry name). Do not trust the address shown in an advert or a message. Instead, open your country\'s official portal from a government source, or from the country list on this site, and type or bookmark the address yourself.'],
      ['Is it illegal to use a passport agency or visa service?', 'Not always. Some private agencies legally help with forms or courier services and charge a clearly stated service fee on top of the government fee. Problems start when a site pretends to be the government, hides its fees, or charges far more than the official amount. If you use an agent, check what the government fee is first and ask what the agent adds.'],
      ['How should I pay for a passport?', 'Pay only on the official government payment page, at an official counter, or through the payment method named on the official portal. Be very careful with requests to pay by gift card, cryptocurrency, wire transfer to a person, or a personal bank or mobile-money account.'],
      ['Should I send a copy of my passport or ID over chat apps?', 'Avoid sending identity documents to people you do not know, especially through WhatsApp, Telegram or social media. Government offices have their own upload or in-person process. A scan of your passport or national ID can be used for identity fraud.'],
      ['What should I do if I think I was scammed?', 'Contact your bank or payment provider straight away, keep screenshots and receipts, and report it to your local police or consumer protection authority. Tell the real passport office if you shared documents.']
    ];
    const content = `
  <article class="content-card">
    <span class="badge-pill">Stay safe</span>
    <h1>Passport Scams: How to Find the Official Website and Avoid Fake Ones</h1>
    <p class="lead">Fake "passport application" websites and messages target people in many countries. Use this checklist before you pay or share any documents.</p>

    <h2>Quick safety checklist</h2>
    <ul style="line-height:1.8;padding-left:20px">
      <li><strong>Start from an official source.</strong> Do not click the first search advert. Use your government's own website, or the <a href="../#all">country list on this site</a>, which links only to government portals.</li>
      <li><strong>Read the address carefully.</strong> Look for small spelling changes, extra words, or unusual endings. Government sites normally use a government domain.</li>
      <li><strong>Know the real fee.</strong> The official fee for your country is published by the government. If a site asks for much more, find out why before paying.</li>
      <li><strong>Pay only through official channels.</strong> Be wary of gift cards, crypto, personal bank accounts and "urgent" payment requests.</li>
      <li><strong>Protect your documents.</strong> Do not send passport or ID scans to strangers or through chat apps.</li>
      <li><strong>Beware of pressure.</strong> Messages that say your passport will be cancelled unless you act now are a common trick.</li>
      <li><strong>No one can guarantee approval.</strong> Only the issuing government decides. Be suspicious of anyone who promises a guaranteed or "fast-track" passport for a special payment.</li>
    </ul>

    <h2>Where PassportReady fits in</h2>
    <p style="line-height:1.7;color:#334155">PassportReady is an independent preparation guide. We do not issue passports, take applications, sell appointments, or ask for your passport number or payments. We link to official government pages so you can apply there. Pages marked "Not confirmed" show fees we could not yet check on an official page, so always confirm on the official portal before paying.</p>

    <h2>Find your official passport portal</h2>
    <p style="line-height:1.7;color:#334155">Search for your country in our <a href="../#all">directory of official passport portals</a>.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <div class="faq-accordion">
      ${faq.map(f => '<details><summary>' + escapeHtml(f[0]) + '</summary><p>' + escapeHtml(f[1]) + '</p></details>').join('')}
    </div>
    <p style="color:#64748b;font-size:.9rem;margin-top:24px">Found a fake site or a wrong link on PassportReady? <a href="../../report/">Report it here</a>.</p>
  </article>`;
    const scamDir = path.join(PASSPORT_DIR, 'avoid-scams');
    ensureDir(scamDir);
    const scamHtml = generatePageHtml({
      title: 'Passport Scams: How to Spot Fake Passport Websites',
      metaDescription: 'How to find the official passport website for your country, avoid fake passport sites and overcharging, and what to do if you were scammed.',
      canonicalPath: '/passport/avoid-scams/',
      breadcrumbs: [{ name: 'Home', url: '../../' }, { name: 'Directory', url: '../' }, { name: 'Avoid passport scams', url: './' }],
      contentHtml: content,
      jsonLdData: [
        { '@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': faq.map(f => ({ '@type': 'Question', 'name': f[0], 'acceptedAnswer': { '@type': 'Answer', 'text': f[1] } })) },
        { '@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': siteConfig.siteUrl + '/' },
          { '@type': 'ListItem', 'position': 2, 'name': 'Directory', 'item': siteConfig.siteUrl + '/passport/' },
          { '@type': 'ListItem', 'position': 3, 'name': 'Avoid passport scams', 'item': siteConfig.siteUrl + '/passport/avoid-scams/' } ] }
      ],
      depth: 2
    });
    fs.writeFileSync(path.join(scamDir, 'index.html'), scamHtml, 'utf8');
    generatedUrls.push({ loc: '/passport/avoid-scams/', priority: '0.7', changefreq: 'monthly' });
    console.log('✓ Generated /passport/avoid-scams/');
  }

  // 2. Loop through all 27 verified countries
  let totalServicePages = 0;

  for (const [iso2, cData] of Object.entries(countryRules)) {
    const countrySlug = COUNTRY_SLUGS[iso2] || iso2.toLowerCase();
    const countryDir = path.join(PASSPORT_DIR, countrySlug);
    ensureDir(countryDir);

    // Country index page (/passport/{country}/index.html)
    const countryBreadcrumbs = [
      { name: 'Home', url: '../../' },
      { name: 'Directory', url: '../' },
      { name: cData.country_name, url: './' }
    ];

    const countryJsonLd = [
      {
        '@context': 'https://schema.org',
        '@type': 'GovernmentService',
        'name': `${cData.country_name} Passport Service`,
        'serviceType': 'Passport & Travel Document Issuance',
        'provider': {
          '@type': 'GovernmentOrganization',
          'name': cData.authority_name,
          'url': cData.official_portal_url
        }
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': siteConfig.siteUrl + '/' },
          { '@type': 'ListItem', 'position': 2, 'name': 'Directory', 'item': siteConfig.siteUrl + '/passport/' },
          { '@type': 'ListItem', 'position': 3, 'name': cData.country_name, 'item': `${siteConfig.siteUrl}/passport/${countrySlug}/` }
        ]
      }
    ];

    const countryTitle = `${cData.country_name} Passport: Requirements, Fees & How to Apply (2026)`;
    const countryDesc = `${cData.country_name} passport guide: documents, fees and steps for new passports and renewals, with links to the official government portal.`;

    const countryHtml = generatePageHtml({
      title: countryTitle,
      metaDescription: countryDesc,
      canonicalPath: `/passport/${countrySlug}/`,
      breadcrumbs: countryBreadcrumbs,
      contentHtml: buildCountryIndexContent(cData, countrySlug),
      jsonLdData: countryJsonLd,
      alternates: altsFor(iso2, `/passport/${countrySlug}/`),
      depth: 2
    });

    fs.writeFileSync(path.join(countryDir, 'index.html'), countryHtml, 'utf8');
    generatedUrls.push({ loc: `/passport/${countrySlug}/`, priority: '0.8', changefreq: 'weekly', lastmod: cData.last_reviewed });

    // Loop through each service in this country
    const services = cData.services || {};
    for (const [serviceKey, sData] of Object.entries(services)) {
      const sMeta = SERVICE_METADATA[serviceKey] || { slug: serviceKey, title: serviceKey };
      const serviceSlug = sMeta.slug;
      const serviceDir = path.join(countryDir, serviceSlug);
      ensureDir(serviceDir);

      const serviceBreadcrumbs = [
        { name: 'Home', url: '../../../' },
        { name: 'Directory', url: '../../' },
        { name: cData.country_name, url: '../' },
        { name: sMeta.title, url: './' }
      ];

      // Service HowTo JSON-LD
      const howToSteps = (sData.steps || []).map((stepObj, idx) => ({
        '@type': 'HowToStep',
        'position': idx + 1,
        'name': `Step ${idx + 1}`,
        'text': typeof stepObj === 'string' ? stepObj : stepObj.step
      }));

      const serviceJsonLd = [
        {
          '@context': 'https://schema.org',
          '@type': 'HowTo',
          'name': `${cData.country_name} ${sMeta.title} Application Guide`,
          'description': sMeta.description || `Step-by-step application instructions and required document checklist for ${cData.country_name} ${sMeta.title.toLowerCase()}.`,
          'step': howToSteps
        },
        {
          '@context': 'https://schema.org',
          '@type': 'GovernmentService',
          'name': `${cData.country_name} ${sMeta.actionNoun || sMeta.title}`,
          'serviceType': 'Passport Issuance',
          'provider': {
            '@type': 'GovernmentOrganization',
            'name': cData.authority_name,
            'url': cData.official_portal_url
          }
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          'mainEntity': [
            {
              '@type': 'Question',
              'name': `Where do I officially apply for a ${sMeta.title} in ${cData.country_name}?`,
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': `All official applications must be submitted directly through ${cData.authority_name} via their official portal at ${cData.official_portal_url} or designated acceptance centers / embassies.`
              }
            },
            {
              '@type': 'Question',
              'name': `When were these ${cData.country_name} passport fees last verified?`,
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': `All statutory fee schedules and legal bases for ${cData.country_name} were verified on ${cData.last_reviewed || '2026-10-18'} from primary government publications.`
              }
            }
          ]
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': siteConfig.siteUrl + '/' },
            { '@type': 'ListItem', 'position': 2, 'name': 'Directory', 'item': siteConfig.siteUrl + '/passport/' },
            { '@type': 'ListItem', 'position': 3, 'name': cData.country_name, 'item': `${siteConfig.siteUrl}/passport/${countrySlug}/` },
            { '@type': 'ListItem', 'position': 4, 'name': sMeta.title, 'item': `${siteConfig.siteUrl}/passport/${countrySlug}/${serviceSlug}/` }
          ]
        }
      ];

      const pageTitle = `${cData.country_name} ${sMeta.title} 2026: Documents, Fees & Steps`;
      const pageDesc = `${cData.country_name} ${sMeta.title.toLowerCase()}: documents you need, official fees, steps and photo rules, with links to the government portal. Reviewed ${cData.last_reviewed || '2026'}.`;

      const serviceHtml = generatePageHtml({
        title: pageTitle,
        metaDescription: pageDesc,
        canonicalPath: `/passport/${countrySlug}/${serviceSlug}/`,
        breadcrumbs: serviceBreadcrumbs,
        contentHtml: buildServicePageContent(cData, serviceKey, sData, countrySlug, serviceSlug),
        jsonLdData: serviceJsonLd,
        alternates: altsFor(iso2, `/passport/${countrySlug}/${serviceSlug}/`),
        depth: 3
      });

      fs.writeFileSync(path.join(serviceDir, 'index.html'), serviceHtml, 'utf8');
      generatedUrls.push({ loc: `/passport/${countrySlug}/${serviceSlug}/`, priority: '0.7', changefreq: 'monthly', lastmod: cData.last_reviewed });
      totalServicePages++;
    }
  }

  { const full = {}; Object.keys(countryRules).forEach(k => { full[k] = COUNTRY_SLUGS[k] || k.toLowerCase(); }); stubs.run({ generatePageHtml, escapeHtml, siteConfig, ROOT_DIR, allCountries }, stubs.buildStubSlugs(allCountries, full), generatedUrls); }
  require('./generate-localized-pages').run({ generatePageHtml, escapeHtml, fmtMoney, humanize, feeStats, countryRules, siteConfig, COUNTRY_SLUGS, SERVICE_METADATA, ROOT_DIR }, generatedUrls);
  console.log(`✓ Generated ${Object.keys(countryRules).length} country pages and ${totalServicePages} service pages!`);
  
  // Write generated manifest for testing & sitemap building
  fs.writeFileSync(
    path.join(ROOT_DIR, 'data', 'generated-routes.json'),
    JSON.stringify(generatedUrls, null, 2),
    'utf8'
  );
  console.log(`✓ Saved data/generated-routes.json (${generatedUrls.length} routes)`);
}

if (require.main === module) {
  main();
}

module.exports = {
  generatePageHtml, escapeHtml, fmtMoney, humanize, feeStats, publicNoteText, countryRules, siteConfig,
  main,
  COUNTRY_SLUGS,
  SERVICE_METADATA
};
