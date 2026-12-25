/**
 * @license MIT
 * ============================================================================
 * src/renderers/pages-fleet-and-novel.mjs — The Stardust Engine
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW (100-LEVEL JAVASCRIPT GUIDE):
 * What is this file?
 *   This ES Module powers two signature experiences on `stardust.raggiesoft.com`:
 *   1. `renderFleetPage()` (`/fleet`) — Visual and engineering dossier for the
 *      band's barrier-free coaches: the 2002 *Sainte-Claire 45H3* ("The Iron Horse"),
 *      the 2004 & 2015 *Prairie Coachworks RLFD30* low-floor shuttles on Progress
 *      Street, and *Blue Ridge Transit* campus buses.
 *   2. `renderNovelPage(narrativesRoot)` (`/novel`) — A zero-database Markdown-to-HTML
 *      book compiler! At build time, `loadCosmicNovels()` walks the era (`e001..e007`)
 *      and chapter (`c001..`) folders inside `raggiesoft-narratives/books/stardust-engine`
 *      and `raggiesoft-narratives/books/erin`, converts Markdown scenes (`*.md`) and
 *      YAML frontmatter illustrations into semantic HTML via `renderMarkdownScene()`,
 *      and wraps every chapter inside native HTML5 `<details>` / `<summary>` accordions
 *      so readers can expand and read chapters right inside the Exoplanet / Deep Space
 *      environment without needing client-side JavaScript!
 * ============================================================================
 */

import fs from 'node:fs';
import path from 'node:path';
import { escapeHtml, renderCosmicShell } from './shell.mjs';

/**
 * Converts inline Markdown syntax inside a single paragraph or heading into safe HTML:
 *   1. Escapes raw HTML characters first via `escapeHtml(raw)` for XSS safety.
 *   2. Converts `[label](https://...)` links into `<a href="..." target="_blank">` tags,
 *      rewriting legacy `/books/...` and `?track=...` URLs to modern clean routes.
 *   3. Converts `***bold-italic***`, `**bold**`, `*italic*`, and `` `inline code` ``
 *      using Regular Expression capture groups (`$1` inserts the matched text inside the stars/backticks).
 *   4. Converts `<shout>` / `<caps>` into CSS-only capital spans (`.text-shout` / `.text-caps`).
 *
 * @param {string} raw - Unformatted inline Markdown string.
 * @returns {string} HTML string with inline formatting tags applied.
 */
function formatInlineMarkdown(raw) {
  // 1. Strip hidden authorial notes and convert LaTeX directional arrows before HTML escaping.
  let src = String(raw || '')
    .replace(/\\?\[Note to the AI:[\s\S]*?\\?\]/gi, '')
    .replace(/\\?\$(?:\\rightarrow|\\to)\\?\$/g, '→')
    .replace(/\\?\$\\leftarrow\\?\$/g, '←')
    .replace(/\\?\$\\leftrightarrow\\?\$/g, '↔')
    .replace(/\\?\$\\updownarrow\\?\$/g, '↕')
    .replace(/\\?\$\\uparrow\\?\$/g, '↑')
    .replace(/\\?\$\\downarrow\\?\$/g, '↓');

  // 2. Stash inline `` `code` `` spans FIRST so backslashes/asterisks inside code stay literal.
  const codeSpans = [];
  src = src.replace(/`([^`]+)`/g, (_, codeBody) => {
    const idx = codeSpans.push(`<code>${escapeHtml(codeBody)}</code>`) - 1;
    return `\uE000CODE${idx}\uE001`;
  });

  // 3. Stash CommonMark 32-character ASCII punctuation escapes (`\$`, `\*`, `\<`, `\&`, `\"`, etc.)
  //    so literal backslashes never bleed onto `stardust.raggiesoft.com/novel`.
  const escapedPunct = [];
  src = src.replace(/\\([!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~])/g, (_, ch) => {
    const idx = escapedPunct.push(escapeHtml(ch)) - 1;
    return `\uE000ESC${idx}\uE001`;
  });

  let html = escapeHtml(src);
  // Match Markdown links `[Link Text](https://example.com)` and normalize cross-site URLs.
  html = html.replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, (_, label, rawHref) => {
    const cleanHref = String(rawHref)
      .replace(/https:\/\/books\.raggiesoft\.com\/books\/([a-z0-9/-]+)/gi, 'https://books.raggiesoft.com/$1')
      .replace(
        /https:\/\/music\.raggiesoft\.com\/(?:artists\/)?([a-z0-9-]+)\/([a-z0-9-]+)\/?\?track=([a-z0-9-]+)/gi,
        (__, art, alb, trk) => {
          const songSlug = String(trk)
            .toLowerCase()
            .replace(/\.mp3$/i, '')
            .replace(/^\d+-\d+-/, '')
            .replace(/^\d+-/, '');
          return `https://music.raggiesoft.com/${art.toLowerCase()}/${alb.toLowerCase()}/${songSlug}`;
        }
      );
    return `<a href="${cleanHref}" target="_blank" rel="noopener">${label}</a>`;
  });
  // Order matters! Replace 3-asterisk `***bold italic***` BEFORE 2-asterisk `**bold**` and 1-asterisk `*italic*`.
  html = html.replace(/\*\*\*([^*]+)\*\*\*/g, '<strong><em>$1</em></strong>');
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  // `<shout>` & `<caps>` screen-reader-friendly capitals. By this point `escapeHtml()` has
  // turned the `<` and `>` around the tag names into the safe text codes `&lt;` and `&gt;`,
  // so we look for those escaped forms. The words inside stay in normal sentence case;
  // the `.text-shout` / `.text-caps` CSS rules in `cosmic.css` draw them as CAPITALS, while
  // screen readers still read the normal words instead of spelling them out letter by letter.
  html = html.replace(/&lt;shout&gt;([\s\S]*?)&lt;\/shout&gt;/gi, '<span class="text-shout">$1</span>');
  html = html.replace(/&lt;caps&gt;([\s\S]*?)&lt;\/caps&gt;/gi, '<span class="text-caps">$1</span>');
  // Restore stashed escaped punctuation and inline code spans.
  html = html.replace(/\uE000ESC(\d+)\uE001/g, (_, idx) => escapedPunct[Number(idx)] ?? '');
  html = html.replace(/\uE000CODE(\d+)\uE001/g, (_, idx) => codeSpans[Number(idx)] ?? '');
  return html;
}

/**
 * Converts a full Markdown scene file (`pXXX.md` / `sXXX.md`) into HTML:
 *   - Extracts `image:` and `image_alt:` lists from the top `--- ... ---` YAML
 *     frontmatter block (if present) to render a responsive illustration gallery.
 *   - Strips the YAML frontmatter block and splits the remaining narrative prose
 *     on blank lines (`\n{2,}`) into paragraph/heading/quote blocks.
 *   - Renders `#`/`##`/`###` headings, `---` scene breaks, `<aac>` tablet speech
 *     callouts, `<sms>` text message callouts, `>` blockquotes, `*` lists, and `<p>` paragraphs.
 *
 * @param {string} md - Raw UTF-8 contents of a `.md` novel file.
 * @returns {string} Rendered HTML string for the scene.
 */
function renderMarkdownScene(md) {
  // Normalize Windows CRLF (`\r\n`) line endings to Unix LF (`\n`) so regexes behave identically across OSes.
  const normalized = String(md || '').replace(/\r\n/g, '\n');

  // Check for a YAML frontmatter block (`---\n...\n---`) at the very start of the file (`^`).
  const fmMatch = normalized.match(/^---\n([\s\S]*?)\n---\n*/);
  let galleryHtml = '';

  // If frontmatter exists and contains `image:` paths, pair each image with its matching
  // `image_alt:` accessibility description and build a `<figure>` grid above the prose.
  if (fmMatch) {
    const fm = fmMatch[1];
    const imgBlockMatch = fm.match(/^image:\n((?:\s+-\s+"[^"]+"\n?)+)/m);
    const altBlockMatch = fm.match(/^image_alt:\n((?:\s+-\s+"[^"]+"\n?)+)/m);
    if (imgBlockMatch) {
      const imgs = [...imgBlockMatch[1].matchAll(/-\s+"([^"]+)"/g)].map((m) => m[1]);
      const alts = altBlockMatch
        ? [...altBlockMatch[1].matchAll(/-\s+"([^"]+)"/g)].map((m) => m[1])
        : [];
      if (imgs.length > 0) {
        const figures = imgs
          .map((relPath, idx) => {
            const cleanRel = relPath
              .replace(/^\{\{CDN\}\}\/?/, '')
              .replace(/^https?:\/\/assets\.raggiesoft\.com\/?/, '')
              .replace(/^\/+/, '');
            const fullUrl = relPath.startsWith('http')
              ? relPath
              : cleanRel.startsWith('raggiesoft-books/') || cleanRel.startsWith('engine-room-records/') || cleanRel.startsWith('stardust-engine/images/')
                ? `https://assets.raggiesoft.com/${cleanRel}`
                : `https://assets.raggiesoft.com/raggiesoft-books/images/${cleanRel}`;
            const altText = alts[idx] || 'Scene illustration from The Stardust Engine novel';
            return `
              <figure style="margin: 0;">
                <img
                  src="${escapeHtml(fullUrl)}"
                  alt="${escapeHtml(altText)}"
                  loading="lazy"
                  style="width: 100%; height: auto; border-radius: 0.75rem; border: 1px solid var(--border-strong); display: block;"
                />
              </figure>
            `;
          })
          .join('');
        galleryHtml = `<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1rem; margin-bottom: 1.5rem;">${figures}</div>\n`;
      }
    }
  }

  // Strip the top YAML `--- ... ---` metadata block and split the prose into blocks
  // separated by one or more empty lines (`\n{2,}`).
  const withoutFrontmatter = normalized.replace(/^---[\s\S]*?---\n*/, '');

  const blocks = withoutFrontmatter
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);

  // Convert each Markdown block into its corresponding semantic HTML element.
  const renderedBlocks = blocks
    .map((block) => {
      if (block.startsWith('### ')) {
        return `<h4>${formatInlineMarkdown(block.slice(4))}</h4>`;
      }
      if (block.startsWith('## ')) {
        return `<h3>${formatInlineMarkdown(block.slice(3))}</h3>`;
      }
      if (block.startsWith('# ')) {
        return `<h3>${formatInlineMarkdown(block.slice(2))}</h3>`;
      }
      if (block === '---' || block === '***') {
        return `<hr style="border: 0; border-top: 1px solid var(--border-strong); margin: 1.5rem 0;" />`;
      }
      if (block.startsWith('<aac>') && block.endsWith('</aac>')) {
        const inner = block.slice(5, -6).trim();
        return `<div class="callout-box card-accent-cyan" style="margin: 0.85rem 0; padding: 0.75rem 1rem; font-family: monospace; font-size: 0.92rem;"><strong>📟 AAC (mPad Mini):</strong> ${formatInlineMarkdown(inner)}</div>`;
      }
      if (block.startsWith('<sms>') && block.endsWith('</sms>')) {
        const inner = block.slice(5, -6).trim();
        return `<div class="callout-box card-accent-gold" style="margin: 0.85rem 0; padding: 0.75rem 1rem; font-family: monospace; font-size: 0.9rem;"><strong>📱 SMS:</strong> ${formatInlineMarkdown(inner)}</div>`;
      }
      if (block.startsWith('>')) {
        const quoteLines = block
          .split('\n')
          .map((line) => line.replace(/^>\s?/, ''))
          .map((line) => {
            const hasBr = line.endsWith('<br>');
            const cleanLine = hasBr ? line.slice(0, -4) : line;
            return formatInlineMarkdown(cleanLine) + (hasBr ? '<br />' : '');
          })
          .join('\n');
        return `<blockquote style="border-left: 3px solid var(--accent-gold); padding: 0.5rem 1rem; margin: 1rem 0; color: var(--text-secondary); background: rgba(255,255,255,0.02); border-radius: 0 0.5rem 0.5rem 0;">${quoteLines}</blockquote>`;
      }
      if (block.startsWith('* ') || block.startsWith('- ')) {
        const items = block
          .split('\n')
          .map((l) => l.replace(/^[*-]\s+/, '').trim())
          .filter(Boolean)
          .map((item) => `<li>${formatInlineMarkdown(item)}</li>`)
          .join('');
        return `<ul style="padding-left: 1.25rem; margin: 0.75rem 0;">${items}</ul>`;
      }
      return `<p>${formatInlineMarkdown(block)}</p>`;
    })
    .join('\n');

  return galleryHtml + renderedBlocks;
}

/**
 * Renders `/fleet` (The Rolling Sanctuary Fleet).
 * @returns {string}
 */
export function renderFleetPage() {
  const bodyHtml = `
    <section class="hero-card" aria-labelledby="fleet-heading">
      <span class="eyebrow">Stardust Strategic Assets, LLC • Class A CDL &amp; In-House Mechanic Family Fleet</span>
      <h1 id="fleet-heading">The Rolling Sanctuary Fleet</h1>
      <p class="lead">
        Because <strong>Ryan O'Connell</strong> can no longer drive following his December 10, 1990 I-81 T10 spinal cord injury and <strong>Cassidy O'Connell</strong> has never been medically cleared to drive, 100% of driving for the household falls to the remaining three cousins. Vowing that no outside driver or unfamiliar roadside shop would ever hold their safety in a stranger's hands, <strong>Tyler Wright, Evan Wright, and Holly O'Connell</strong> all earned both their <strong>Class A Commercial Driver's Licenses (with Passenger and Airbrake endorsements)</strong> and <strong>ASE heavy-vehicle &amp; motorcoach mechanic certifications</strong>—personally driving, inspecting, and repairing every engine, airbrake system, and hydraulic wheelchair lift inside the Stardust Studios maintenance bay.
      </p>
    </section>

    <section class="section-block" aria-labelledby="iron-horse-heading">
      <div class="section-header">
        <span class="eyebrow">Interstate Touring Flagship • Forged in Sainte-Claire, Québec</span>
        <h2 id="iron-horse-heading">1. 2002 Sainte-Claire 45H3 — &ldquo;The Iron Horse&rdquo;</h2>
      </div>
      <div class="card card-accent-gold">
        <img
          src="https://assets.raggiesoft.com/stardust-engine/images/fleet/2002-sainte-claire-45h3-iron-horse.jpg"
          alt="2002 Sainte-Claire 45H3 brushed stainless steel motorcoach with mid-ship hydraulic wheelchair lift deployed"
          class="fleet-photo"
          loading="lazy"
        />
        <div class="grid-2">
          <div>
            <h3>60-Inch Mid-Ship Hydraulic Wheelchair Platform Lift</h3>
            <p style="font-size: 0.92rem; color: var(--text-secondary);">
              Inspired by the high-deck tri-axle motorcoaches built in Sainte-Claire, Québec, <strong>The Iron Horse</strong> is an unpainted brushed stainless-steel monolith engineered as a rolling zero-gravity sanctuary. Because its main cabin deck sits 60 inches above the pavement over massive underfloor equipment bays, a custom mid-ship vertical accessibility door houses a heavy-duty hydraulic platform lift that raises Ryan's manual wheelchair effortlessly into the main lounge.
            </p>
          </div>
          <div>
            <h3>Onboard Sanctuary &amp; Studio Telemetry</h3>
            <ul style="font-size: 0.9rem; color: var(--text-secondary); padding-left: 1.25rem;">
              <li><strong>Widened 36-Inch Center Aisle:</strong> Zero-threshold turning radius from the front co-pilot chairs through the galley and rear stateroom.</li>
              <li><strong>Acoustic Isolation Bunks:</strong> Whisper-quiet sensory-safe sleeper bunks and an onboard DAW node linked to Cassidy's synth rack.</li>
              <li><strong>Featured Release:</strong> <a href="https://music.raggiesoft.com/the-stardust-engine/2001-midnight-drivers"><em>Midnight Drivers (2001)</em></a> &amp; <a href="https://music.raggiesoft.com/the-stardust-engine/2003-mile-marker-98"><em>Mile Marker 98 (2003)</em></a>.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="section-block" aria-labelledby="rlfd30-heading">
      <div class="section-header">
        <span class="eyebrow">Launch Customer Serial #001 (2004) &amp; 2015 Successor • Blacksburg &amp; Campus Shuttles</span>
        <h2 id="rlfd30-heading">2. 2004 &amp; 2015 Prairie Coachworks RLFD30 (Progress Street Shuttles)</h2>
      </div>
      <div class="card card-accent-cyan">
        <img
          src="https://assets.raggiesoft.com/stardust-engine/images/fleet/2004-prairie-coachworks-rlfd30.jpg"
          alt="2004 Prairie Coachworks RLFD30 30-foot low-floor shuttle bus parked on Progress Street at dusk with front-door ADA ramp deployed"
          class="fleet-photo"
          loading="lazy"
        />
        <div class="grid-2">
          <div>
            <h3>Front-Door-Only Low-Floor Architecture &amp; Kneeling Ramp</h3>
            <p style="font-size: 0.92rem; color: var(--text-secondary);">
              When navigating narrow campus streets in Blacksburg, Virginia around <strong>Progress Street</strong> and CPI, a 45-foot interstate motorcoach is impractical. In 2004, The Stardust Engine became the launch customer for <strong>Serial #001 of the Prairie Coachworks RLFD30</strong>—a 30-foot Restyled Low-Floor Diesel shuttle ordered in a custom <strong>front-door-only</strong> executive layout (eliminating the rear transit exit door to maximize interior lounge seating and wheelchair securement space).
            </p>
            <p style="font-size: 0.92rem; color: var(--text-secondary); margin-bottom: 0;">
              <strong>The 2015 Replacement Coach:</strong> When the band returned from hiatus for 2015's <a href="https://music.raggiesoft.com/the-stardust-engine/2015-reignition"><em>Reignition</em></a> and completed the 2015 Delaware corporate restructure into <strong>Stardust Strategic Assets, LLC</strong>, the family purchased a <strong>brand-new 2015 Prairie Coachworks RLFD30</strong> in the same bespoke front-door-only executive spec as their active Blacksburg/CPI shuttle (while preserving the historic 2004 Launch Customer <code>Serial #001</code> coach in climate-controlled storage at Stardust Studios).
            </p>
          </div>
          <div>
            <h3>Progress Street Album Cover &amp; Amber LED Matrix</h3>
            <ul style="font-size: 0.9rem; color: var(--text-secondary); padding-left: 1.25rem;">
              <li><strong>Front ADA Ramp:</strong> Kneeling air suspension + 5-second flip-out aluminum low-floor wheelchair ramp deployed directly from the front boarding door.</li>
              <li><strong>Amber LED Destination Signs:</strong> Overhead front destination sign reading <code>PROGRESS STREET</code> and side boarding sign reading <code>THE STARDUST ENGINE</code>.</li>
              <li><strong>Featured Releases:</strong> The 2004 <code>Serial #001</code> coach is immortalized on the cover of <a href="https://music.raggiesoft.com/the-stardust-engine/2004-progress-street"><em>Progress Street (2004)</em></a>; its 2015 successor carries the family home from The Crucible after <a href="https://music.raggiesoft.com/the-stardust-engine/2016-live-at-the-crucible"><em>Live at the Crucible (2016)</em></a>.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="section-block" aria-labelledby="brt-heading">
      <div class="section-header">
        <span class="eyebrow">CPI Campus Transit • Before the Distance: The Story of John &amp; Erin</span>
        <h2 id="brt-heading">3. Blue Ridge Transit (CPI Campus Low-Floor Fleet)</h2>
      </div>
      <div class="callout-box card-accent-emerald">
        <p style="margin: 0 0 0.75rem; font-size: 0.94rem;">
          In the companion story and curated soundtrack <a href="https://music.raggiesoft.com/playlists/john-and-erin"><strong>Before the Distance: The Story of John &amp; Erin</strong></a> (portrayed by Ryan and Cassidy O'Connell), fraternal twins John and Erin navigate the steep limestone hills of Commonwealth Polytechnic Institute (CPI) in motorized power wheelchairs—boarding a <strong>Blue Ridge Transit</strong> low-floor campus bus via its <strong>front-door ADA wheelchair ramp</strong> in the pouring autumn rain.
        </p>
        <div class="btn-row">
          <a href="https://music.raggiesoft.com/playlists/john-and-erin" class="btn btn-primary" target="_blank" rel="noopener noreferrer">
            🎧 Stream John &amp; Erin Playlist on music.raggiesoft.com ↗
          </a>
          <a href="https://books.raggiesoft.com/erin" class="btn btn-gold" target="_blank" rel="noopener noreferrer">
            📖 Read Before the Distance on Book Reader ↗
          </a>
        </div>
      </div>
    </section>
  `;

  return renderCosmicShell({
    title: 'Rolling Sanctuary Fleet | The Stardust Engine',
    description: 'Explore The Stardust Engine\'s barrier-free coaches: the 2002 Sainte-Claire 45H3 (The Iron Horse) and 2004 Prairie Coachworks RLFD30.',
    canonicalPath: '/fleet',
    ogImage: 'https://assets.raggiesoft.com/stardust-engine/images/fleet/2004-prairie-coachworks-rlfd30.jpg',
    bodyHtml
  });
}

/**
 * Loads books and chapters from `raggiesoft-narratives/books/stardust-engine` and `raggiesoft-narratives/books/erin`.
 * @param {string} narrativesRoot
 * @returns {{ stardustBooks: Array<{ id: string, title: string, description: string, readerUrl: string, chapters: Array<{ id: string, title: string, html: string }> }>, stardustChapters: Array<{ title: string, subtitle: string, html: string, readerUrl: string }>, erinChapters: Array<{ title: string, subtitle: string, html: string, readerUrl: string }> }}
 */
export function loadCosmicNovels(narrativesRoot) {
  const stardustBooks = [];
  const stardustChapters = [];
  const erinChapters = [];

  // 1. Walk `books/stardust-engine/e001..e007` (Eras/Books) and nested `c001..` (Chapters)
  // in sorted chronological folder order, reading titles from `ovab.json` and prose from `*.md`.
  const seEraReaderUrls = {
    e001: 'https://books.raggiesoft.com/stardust-engine',
    e002: 'https://books.raggiesoft.com/stardust-engine',
    e003: 'https://books.raggiesoft.com/stardust-engine',
    e004: 'https://books.raggiesoft.com/stardust-engine',
    e005: 'https://books.raggiesoft.com/stardust-engine',
    e006: 'https://books.raggiesoft.com/stardust-engine',
    e007: 'https://books.raggiesoft.com/stardust-engine'
  };

  const seDir = path.join(narrativesRoot, 'books', 'stardust-engine');
  if (fs.existsSync(seDir)) {
    const eraDirs = fs
      .readdirSync(seDir)
      .filter((d) => /^e\d+$/.test(d) && fs.statSync(path.join(seDir, d)).isDirectory())
      .sort();

    for (const era of eraDirs) {
      const eraPath = path.join(seDir, era);
      const eraJsonPath = path.join(eraPath, 'ovab.json');
      let eraTitle = era.toUpperCase();
      let summary = '';
      if (fs.existsSync(eraJsonPath)) {
        try {
          const d = JSON.parse(fs.readFileSync(eraJsonPath, 'utf-8'));
          eraTitle = d.title || eraTitle;
          summary = d.description || d.summary || '';
        } catch {}
      }

      const chapDirs = fs
        .readdirSync(eraPath)
        .filter((c) => /^c\d+$/.test(c) && fs.statSync(path.join(eraPath, c)).isDirectory())
        .sort();

      const chapters = [];
      for (const chap of chapDirs) {
        const chapDir = path.join(eraPath, chap);
        const chapJsonPath = path.join(chapDir, 'ovab.json');
        let chapTitle = chap.toUpperCase();
        if (fs.existsSync(chapJsonPath)) {
          try {
            const c = JSON.parse(fs.readFileSync(chapJsonPath, 'utf-8'));
            chapTitle = c.title || chapTitle;
          } catch {}
        }
        const mdFiles = fs
          .readdirSync(chapDir)
          .filter((f) => f.endsWith('.md'))
          .sort();
        const sceneHtml = mdFiles
          .map((f) => renderMarkdownScene(fs.readFileSync(path.join(chapDir, f), 'utf-8')))
          .join('<hr style="border: 0; border-top: 1px solid var(--border-strong); margin: 1.5rem 0;" />');

        chapters.push({
          id: `${era}-${chap}`,
          title: chapTitle,
          html: sceneHtml
        });

        stardustChapters.push({
          title: `${eraTitle} — ${chapTitle}`,
          subtitle: summary,
          html: sceneHtml,
          readerUrl: seEraReaderUrls[era] || 'https://books.raggiesoft.com/stardust-engine'
        });
      }

      stardustBooks.push({
        id: era,
        title: eraTitle,
        description: summary,
        readerUrl: seEraReaderUrls[era] || 'https://books.raggiesoft.com/stardust-engine',
        chapters
      });
    }
  }

  // 2. Load Before the Distance: The Story of John & Erin (e001/c001 - c004)
  const erinDir = path.join(narrativesRoot, 'books', 'erin', 'e001');
  if (fs.existsSync(erinDir)) {
    for (const chap of ['c001', 'c002', 'c003', 'c004']) {
      const cDir = path.join(erinDir, chap);
      if (!fs.existsSync(cDir)) continue;
      let chapTitle = chap.toUpperCase();
      let chapSub = '';
      const ovabPath = path.join(cDir, 'ovab.json');
      if (fs.existsSync(ovabPath)) {
        try {
          const meta = JSON.parse(fs.readFileSync(ovabPath, 'utf-8'));
          chapTitle = meta.title || chapTitle;
          chapSub = meta.subtitle || meta.description || '';
        } catch {}
      }
      const scenes = fs
        .readdirSync(cDir)
        .filter((f) => f.endsWith('.md'))
        .sort()
        .map((f) => renderMarkdownScene(fs.readFileSync(path.join(cDir, f), 'utf-8')))
        .join('<hr style="border: 0; border-top: 1px solid var(--border-strong); margin: 1.5rem 0;" />');

      erinChapters.push({
        title: chapTitle,
        subtitle: chapSub,
        html: scenes,
        readerUrl: 'https://books.raggiesoft.com/erin'
      });
    }
  }

  return { stardustBooks, stardustChapters, erinChapters };
}

/**
 * Renders `/novel` (The Cosmic Novel Reader).
 * @param {string} narrativesRoot
 * @returns {string}
 */
export function renderNovelPage(narrativesRoot) {
  // Compile all Markdown chapters from disk into structured arrays at build time.
  const { stardustBooks, erinChapters } = loadCosmicNovels(narrativesRoot);

  // Build the Table of Contents jump-link cards (`#book-...` and `#chap-...`).
  const tocHtml = stardustBooks
    .map(
      (book, idx) => `
      <div class="card" style="padding: 1rem 1.15rem;">
        <span class="badge" style="margin-bottom: 0.35rem;">Book 0${idx + 1} • Ryan O'Connell POV</span>
        <h3 style="font-size: 1.02rem; margin: 0 0 0.35rem;">
          <a href="#book-${escapeHtml(book.id)}" style="color: var(--text-primary); text-decoration: none;">${escapeHtml(book.title)}</a>
        </h3>
        <p style="font-size: 0.84rem; color: var(--text-secondary); margin: 0 0 0.65rem;">
          ${escapeHtml(book.description)}
        </p>
        <ul style="font-size: 0.84rem; color: var(--text-secondary); padding-left: 1.15rem; margin: 0;">
          ${book.chapters
            .map(
              (ch) =>
                `<li><a href="#chap-${escapeHtml(ch.id)}">${escapeHtml(ch.title)}</a></li>`
            )
            .join('')}
        </ul>
      </div>`
    )
    .join('\n');

  const seHtml = stardustBooks
    .map(
      (book, bIdx) => `
      <section id="book-${escapeHtml(book.id)}" class="novel-chapter" style="margin-bottom: 2rem;">
        <div class="badge-row">
          <span class="badge">Book 0${bIdx + 1} • Third-Person Limited (Ryan O'Connell)</span>
        </div>
        <h3 style="font-size: 1.35rem; margin-bottom: 0.35rem;">${escapeHtml(book.title)}</h3>
        ${book.description ? `<p style="font-size: 0.92rem; color: var(--accent-gold); font-weight: 600; margin-bottom: 1.15rem;">${escapeHtml(book.description)}</p>` : ''}
        <div style="display: flex; flex-direction: column; gap: 0.9rem;">
          ${book.chapters
            .map(
              (ch, cIdx) => `
              <details id="chap-${escapeHtml(ch.id)}" ${bIdx === 0 && cIdx === 0 ? 'open' : ''} style="border: 1px solid var(--border-strong); border-radius: 0.75rem; padding: 0.9rem 1.15rem; background: rgba(15, 23, 42, 0.32);">
                <summary style="cursor: pointer; font-weight: 700; font-size: 1.05rem; color: var(--text-primary); display: flex; justify-content: space-between; align-items: center; gap: 0.75rem;">
                  <span>📖 ${escapeHtml(ch.title)}</span>
                  <span class="badge" style="font-size: 0.75rem;">Click to Expand / Collapse</span>
                </summary>
                <div class="novel-prose" style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--border-strong);">
                  ${ch.html}
                </div>
              </details>`
            )
            .join('\n')}
        </div>
        <div class="btn-row" style="margin-top: 1.15rem;">
          <a href="${escapeHtml(book.readerUrl)}" class="btn btn-primary" target="_blank" rel="noopener noreferrer">
            📚 Read Full Interactive Edition in RaggieSoft Book Reader ↗
          </a>
        </div>
      </section>`
    )
    .join('\n');

  const erinHtml = erinChapters
    .map(
      (ch, idx) => `
      <details class="novel-chapter" ${idx === 0 ? 'open' : ''} style="margin-bottom: 1rem; cursor: pointer;">
        <summary style="font-weight: 700; font-size: 1.08rem; color: var(--text-primary); display: flex; justify-content: space-between; align-items: center; gap: 0.75rem;">
          <span>📖 ${escapeHtml(ch.title)}</span>
          <span class="badge">Before the Distance</span>
        </summary>
        ${ch.subtitle ? `<p style="font-size: 0.88rem; color: var(--accent-cyan); font-weight: 700; margin-top: 0.65rem;">${escapeHtml(ch.subtitle)}</p>` : ''}
        <div class="novel-prose" style="margin-top: 0.85rem;">
          ${ch.html}
        </div>
        <div class="btn-row" style="margin-top: 1rem;">
          <a href="${escapeHtml(ch.readerUrl)}" class="btn btn-gold" target="_blank" rel="noopener noreferrer">
            📖 Read Chapter in RaggieSoft Book Reader ↗
          </a>
          <a href="https://music.raggiesoft.com/playlists/john-and-erin" class="btn" target="_blank" rel="noopener noreferrer">
            🎧 Stream Companion Soundtrack ↗
          </a>
        </div>
      </details>`
    )
    .join('\n');

  const bodyHtml = `
    <section class="hero-card" aria-labelledby="novel-heading">
      <span class="eyebrow">Cosmic Literary Sanctuary • Synchronized with books.raggiesoft.com</span>
      <h1 id="novel-heading">The Stardust Engine Cosmic Novel Reader</h1>
      <p class="lead">
        Read <strong>The Stardust Engine: The Story of the Iron Five (1978–2018)</strong>—streamlined across <strong>seven chronological books</strong> and locked strictly into <strong>Ryan O'Connell's Third-Person Limited POV</strong>—alongside the companion CPI novel <strong>Before the Distance: The Story of John &amp; Erin</strong>, or open them in the dedicated <a href="https://books.raggiesoft.com/stardust-engine">RaggieSoft Book Reader (books.raggiesoft.com/stardust-engine)</a>.
      </p>
      <div class="grid-2" style="margin: 1.5rem 0;">
        <div class="card card-accent-gold" style="display: flex; gap: 1.25rem; align-items: center; flex-wrap: wrap;">
          <img
            src="https://assets.raggiesoft.com/raggiesoft-books/images/covers/2x3/stardust-engine.jpg"
            alt="Cover of The Stardust Engine: The Story of the Iron Five by Michael Ragsdale"
            width="120"
            height="180"
            style="border-radius: 0.6rem; object-fit: cover; border: 1px solid var(--border-strong); flex-shrink: 0;"
            loading="lazy"
          />
          <div style="flex: 1; min-width: 200px;">
            <span class="badge" style="margin-bottom: 0.35rem;">Volume 01 • 7 Chronological Books (1978–2018)</span>
            <h2 style="font-size: 1.2rem; margin: 0 0 0.35rem;">The Stardust Engine</h2>
            <p style="font-size: 0.88rem; color: var(--text-secondary); margin: 0 0 0.75rem;">
              From 1978 Blacksburg (` + '`Draper Road`' + ` &amp; Aunt Martha's farmhouse on Progress Street NE) to the 1992 Beverly Hills Mansion &amp; <em>Friction</em> trial, 2016's <em>Live at the Crucible</em>, and 2018's <em>The Nine-Figure Refusal</em>.
            </p>
            <div class="btn-row">
              <a href="https://books.raggiesoft.com/stardust-engine" class="btn btn-primary" target="_blank" rel="noopener noreferrer">📚 Open on Book Reader ↗</a>
              <a href="https://assets.raggiesoft.com/raggiesoft-books/books/stardust-engine/stardust-engine.epub" class="btn btn-emerald" target="_blank" rel="noopener noreferrer">⬇ EPUB</a>
              <a href="https://assets.raggiesoft.com/raggiesoft-books/books/stardust-engine/stardust-engine.pdf" class="btn" target="_blank" rel="noopener noreferrer">⬇ PDF</a>
            </div>
          </div>
        </div>
        <div class="card card-accent-cyan" style="display: flex; gap: 1.25rem; align-items: center; flex-wrap: wrap;">
          <img
            src="https://assets.raggiesoft.com/raggiesoft-books/images/covers/2x3/erin.jpg"
            alt="Cover of Before the Distance: The Story of John & Erin"
            width="120"
            height="180"
            style="border-radius: 0.6rem; object-fit: cover; border: 1px solid var(--border-strong); flex-shrink: 0;"
            loading="lazy"
          />
          <div style="flex: 1; min-width: 200px;">
            <span class="badge" style="margin-bottom: 0.35rem;">Volume 02 • Companion CPI Novel</span>
            <h2 style="font-size: 1.2rem; margin: 0 0 0.35rem;">Before the Distance (John &amp; Erin)</h2>
            <p style="font-size: 0.88rem; color: var(--text-secondary); margin: 0 0 0.75rem;">
              Complete 4-chapter companion story portrayed by Ryan and Cassidy O'Connell aboard Blue Ridge Transit at CPI.
            </p>
            <div class="btn-row">
              <a href="https://books.raggiesoft.com/erin" class="btn btn-gold" target="_blank" rel="noopener noreferrer">📖 Open on Book Reader ↗</a>
              <a href="#book-erin" class="btn">Jump to Chapters ↓</a>
            </div>
          </div>
        </div>
      </div>
      <div class="callout-box card-accent-violet" style="margin-top: 1rem;">
        <h3 style="font-size: 1.05rem; margin: 0 0 0.35rem;">🗂️ Streamlined 7-Book Navigation Index (1978–2018)</h3>
        <p style="margin: 0 0 0.85rem; font-size: 0.9rem; color: var(--text-secondary);">
          Select any book or chapter below to jump directly to its collapsible reader section, or open the paginated edition on <code>books.raggiesoft.com/stardust-engine</code>:
        </p>
        <div class="grid-2">
          ${tocHtml}
        </div>
      </div>
    </section>

    <section id="book-stardust" class="section-block" aria-labelledby="book-se-heading">
      <div class="section-header">
        <span class="eyebrow">Volume 01 • The Story of the Iron Five (Ryan O'Connell's Third-Person Limited POV)</span>
        <h2 id="book-se-heading">Book I: The Stardust Engine (7 Chronological Books, 1978–2018)</h2>
      </div>
      ${seHtml}
    </section>

    <section id="book-erin" class="section-block" aria-labelledby="book-erin-heading">
      <div class="section-header">
        <span class="eyebrow">Volume 02 • Complete 4-Chapter Companion Novel</span>
        <h2 id="book-erin-heading">Book II: Before the Distance — The Story of John &amp; Erin</h2>
        <p style="margin: 0; color: var(--text-secondary);">
          Portrayed by Ryan and Cassidy O'Connell: the complete four-chapter narrative of fraternal twins John and Erin navigating Commonwealth Polytechnic Institute (CPI) in motorized power wheelchairs.
        </p>
      </div>
      ${erinHtml}
    </section>
  `;

  return renderCosmicShell({
    title: 'Cosmic Novel Reader | The Stardust Engine',
    description: 'Read The Stardust Engine (1978–2018) and Before the Distance wrapped in a cosmic environment, linked with books.raggiesoft.com.',
    canonicalPath: '/novel',
    ogImage: 'https://assets.raggiesoft.com/raggiesoft-books/images/covers/og/stardust-engine.jpg',
    bodyHtml
  });
}

