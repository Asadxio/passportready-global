# Changelog — PassportReady Global

All notable changes to the PassportReady project are documented in this file in reverse chronological order.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## More "Common problems to avoid"
- Added sourced sections for NZ, IE, SG, NP, EG, BR, DE (official pages only; rejection-process claims marked unverified unless an official page states them). Now 21 countries. ZA and SA were researched but left out: sources were mission-specific or service-conditions only.

## Page feedback widget
- Added a "Was this page helpful? Yes / No" box to English guide pages (js/feedback.js). It sends only an anonymous count via the visit counter (off when Do Not Track is on); "No" links to the report page.

## [Unreleased] - Phase 4: UX & Accessibility (2026-11-25)

### Added
- **Accessible SVG Icon System (`js/icons.js`)**:
  - Modular vector icon library (`PassportIcons`) providing 23 high-contrast, scalable vector SVGs: `check`, `warning`, `lock`, `megaphone`, `camera`, `search`, `copy`, `download`, `save`, `share`, `externalLink`, `plane`, `scale`, `calendar`, `help`, `folder`, `government`, `trash`, `refresh`, `sparkle`, `bolt`, `document`, and `github`.
  - All icons render with `aria-hidden="true"` and `focusable="false"`, using `fill="currentColor"` for dynamic contrast matching.
  - Replaced 100% of functional emojis across `index.html` and dynamic template strings in `js/app.js` (`✈`, `⚖`, `📷`, `📁`, `🔒`, `💾`, `🔍`, `📋`, `🔗`, `📢`, `✓`, `🏛`, `✦`, `⚡`).
- **Screen Reader Announcers & ARIA Live Regions**:
  - Added `#stepAnnouncer` (`aria-live="polite"`, `role="status"`, `.sr-only`) announcing wizard step navigation transitions (e.g. `Step 1 of 10: Where are you applying?`).
  - Added `#errorAnnouncer` (`aria-live="assertive"`, `role="alert"`, `.sr-only`) immediately announcing validation failures and data erasure events.
  - Added `.sr-only` utility styling for screen-reader-only element visibility per WCAG 2.2 AA.
- **Modal Keyboard Focus Trap & Focus Restoration (WCAG 2.2 AA)**:
  - Implemented keyboard Tab trap inside `.modal-window` (`genericModal`), cycling between first and last focusable elements with `Tab` and `Shift+Tab`.
  - Track `lastFocusedElement = document.activeElement` on modal open and restore focus cleanly to the trigger button on modal close (`Escape`, close button, or backdrop click).
- **Client-Side Auto-Save & Data Erasure ("Clear My Data")**:
  - Implemented debounced silent auto-save (`autoSaveState`) listening to `input` and `change` events across the wizard, persisting non-sensitive selections and checklist ticks to browser `localStorage` (`passportready_answers`, `passportready_checks`).
  - Strict privacy-by-design: zero personal identity records, zero passport numbers, zero DOBs, and zero names are ever saved.
  - Added prominent **"Clear My Data"** button (`#btnClearMyData` and `.btn-clear-data`) in both the wizard header and results action bar.
  - Added `clearAllData()` function wiping local storage, resetting state, hiding results, returning to Step 1, and announcing erasure via screen reader.
  - Translated `"btn_clear_data"` across all 13 supported languages (`en`, `es`, `pt`, `fr`, `de`, `ru`, `zh`, `hi`, `bn`, `ur`, `ar`, `id`, `tr`).
- **WCAG 2.2 AA Focus Indicators**:
  - High-contrast `:focus-visible` styling (`outline: 2px solid var(--forest-base); outline-offset: 2px`).
  - High-contrast `.radio-card:has(input:focus-visible)` and `.filter-pill:focus-visible` focus outlines.
  - Print stylesheet suppressions for `#btnClearMyData` and `.btn-clear-data`.
- **Automated Quality Tests (55 of 55 Tests Passing)**:
  - Added 4 test suites to `test/validate.js` verifying vector SVG icon coverage, screen reader announcers, modal focus trap mechanics, and data erasure/auto-save behavior.

---

## [3.0.0] - Phase 3: SEO & Discoverability (2026-11-24)

### Added
- **Static Country and Service Pages (`/passport/{country}/{service}/`)**:
  - Built static page generation pipeline (`scripts/generate-static-pages.js`) generating 112 static pages across all 27 verified countries and 84 statutory service routes (e.g. `/passport/india/fresh/`, `/passport/united-kingdom/renewal/`, `/passport/united-states/first/`).
  - Generated dedicated country hub pages (`/passport/{country}/`) and a top-level worldwide passport directory (`/passport/`).
  - Each service page includes:
    - Unique `<title>` (50–60 chars) and `<meta name="description">` optimized for search visibility.
    - Canonical links powered by `site.config.js`.
    - Clean breadcrumbs navigation bar (`Home / Directory / {Country} / {Service}`).
    - Full statutory fees table with currency amounts, last verified review dates, and legislative citations.
    - Step-by-step application procedures linked to primary government sources.
    - Required documents checklist with requiredness badges (Required, Conditional, Alternative), statutory conditions, and alternatives.
    - Biometric photo specifications and deep-link to client-side photo validator.
    - Country-specific FAQs with `<details>` accordion elements.
    - Valid Schema.org JSON-LD structured data (`HowTo`, `GovernmentService`, `FAQPage`, `BreadcrumbList`).
- **Domain-Agnostic Site Configuration (`site.config.js` & `js/site-config.js`)**:
  - Centralized site URL resolution with support for `process.env.SITE_URL` override across build tools, generators, and client headers.
  - Added `canonicalUrl(path)` helper ensuring canonical tags and sitemaps work seamlessly across production, staging, and local preview environments.
- **Enhanced Structured Data (Schema.org JSON-LD) on `index.html`**:
  - Implemented multi-schema JSON-LD structured data on `index.html` containing `WebApplication`, `FAQPage` (with 6 authoritative Q&A entries), and `BreadcrumbList`.
- **Comprehensive Sitemap & Robots (`sitemap.xml` & `robots.txt`)**:
  - Generated clean, compliant `sitemap.xml` indexing 118 canonical URLs with zero `#` fragment anchors.
  - Added `xhtml:link` hreflang annotations for all 13 supported languages (`en`, `hi`, `ur`, `fr`, `de`, `ar`, `es`, `pt`, `zh`, `ru`, `id`, `bn`, `tr`, plus `x-default`).
  - Configured `robots.txt` pointing to `Sitemap: https://passport.myoss.in/sitemap.xml`.
- **Automated Test Coverage (51 of 51 Tests Passing)**:
  - Added 4 automated validation suites to `test/validate.js` asserting home title character count (55–60 chars), domain config portability, static page structural integrity, and sitemap/robots compliance.

### Changed
- **Home Page Title & Meta Calibration**:
  - Optimized home page `<title>` from ~83 characters down to exactly 60 characters: `PassportReady — Global Passport Application & Validity Guide`.
  - Refined meta description and synchronized Open Graph and Twitter Cards for optimal search engine snippet display.

---

## [2.0.0] - Phase 2: Global Readiness (2026-11-24)

### Added
- **Name & DOB Discrepancy Analyzer (ICAO 9303 & Cross-Cultural Naming Systems)**:
  - Added 26 transliteration equivalence clusters (`TRANSLITERATION_CLUSTERS`) handling common phoneme/latinization variations (e.g. Mohammed/Muhammad/Mohd/Md, Zhang/Chang, Hussain/Hussein, Choudhary/Chaudhary, Singh/Sing).
  - Added diacritic and umlaut normalization (`cleanAndNormalizeString`: `ä->ae`, `ü->ue`, `ö->oe`, `é->e`).
  - Added Levenshtein fuzzy distance comparison distinguishing minor phonetic typos from substantive name variations.
  - Added Mononym detection (`isMononym: true`) with actionable ICAO Doc 9303 Part 3 machine-readable travel document (MRTD) single-name guidance.
  - Added Name order inversion detection (East Asian family-name-first and Iberian multiple surname conventions).
  - Added Country-specific actionable resolution paths (`getActionableNextSteps`): India (Annexure E self-declaration or Gazette deed poll), United States (22 CFR § 51.25 / DS-5504 certified decree), United Kingdom (HMPO enrolled/unenrolled deed poll), Canada (provincial vital statistics), Australia (state BDM certificate), Malaysia (Jabatan Pendaftaran Negara MyKad alignment), and Indonesia (Disdukcapil / Pengadilan Negeri court decree).
- **Ambiguous Dates & Non-Gregorian Civil Calendars**:
  - Added interactive Date Ambiguity Detector (`checkDateAmbiguity`) identifying ambiguous calendar dates (e.g. `03/04/1990` where day <= 12 and month <= 12) with format selector prompts (`DD/MM/YYYY` vs `MM/DD/YYYY`).
  - Added Non-Gregorian Calendar Converter (`convertAlternateCalendar`) supporting Thai Buddhist Era (พ.ศ. BE - 543), Nepali Bikram Sambat (वि.सं. BS - 57), Persian Solar Hijri (هـ.ش SH + 621), and Islamic Lunar Hijri (هـ AH).
  - Added Approximate & Year-Only Date-of-Birth Guidance (`getApproximateDobGuidance`) with country-specific standards (e.g. MEA default `01/01/YYYY`, US Department of State policy, and ICAO Doc 9303 Part 3 filler characters `XX/XX/YYYY`).
- **13-Language Internationalization (i18n) & RTL Typography**:
  - Expanded locale support from 6 to 13 languages: English (`en`), Hindi (`hi`), Urdu (`ur`), French (`fr`), German (`de`), Arabic (`ar`) + Spanish (`es`), Portuguese (`pt`), Chinese Simplified (`zh`), Russian (`ru`), Indonesian (`id`), Bengali (`bn`), Turkish (`tr`).
  - Enforced 100% key parity across all 304 translation keys across all 13 languages.
  - Generated modular standalone locale files in `locales/{lang}.json` (13 files).
  - Added `I18N_METADATA` exporting language name, native name, reading direction (`ltr` vs `rtl`), and `needs_review: true` human review flags for machine-translated locales.
  - Added high-fidelity localized web fonts in `css/styles.css`: Noto Nastaliq Urdu, Noto Sans Arabic, Noto Sans Devanagari, Noto Sans Bengali, and Noto Sans SC.
  - Implemented bidirectional RTL layout mirroring and icon flipping for Urdu (`ur`) and Arabic (`ar`).
- **Client-Side Biometric Photo Validator & Zero-Network Privacy Shield**:
  - Added China (33x48mm) and Malaysia (35x50mm) photo specifications alongside ICAO standard (35x45mm), US (2x2"), and Canada (50x70mm).
  - Display of head-height percentage bounds, eye line positioning, minimum 300 DPI resolution, upload file-size thresholds (50KB–10MB), and statutory religious/medical headwear regulations.
  - Added automated unit test (Test Suite 47) intercepting `http.request`, `https.request`, and `fetch` to verify zero network packets are transmitted during photo canvas rendering and analysis.
- **60-Destination Entry Validity & Schengen 10-Year Issuance Limit**:
  - Comprehensive international rule dictionary (`DESTINATION_VALIDITY_RULES`) covering 60 worldwide travel destinations.
  - Implemented strict calculation for Schengen Area entry under Article 6(1)(a) of Regulation (EU) 2016/399: enforcing minimum 3 months validity beyond intended departure AND verifying passport was issued within preceding 10 years.
  - Added strict 6-month arrival rules for Southeast Asia, the Middle East, and Africa (TH, ID, SG, MY, AE, SA, EG, VN, etc.).
  - Sourced and implemented US Six-Month Club exemptions (8 CFR § 214.1(a)(3)), UK duration of stay, and bilateral agreements.
- **Missing Statutory Categories & Specialized Travel Flows**:
  - Added 6 dedicated statutory guides to `js/guides-data.js` (total 13 comprehensive guides):
    1. `refugee-stateless-travel-docs`: 1951 Geneva Convention Travel Document & 1954 Stateless Convention; statutory warning regarding Article 1(C) cessation if traveling to country of claimed persecution.
    2. `dual-nationality-guide`: Sourced rules across US, UK, Canada, Australia, India (Section 9 Citizenship Act single-nationality & OCI), Malaysia (Article 24 deprivation), and Japan (Article 14 choice of nationality before age 20).
    3. `adoption-surrogacy-guide`: Hague Adoption Convention compliance, parental court orders, and DNA parentage testing requirements.
    4. `marriage-divorce-name-change`: Marriage certificate self-declaration, decree absolute maiden name restoration, and strict airline booking name matching.
    5. `gender-marker-change`: Self-certification paths in US/Canada (M/F/X), UK Gender Recognition Certificate (GRC), and India Transgender Persons (Protection of Rights) Act 2019 District Magistrate certificate.
    6. `emergency-travel-certificate`: Emergency Travel Document / ETC single-journey repatriation limitations, police report protocols, and urgent travel proof.
  - Extended `PassportRulesEngine.prototype.evaluate` with statutory checklist requirements and critical warning alerts for refugee/stateless applicants, dual citizens, surrogacy cases, gender marker updates, and emergency repatriation.

---

## [1.0.0] - Phase 1: Critical Trust, Legal & Integrity Fixes (2026-11-24)

### Added
- **Legal & Informational Pages (`/about/`, `/methodology/`, `/privacy/`, `/terms/`, `/report/`)**:
  - Replaced all dead `href="#"` footer links with dedicated, accessible standalone pages sharing the site's design system.
  - `/about/`: Mission statement, civic tech open-source background, and strict government independence disclosure.
  - `/methodology/`: Authoritative source hierarchy (Tier 1 Primary Government Authorities, Tier 2 ICAO/ISO Standards, Tier 3 Prohibited Secondary Sources), verification process, and 180-day review cycles.
  - `/privacy/`: Comprehensive plain-language privacy policy covering GDPR, UK-GDPR, CCPA/CPRA, and India DPDP Act 2023. Explicitly documents zero server-side identity retention, zero tracking cookies, local client-side storage, and non-sensitive URL hash sharing.
  - `/terms/`: Legal disclaimer, non-affiliation with sovereign ministries, limitation of liability, and requirement for users to verify on official government portals.
  - `/report/`: Interactive feedback channel with country selection, issue category, official source URL requirement, description, mailto link builder, and clipboard copy helper.
- **AUDIT_REPORT.md**: Comprehensive audit document tracking issues found, resolved, remaining items, and an audited statutory claims verification table with official government source URLs.
- **Dynamic Country Concession Notice (`#countryConcessionNotice`)**: Displays an explicit, visible notification when an unverified country is selected, explaining that country-specific concessions await statutory verification and standard baseline questions apply.
- **180-Day Stale Rules Warning**: Added automated time-difference calculation to country directory cards that displays `⚠️ Stale (>180d)` if a verified rule pack has not been reviewed within 180 days.
- **Direct Official Source Links on Directory Cards**: Every country card now features a direct, clickable link to the official authority portal.

### Changed
- **Directory Honesty Headline**:
  - Replaced misleading static headline `"249 Countries & Territories Indexed"` with a transparent dynamic breakdown: `"27 Verified · 0 Portal Linked · 222 Awaiting Research"`.
  - Updated card subheadings to show `✓ Verified: YYYY-MM-DD` for verified countries and `⏳ Awaiting verification` for unresearched jurisdictions.
- **Readiness Score Metric Integrity**:
  - Refactored results dashboard score to `"Documents checked: X of Y"` with live amber/red/green progress states as the user checks items in their actionable list.
  - Added wizard completion guardrail in `generateFinalResults()` preventing premature rendering before Step 10 is reached.
  - Added penalty reductions in `PassportRulesEngine` for unconfirmed/unanswered proof questions (`preparationScore -= 25`).
  - Added prominent visual watermark banner to the hero preview card: `⚠️ INTERACTIVE DEMO ONLY · Illustrative example — not your assessment`.
- **Eliminated Cross-Country Field Leakage**:
  - Refactored `index.html` and `js/app.js` with `updateCountrySpecificFormFields()` so `#applicantCategory`, `#urgency`, age labels, and loss replacement tiers are populated dynamically based on the selected country's rule pack.
  - Removed hardcoded Malaysia-only concessions (OKU, Tabung Haji, JIM staff, PMD/PMR, married minor under 17) from global forms.
  - Removed India-only "Tatkaal" wording from global urgency dropdown; Tatkaal is now displayed strictly when India is selected.
  - Replaced ambiguous generic age labels `(under 5 / 6)` and `(under 16 / 18)` with unambiguous, country-specific statutory age categories.
  - Hidden tiered loss replacement penalties for countries with flat replacement fees.
- **FAQ Sourced Citations**:
  - Corrected FAQ Question 1 to remove the sweeping statement `"Under international and constitutional law, passport issuance is an exercise of sovereign state authority..."`, replacing it with exact statutory citations (Indian Passports Act 1967, 8 U.S.C. § 1185, 22 CFR Part 51, HMPO Royal Prerogative).

## [Unreleased] - Phase 5 batch 1
### Fixed
- Pakistan fee table corrected to the official DGIP e-Passport schedule (previous amounts were about half).
- South Africa fees corrected to the 1 Nov 2022 schedule (R600 / R1,200 / R600).
- Italy and Brazil validity text corrected (depends on age).
### Changed
- Fee records now carry honest verification status. Unconfirmed fees show a visible warning, and country pages say "Partially verified: X of Y fees confirmed" instead of "Fully verified".
- Unsupported `effective_date` / `effective_from` values removed.
- Test suite no longer requires an effective date on every Mexico fee record.

## 2026-11-28 — Honest directory + official portal links
- Directory counts now split: 21 fully verified, 6 partially verified (some fees unconfirmed), 147 official portal linked (not audited), 75 awaiting research. Old "27 Verified" headline removed.
- Added official portal links for 147 more countries/territories (101 from search results not yet opened — `link_checked: false`; territories point to the issuing sovereign).
- Added weekly GitHub Action `link-check.yml` (scripts/check-official-links.js) that opens an issue when an official link breaks.
- 2026-11-28 (2): second research pass added 54 more portal links. Totals: 21 fully verified, 6 partial, 201 portal linked, 21 awaiting research.
- 2026-11-28 (3): added Egypt (EG) rule pack as `review_pending`: overseas first-passport/renewal documents and rules from MFA pages; fees and domestic channel not confirmed (shown as "Not confirmed"). Directory: 21 fully verified, 7 partial, 200 linked, 21 awaiting.
- 2026-11-28 (4): Nepal fees replaced with official figures (nepalpassport.gov.np): NPR 12,000/20,000 adult 34/66 pages etc. Old 5,000/10,000 values were not found on any official page and were removed. Nepal now fully verified. BD, MX domestic, IE adult remain unconfirmed (official pages unreachable from our tools).
- 2026-11-29: added review_pending packs for Argentina, Thailand, South Korea, Ghana, China (documents/steps from official pages; unconfirmed fees shown as "Not confirmed"). Colombia and Turkey/Vietnam research blocked or incomplete — not added. Tests now derive pack/directory counts from data. scripts/apply-portal-links.js now also syncs index heading, countries.json and coverage CSV.
- 2026-11-29 (2): added review_pending packs for Turkey, Vietnam (fee conflict between two circulars -> shown as not confirmed), Ethiopia (domestic fees verified from ICS Regulation 550/2024), Colombia (consulate and Bogota fees verified). Russia skipped (only regional sources, no fees); Peru skipped (gob.pe unreachable).
- 2026-11-29 (3): added review_pending packs for Poland, Netherlands (2026 fee ceilings), Uganda, Tanzania, Jamaica (official fee page dated 2015 — flagged). Morocco skipped (passeport.ma/consulat.ma blocked). 42 detailed guides total.
- 2026-11-30: added review_pending packs for Ukraine (DMS 2026 fees verified), Zimbabwe (fees unconfirmed; embassy figures conflict), Zambia, Cameroon, Senegal. Iraq skipped (only Kurdistan-region fee data found; no federal page). 47 detailed guides total.
- 2026-12-01: added review_pending packs for Lebanon, Oman (fees unconfirmed), Portugal (domestic fees unconfirmed), Greece (2026 fees from passport.gov.gr). Jordan and Qatar skipped (official pages unreachable). 51 guides total.
- 2026-12-01 (2): added review_pending packs for Sweden, Norway, Denmark (fees shown as not confirmed pending cross-check), Finland (decree vs police page conflict -> not confirmed), Belgium, Austria. 57 guides total.

## 2026-12-02 — Website polish + SEO
- Fixed broken breadcrumb links on all country/service pages; JSON-LD breadcrumbs unchanged.
- Static pages: responsive header, mobile fee cards, quick-facts strip, on-page navigation, related-country links, skip link, print styles; internal reviewer notes moved into a collapsed "Research notes" block with jargon removed; amounts formatted (EUR 62.50).
- /passport/ is now a full static, crawlable directory of all 249 countries/territories with search, A–Z jump links, status and official-portal links (supports ?q=).
- Homepage: hero country search (jumps straight to a guide or the directory), mobile menu (was missing), crawlable links to all country guides, WebSite+Organization JSON-LD with SearchAction, robots meta; beta notice text corrected (57 countries); removed a CSP-blocked inline handler; directory cards link to full guides.
- Honest wording on static pages (no "verified" claim where fees are unconfirmed). New data/guide-slugs.js is generated with the pages. Cache version 20261202_01.
- 2026-12-02 (2): added /passport/avoid-scams/ (how to spot fake passport sites, FAQ schema), linked from homepage footer, directory and all generated page footers; included in sitemap. Measured payload: gzip total ~350 KB for all JS/data, so no lazy-loading change needed.
- 2026-12-04: added review_pending packs for Switzerland, Czechia, Bulgaria, Croatia, Hungary, Romania. All their fees are shown as "Not confirmed" (fee pages were only readable through summaries). 63 guides total.

## 2026-12-05
- Added review_pending packs for Chile, Ecuador, Kuwait, Bahrain, Algeria (68 total). All fees unverified; official sites were blocked, so some rules come from consular pages. Tunisia not added (no official source readable). Beta notice updated to 68.
- Added Bhutan (69 packs). Jordan (renewal only), Myanmar (one embassy page), Morocco, Qatar, Peru skipped: official sources unreadable.

## 2026-12-05 (languages)
- Added localized guide pages /hi, /es, /ar for language-matched countries (IN; ES MX AR CO CL EC; EG SA AE KW BH OM DZ LB): 56 pages. Labels, headings, fee warnings and FAQ translated (machine draft, native review recommended); official document/step text stays English and each page says so. hreflang alternates added on English and localized pages; sitemap includes them. Skip-link CSS fixed for RTL.
- English guide pages for localized countries now show a visible language switch (Hindi / Español / العربية).
- Added Slovakia, Slovenia, Uruguay, Estonia (73 packs; all fees unverified, EE renewal is an honest stub). Lithuania and Costa Rica skipped: official sources unreadable. Beta notice now 73.
- Added French (FR BE SN CM), Portuguese (BR PT) and German (DE AT) localized guide pages: 26 more pages (82 localized total). Machine-drafted; native review recommended.

## 2026-12-06 (first view)
- Homepage first view reworked: outcome-focused headline, country search as the main action, popular-country chips, "what you get" card replaces the fake 85% demo score, shorter beta notice (no stale count), compact mobile header/banner, nav no longer overflows at 1000-1280px. Cache-buster 20261206_01.
- Directory on the homepage now shows 24 countries at a time (guided countries first) with "Show 48 more" / "Show all"; mobile page height cut from ~70,000px to ~23,000px. Cache-buster 20261206_02.
- Country search now understands names in 12 languages and ignores accents (hero search, homepage directory, /passport/ directory). New js/country-names.js (browser Intl data). Cache-buster 20261206_03.
- New "Common problems to avoid" section (with final-check checklist and "if returned or refused" info) on India, US and UK guide pages. Sourced only from official pages (Passport Seva booklet/FAQs, travel.state.gov, gov.uk); data in data/common-issues.json. Wording says this is not a complete list of rejection reasons.
- "Common problems to avoid" extended to Pakistan (9), Nigeria (7), Philippines (6, embassy FAQ only), Canada (10), Australia (9), UAE (4). Unverified after-refusal info is not shown.
- Common problems section added for Sri Lanka (8), Kenya (6), Ghana (5), Malaysia (6), Indonesia (7); Bangladesh skipped (official pages unreadable). Total 14 countries.
- Added GoatCounter visit counter (passport.goatcounter.com): js/analytics.js loads it only when Do Not Track is off and not on localhost; CSP allows only gc.zgo.at + passport.goatcounter.com; privacy policy section 4 discloses it. Counter on all page types incl. localized pages.
- SEO: keyword-focused titles (country + "Passport: Requirements, Fees & How to Apply (2026)"), new homepage title/description, 157 country pages for countries with an official portal but no detailed guide yet (official link + preparation list + FAQ; the 19 countries with no portal are not indexed), per-page lastmod in sitemap (503 URLs).
- Site restructured from one long page into a small home page plus separate pages: /checker/, /tools/, /directory/, /guides/ (home now has "What would you like to do?" cards; FAQ and country links stay on home). Nav/footers/generated/legal pages relinked; each new page has its own title, description, canonical, h1; directory card click opens /checker/?country=..; tests read the home + new pages together; sitemap 507 URLs; fixed raw "btn_open_portal" text in the checker.
- Checker: 9 panes now shown as 5 screens (STEP n OF 5); the blank "step 10" is gone, last screen button generates the checklist directly. Guide pages: new "In short" box (what you need / cost / time / where to apply) built only from existing data.
