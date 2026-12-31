/**
 * @license MIT
 * ============================================================================
 * scripts/build.mjs — The Stardust Engine (stardust.raggiesoft.com)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW (100-LEVEL JAVASCRIPT & NODE.JS SSG GUIDE):
 * What is this file?
 *   This Node.js ES Module is the Static Site Generator (SSG) compiler for
 *   `stardust.raggiesoft.com` (and its 301 redirect alias `thestardustengine.com`).
 *   When `npm run build` executes `node scripts/build.mjs`, it reads our shared
 *   JSON music catalogs and Markdown novel chapters from disk and compiles 100%
 *   finished HTML, CSS, JS, and XML files—requiring zero database at runtime.
 *
 * Data Inputs Read at Build Time:
 *   1. `raggiesoft-assets/engine-room-records/catalog.json` — Filtered to
 *      `artistSlug === 'the-stardust-engine'` for live album & song counts.
 *   2. `raggiesoft-assets/engine-room-records/json/master-catalog.json` — Filtered
 *      to The Stardust Engine for `/dsp-verification` ISRC/UPC tables.
 *   3. `raggiesoft-narratives/books/{stardust-engine,erin}` — Markdown (`*.md`)
 *      scenes and `ovab.json` metadata compiled into the `/novel` Cosmic Reader.
 *   4. `src/data/ported-pages-{1,2}.json` (+ optional `ported-pages.json`) —
 *      64 deep biographical, fleet, CPI transit, and Nine-Figure Refusal
 *      forensic exhibit dossiers (sharded under 550 KB per file so IDE diff
 *      buffers never truncate individual JSON files over 1 MB).
 *   5. `src/styles/cosmic.css` — Dual Exoplanet (Light) / Deep Space (Dark) stylesheet.
 *
 * Dual Static Output & CDN Mirroring:
 *   - Every compiled page and asset is written to BOTH `./dist` and Nuxt 4 Nitro's
 *     `./.output/public` via `writeStaticOutput()`.
 *   - `cosmic.css` and `cosmic-client.js` are ALSO mirrored 1:1 into
 *     `raggiesoft-assets/stardust-engine/{css/cosmic.css,js/cosmic-client.js}`
 *     so the shared `https://assets.raggiesoft.com` CDN stays 100% synchronized!
 * ============================================================================
 */

// Import Node.js built-in filesystem, path, local HTTP server, and URL helpers.
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';

// Import route renderers for core band pages, fleet/novel pages, and the outer HTML shell.
import {
  renderStardustHome,
  renderBandMembersPage,
  renderDiscographyPage,
  renderDeepLorePage
} from '../src/renderers/pages-band.mjs';
import {
  renderFleetPage,
  renderNovelPage
} from '../src/renderers/pages-fleet-and-novel.mjs';
import {
  renderEmancipationBoxSetPage,
  renderEmancipationDiscPages
} from '../src/renderers/pages-emancipation-box-set.mjs';
import {
  renderLiveAtTheCruciblePage,
  renderLiveAtTheCrucibleDiscPages
} from '../src/renderers/pages-live-at-the-crucible.mjs';
import { renderCosmicShell, escapeHtml } from '../src/renderers/shell.mjs';

// Derive directory paths from ES Module `import.meta.url`:
// - `projectRoot`: `.../subdomains/stardust`
// - `distDir`: Standard static output directory (`./dist`)
// - `nitroPublicDir`: Nuxt 4 Nitro static output directory (`./.output/public`)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const distDir = path.join(projectRoot, 'dist');
const nitroPublicDir = path.join(projectRoot, '.output', 'public');

/**
 * Resolves the parent `raggiesoft-servers` (or `/var/www`) directory containing
 * sibling folders `raggiesoft-assets` and `raggiesoft-narratives`.
 *
 * @returns {string} Absolute path to the workspace server root.
 */
function resolveWorkspaceRoot() {
  const candidates = [
    path.resolve(projectRoot, '../../..'),
    path.resolve(projectRoot, '../..'),
    '/var/www'
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(path.join(candidate, 'raggiesoft-assets'))) {
      return candidate;
    }
  }
  throw new Error('Could not locate workspace root containing raggiesoft-assets.');
}

/**
 * Writes a compiled file simultaneously into `./dist` AND `./.output/public`,
 * creating any missing nested subdirectories automatically (`{ recursive: true }`).
 *
 * @param {string} relPath - Relative file path (e.g., `'band/index.html'`).
 * @param {string} content - UTF-8 string contents to write.
 */
function writeStaticOutput(relPath, content) {
  for (const base of [distDir, nitroPublicDir]) {
    const full = path.join(base, relPath);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    fs.writeFileSync(full, content, 'utf-8');
  }
}

/**
 * Generates `/assets/cosmic-client.js` (also mirrored 1:1 to
 * `raggiesoft-assets/stardust-engine/js/cosmic-client.js`).
 *
 * Three Progressive-Enhancement Controls Powered by This Script:
 *   1. Mobile Navigation Drawer (`#mobile-menu-toggle` + `Escape` key support).
 *   2. Cosmic Theme Switcher (`#theme-toggle`): Toggles between **Exoplanet Surface**
 *      (Light Mode) and **Deep Space** (Dark Mode), reverting cleanly to OS auto
 *      mode whenever the user's choice matches `prefers-color-scheme`.
 *   3. Starfield Motion Accessibility Toggle (`#motion-toggle`): Respects the OS
 *      `prefers-reduced-motion: reduce` setting by default AND lets any visitor
 *      manually pause/resume twinkling starfield animations (`data-cosmic-motion="paused"`).
 *
 * @returns {string} Browser-ready JavaScript source code.
 */
function buildCosmicClientJs() {
  return `/**
 * @license MIT
 * ============================================================================
 * cosmic-client.js — Client Progressive Enhancement (stardust.raggiesoft.com)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW (100-LEVEL JAVASCRIPT GUIDE):
 * What is this file?
 *   This client-side script runs in the visitor's browser after HTML parsing
 *   completes (via the defer attribute). Built by buildCosmicClientJs() in
 *   scripts/build.mjs and mirrored 1:1 to both /assets/cosmic-client.js and
 *   raggiesoft-assets/stardust-engine/js/cosmic-client.js.
 *
 * What UI controls does it power?
 *   1. Mobile Hamburger Menu (#mobile-menu-toggle): Expands/collapses the
 *      navigation links on phones/tablets and closes on Escape key press.
 *   2. Exoplanet Light / Deep Space Dark Toggle (#theme-toggle): Updates
 *      meta[name="color-scheme"], html[data-bs-theme], and localStorage so
 *      CSS switches seamlessly between sunlit Exoplanet Horizon and Deep Space.
 *   3. Pause / Resume Cosmic Motion (#motion-toggle): Checks the operating
 *      system's prefers-reduced-motion accessibility setting and lets visitors
 *      toggle html[data-cosmic-motion="paused"] to freeze starfield twinkling.
 * ============================================================================
 */
// Wrap all browser variables inside an IIFE so nothing leaks onto window.
(function () {
  // --- 1. QUERY HEADER & ACCESSIBILITY CONTROL ELEMENTS ---
  var meta = document.querySelector('meta[name="color-scheme"]');
  var themeBtn = document.getElementById('theme-toggle');
  var themeLabel = document.getElementById('theme-toggle-label');
  var motionBtn = document.getElementById('motion-toggle');
  var motionLabel = document.getElementById('motion-toggle-label');
  var mobileToggle = document.getElementById('mobile-menu-toggle');
  var primaryNav = document.getElementById('primary-navigation');
  var printBtns = document.querySelectorAll('[data-dsp-print]');
  for (var pIdx = 0; pIdx < printBtns.length; pIdx++) {
    printBtns[pIdx].addEventListener('click', function () {
      window.print();
    });
  }

  // --- 2. MOBILE NAVIGATION DRAWER & ESCAPE KEY HANDLER ---
  if (mobileToggle && primaryNav) {
    mobileToggle.addEventListener('click', function () {
      var expanded = mobileToggle.getAttribute('aria-expanded') === 'true';
      mobileToggle.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      primaryNav.classList.toggle('is-open', !expanded);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && primaryNav.classList.contains('is-open')) {
        mobileToggle.setAttribute('aria-expanded', 'false');
        primaryNav.classList.remove('is-open');
        mobileToggle.focus();
      }
    });
  }

  // --- 3. EXOPLANET (LIGHT) VS. DEEP SPACE (DARK) THEME TOGGLE ---
  // Reads whether the visitor's OS prefers Dark Mode via CSS MediaQueryList.
  function getSystemScheme() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }

  // Returns any explicit user override saved in localStorage, or falls back to OS preference.
  function getRenderedScheme() {
    var stored = null;
    try {
      stored = localStorage.getItem('color-scheme');
    } catch (e) {}
    if (stored === 'light' || stored === 'dark') {
      return stored;
    }
    return getSystemScheme();
  }

  // Syncs html[data-bs-theme] for Bootstrap utility contrast rules and updates the button badge.
  function updateThemeLabel() {
    var current = getRenderedScheme();
    document.documentElement.setAttribute('data-bs-theme', current);
    if (!themeLabel) return;
    themeLabel.textContent = current === 'dark' ? '🌌 Deep Space' : '🪐 Exoplanet';
  }

  if (themeBtn && meta) {
    updateThemeLabel();
    themeBtn.addEventListener('click', function () {
      var current = getRenderedScheme();
      var target = current === 'dark' ? 'light' : 'dark';
      var sys = getSystemScheme();
      try {
        // Two-state auto-revert: if the newly chosen theme matches the OS setting,
        // remove the stored override so future OS schedule changes take effect naturally.
        if (target === sys) {
          localStorage.removeItem('color-scheme');
          meta.content = 'light dark';
        } else {
          localStorage.setItem('color-scheme', target);
          meta.content = target;
        }
      } catch (e) {
        meta.content = target;
      }
      updateThemeLabel();
    });

    // Synchronize theme changes across multiple open tabs of stardust.raggiesoft.com
    // using a strict ('light' | 'dark') allowlist so untrusted storage values are rejected.
    window.addEventListener('storage', function (e) {
      if (e.key === 'color-scheme') {
        meta.content = (e.newValue === 'light' || e.newValue === 'dark') ? e.newValue : 'light dark';
        updateThemeLabel();
      }
    });
  }

  // --- 4. STARFIELD MOTION ACCESSIBILITY CONTROL (prefers-reduced-motion) ---
  // Check whether the visitor enabled "Reduce Motion" in macOS / Windows / iOS / Android settings.
  var osReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Motion is considered paused if EITHER the OS requests reduced motion OR the
  // html element carries data-cosmic-motion="paused".
  function isMotionPaused() {
    if (osReducedMotion) return true;
    return document.documentElement.getAttribute('data-cosmic-motion') === 'paused';
  }

  // Updates aria-pressed ('true' when paused) for screen readers and swaps the Play/Pause icon.
  function updateMotionLabel() {
    if (!motionLabel || !motionBtn) return;
    var paused = isMotionPaused();
    motionBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
    motionLabel.textContent = paused ? '▶ Motion' : '⏸ Motion';
  }

  if (motionBtn) {
    // Automatically stamp data-cosmic-motion="paused" on startup if OS reduced-motion is active.
    if (osReducedMotion) {
      document.documentElement.setAttribute('data-cosmic-motion', 'paused');
    }
    updateMotionLabel();
    // Toggle between paused and active starfield motion on click and persist in localStorage.
    motionBtn.addEventListener('click', function () {
      var currentlyPaused = document.documentElement.getAttribute('data-cosmic-motion') === 'paused';
      if (currentlyPaused) {
        document.documentElement.removeAttribute('data-cosmic-motion');
        try {
          localStorage.setItem('cosmic-motion', 'active');
        } catch (e) {}
      } else {
        document.documentElement.setAttribute('data-cosmic-motion', 'paused');
        try {
          localStorage.setItem('cosmic-motion', 'paused');
        } catch (e) {}
      }
      updateMotionLabel();
    });
  }

  // --- 5. EMANCIPATION BOX SET 72-SONG LIVE DISC & KEYWORD FILTER ---
  // Progressive enhancement on /emancipation-box-set: filters [data-boxset-track]
  // rows by disc tab and search input while announcing the live count to screen readers.
  var discTabBtns = document.querySelectorAll('[data-boxset-disc-filter]');
  var boxsetSearchInput = document.getElementById('boxset-track-search');
  var boxsetStatusEl = document.getElementById('boxset-filter-status');
  var boxsetTrackRows = document.querySelectorAll('[data-boxset-track]');
  var boxsetDiscSections = document.querySelectorAll('[data-boxset-disc-section]');

  if (boxsetTrackRows.length > 0 && (discTabBtns.length > 0 || boxsetSearchInput)) {
    var activeBoxDisc = 'all';

    function applyBoxSetFilter() {
      var query = boxsetSearchInput ? String(boxsetSearchInput.value || '').trim().toLowerCase() : '';
      var visibleSongs = 0;
      var visibleDiscs = 0;

      for (var dIdx = 0; dIdx < boxsetDiscSections.length; dIdx++) {
        var discSec = boxsetDiscSections[dIdx];
        var secDiscId = discSec.getAttribute('data-boxset-disc-section') || '';
        var discAllowed = activeBoxDisc === 'all' || activeBoxDisc === secDiscId;
        var rowsInDisc = discSec.querySelectorAll('[data-boxset-track]');
        var matchesInThisDisc = 0;

        for (var rIdx = 0; rIdx < rowsInDisc.length; rIdx++) {
          var row = rowsInDisc[rIdx];
          var hay = row.getAttribute('data-search') || '';
          var rowMatch = discAllowed && (!query || hay.indexOf(query) !== -1);
          if (rowMatch) {
            row.removeAttribute('hidden');
            matchesInThisDisc++;
            visibleSongs++;
          } else {
            row.setAttribute('hidden', 'hidden');
          }
        }

        if (matchesInThisDisc > 0) {
          discSec.removeAttribute('hidden');
          visibleDiscs++;
        } else {
          discSec.setAttribute('hidden', 'hidden');
        }
      }

      if (boxsetStatusEl) {
        boxsetStatusEl.textContent =
          'Showing ' +
          visibleSongs +
          ' ' +
          (visibleSongs === 1 ? 'song' : 'songs') +
          ' across ' +
          visibleDiscs +
          ' ' +
          (visibleDiscs === 1 ? 'disc' : 'discs');
      }
    }

    for (var bIdx = 0; bIdx < discTabBtns.length; bIdx++) {
      (function (btn) {
        btn.addEventListener('click', function () {
          activeBoxDisc = btn.getAttribute('data-boxset-disc-filter') || 'all';
          for (var k = 0; k < discTabBtns.length; k++) {
            var isChosen = discTabBtns[k] === btn;
            discTabBtns[k].classList.toggle('is-active', isChosen);
            discTabBtns[k].setAttribute('aria-pressed', isChosen ? 'true' : 'false');
          }
          applyBoxSetFilter();
        });
      })(discTabBtns[bIdx]);
    }

    if (boxsetSearchInput) {
      boxsetSearchInput.addEventListener('input', applyBoxSetFilter);
    }
  }
})();
`;
}

/**
 * Organizes all 64 ported dossiers in `src/data/ported-pages.json` into four
 * narrative groups and returns a 3-column HTML directory grid appended to `/lore` and `/story`.
 *
 * @param {Array<Object>} portedPages
 * @returns {string}
 */
function renderMasterArchiveDirectoryHtml(portedPages) {
  const groups = [
    {
      title: 'The Iron Five — Band Member Dossiers & History',
      filter: (p) => p.route.startsWith('/band/') || p.route === '/about' || p.route === '/contact' || p.route === '/license'
    },
    {
      title: 'Archival Liner Notes & Rolling Sanctuary Fleet Logs',
      filter: (p) => p.route.startsWith('/discography/') || p.route.startsWith('/fleet/')
    },
    {
      title: 'Core Band Lore, CPI Origins, Friction & Ad Astra Voyage',
      filter: (p) => p.route.startsWith('/story') && !p.route.startsWith('/story/nine-figure-refusal')
    },
    {
      title: 'The Nine-Figure Refusal — Complete 19-Exhibit Forensic & Bankruptcy Dossier',
      filter: (p) => p.route.startsWith('/story/nine-figure-refusal')
    }
  ];

  return `
    <section class="section-block mt-5 pt-4 border-top border-secondary-subtle" aria-labelledby="complete-dossier-index-heading">
      <div class="section-header">
        <span class="eyebrow">Master Archival Index • 64 Verified Dossiers</span>
        <h2 id="complete-dossier-index-heading">Complete Stardust Engine Lore &amp; Forensic Exhibit Directory</h2>
        <p style="margin: 0; color: var(--text-secondary);">
          Every single biographical profile, liner-note story, CPI transit log, Ad Astra voyage entry, and bankruptcy exhibit ported 1:1 into the cosmic archive.
        </p>
      </div>
      ${groups
        .map((g) => {
          const items = portedPages.filter(g.filter);
          return `
            <div class="mb-4">
              <h3 class="h5 mb-3" style="color: var(--accent-gold);">${escapeHtml(g.title)} (${items.length})</h3>
              <div class="grid-3">
                ${items
                  .map(
                    (item) => `
                  <article class="card card-accent-cyan">
                    <div>
                      <div class="badge-row">
                        <span class="badge">${escapeHtml(item.route)}</span>
                      </div>
                      <h4 class="h6 fw-bold mb-2"><a href="${item.route}" style="text-decoration: none; color: var(--text-primary);">${escapeHtml(item.title)}</a></h4>
                      <p style="font-size: 0.84rem; color: var(--text-secondary); margin-bottom: 0.85rem;">${escapeHtml(item.description)}</p>
                    </div>
                    <div>
                      <a href="${item.route}" class="btn btn-primary" style="font-size: 0.8rem; padding: 0.4rem 0.8rem;">Open Dossier →</a>
                    </div>
                  </article>`
                  )
                  .join('\n')}
              </div>
            </div>`;
        })
        .join('\n')}
    </section>`;
}

/**
 * Runs the complete static site build for `stardust.raggiesoft.com`:
 *   - Reads `catalog.json`, `master-catalog.json`, `ported-pages.json`, and
 *     the Markdown novels in `raggiesoft-narratives/`.
 *   - Cleans and populates `./dist` and `./.output/public`, while mirroring
 *     `cosmic.css` and `cosmic-client.js` 1:1 into `raggiesoft-assets/stardust-engine/`.
 *   - Renders primary cosmic portals (`/`, `/band`, `/discography`, `/lore`, `/fleet`,
 *     `/novel`, `/dsp-verification`), all 64 ported dossiers, `/404.html`,
 *     `/sitemap.xml`, `/robots.txt`, and the IndexNow verification key.
 */
function buildStardustSite() {
  const workspaceRoot = resolveWorkspaceRoot();
  const catalogPath = path.join(
    workspaceRoot,
    'raggiesoft-assets',
    'engine-room-records',
    'catalog.json'
  );
  const narrativesRoot = fs.existsSync(path.join(workspaceRoot, 'raggiesoft-novels'))
    ? path.join(workspaceRoot, 'raggiesoft-novels')
    : path.join(workspaceRoot, 'raggiesoft-narratives');
  const catalog = fs.existsSync(catalogPath)
    ? JSON.parse(fs.readFileSync(catalogPath, 'utf-8'))
    : [];
  const stardustAlbums = catalog.filter((a) => a.artistSlug === 'the-stardust-engine');

  // Load all ported dossier shards (`ported-pages-1.json`, `ported-pages-2.json`,
  // and any overflow entries in `ported-pages.json`). Sharding keeps each JSON
  // file well under 1 MB so IDE diff-preview buffers never truncate long lines.
  const portedShardNames = ['ported-pages-1.json', 'ported-pages-2.json', 'ported-pages.json'];
  const portedPages = [];
  for (const shardName of portedShardNames) {
    const shardPath = path.join(projectRoot, 'src', 'data', shardName);
    if (fs.existsSync(shardPath)) {
      const parsedShard = JSON.parse(fs.readFileSync(shardPath, 'utf-8'));
      if (Array.isArray(parsedShard)) {
        portedPages.push(...parsedShard);
      }
    }
  }

  const portedByRoute = new Map(portedPages.map((p) => [p.route, p]));
  const archiveIndexHtml = renderMasterArchiveDirectoryHtml(portedPages);

  fs.rmSync(distDir, { recursive: true, force: true });
  fs.rmSync(nitroPublicDir, { recursive: true, force: true });

  const cssContent = fs.readFileSync(path.join(projectRoot, 'src', 'styles', 'cosmic.css'), 'utf-8');
  const clientJsContent = buildCosmicClientJs();
  writeStaticOutput('assets/cosmic.css', cssContent);
  writeStaticOutput('assets/cosmic-client.js', clientJsContent);

  // Sync CSS & JS into raggiesoft-assets/stardust-engine/ for https://assets.raggiesoft.com/ delivery
  const cdnCssDir = path.join(workspaceRoot, 'raggiesoft-assets', 'stardust-engine', 'css');
  const cdnJsDir = path.join(workspaceRoot, 'raggiesoft-assets', 'stardust-engine', 'js');
  fs.mkdirSync(cdnCssDir, { recursive: true });
  fs.mkdirSync(cdnJsDir, { recursive: true });
  fs.writeFileSync(path.join(cdnCssDir, 'cosmic.css'), cssContent, 'utf-8');
  fs.writeFileSync(path.join(cdnJsDir, 'cosmic-client.js'), clientJsContent, 'utf-8');

  const masterCatalogPath = path.join(
    workspaceRoot,
    'raggiesoft-assets',
    'engine-room-records',
    'json',
    'master-catalog.json'
  );
  const masterCatalog = fs.existsSync(masterCatalogPath)
    ? JSON.parse(fs.readFileSync(masterCatalogPath, 'utf-8'))
    : [];
  const stardustTracks = Array.isArray(masterCatalog)
    ? masterCatalog.filter((t) => t.artistSlug === 'the-stardust-engine')
    : [];

  // 1. Primary Cosmic Overview Routes (augmented with deep archive directory links)
  writeStaticOutput('index.html', renderStardustHome(stardustAlbums));
  writeStaticOutput('band/index.html', renderBandMembersPage());
  writeStaticOutput('discography/index.html', renderDiscographyPage(stardustAlbums));
  writeStaticOutput('emancipation-box-set/index.html', renderEmancipationBoxSetPage(stardustAlbums));
  const emancipationDiscPages = renderEmancipationDiscPages(stardustAlbums);
  for (const discPage of emancipationDiscPages) {
    writeStaticOutput(discPage.relFile, discPage.html);
  }
  writeStaticOutput('live-at-the-crucible/index.html', renderLiveAtTheCruciblePage(stardustAlbums));
  const crucibleDiscPages = renderLiveAtTheCrucibleDiscPages(stardustAlbums);
  for (const discPage of crucibleDiscPages) {
    writeStaticOutput(discPage.relFile, discPage.html);
  }
  writeStaticOutput(
    'lore/index.html',
    renderDeepLorePage().replace('</main>', `${archiveIndexHtml}\n    </main>`)
  );
  writeStaticOutput('fleet/index.html', renderFleetPage());
  writeStaticOutput('novel/index.html', renderNovelPage(narrativesRoot));
  writeStaticOutput(
    'dsp-verification/index.html',
    renderCosmicShell({
      title: 'DSP Identity & Copyright Verification | The Stardust Engine',
      description:
        'Official DSP artist profile claim and ISRC chain-of-custody verification for The Stardust Engine (Michael P. Ragsdale / Engine Room Records).',
      canonicalPath: '/dsp-verification',
      bodyHtml: `
        <section class="hero-card" aria-labelledby="stardust-dsp-heading">
          <span class="eyebrow">Official Artist Claim &amp; Chain-of-Custody Verification</span>
          <h1 id="stardust-dsp-heading">DSP Identity &amp; Copyright Verification: The Stardust Engine</h1>
          <p class="lead">
            <strong>Notice to Platform Verification Teams (DistroKid, Apple Music for Artists, Spotify for Artists, Amazon Music, YouTube Music):</strong>
            This official portal confirms that <strong>Michael P. Ragsdale</strong> (<code>dsp.operations@engineroom-records.com</code> • Official US ISRC Agency Registrant ID <code>185611</code>, Allocated Prefix <strong><code>QTAHP</code></strong>) is the sole real-world human creator, songwriter, producer, copyright owner, and authorized claimant for <strong>The Stardust Engine</strong> (${stardustTracks.length} registered sound recordings under the <strong>Engine Room Records</strong> imprint at <a href="https://engineroom-records.com/">engineroom-records.com</a>).
          </p>
          <div style="margin: 1.25rem 0; padding: 1rem 1.25rem; border-radius: 0.75rem; border: 1px solid rgba(255, 215, 0, 0.45); background: rgba(255, 215, 0, 0.08);">
            <h2 style="font-size: 1rem; margin: 0 0 0.4rem 0; color: var(--stardust-gold, #ffd700);">
              🛡️ Dual Timelines Policy (In-Universe Lore Dates vs. Real-World 2026 Production Dates)
            </h2>
            <p style="margin: 0; font-size: 0.92rem; line-height: 1.55;">
              <strong>The Stardust Engine</strong> is a multimedia Rock Opera concept project set between <strong>1986 and 2016</strong>. Historical years in album URLs and lore descriptions (such as <strong>2001</strong> for <em>Midnight Drivers</em> and <strong>2011</strong> for <em>Starfield Calibration</em>) represent fictional <strong>In-Universe Narrative Lore Eras</strong>. <strong>100% of all sound recordings, lyrics, vocal melodies, and studio masters were created and produced in 2026</strong> by <strong>Michael P. Ragsdale</strong> (<code>dsp.operations@engineroom-records.com</code>) under commercial license, with zero third-party samples or stems.
            </p>
          </div>
          <div class="btn-row">
            <a href="https://engineroom.raggiesoft.com/dsp-verification?artist=the-stardust-engine&album=2011-starfield-calibration&track=1-13-the-horizon-line" class="btn btn-primary">
              🏛️ View Track 13 (&ldquo;The Horizon Line&rdquo;) Affidavit on Engine Room Records →
            </a>
            <button type="button" class="btn btn-gold" data-dsp-print="true">
              🖨️ Print / Save Official PDF Verification Dossier
            </button>
          </div>
        </section>

        <section class="section-block" aria-labelledby="horizon-line-verification-heading" style="border: 1px solid rgba(102, 252, 241, 0.4); border-radius: 1rem; padding: 1.5rem; margin-bottom: 2rem; background: rgba(11, 12, 16, 0.75);">
          <div class="section-header" style="margin-bottom: 1rem;">
            <span class="eyebrow">First-Party Remaster Chain of Custody • DistroKid Ref: Z0MB5RT4</span>
            <h2 id="horizon-line-verification-heading">Chain-of-Custody Verification: &ldquo;The Horizon Line&rdquo; (2001 Lore Original &amp; 2011 Lore Remaster)</h2>
            <p style="margin-top: 0.5rem;">
              <strong>1. Original Release (May 1, 2026):</strong> Michael P. Ragsdale released his original song <strong>&ldquo;The Horizon Line&rdquo;</strong> on <em>Midnight Drivers</em> (Catalog ID <code>ERR-001-2001-105</code>, DistroKid ISRC <code>QZWFW2601360</code>, Album UPC <code>825324114857</code>) via DistroKid on <strong>2026-05-01</strong>.<br>
              <strong>2. Independent Third-Party Release (June 23, 2026):</strong> Fifty-three days later, on <strong>2026-06-23</strong>, third-party artist <code>coffeeandpop</code> released a 100% independent Suno AI generation titled <em>&ldquo;Horizon Line&rdquo;</em> (UPC <code>882518230267</code>) that shares only the common title and Suno&rsquo;s synthesized female vocal model.<br>
              <strong>3. First-Party Remaster (October 17, 2026):</strong> Track 13 of <em>Starfield Calibration</em> (<strong>&ldquo;The Horizon Line [Cosmic Tidal Lock Mix]&rdquo;</strong>, Catalog ID <code>ERR-001-2011-113</code>, DistroKid ISRC <code>QTAEZ2618251</code>, Album UPC <code>700299965607</code>, uploaded <strong>2026-10-17</strong>) is a 100% first-party studio remaster of Michael P. Ragsdale&rsquo;s own May 1, 2026 song (<code>ISRC: QZWFW2601360</code>). Neither artist sampled or copied from the other.
            </p>
          </div>
          <div class="table-responsive">
            <table class="table">
              <thead>
                <tr>
                  <th scope="col">Version / Mix</th>
                  <th scope="col">ERR-ID</th>
                  <th scope="col">ISRC</th>
                  <th scope="col">Album &amp; UPC</th>
                  <th scope="col">Lore Era vs. Real Release</th>
                  <th scope="col">Audio &amp; Lyrics Verification</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Original Studio Master</strong><br><small>Track 5 — &ldquo;The Horizon Line&rdquo; (4:26)</small></td>
                  <td><code>ERR-001-2001-105</code></td>
                  <td><code>QZWFW2601360</code></td>
                  <td><em>Midnight Drivers</em><br><span class="badge">UPC: 825324114857</span></td>
                  <td>Lore Era: <strong>2001</strong><br>Real Release: <strong>2026-05-01</strong></td>
                  <td>
                    <a href="https://music.raggiesoft.com/the-stardust-engine/2001-midnight-drivers/the-horizon-line" class="btn btn-primary" style="padding:0.3rem 0.65rem;font-size:0.78rem;">🎧 Listen &amp; View Lyrics (2001 Original) ↗</a>
                  </td>
                </tr>
                <tr>
                  <td><strong>Cosmic Tidal Lock Mix (Remaster)</strong><br><small>Track 13 — &ldquo;The Horizon Line&rdquo; (4:34)</small></td>
                  <td><code>ERR-001-2011-113</code></td>
                  <td><code>QTAEZ2618251</code></td>
                  <td><em>Starfield Calibration</em><br><span class="badge">UPC: 700299965607</span></td>
                  <td>Lore Era: <strong>2011</strong><br>Real Release: <strong>2026-10-17</strong></td>
                  <td>
                    <a href="https://music.raggiesoft.com/the-stardust-engine/2011-starfield-calibration/the-horizon-line" class="btn btn-gold" style="padding:0.3rem 0.65rem;font-size:0.78rem;">🎧 Listen &amp; View Lyrics (2011 Remaster) ↗</a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section class="section-block" aria-labelledby="stardust-isrc-heading">
          <div class="section-header">
            <span class="eyebrow">Registered Works • DistroKid &amp; Suno Commercial Pro Clearance</span>
            <h2 id="stardust-isrc-heading">The Stardust Engine Master ISRC &amp; UPC Registry (${stardustTracks.length} Tracks)</h2>
          </div>
          <div class="table-responsive">
            <table class="table">
              <thead>
                <tr>
                  <th scope="col">ERR-ID</th>
                  <th scope="col">ISRC</th>
                  <th scope="col">Track Title</th>
                  <th scope="col">Album &amp; UPC</th>
                  <th scope="col">Lore / Real Date</th>
                  <th scope="col">Verification Links</th>
                </tr>
              </thead>
              <tbody>
                ${stardustTracks
                  .map(
                    (t) => {
                      const fullTrackTitle =
                        String(t.taggedTitle || '').trim() ||
                        (t.trackVersion && !String(t.trackTitle || '').toLowerCase().includes(String(t.trackVersion).toLowerCase())
                          ? `${t.trackTitle} (${t.trackVersion})`
                          : String(t.trackTitle || ''));
                      return `
                  <tr>
                    <td><code>${escapeHtml(t.err_id || '')}</code><div style="font-size:0.68rem;opacity:0.75;font-family:monospace;">${escapeHtml(t.albumSlug || '')}</div></td>
                    <td><code>${escapeHtml(t.isrc || 'Pending')}</code></td>
                    <td><strong>${escapeHtml(fullTrackTitle)}</strong>${t.trackVersion ? ` <span class="badge">${escapeHtml(t.trackVersion)}</span>` : ''}</td>
                    <td>${escapeHtml(t.albumTitle || '')} ${t.albumUPC ? `<span class="badge">UPC: ${escapeHtml(t.albumUPC)}</span>` : `<span class="badge">Web-Only Archive</span>`}</td>
                    <td>Lore: ${escapeHtml(String(t.loreYear || String(t.albumSlug || '').slice(0, 4) || ''))}<br><small>Real: ${escapeHtml(t.realReleaseDate || '2026')}</small></td>
                    <td style="display:flex;gap:0.35rem;flex-wrap:wrap;">
                      <a href="https://music.raggiesoft.com/the-stardust-engine/${encodeURIComponent(t.albumSlug || '')}/${encodeURIComponent(String(t.trackSlug || '').toLowerCase().replace(/\.mp3$/i, '').replace(/^\d+-\d+-/, '').replace(/^\d+-/, ''))}" class="btn" style="padding:0.25rem 0.55rem;font-size:0.75rem;" target="_blank" rel="noopener noreferrer">🎧 Audio ↗</a>
                      <a href="https://engineroom.raggiesoft.com/dsp-verification?artist=the-stardust-engine&album=${encodeURIComponent(t.albumSlug || '')}&track=${encodeURIComponent(t.trackSlug || '')}" class="btn" style="padding:0.25rem 0.55rem;font-size:0.75rem;" rel="noopener">📄 Affidavit ↗</a>
                    </td>
                  </tr>`;
                    }
                  )
                  .join('\n')}
              </tbody>
            </table>
          </div>
        </section>`
    })
  );

  // 2. Render all ported routes from src/data/ported-pages.json
  const canonicalSitemapRoutes = new Set([
    '/',
    '/band',
    '/discography',
    '/emancipation-box-set',
    ...emancipationDiscPages.map((d) => d.route),
    '/live-at-the-crucible',
    ...crucibleDiscPages.map((d) => d.route),
    '/lore',
    '/fleet',
    '/novel',
    '/dsp-verification'
  ]);
  let portedRenderedCount = 0;
  for (const page of portedPages) {
    if (page.route === '/' || page.route === '/band' || page.route === '/discography') {
      // Also preserve raw legacy overview pages under /archive-overview, /band/overview, /discography/overview
      const altRoute = page.route === '/' ? '/archive-overview' : `${page.route}/overview`;
      const altRelFile = `${altRoute.slice(1)}/index.html`;
      writeStaticOutput(
        altRelFile,
        renderCosmicShell({
          title: page.title,
          description: page.description,
          canonicalPath: page.route,
          ogImage: page.ogImage || undefined,
          noindex: true,
          bodyHtml: page.html
        })
      );
      portedRenderedCount++;
      continue;
    }

    canonicalSitemapRoutes.add(page.route);
    const relFile = `${page.route.slice(1)}/index.html`;
    const bodyContent =
      page.route === '/story' ? `${page.html}\n${archiveIndexHtml}` : page.html;

    writeStaticOutput(
      relFile,
      renderCosmicShell({
        title: page.title,
        description: page.description,
        canonicalPath: page.route,
        ogImage: page.ogImage || undefined,
        bodyHtml: bodyContent
      })
    );
    portedRenderedCount++;
  }

  // 3. Emit accessible consumer-friendly /404.html, robots.txt, sitemap.xml, and IndexNow key
  writeStaticOutput(
    '404.html',
    renderCosmicShell({
      title: 'Page Not Found | The Stardust Engine',
      description: 'The requested Stardust Engine dossier, story file, or fleet log could not be found.',
      canonicalPath: '/404',
      noindex: true,
      bodyHtml: `
        <section class="hero-card" aria-labelledby="stardust-404-heading" style="margin-top: 1.5rem;">
          <span class="eyebrow">The Stardust Engine • Coordinates Not Found</span>
          <h1 id="stardust-404-heading">We Could Not Find That Page</h1>
          <p class="lead">
            The band dossier, story archive, or fleet log you followed may have moved across the Stardust Engine portal or <a href="https://music.raggiesoft.com/the-stardust-engine">RaggieSoft Engine Room</a>.
          </p>
          <div class="btn-row">
            <a href="/" class="btn btn-primary">🚀 Stardust Engine Home</a>
            <a href="/story" class="btn btn-gold">🗂️ Browse All 64 Story Dossiers</a>
            <a href="https://music.raggiesoft.com/the-stardust-engine" class="btn">🎧 Listen in RaggieSoft Engine Room</a>
            <a href="https://books.raggiesoft.com/stardust-engine" class="btn">📚 Read Companion Novel</a>
          </div>
        </section>`
    })
  );

  const todayIso = new Date().toISOString().split('T')[0];
  const sortedRoutes = Array.from(canonicalSitemapRoutes).sort((a, b) => {
    if (a === '/') return -1;
    if (b === '/') return 1;
    return a.localeCompare(b);
  });
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sortedRoutes
    .map((route) => {
      const loc = `https://stardust.raggiesoft.com${route === '/' ? '/' : route}`;
      return `  <url>\n    <loc>${escapeHtml(loc)}</loc>\n    <lastmod>${todayIso}</lastmod>\n  </url>`;
    })
    .join('\n')}\n</urlset>\n`;
  writeStaticOutput('sitemap.xml', sitemapXml);
  writeStaticOutput(
    'robots.txt',
    `User-agent: *\nAllow: /\n\nSitemap: https://stardust.raggiesoft.com/sitemap.xml\n`
  );
  writeStaticOutput('726167676965736f6674696e6465786e.txt', '726167676965736f6674696e6465786e\n');

  console.log(
    `✅ Built stardust.raggiesoft.com static bundle in ${distDir} and ${nitroPublicDir} (${stardustAlbums.length} Stardust Engine albums, ${portedRenderedCount} deep lore dossiers, and ${sortedRoutes.length} sitemap URLs compiled).`
  );
}

// Execute the static build immediately when invoked via `node scripts/build.mjs`.
buildStardustSite();

// Optional zero-dependency HTTP preview server (`npm run dev` / `npm run preview` -> `--serve`).
// Hardened against Path Traversal (`CWE-22`), null-byte injection, symlink escapes,
// unallowed HTTP methods (`405`), and wildcard interface binding (`127.0.0.1` loopback by default).
if (process.argv.includes('--serve')) {
  const port = Number(process.env.PORT || 3005);
  const host = process.env.HOST || '127.0.0.1';
  const realDistRoot = fs.realpathSync(distDir);
  const securityHeaders = {
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'accelerometer=(), camera=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=()',
    'Cross-Origin-Opener-Policy': 'same-origin'
  };
  const server = http.createServer((req, res) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { ...securityHeaders, Allow: 'GET, HEAD', 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('405 Method Not Allowed');
      return;
    }
    let decodedPath = '/';
    try {
      decodedPath = decodeURIComponent((req.url || '/').split('?')[0]);
    } catch {
      res.writeHead(400, { ...securityHeaders, 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('400 Bad Request');
      return;
    }
    if (decodedPath.includes('\0')) {
      res.writeHead(403, { ...securityHeaders, 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('403 Forbidden');
      return;
    }
    const rawSegments = (req.url || '/').split('?')[0].split(/[\\/]/);
    const decodedSegments = decodedPath.split(/[\\/]/);
    if (
      rawSegments.some((seg) => seg === '..' || /^%2e%2e$/i.test(seg)) ||
      decodedSegments.some((seg) => seg === '..')
    ) {
      res.writeHead(403, { ...securityHeaders, 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('403 Forbidden');
      return;
    }
    let candidatePath = path.resolve(realDistRoot, '.' + (decodedPath.startsWith('/') ? decodedPath : '/' + decodedPath));
    if (candidatePath !== realDistRoot && !candidatePath.startsWith(realDistRoot + path.sep)) {
      res.writeHead(403, { ...securityHeaders, 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('403 Forbidden');
      return;
    }
    if (fs.existsSync(candidatePath) && fs.statSync(candidatePath).isDirectory()) {
      candidatePath = path.join(candidatePath, 'index.html');
    } else if (!path.extname(candidatePath) && fs.existsSync(path.join(candidatePath, 'index.html'))) {
      candidatePath = path.join(candidatePath, 'index.html');
    }
    if (!fs.existsSync(candidatePath) || !fs.statSync(candidatePath).isFile()) {
      res.writeHead(404, { ...securityHeaders, 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('404 Not Found');
      return;
    }
    const realCandidate = fs.realpathSync(candidatePath);
    if (realCandidate !== realDistRoot && !realCandidate.startsWith(realDistRoot + path.sep)) {
      res.writeHead(403, { ...securityHeaders, 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('403 Forbidden');
      return;
    }
    const ext = path.extname(realCandidate).toLowerCase();
    const mime =
      ext === '.css'
        ? 'text/css; charset=utf-8'
        : ext === '.js'
          ? 'application/javascript; charset=utf-8'
          : ext === '.json'
            ? 'application/json; charset=utf-8'
            : ext === '.xml'
              ? 'application/xml; charset=utf-8'
              : ext === '.txt'
                ? 'text/plain; charset=utf-8'
                : 'text/html; charset=utf-8';
    res.writeHead(200, { ...securityHeaders, 'Content-Type': mime });
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    res.end(fs.readFileSync(realCandidate));
  });
  server.listen(port, host, () => {
    console.log(`🚀 Stardust Engine preview server running at http://${host}:${port}`);
  });
}

