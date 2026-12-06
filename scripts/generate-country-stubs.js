/**
 * Lightweight pages for countries that have an official passport portal on file but no detailed guide yet.
 * They answer "{country} passport official website / how to apply" honestly: official link, authority,
 * a short generic preparation list, scam warning and a way to request the full guide.
 * Countries with no portal found yet are NOT given an indexable page.
 */
const fs = require('fs');
const path = require('path');

function slugify(name) {
  return String(name).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/&/g, ' and ').replace(/['’.]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

// iso2 -> slug for stub countries (stable, collision-free)
function buildStubSlugs(allCountries, fullSlugs) {
  const used = new Set(Object.values(fullSlugs));
  const out = {};
  allCountries.filter(c => !fullSlugs[c.alpha2] && c.authority_url).sort((a, b) => a.name.localeCompare(b.name)).forEach(c => {
    let s = slugify(c.name);
    if (!s || used.has(s)) s = s + '-' + c.alpha2.toLowerCase();
    used.add(s);
    out[c.alpha2] = s;
  });
  return out;
}

function run(api, stubSlugs, generatedUrls) {
  const { generatePageHtml, escapeHtml: esc, siteConfig, ROOT_DIR, allCountries } = api;
  let n = 0;
  for (const c of allCountries) {
    const slug = stubSlugs[c.alpha2];
    if (!slug) continue;
    const dir = path.join(ROOT_DIR, 'passport', slug);
    fs.mkdirSync(dir, { recursive: true });
    const reviewed = c.last_source_reviewed || '2026-11-28';
    const name = c.name;
    const authority = c.authority_label || 'Official passport authority';
    const note = c.notes && /^Passports for this territory/i.test(c.notes) ? `<p class="lang-note">${esc(c.notes)}</p>` : '';
    const faqs = [
      [`Where can I apply for a ${name} passport?`, `Apply only through the official passport authority: ${authority}. The official link is on this page. PassportReady does not take applications or payments.`],
      [`How much does a ${name} passport cost?`, `We have not confirmed ${name} passport fees on an official page yet, so we do not list an amount. Check the fee schedule on the official portal before you pay, and be careful with sites that ask for much more.`],
      [`Does PassportReady have a full ${name} guide?`, `Not yet. This page links to the official source and gives a general preparation list. If you can help confirm ${name} passport rules from an official page, use the report link on this page.`]
    ];
    const content = `<article class="content-card">
      <span class="badge-pill" style="background:#e0f2fe;color:#075985;border:1px solid #bae6fd">Official portal linked · detailed guide not available yet</span>
      <h1>${esc(name)} Passport: Official Website and How to Prepare</h1>
      <p class="lead">Find the official ${esc(name)} passport authority and prepare your application. We link to the government source so you do not end up on a fake website.</p>
      ${note}
      <div class="authority-box"><div class="authority-info"><h4>Official passport authority</h4><p>${esc(authority)}</p></div>
        <a href="${esc(c.authority_url)}" target="_blank" rel="noopener" class="btn btn-primary" style="font-size:0.9rem">Official portal ↗</a></div>
      <h2>Before you apply</h2>
      <p style="color:#64748b;font-size:0.9rem">General preparation points. The exact documents and fees for ${esc(name)} are on the official portal above.</p>
      <ul class="final-check" style="list-style:disc;padding-left:20px;display:block">
        <li>Open the official portal above and find the page for your case (first passport, renewal, child, lost passport).</li>
        <li>Read the list of required documents and note which ones must be originals and which can be copies.</li>
        <li>Write your name and date of birth exactly the same way on the form and on every document.</li>
        <li>Check the official photo rules before you have photos taken.</li>
        <li>Check the current fee and the payment methods on the official page, and pay only there.</li>
      </ul>
      <p><a href="../avoid-scams/">How to spot fake passport websites →</a> · <a href="../../#checker">Open the readiness checker</a></p>
      <h2 id="faq">Frequently asked questions</h2>
      <div class="faq-accordion">${faqs.map(f => `<details><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join('')}</div>
      <p style="color:#64748b;font-size:.9rem;margin-top:24px">Official link last checked ${esc(reviewed)}. Wrong or broken link? <a href="../../report/">Tell us</a>.</p>
    </article>`;
    const title = `${name} Passport: Official Website & How to Apply (2026)`;
    const desc = `Official ${name} passport website and authority (${authority}), a short preparation checklist and how to avoid fake passport sites.`;
    const html = generatePageHtml({
      title, metaDescription: desc, canonicalPath: `/passport/${slug}/`,
      breadcrumbs: [{ name: 'Home', url: '../../' }, { name: 'Directory', url: '../' }, { name, url: './' }],
      contentHtml: content, depth: 2,
      jsonLdData: [
        { '@context': 'https://schema.org', '@type': 'GovernmentService', name: `${name} passport`, serviceType: 'Passport', provider: { '@type': 'GovernmentOrganization', name: authority, url: c.authority_url } },
        { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f[0], acceptedAnswer: { '@type': 'Answer', text: f[1] } })) },
        { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.siteUrl + '/' },
          { '@type': 'ListItem', position: 2, name: 'Directory', item: siteConfig.siteUrl + '/passport/' },
          { '@type': 'ListItem', position: 3, name, item: `${siteConfig.siteUrl}/passport/${slug}/` }] }
      ]
    });
    fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf8');
    generatedUrls.push({ loc: `/passport/${slug}/`, priority: '0.4', changefreq: 'monthly', lastmod: reviewed });
    n++;
  }
  console.log(`✓ Generated ${n} country stub pages (official portal + preparation list)`);
}

module.exports = { buildStubSlugs, run, slugify };
