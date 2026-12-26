// Clean Editorial Portfolio — ALL 50 Assets Included (Zero Missing!)

const SEO_REPORTS = [
  { src: 'assets/seo-revenue-ga4.jpg', title: 'GA4 Organic Revenue Growth', sub: 'SAR 309K → SAR 726.6K · 1.29M Key Events', tag: '+135.2%' },
  { src: 'assets/seo-acquisition.jpg', title: 'GA4 User Acquisition Report', sub: 'New organic users: 34K → 61K', tag: '+79.1%' },
  { src: 'assets/seo-gsc-growth.jpg', title: 'Google Search Console (6mo)', sub: '27.6K → 56.2K Clicks · 4.36M Impressions', tag: '+103.6%' },
  { src: 'assets/seo-indexing.jpg', title: 'Page Indexing Recovery', sub: '497 → 1,510 valid indexed pages', tag: '+203.8%' },
  { src: 'assets/seo-pagespeed.jpg', title: 'Core Web Vitals & PageSpeed', sub: 'Mobile Score 17 → 46 · LCP 19.4s → 4.4s', tag: '-77% LCP' },
  { src: 'assets/seo-overview-semrush.jpg', title: 'Semrush Organic Overview', sub: 'Traffic value SAR 18.1K → SAR 35.9K', tag: '+98%' },
  { src: 'assets/seo-keywords-semrush.jpg', title: 'Semrush Ranking Keywords', sub: 'Keywords expanded from 1.2K → 1.5K', tag: '1.5K KWs' },
  { src: 'assets/seo-serp-1.jpg', title: 'Google SERP Rankings (#1–#3)', sub: 'Top positions for baby strollers & travel gear', tag: 'Top 3' },
  { src: 'assets/seo-serp-2.jpg', title: 'Google SERP Rankings (More)', sub: 'Additional high-intent Saudi commercial keywords', tag: 'Top 3' },
  { src: 'assets/seo-ai-overview.jpg', title: 'Google AI Overview Visibility', sub: 'Featured brand citations for Latafah', tag: 'AI SEO' },
];

const ADS_REPORTS = [
  { src: 'assets/ads-meta-overview.jpg', ad: 'meta', title: 'Meta Ads Manager (FB & IG)', sub: '57,407 SAR Spend · 1,601 Purchases · 1.66M SAR Sales', tag: '28.8x ROAS' },
  { src: 'assets/ads-snapchat-comparison.jpg', ad: 'snap', title: 'Snapchat YoY Growth (2025 vs 2024)', sub: 'ROAS 13.77x → 21.87x · CPA down 24.1%', tag: '+58.6% ROAS' },
  { src: 'assets/ads-snapchat-campaigns.jpg', ad: 'snap', title: 'Snapchat Overall Campaigns', sub: '$25,376 Spend · 5,474 Purchases · $555K Value', tag: '21.87x ROAS' },
  { src: 'assets/ads-snapchat-nationalday.jpg', ad: 'snap', title: 'Snapchat National Day 95', sub: 'Spend $4,339 · 1,027 Purchases · $112,185 Sales', tag: '25.85x ROAS' },
  { src: 'assets/ads-tiktok-overview.jpg', ad: 'tiktok', title: 'TikTok Ads Overview', sub: '38,497 SAR Spend · 1,356 Purchases · 604K SAR', tag: '15.69x ROAS' },
  { src: 'assets/ads-tiktok-camp1.jpg', ad: 'tiktok', title: 'TikTok Campaign Breakdown 1', sub: 'Sales 23/4: 662 purchases · 303,834 SAR', tag: '19.51x ROAS' },
  { src: 'assets/ads-tiktok-camp2.jpg', ad: 'tiktok', title: 'TikTok Campaign Breakdown 2', sub: 'Founding Day: 123 purchases · 59,510 SAR', tag: '11.60x ROAS' },
  { src: 'assets/ads-tiktok-nationalday.jpg', ad: 'tiktok', title: 'TikTok National Day 95', sub: '367 Conversions · 147,578 SAR Value', tag: '19.25x ROAS' },
  { src: 'assets/ads-google-overview.jpg', ad: 'google', title: 'Google Ads Account Overview', sub: '4.78M Impressions · 82,434 Clicks · 0.80 SAR CPC', tag: 'Overview' },
  { src: 'assets/ads-google-campaigns.jpg', ad: 'google', title: 'Google Ads Campaigns Summary', sub: '77,975 SAR Spend · 2,613 Purchases · 916.6K SAR', tag: '11.76x ROAS' },
  { src: 'assets/ads-google-nationalday.jpg', ad: 'google', title: 'Google Ads National Day 95', sub: 'Spend 22,813 SAR · 985 Purchases · 342.4K SAR', tag: '15.01x ROAS' },
];

const BANNERS = [
  { src: 'assets/banner-national-day.jpg', cat: 'national', title: 'National Day 95 — Hero Banner', tag: 'National Day' },
  { src: 'assets/banner-founding-day-1.jpg', cat: 'founding', title: 'Founding Day — Main Banner', tag: 'Founding Day' },
  { src: 'assets/banner-founding-day-2.jpg', cat: 'founding', title: 'Founding Day — Promo TS26', tag: 'Founding Day' },
  { src: 'assets/banner-ramadan.jpg', cat: 'ramadan', title: 'Ramadan Kareem — Store Banner', tag: 'Ramadan' },
  { src: 'assets/banner-eid.jpg', cat: 'eid', title: 'Eid Al-Adha — Campaign Banner', tag: 'Eid Al-Adha' },
  { src: 'assets/banner-friday.jpg', cat: 'friday', title: 'Latafah Friday — Hero Banner', tag: 'Friday Sale' },
  { src: 'assets/banner-payday.jpg', cat: 'payday', title: 'Payday Offers — Clean Editorial', tag: 'Payday' },
  { src: 'assets/banner-clearance.jpg', cat: 'clearance', title: 'Year-End Clearance — Up to 90%', tag: 'Clearance' },
];

const POSTERS = [
  { src: 'assets/poster-national-day-1.jpg', cat: 'national', title: 'National Day — Car Seat', tag: 'Story' },
  { src: 'assets/poster-national-day-2.jpg', cat: 'national', title: 'National Day — Travel Stroller', tag: 'Story' },
  { src: 'assets/poster-national-day-3.jpg', cat: 'national', title: 'National Day — Heritage', tag: 'Story' },
  { src: 'assets/poster-national-day-4.jpg', cat: 'national', title: 'National Day — Flash Offer', tag: 'Story' },
  { src: 'assets/poster-founding-1.jpg', cat: 'founding', title: 'Founding Day — Glow', tag: 'Story' },
  { src: 'assets/poster-founding-2.jpg', cat: 'founding', title: 'Founding Day — Our Story', tag: 'Story' },
  { src: 'assets/poster-founding-3.jpg', cat: 'founding', title: 'Founding Day — Camp', tag: 'Story' },
  { src: 'assets/poster-ramadan-1.jpg', cat: 'ramadan', title: 'Ramadan — Light Edition', tag: 'Story' },
  { src: 'assets/poster-ramadan-2.jpg', cat: 'ramadan', title: 'Ramadan — Midnight Gold', tag: 'Story' },
  { src: 'assets/poster-eid-1.jpg', cat: 'eid', title: 'Eid Al-Adha — Story', tag: 'Story' },
  { src: 'assets/poster-friday-1.jpg', cat: 'friday', title: 'Latafah Friday — Cream', tag: 'Story' },
  { src: 'assets/poster-friday-2.jpg', cat: 'friday', title: 'Latafah Friday — Studio', tag: 'Story' },
  { src: 'assets/poster-friday-3.jpg', cat: 'friday', title: 'Latafah Friday — Bold', tag: 'Story' },
  { src: 'assets/poster-payday-1.jpg', cat: 'payday', title: 'Payday — Earth Tones', tag: 'Story' },
  { src: 'assets/poster-payday-2.jpg', cat: 'payday', title: 'Payday — Sage Teal', tag: 'Story' },
  { src: 'assets/poster-payday-3.jpg', cat: 'payday', title: 'Payday — Daylight', tag: 'Story' },
  { src: 'assets/poster-clearance-1.jpg', cat: 'clearance', title: 'Clearance — Pastel', tag: 'Story' },
  { src: 'assets/poster-clearance-2.jpg', cat: 'clearance', title: 'Clearance — Olive', tag: 'Story' },
  { src: 'assets/poster-clearance-3.jpg', cat: 'clearance', title: 'Clearance — Promo Card', tag: 'Post' },
];

let lbList = [];
let lbIdx = 0;

function renderReports(id, items, dataKey) {
  const el = document.getElementById(id);
  el.innerHTML = items.map((r, i) => `
    <button type="button" class="report-card" ${dataKey ? `data-${dataKey}="${r[dataKey]}"` : ''} data-src="${r.src}" data-cap="${r.title} — ${r.sub}">
      <div class="report-img"><img src="${r.src}" alt="${r.title}" /></div>
      <div class="report-cap">
        <div><strong>${r.title}</strong><small>${r.sub}</small></div>
        <span class="report-tag">${r.tag}</span>
      </div>
    </button>
  `).join('');
}

function renderArt(id, items) {
  const el = document.getElementById(id);
  el.innerHTML = items.map(it => `
    <button type="button" class="art-card" data-cat="${it.cat}" data-src="${it.src}" data-cap="${it.title}">
      <div class="art-img-wrap"><img src="${it.src}" alt="${it.title}" /></div>
      <div class="art-cap"><strong>${it.title}</strong><span>${it.tag}</span></div>
    </button>
  `).join('');
}

function openLb(items, idx) {
  lbList = items; lbIdx = idx;
  updateLb();
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function updateLb() {
  const it = lbList[lbIdx];
  if (!it) return;
  document.getElementById('lbImg').src = it.src;
  document.getElementById('lbCap').textContent = `${it.cap} (${lbIdx + 1}/${lbList.length})`;
}
function closeLb() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}
function bindLb() {
  document.querySelectorAll('[data-src]').forEach(el => {
    el.addEventListener('click', () => {
      const scope = el.closest('.reports-grid, .banners-grid, .posters-grid') || document;
      const visible = [...scope.querySelectorAll('[data-src]:not(.hidden)')];
      openLb(visible.map(n => ({ src: n.dataset.src, cap: n.dataset.cap })), Math.max(0, visible.indexOf(el)));
    });
  });
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  clearTimeout(window.__tt); window.__tt = setTimeout(() => t.classList.remove('show'), 2000);
}

document.addEventListener('DOMContentLoaded', () => {
  renderReports('seoReportsGrid', SEO_REPORTS);
  renderReports('adsReportsGrid', ADS_REPORTS, 'ad');
  renderArt('bannersGrid', BANNERS);
  renderArt('postersGrid', POSTERS);
  bindLb();

  // Scroll bar + reveals
  const bar = document.getElementById('scrollBar');
  window.addEventListener('scroll', () => {
    const m = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = `${m > 0 ? (window.scrollY / m) * 100 : 0}%`;
  }, { passive: true });
  const obs = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) en.target.classList.add('in'); });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

  // Ads filter
  document.querySelectorAll('#adsFilterTabs .tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#adsFilterTabs .tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const v = btn.dataset.ad;
      document.querySelectorAll('#adsReportsGrid .report-card').forEach(c => {
        c.classList.toggle('hidden', v !== 'all' && c.dataset.ad !== v);
      });
    });
  });

  // Design filter
  document.querySelectorAll('#designFilterTabs .tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#designFilterTabs .tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const v = btn.dataset.cat;
      document.querySelectorAll('.art-card').forEach(c => {
        c.classList.toggle('hidden', v !== 'all' && c.dataset.cat !== v);
      });
    });
  });

  // Theme & Lang
  document.getElementById('themeBtn').addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    document.getElementById('themeBtn').textContent = next === 'dark' ? '☀' : '☾';
  });
  let lang = 'en';
  document.getElementById('langBtn').addEventListener('click', () => {
    lang = lang === 'en' ? 'ar' : 'en';
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.getElementById('langBtn').textContent = lang === 'ar' ? 'EN' : 'AR';
    document.querySelectorAll('[data-en][data-ar]').forEach(el => {
      el.textContent = lang === 'ar' ? el.getAttribute('data-ar') : el.getAttribute('data-en');
    });
  });

  // Copy & Print
  document.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); } catch {}
    showToast(`Copied: ${b.dataset.copy}`);
  }));
  ['pdfBtn', 'pdfBtn2'].forEach(id => document.getElementById(id)?.addEventListener('click', () => window.print()));

  // Lightbox
  document.getElementById('lbClose').addEventListener('click', closeLb);
  document.getElementById('lbPrev').addEventListener('click', () => { lbIdx = (lbIdx - 1 + lbList.length) % lbList.length; updateLb(); });
  document.getElementById('lbNext').addEventListener('click', () => { lbIdx = (lbIdx + 1) % lbList.length; updateLb(); });
  document.getElementById('lightbox').addEventListener('click', e => { if (e.target.id === 'lightbox') closeLb(); });
  document.addEventListener('keydown', e => {
    if (!document.getElementById('lightbox').classList.contains('open')) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') document.getElementById('lbPrev').click();
    if (e.key === 'ArrowRight') document.getElementById('lbNext').click();
  });
});
