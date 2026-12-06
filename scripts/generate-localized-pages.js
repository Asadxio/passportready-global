/**
 * Generates localized (hi / es / ar) guide pages:
 *   /{lang}/passport/{country}/            hub
 *   /{lang}/passport/{country}/{service}/  service guide
 * Called from generate-static-pages.js main(). Only language-matched countries
 * (see LOCALE_COUNTRIES). Official data text stays English; labels are translated.
 */
const fs = require('fs');
const path = require('path');
const { LOCALE_COUNTRIES, T, fill } = require('./locale-config');

function run(api, generatedUrls) {
  const { generatePageHtml, escapeHtml: esc, fmtMoney, humanize, feeStats, countryRules, siteConfig, COUNTRY_SLUGS, SERVICE_METADATA, ROOT_DIR } = api;
  let count = 0;

  for (const [lang, codes] of Object.entries(LOCALE_COUNTRIES)) {
    const L = T[lang];
    const regionNames = new Intl.DisplayNames([L.intl], { type: 'region' });
    for (const iso2 of codes) {
      const cData = countryRules[iso2];
      if (!cData) continue;
      const slug = COUNTRY_SLUGS[iso2] || iso2.toLowerCase();
      const cName = regionNames.of(iso2) || cData.country_name;
      const base = `/${lang}/passport/${slug}/`;
      const ui = { skip: L.skip, topbar1: L.topbar1, topbar2: L.topbar2, tagline: L.tagline, nav: L.nav, footer: L.footer, footerDisclaimer: L.footerDisclaimer };
      const st = feeStats(cData);
      const reviewed = cData.last_reviewed || '2026';
      const alts = (enPath, localPath) => {
        const a = [{ hreflang: 'en', href: siteConfig.canonicalUrl(enPath) }, { hreflang: 'x-default', href: siteConfig.canonicalUrl(enPath) }];
        for (const l2 of Object.keys(LOCALE_COUNTRIES)) {
          if (LOCALE_COUNTRIES[l2].includes(iso2)) a.push({ hreflang: l2, href: siteConfig.canonicalUrl(`/${l2}${enPath}`) });
        }
        return a;
      };
      const badge = st.unverified === 0
        ? `<span class="badge-pill badge-verified">${esc(fill(L.badgeOk, { d: reviewed }))}</span>`
        : `<span class="badge-pill" style="background:#fef3c7;color:#92400e;border:1px solid #fcd34d">${esc(fill(L.badgePart, { v: st.verified, t: st.total, d: reviewed }))}</span>`;
      const authority = (h, btn) => `<div class="authority-box"><div class="authority-info"><h4>${esc(h)}</h4><p>${esc(cData.authority_name)}</p></div><a href="${cData.official_portal_url}" target="_blank" rel="noopener" class="btn btn-primary" style="font-size:0.9rem">${esc(btn)}</a></div>`;
      const svcMeta = sk => {
        const m = SERVICE_METADATA[sk] || { slug: sk };
        const t = L.svc[sk] || [humanize(sk), humanize(sk), ''];
        return { slug: m.slug, title: t[0], noun: t[1], desc: t[2] };
      };
      const enHub = `/passport/${slug}/`;
      const readEn = enPath => `<p class="lang-note">${esc(L.note)} <a href="${enPath}">${esc(L.readEn)}</a></p>`;

      // ---------- hub ----------
      const cards = Object.keys(cData.services || {}).map(sk => {
        const m = svcMeta(sk);
        return `<a href="${m.slug}/" class="service-nav-card" style="padding:20px"><span class="badge-pill" style="margin-bottom:8px">${esc(L.hubBadge)}</span><h3 style="margin:0 0 8px 0;font-size:1.15rem;color:var(--forest-base)">${esc(m.title)} →</h3><p style="color:#475569;font-size:0.9rem;line-height:1.5">${esc(m.desc)}</p></a>`;
      }).join('');
      const hubContent = `<article class="content-card">${badge}
        <h1>${esc(fill(L.hubH1, { c: cName }))}</h1>
        <p class="lead">${esc(fill(L.hubLead, { c: cName }))}</p>
        ${readEn(enHub)}
        ${authority(L.hubAuthority, L.hubPortal)}
        <h2>${esc(L.hubSelect)}</h2><p style="color:#64748b;margin-bottom:20px">${esc(L.hubSelectSub)}</p>
        <div class="service-nav-grid" style="grid-template-columns:repeat(auto-fit, minmax(280px, 1fr))">${cards}</div>
        <div style="margin-top:40px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:24px"><h3 style="margin:0 0 10px 0;color:var(--forest-dark)">${esc(fill(L.hubFacts, { c: cName }))}</h3>
          <ul style="padding-left:20px;margin:0;line-height:1.7;color:#334155;font-size:0.95rem">
            <li><strong>${esc(L.hubStatusL)}:</strong> ${esc(st.unverified === 0 ? L.hubStatusAll : fill(L.hubStatusPart, { v: st.verified, t: st.total }))}</li>
            <li><strong>${esc(L.hubReview)}:</strong> ${esc(reviewed)}</li>
            <li><strong>${esc(L.hubPriv)}:</strong> ${esc(L.hubPrivT)}</li></ul></div></article>`;
      const hubCrumbs = [{ name: L.home, url: '../../../' }, { name: L.directory, url: '../../../passport/' }, { name: cName, url: './' }];
      fs.mkdirSync(path.join(ROOT_DIR, lang, 'passport', slug), { recursive: true });
      fs.writeFileSync(path.join(ROOT_DIR, lang, 'passport', slug, 'index.html'), generatePageHtml({
        title: fill(L.titleHub, { c: cName }), metaDescription: fill(L.descHub, { c: cName }), canonicalPath: base,
        breadcrumbs: hubCrumbs, contentHtml: hubContent, depth: 3, lang: L.lang, dir: L.dir, og: L.og, ui, alternates: alts(enHub, base),
        jsonLdData: [{ '@context': 'https://schema.org', '@type': 'GovernmentService', name: fill(L.titleHub, { c: cName }), inLanguage: L.lang, provider: { '@type': 'GovernmentOrganization', name: cData.authority_name, url: cData.official_portal_url } }]
      }), 'utf8');
      generatedUrls.push({ loc: base, priority: '0.6', changefreq: 'monthly', lastmod: cData.last_reviewed });
      count++;

      // ---------- service pages ----------
      for (const [sk, sData] of Object.entries(cData.services || {})) {
        const m = svcMeta(sk);
        const fb = (cData.services.first_passport) || {};
        const pick = (k, empty) => (sData[k] && (Array.isArray(sData[k]) ? sData[k].length : true)) ? sData[k] : (fb[k] || empty);
        const feesObj = (sData.fees && (Array.isArray(sData.fees) ? sData.fees.length : (sData.fees.fee_records || Object.keys(sData.fees).length))) ? sData.fees : (fb.fees || null);
        const recs = feesObj ? (Array.isArray(feesObj) ? feesObj : (feesObj.fee_records || [])) : [];
        const docs = pick('documents', []);
        const steps = pick('steps', []);
        const photo = sData.photo_rules || fb.photo_rules || {};
        const proc = sData.processing_times || fb.processing_times || {};
        const cur = (feesObj && feesObj.currency) || (recs[0] && recs[0].currency) || '';

        let feesHtml = '';
        if (recs.length) {
          const rows = recs.map(f => {
            const un = f.verification_status === 'unverified';
            const val = (f.total_payable !== undefined && f.total_payable !== null) ? f.total_payable : f.amount;
            const amt = (val !== undefined && val !== null) ? fmtMoney(f.currency || cur, val) : L.notConfirmed;
            const ver = un ? L.notConfirmed : (f.verification_date || f.date_checked || f.last_reviewed || reviewed);
            return `<tr><td data-label="${esc(L.th[0])}"><strong>${esc(humanize(f.applicant_category || f.fee_type || f.name || ''))}</strong></td>
              <td data-label="${esc(L.th[1])}">${esc(humanize(f.application_channel || f.channel || ''))}</td>
              <td data-label="${esc(L.th[2])}" class="fee-amt${un ? ' fee-unconfirmed' : ''}" dir="ltr">${esc(amt)}${un ? '<br><small>' + esc(L.notConfirmedWarn) + '</small>' : ''}</td>
              <td data-label="${esc(L.th[3])}">${esc(ver)}</td>
              <td data-label="${esc(L.th[4])}" class="fee-cond" dir="auto">${esc(f.applicable_conditions || '')}</td></tr>`;
          }).join('');
          feesHtml = `<h2 id="fees">${esc(fill(L.feesH, { cur }))}</h2>
            <p style="color:#64748b;font-size:0.9rem">${esc(recs.some(x => x.verification_status === 'unverified') ? L.feeNotePart : fill(L.feeNoteAll, { a: cData.authority_name }))} ${esc(L.noMarkup)}</p>
            <div style="overflow-x:auto"><table class="spec-table"><thead><tr>${L.th.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>`;
        }

        const stepsHtml = steps.length ? `<h2 id="steps">${esc(L.stepsH)}</h2><ol style="padding-left:20px;margin-bottom:24px">${steps.map((s, i) => {
          const txt = typeof s === 'string' ? s : s.step;
          const link = s.source_url ? ` <a href="${s.source_url}" target="_blank" rel="noopener" style="font-size:0.8rem;color:var(--forest-base)">${esc(L.src)}</a>` : '';
          return `<li style="margin-bottom:12px;line-height:1.6"><strong>${esc(fill(L.step, { n: i + 1 }))}</strong> <span dir="ltr" style="unicode-bidi:plaintext">${esc(txt)}</span>${link}</li>`;
        }).join('')}</ol>` : '';

        const docsHtml = docs.length ? `<h2 id="documents">${esc(L.docsH)}</h2><p style="color:#64748b;font-size:0.9rem">${esc(L.docsIntro)}</p><div class="checklist-grid">${docs.map(d => {
          const cls = d.requiredness === 'required' ? 'req-required' : (d.requiredness === 'conditional' ? 'req-conditional' : 'req-alternative');
          const lab = L.req[d.requiredness] || L.req.required;
          return `<div class="check-item"><div class="check-item-head"><span class="check-item-title" dir="ltr" style="unicode-bidi:plaintext">${esc(d.document_name)}</span><span class="req-tag ${cls}">${esc(lab)}</span></div>${d.conditions ? `<p style="margin:4px 0 0;font-size:0.85rem;color:#475569;unicode-bidi:plaintext" dir="ltr">${esc(d.conditions)}</p>` : ''}</div>`;
        }).join('')}</div>` : '';

        const photoHtml = photo && photo.dimensions ? `<h2>${esc(L.photoH)}</h2><div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:20px;margin-bottom:24px"><div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(200px, 1fr));gap:12px;font-size:0.95rem">
          <div><strong>${esc(L.photo[0])}:</strong> ${esc(photo.dimensions)}</div>
          <div><strong>${esc(L.photo[1])}:</strong> ${esc(photo.head_percentage || '70%–80%')}</div>
          <div><strong>${esc(L.photo[2])}:</strong> ${esc(photo.background || '')}</div>
          <div><strong>${esc(L.photo[3])}:</strong> ${esc(photo.glasses_allowed ? L.glassesOk : L.glassesNo)}</div>
          <div><strong>${esc(L.photo[4])}:</strong> ${esc(L.recency)}</div></div></div>` : '';

        const procHtml = (proc.routine || proc.expedited) ? `<h2>${esc(L.procH)}</h2><p>${esc(fill(L.procIntro, { a: cData.authority_name }))}</p><ul style="padding-left:20px;margin-bottom:24px">${proc.routine ? `<li><strong>${esc(L.routineL)}:</strong> <span dir="ltr" style="unicode-bidi:plaintext">${esc(proc.routine)}</span></li>` : ''}${proc.expedited ? `<li><strong>${esc(L.urgentL)}:</strong> <span dir="ltr" style="unicode-bidi:plaintext">${esc(proc.expedited)}</span></li>` : ''}</ul>` : '';

        const others = Object.keys(cData.services).filter(k => k !== sk).map(k => { const o = svcMeta(k); return `<a href="../${o.slug}/" class="service-nav-card"><h4>${esc(o.title)} →</h4><p>${esc(o.desc)}</p></a>`; }).join('');
        const otherHtml = others ? `<h2>${esc(fill(L.otherH, { c: cName }))}</h2><div class="service-nav-grid">${others}</div>` : '';

        const faqs = [
          [fill(L.q1, { c: cName, s: m.title }), fill(L.a1, { a: cData.authority_name, u: cData.official_portal_url })],
          [fill(L.q2, { c: cName }), st.unverified === 0 ? fill(L.a2All, { c: cName, t: st.total, d: reviewed }) : fill(L.a2Part, { c: cName, v: st.verified, t: st.total, d: reviewed })]
        ];
        const faqHtml = `<h2 id="faq">${esc(L.faqH)}</h2><div class="faq-accordion">${faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>`;

        const amts = recs.filter(x => x.verification_status !== 'unverified' && x.total_payable != null && Number(x.total_payable) > 0).map(x => Number(x.total_payable));
        const qf = [];
        if (amts.length) { const lo = Math.min(...amts), hi = Math.max(...amts); qf.push([L.qf[0], lo === hi ? fmtMoney(cur, lo) : fmtMoney(cur, lo) + ' – ' + fmtMoney(cur, hi)]); }
        else if (recs.length) qf.push([L.qf[1], L.qf[2]]);
        if (docs.length) qf.push([L.qf[5], String(docs.length)]);
        qf.push([L.qf[6], reviewed]);
        const qfHtml = '<div class="quick-facts">' + qf.map(([k, v]) => `<div class="qf"><b>${esc(k)}</b><span>${esc(v)}</span></div>`).join('') + '</div>';
        const toc = '<nav class="toc">' + [feesHtml && ['fees', L.toc[0]], stepsHtml && ['steps', L.toc[1]], docsHtml && ['documents', L.toc[2]], ['faq', L.toc[3]]].filter(Boolean).map(([id, l]) => `<a href="#${id}">${esc(l)}</a>`).join('') + '</nav>';

        const enSvc = `/passport/${slug}/${m.slug}/`;
        const content = `<article class="content-card">${badge}
          <h1>${esc(fill(L.h1, { c: cName, a: m.noun }))}</h1>
          <p class="lead">${esc(m.desc)}</p>
          ${readEn(enSvc)}
          ${authority(L.authorityH, L.portalBtn)}
          ${qfHtml}${toc}${feesHtml}${stepsHtml}${docsHtml}${photoHtml}${procHtml}${faqHtml}${otherHtml}
          <div style="margin-top:36px;padding-top:20px;border-top:1px solid #e2e8f0;font-size:0.9rem;color:#64748b">${esc(L.jur)}: <strong>${esc(cName)} (${iso2})</strong></div></article>`;
        const crumbs = [{ name: L.home, url: '../../../../' }, { name: L.directory, url: '../../../../passport/' }, { name: cName, url: '../' }, { name: m.title, url: './' }];
        const dir = path.join(ROOT_DIR, lang, 'passport', slug, m.slug);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, 'index.html'), generatePageHtml({
          title: fill(L.titleSvc, { c: cName, s: m.title }), metaDescription: fill(L.descSvc, { c: cName, s: m.title, d: reviewed }),
          canonicalPath: `${base}${m.slug}/`, breadcrumbs: crumbs, contentHtml: content, depth: 4, lang: L.lang, dir: L.dir, og: L.og, ui,
          alternates: alts(enSvc),
          jsonLdData: [{ '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: L.lang, mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }]
        }), 'utf8');
        generatedUrls.push({ loc: `${base}${m.slug}/`, priority: '0.5', changefreq: 'monthly', lastmod: cData.last_reviewed });
        count++;
      }
    }
  }
  console.log(`✓ Generated ${count} localized pages (hi/es/ar)`);
}

module.exports = { run };
