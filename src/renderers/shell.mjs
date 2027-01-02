/**
 * @license MIT
 * ============================================================================
 * src/renderers/shell.mjs — The Stardust Engine (stardust.raggiesoft.com)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW (100-LEVEL JAVASCRIPT GUIDE):
 * What is this file?
 *   This module builds the reusable outer HTML5 document wrapper (`renderCosmicShell`)
 *   and HTML-escaping helper (`escapeHtml`) shared by every page on
 *   `stardust.raggiesoft.com` (70+ static routes in total).
 *
 * What does `renderCosmicShell` put around each page's `bodyHtml`?
 *   1. Flash-Free Theme & Motion Startup (`<head>` inline script):
 *      Synchronously reads `localStorage.getItem('color-scheme')` (Exoplanet Light
 *      vs. Deep Space Dark) and `localStorage.getItem('cosmic-motion')` BEFORE
 *      first paint so returning visitors never experience a theme flash or unwanted
 *      starfield motion.
 *   2. SEO, OpenGraph, Twitter Cards & Schema.org `@graph` JSON-LD:
 *      Clamps titles to <= 60 characters and descriptions to <= 155 characters,
 *      and links `The Stardust Engine` (`MusicGroup`) to its companion novels on
 *      `books.raggiesoft.com`, `Engine Room Records`, and the Sir Patrick Stewart
 *      dedication (`raggiesoft.com/in-memoriam`).
 *   3. Decorative Starfield Layer (`<div class="cosmos-sky" aria-hidden="true">`):
 *      Marked `aria-hidden="true"` so screen readers skip right over the visual
 *      background stars.
 *   4. Sticky Cosmic Header + Dual Accessibility Controls:
 *      Includes both `#theme-toggle` (Exoplanet / Deep Space) and `#motion-toggle`
 *      (Pause / Resume Cosmic Motion), plus the RaggieSoft Network Bar and global
 *      Fictitious Persons & Entities Disclaimer footer.
 * ============================================================================
 */

/**
 * Escapes `&`, `<`, `>`, `"`, and `'` into safe HTML entities so dynamic strings
 * cannot break HTML attributes or inject script tags.
 * (Notice `&` is replaced first so subsequent entity ampersands aren't double-escaped!)
 *
 * @param {string} str
 * @returns {string}
 */
export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Serializes structured data into JSON that cannot prematurely terminate an
 * enclosing HTML `<script type="application/ld+json">` tag.
 *
 * @param {any} data
 * @returns {string}
 */
export function serializeSafeJsonForScript(data) {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

/**
 * Wraps route body HTML inside the complete cosmic HTML5 document shell.
 *
 * @param {Object} opts
 * @param {string} opts.title - Browser tab & social card title (clamped to <= 60 characters).
 * @param {string} opts.description - Search & social summary (clamped to <= 155 characters).
 * @param {string} [opts.canonicalPath='/'] - Route path starting with `/` (or `'/404'`).
 * @param {string} [opts.ogImage] - Full URL to a 1200x630 OpenGraph preview banner.
 * @param {boolean} [opts.noindex=false] - Emits `noindex, follow` on legacy overview/404 pages.
 * @param {string} [opts.sidebarHtml=''] - Optional flush-left (`left: 0`) interior sidebar rail HTML.
 * @param {string} [opts.mobileDrawerExtraHtml=''] - Optional extra mobile drawer `<li>` items when sidebar collapses.
 * @param {string} opts.bodyHtml - Inner `<main id="content">` HTML markup.
 * @returns {string} Complete HTML5 document string.
 */
export function renderCosmicShell({
  title,
  description,
  canonicalPath = '/',
  ogImage = 'https://assets.raggiesoft.com/engine-room-records/artists/the-stardust-engine/social-preview.jpg',
  noindex = false,
  sidebarHtml = '',
  mobileDrawerExtraHtml = '',
  bodyHtml
}) {
  // Enforce strict SEO length budgets (<= 60 char title, <= 155 char description) and escape HTML entities.
  const safeTitle = escapeHtml(title.slice(0, 60));
  const safeDesc = escapeHtml(description.slice(0, 155));
  const cleanOgPath = String(ogImage).split(/[?#]/)[0].toLowerCase();
  const ogImageMime = cleanOgPath.endsWith('.png')
    ? 'image/png'
    : cleanOgPath.endsWith('.webp')
      ? 'image/webp'
      : 'image/jpeg';
  const isErrorPage = canonicalPath === '/404';
  const canonicalUrl = `https://stardust.raggiesoft.com${canonicalPath === '/' ? '' : canonicalPath}`;

  // Add `noindex, follow` only when requested (e.g., `/404` or legacy `/overview` duplicates).
  const robotsMetaHtml = noindex
    ? '\n    <meta name="robots" content="noindex, follow" />'
    : '';
  // Omit canonical link on `/404` error page; include on all real routes.
  const canonicalLinkHtml = isErrorPage
    ? ''
    : `\n    <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`;

  // Primary navigation tabs in the sticky Stardust Engine header.
  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/band', label: 'The Band' },
    { href: '/discography', label: 'Discography' },
    { href: '/emancipation-box-set', label: 'Box Set' },
    { href: '/live-at-the-crucible', label: 'Crucible Live' },
    { href: '/lore', label: 'Lore' },
    { href: '/story', label: 'Story (64)' },
    { href: '/fleet', label: 'Fleet' },
    { href: '/novel', label: 'Novel' }
  ];

  // Build `<li><a>` markup for each nav item, marking active routes (and their child sub-pages,
  // e.g., `/story/nine-figure-refusal/...` -> `/story`) with `aria-current="page"`.
  const navHtml = navItems
    .map((item) => {
      const isCurrent = item.href === canonicalPath || (item.href !== '/' && canonicalPath.startsWith(item.href + '/'));
      return `<li><a href="${item.href}" class="nav-link"${isCurrent ? ' aria-current="page"' : ''}>${escapeHtml(item.label)}</a></li>`;
    })
    .join('\n            ');

  // When `sidebarHtml` is supplied on an interior dossier route (such as `/emancipation-box-set`),
  // pin `<aside class="rs-flush-sidebar">` 100% flush to the left viewport edge (`left: 0`)
  // inside `.rs-interior-shell` directly beneath `<header class="site-header">`.
  const mainShellHtml = sidebarHtml
    ? `<div class="rs-interior-shell">
      <aside class="rs-flush-sidebar" aria-label="Page section navigation">
        ${sidebarHtml}
      </aside>
      <main id="content" class="rs-interior-main" tabindex="-1">
        <div class="container">
          ${bodyHtml}
        </div>
      </main>
    </div>`
    : `<main id="content" class="container" tabindex="-1">
      ${bodyHtml}
    </main>`;

  // Return the complete HTML5 document string (all JS comments kept above this template literal
  // so zero `//` text or commented HTML tags leak into the output webpage).
  return `<!doctype html>
<html lang="en-US" data-bs-theme="dark">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="color-scheme" content="light dark" />
    <script>
      try {
        var storedScheme = localStorage.getItem('color-scheme');
        var validScheme = (storedScheme === 'light' || storedScheme === 'dark') ? storedScheme : null;
        document.querySelector('meta[name="color-scheme"]').content = validScheme || 'light dark';
        var resolvedBsTheme = validScheme
          ? validScheme
          : (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
        document.documentElement.setAttribute('data-bs-theme', resolvedBsTheme);
        if (localStorage.getItem('cosmic-motion') === 'paused') {
          document.documentElement.setAttribute('data-cosmic-motion', 'paused');
        }
      } catch (e) {}
    </script>
    <title>${safeTitle}</title>
    <meta name="description" content="${safeDesc}" />${robotsMetaHtml}${canonicalLinkHtml}
    <meta property="og:locale" content="en_US" />
    <meta property="og:logo" content="https://assets.raggiesoft.com/engine-room-records/artists/the-stardust-engine/band-logo.png" />
    <meta property="og:title" content="${safeTitle}" />
    <meta property="og:description" content="${safeDesc}" />
    <meta property="og:image" content="${escapeHtml(ogImage)}" />
    <meta property="og:image:secure_url" content="${escapeHtml(ogImage)}" />
    <meta property="og:image:type" content="${ogImageMime}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${safeTitle}" />
    <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="The Stardust Engine" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${safeTitle}" />
    <meta name="twitter:description" content="${safeDesc}" />
    <meta name="twitter:image" content="${escapeHtml(ogImage)}" />
    <meta name="twitter:image:alt" content="${safeTitle}" />
    <script type="application/ld+json">${serializeSafeJsonForScript({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          '@id': 'https://raggiesoft.com/#organization',
          name: 'RaggieSoft',
          url: 'https://raggiesoft.com'
        },
        {
          '@type': 'MusicGroup',
          '@id': 'https://stardust.raggiesoft.com/#musicgroup',
          name: 'The Stardust Engine',
          url: 'https://stardust.raggiesoft.com',
          sameAs: [
            'https://music.raggiesoft.com/the-stardust-engine',
            'https://engineroom.raggiesoft.com/artists/the-stardust-engine'
          ],
          genre: ['Progressive Rock', 'Space Rock', 'Arena Rock', 'Synth-Rock'],
          foundingDate: '1986',
          recordLabel: {
            '@type': 'Organization',
            '@id': 'https://engineroom.raggiesoft.com/#organization',
            name: 'Engine Room Records',
            url: 'https://engineroom.raggiesoft.com'
          },
          creator: {
            '@type': 'Person',
            '@id': 'https://michaelpragsdale.com/#michael-ragsdale',
            name: 'Michael P. Ragsdale',
            url: 'https://michaelpragsdale.com'
          },
          subjectOf: [
            {
              '@type': 'Book',
              '@id': 'https://books.raggiesoft.com/stardust-engine#book',
              name: 'The Stardust Engine',
              url: 'https://books.raggiesoft.com/stardust-engine'
            },
            {
              '@type': 'Book',
              '@id': 'https://books.raggiesoft.com/ad-astra#book',
              name: 'Escape Velocity: Ad Astra',
              url: 'https://books.raggiesoft.com/ad-astra'
            },
            {
              '@type': 'Book',
              '@id': 'https://books.raggiesoft.com/erin#book',
              name: 'Before the Distance: John & Erin',
              url: 'https://books.raggiesoft.com/erin'
            },
            {
              '@type': 'Article',
              '@id': 'https://raggiesoft.com/in-memoriam#article',
              headline: 'In Memoriam: Sir Patrick Stewart (July 13, 1940 – October 28, 2026)',
              url: 'https://raggiesoft.com/in-memoriam'
            },
            {
              '@type': 'CreativeWork',
              '@id': 'https://nebulae.raggiesoft.com/#short-film-experience',
              name: 'Escape Velocity (Ad Astra) — Caelum-IV Planetary Survey',
              url: 'https://nebulae.raggiesoft.com/'
            }
          ]
        },
        {
          '@type': 'WebSite',
          '@id': 'https://stardust.raggiesoft.com/#website',
          url: 'https://stardust.raggiesoft.com',
          name: 'The Stardust Engine',
          publisher: { '@id': 'https://raggiesoft.com/#organization' },
          about: { '@id': 'https://stardust.raggiesoft.com/#musicgroup' }
        },
        {
          '@type': 'WebPage',
          '@id': `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: title,
          description: description,
          isPartOf: { '@id': 'https://stardust.raggiesoft.com/#website' },
          primaryImageOfPage: {
            '@type': 'ImageObject',
            url: ogImage
          },
          license: 'https://creativecommons.org/licenses/by-sa/4.0/'
        }
      ]
    })}</script>
    <link rel="icon" type="image/png" href="https://assets.raggiesoft.com/engine-room-records/artists/the-stardust-engine/band-logo.png" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Audiowide&family=Black+Ops+One&family=Great+Vibes&family=Herr+Von+Muellerhoff&family=Mrs+Saint+Delafield&family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Titillium+Web:wght@400;600;700&family=Ubuntu:wght@400;500;700&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="https://assets.raggiesoft.com/common/vendor/bootstrap/bootstrap.min.css" />
    <link rel="stylesheet" href="https://assets.raggiesoft.com/fonts/phosphor/phosphor.min.css" />
    <link rel="stylesheet" href="https://assets.raggiesoft.com/common/css/raggiesoft-logo.css" />
    <link rel="stylesheet" href="/assets/cosmic.css?v=20261226c" />
    <link rel="stylesheet" href="https://assets.raggiesoft.com/common/css/raggiesoft-network.css?v=20261214b" />
    <!-- Google Analytics 4 (GA4) Telemetry Integration (G-P9RG9JVYB6) + Social Click-ID Attribution -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-P9RG9JVYB6"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      (function () {
        var cfg = {};
        var socialEvt = null;
        try {
          var u = new URL(window.location.href);
          var sp = u.searchParams;
          var ref = (document.referrer || '').toLowerCase();
          var fbSrc = ref.indexOf('instagram.com') !== -1 ? 'instagram' : (ref.indexOf('threads.net') !== -1 ? 'threads' : 'facebook');
          var clickMap = [['fbclid', fbSrc, 'social'], ['mibextid', 'facebook', 'social'], ['sfnsn', 'facebook', 'social'], ['fb_source', 'facebook', 'social'], ['fb_ref', 'facebook', 'social'], ['igshid', 'instagram', 'social'], ['igsh', 'instagram', 'social'], ['ttclid', 'tiktok', 'social'], ['li_fat_id', 'linkedin', 'social'], ['twclid', 'x', 'social'], ['rdt_cid', 'reddit', 'social'], ['msclkid', 'bing', 'cpc']];
          for (var i = 0; i < clickMap.length; i++) {
            if (sp.has(clickMap[i][0])) {
              if (!sp.has('utm_source')) cfg.campaign_source = clickMap[i][1];
              if (!sp.has('utm_medium')) cfg.campaign_medium = clickMap[i][2];
              if (!sp.has('utm_campaign')) cfg.campaign_name = clickMap[i][1] + '_share';
              socialEvt = { social_network: clickMap[i][1], click_id_param: clickMap[i][0], landing_path: u.pathname || '/' };
              break;
            }
          }
          var noiseKeys = ['fbclid', 'mibextid', 'sfnsn', 'fb_action_ids', 'fb_action_types', 'fb_source', 'fb_ref', 'igshid', 'igsh', 'ttclid', 'li_fat_id', 'twclid', 'rdt_cid', 'msclkid'];
          var stripped = false;
          for (var j = 0; j < noiseKeys.length; j++) { if (sp.has(noiseKeys[j])) { sp.delete(noiseKeys[j]); stripped = true; } }
          if (stripped) {
            var cleanQuery = sp.toString();
            var cleanRel = u.pathname + (cleanQuery ? '?' + cleanQuery : '') + u.hash;
            cfg.page_location = u.origin + cleanRel;
            var cleanBar = function () { try { if (window.history && typeof window.history.replaceState === 'function') window.history.replaceState(window.history.state, '', cleanRel); } catch (e2) {} };
            if (document.readyState === 'complete') cleanBar(); else window.addEventListener('load', cleanBar, { once: true });
          }
        } catch (e) {}
        gtag('config', 'G-P9RG9JVYB6', cfg);
        if (socialEvt) gtag('event', 'social_click_arrival', socialEvt);
      })();
    </script>
  </head>
  <body>
    <div class="cosmos-sky" aria-hidden="true"></div>
    <a href="#content" class="skip-link">Skip to main content</a>

    <nav class="rs-network-bar" aria-label="RaggieSoft Ecosystem Network">
      <div class="rs-network-bar-inner">
        <span class="rs-network-label">✦ RaggieSoft Network:</span>
        <ul class="rs-network-links">
          <li><a href="https://raggiesoft.com">🌐 Hub</a></li>
          <li><a href="https://nebulae.raggiesoft.com">🌌 Nebulae</a></li>
          <li><a href="https://books.raggiesoft.com">📚 Books</a></li>
          <li class="rs-network-dropdown">
            <button type="button" class="rs-network-dropdown-toggle is-active" aria-expanded="false" aria-haspopup="true">
              <span aria-hidden="true">⚙️</span>
              <span>Engine Room</span>
              <span class="rs-network-caret" aria-hidden="true">▾</span>
            </button>
            <ul class="rs-network-dropdown-menu" role="menu" aria-label="Engine Room Records &amp; Band Roster">
              <li role="none"><a role="menuitem" href="https://engineroom.raggiesoft.com">⚙️ Engine Room Records Hub</a></li>
              <li role="none"><a role="menuitem" href="https://music.raggiesoft.com">🎧 RaggieSoft Engine Room</a></li>
              <li role="none"><a role="menuitem" href="https://engineroom.raggiesoft.com/artists">🎸 All Artists Directory (7)</a></li>
              <li role="none"><a role="menuitem" href="https://engineroom.raggiesoft.com/isrc">🏷️ Official ISRC Registry (QTAHP)</a></li>
              <li role="none"><a role="menuitem" href="https://engineroom.raggiesoft.com/dsp-verification">🔍 DSP Verification Ledger</a></li>
              <li class="rs-network-dropdown-divider" role="separator"></li>
              <li class="rs-network-dropdown-header" role="presentation">✦ Band Roster (A–Z)</li>
              <li role="none"><a role="menuitem" href="https://engineroom.raggiesoft.com/artists/crimson-node">🔴 Crimson Node</a></li>
              <li role="none"><a role="menuitem" href="https://engineroom.raggiesoft.com/artists/firelight">🔥 Firelight</a></li>
              <li role="none"><a role="menuitem" href="https://engineroom.raggiesoft.com/artists/fractured-prisms">💎 Fractured Prisms</a></li>
              <li role="none"><a role="menuitem" href="https://engineroom.raggiesoft.com/artists/mana-canvas">🎨 Mana Canvas</a></li>
              <li role="none"><a role="menuitem" href="https://engineroom.raggiesoft.com/artists/the-arctic-symphony-project">❄️ The Arctic Symphony Project</a></li>
              <li role="none"><a role="menuitem" href="https://engineroom.raggiesoft.com/artists/the-paper-wall">🧱 The Paper Wall</a></li>
              <li role="none"><a role="menuitem" href="https://stardust.raggiesoft.com" class="is-active" aria-current="page">🚀 The Stardust Engine</a></li>
            </ul>
          </li>
          <li><a href="https://corporate.raggiesoft.com">🏢 Corporate</a></li>
          <li><a href="https://storetrainer.raggiesoft.com">💾 StoreTrainer</a></li>
          <li><a href="https://michaelpragsdale.com">👔 Portfolio &amp; Resume</a></li>
        </ul>
      </div>
    </nav>

    <header class="site-header" role="banner">
      <div class="container header-inner">
        <a href="/" class="brand-link" aria-label="The Stardust Engine Cosmic Home">
          <img
            src="https://assets.raggiesoft.com/engine-room-records/artists/the-stardust-engine/band-logo.png"
            alt="The Stardust Engine Rocket-and-Gear emblem"
            class="brand-logo"
            width="36"
            height="36"
          />
          <span class="brand-text">
            <span class="brand-title">The Stardust Engine</span>
            <span class="brand-subtitle">Ad Astra • Blacksburg, VA</span>
          </span>
        </a>

        <button
          type="button"
          class="mobile-menu-toggle"
          id="mobile-menu-toggle"
          aria-expanded="false"
          aria-controls="primary-navigation"
          aria-label="Toggle navigation menu"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>

        <nav id="primary-navigation" class="primary-nav" aria-label="Primary Cosmic Navigation">
          <ul class="nav-links">
            ${navHtml}
            ${mobileDrawerExtraHtml}
            <li>
              <a href="https://music.raggiesoft.com/the-stardust-engine" class="nav-cta" target="_blank" rel="noopener noreferrer">
                🎧 Listen ↗
              </a>
            </li>
            <li>
              <button
                type="button"
                id="theme-toggle"
                class="control-btn"
                aria-label="Toggle between Exoplanet Light Mode and Deep Space Dark Mode"
                title="Switch between Exoplanet Surface (Light) and Deep Space (Dark)"
              >
                <span id="theme-toggle-label">🪐 Theme</span>
              </button>
            </li>
            <li>
              <button
                type="button"
                id="motion-toggle"
                class="control-btn"
                aria-pressed="false"
                aria-label="Pause or resume cosmic starfield animations"
                title="Pause or resume twinkling starfield motion"
              >
                <span id="motion-toggle-label">⏸ Motion</span>
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>

    ${mainShellHtml}

    <footer class="site-footer" role="contentinfo">
      <div class="container">
        <div class="grid-3" style="margin-bottom: 1.5rem;">
          <div>
            <h2 style="font-size: 1rem; margin-bottom: 0.5rem;">The Stardust Engine (ERR-001)</h2>
            <p style="margin: 0 0 0.5rem; font-size: 0.83rem;">
              Named after the very first song Ryan, Cassidy, Evan, and Tyler wrote together at CPI in <strong>1986</strong>—celebrating their shared love of the cosmos (<strong>&ldquo;Stardust&rdquo;</strong>) and the rockets to get you there (<strong>&ldquo;Engine&rdquo;</strong>).
            </p>
            <p style="margin: 0; font-size: 0.8rem;">
              <a href="/about">📜 About</a> • <a href="/story">🗂️ 64 Story Dossiers</a> • <a href="/dsp-verification">🔍 DSP Verification</a> • <a href="/license">⚖️ Licensing</a> • <a href="/contact">✉️ Contact</a> • <a href="https://raggiesoft.com/in-memoriam">✦ Cosmic Dedication (1940–2026)</a>
            </p>
          </div>
          <div>
            <h2 style="font-size: 1rem; margin-bottom: 0.5rem;">RaggieSoft Ecosystem Directory</h2>
            <ul style="list-style: none; padding: 0; margin: 0; font-size: 0.83rem; display: grid; gap: 0.3rem;">
              <li><a href="https://music.raggiesoft.com/the-stardust-engine">🎧 RaggieSoft Engine Room (music.raggiesoft.com)</a></li>
              <li><a href="https://books.raggiesoft.com/stardust-engine">📚 Companion Novel on Book Reader (books.raggiesoft.com/stardust-engine)</a></li>
              <li><a href="https://books.raggiesoft.com/erin">📖 Before the Distance: John &amp; Erin (books.raggiesoft.com/erin)</a></li>
              <li><a href="https://engineroom.raggiesoft.com">⚙️ Engine Room Records (engineroom.raggiesoft.com)</a></li>
              <li><a href="https://nebulae.raggiesoft.com">🌌 The RaggieSoft Nebulae (nebulae.raggiesoft.com)</a></li>
              <li><a href="https://raggiesoft.com">🌐 RaggieSoft Hub (raggiesoft.com)</a></li>
              <li><a href="https://corporate.raggiesoft.com">🏢 RaggieSoft Media (corporate.raggiesoft.com)</a></li>
              <li><a href="https://storetrainer.raggiesoft.com">💾 StoreTrainer Utility (storetrainer.raggiesoft.com)</a></li>
              <li><a href="https://michaelpragsdale.com">👔 Michael P. Ragsdale (michaelpragsdale.com)</a></li>
            </ul>
          </div>
          <div>
            <h2 style="font-size: 1rem; margin-bottom: 0.5rem;">Real-World Imprint Disclosure</h2>
            <p style="margin: 0 0 0.5rem; font-size: 0.83rem;">
              In real life, all music by <strong>The Stardust Engine</strong> is produced and published by <strong>Michael P. Ragsdale</strong> under his real-world creative brand <strong>Engine Room Records</strong> (never &ldquo;Engine Room Records, LLC&rdquo;).
            </p>
            <p style="margin: 0; font-size: 0.8rem;">
              <a href="https://corporate.raggiesoft.com/licensing/commercial">🏢 Commercial Sync Licensing</a> • <a href="https://michaelpragsdale.com">👔 Portfolio &amp; Resume</a>
            </p>
          </div>
        </div>

        <div class="disclaimer-box" role="note" aria-label="Fictitious Persons and Entities Disclaimer">
          <strong>Fictitious Persons, Bands &amp; Entities Disclaimer:</strong> All narrative characters (including Ryan, Cassidy, and Holly O'Connell, Evan and Tyler Wright, John and Erin, and Julian Vance), bands (including The Stardust Engine), universities (including Commonwealth Polytechnic Institute / CPI, The Forgers, and The Crucible), corporations (including OmniCorp, Apex Records, Prairie Coachworks, and Sainte-Claire), transit agencies (Blue Ridge Transit), in-universe legal filings, and any entity with <strong>&ldquo;LLC&rdquo;</strong>, <strong>&ldquo;Trust&rdquo;</strong>, or <strong>&ldquo;Holdings&rdquo;</strong> in its name (including <em>Engine Room Records, LLC</em>, <em>The O'Connell Family Revocable Trust</em>, <em>The O'Connell Family, LLC</em>, <em>Artists First Management, LLC</em>, <em>Stardust Properties, LLC</em>, <em>Stardust Blacksburg, LLC</em>, <em>Stardust Strategic Assets, LLC</em>, <em>Pacific Rim Properties, LLC</em>, <em>Jessica Miller Center, LLC</em>, and <em>Aethelgard Holdings, LLC</em>) are works of fiction. Any resemblance to actual persons (living or dead), businesses, institutions, or events is purely coincidental.
        </div>

        <p style="margin: 0.75rem 0 0; font-size: 0.8rem; color: var(--text-muted);">
          &copy; <span data-rs-copyright-start="2026">${(() => {
            const nyYr = Number.parseInt(
              new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', year: 'numeric' }).format(new Date()),
              10
            );
            return Number.isFinite(nyYr) && nyYr > 2026 ? `2026&ndash;${nyYr}` : '2026';
          })()}</span> Michael P. Ragsdale / Engine Room Records. Code licensed under the
          <a href="https://opensource.org/licenses/MIT" target="_blank" rel="noopener noreferrer">MIT License</a>.
          Creative narrative, song lyrics &amp; 128 kbps MP3 Community Archives licensed under
          <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>;
          320 kbps / Lossless Studio Masters &amp; Story Cinema&trade; All Rights Reserved •
          <a href="https://raggiesoft.com/about/terms">Terms &amp; Licensing</a> •
          <a href="https://raggiesoft.com/about/privacy">Privacy Policy</a> •
          <a href="https://raggiesoft.com/about/ai-disclaimer">AI &amp; Creative Process | RaggieSoft Governance</a>.
        </p>
      </div>
    </footer>

    <script src="/assets/cosmic-client.js?v=20261227a" defer></script>
    <script src="https://assets.raggiesoft.com/common/js/raggiesoft-network.js?v=20261216a" defer></script>
  </body>
</html>`;
}
