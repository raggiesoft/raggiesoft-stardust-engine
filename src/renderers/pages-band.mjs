/**
 * @license MIT
 * ============================================================================
 * src/renderers/pages-band.mjs — The Stardust Engine (stardust.raggiesoft.com)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW (100-LEVEL JAVASCRIPT GUIDE):
 * What is this file?
 *   This ES Module contains the structured band-member dataset (`BAND_MEMBERS`)
 *   and the four build-time HTML renderers for the core musical & biographical
 *   portals of `stardust.raggiesoft.com`:
 *   1. `renderStardustHome(stardustAlbums)` (`/`) — Cosmic portal landing page,
 *      companion novel showcase, 1986 Band Name Canon ("Stardust" = cosmos +
 *      "Engine" = rockets vs. Apex Records' hated gimmick), permanent creator's
 *      dedication to Sir Patrick Stewart (1940–2026), and 6 gateway cards.
 *   2. `renderBandMembersPage()` (`/band`) — Portrait & biography cards for
 *      **The Iron Five** (Ryan, Cassidy, and Holly O'Connell + identical twin
 *      cousins Evan and Tyler Wright).
 *   3. `renderDiscographyPage(stardustAlbums)` (`/discography`) — Groups all
 *      Stardust Engine releases from `catalog.json` into Studio Albums, Live
 *      Concert Recordings, and Compilations with direct links to stream and
 *      download free CC BY-SA 4.0 128kbps MP3 `.zip` archives on `music.raggiesoft.com`.
 *   4. `renderDeepLorePage()` (`/lore`) — Four-era historical narrative from
 *      1986 CPI origins and the 1992 Beverly Hills Mansion walkout through
 *      *Echoes in the Wire*, *Starfield Calibration*, and *Live at the Crucible*.
 *
 * Safety Note:
 *   All JavaScript `//` comments live strictly OUTSIDE HTML template literals
 *   so comment characters never appear in rendered webpages.
 * ============================================================================
 */

import { escapeHtml, renderCosmicShell } from './shell.mjs';

// Canonical roster array for The Iron Five, iterated by `renderBandMembersPage()`
// using `.map()` to generate accessible member cards on `/band`.
const BAND_MEMBERS = [
  {
    name: "Ryan O'Connell",
    role: 'Co-Lead Vocals, Lead Electric Guitar & Lyricist',
    badge: 'CPI Class of 1989 • Oldest O’Connell Sibling (Age 23 in ’87) • T10 Paraplegic Wheelchair User • Cassidy’s Safe Person',
    portrait: 'https://assets.raggiesoft.com/stardust-engine/images/band-members/ryan.jpg',
    bio: "The oldest of the three O'Connell siblings (age 23 in 1987), Ryan delayed his own college entry so he could matriculate at Commonwealth Polytechnic Institute (CPI) with his younger sister Cassidy in 1985 and graduate together in the Class of 1989. After surviving the December 10, 1990 I-81 Mile Marker 98 black-ice crash with a complete T10 spinal cord injury—ending his days behind a steering wheel forever—Ryan refused to surrender the stage, propelling his custom manual wheelchair on his own push-rims while his rear push-handles steady Cassidy as a rolling walker.",
    dossierUrl: '/band/ryan-oconnell',
    signatureTrack: 'https://music.raggiesoft.com/the-stardust-engine/1997-hard-reset/echoes-in-the-wire',
    signatureTrackLabel: '🎧 Hear "Echoes in the Wire" (Ryan & Cassidy)'
  },
  {
    name: "Cassidy O'Connell",
    role: 'Co-Lead Vocals, Analog Synthesizers, Grand Piano & Chief Audio Architect',
    badge: 'CPI Class of 1989 • Middle O’Connell Sibling (Age 21 in ’87) • Autistic Audio Architect • Pioneer of The Cosmic Tidal Lock Sound™',
    portrait: 'https://assets.raggiesoft.com/stardust-engine/images/band-members/cassidy.jpg',
    bio: "Ryan's younger sister, Holly's older sister (age 21 in 1987), and the autistic sonic architect of The Stardust Engine. Living with lifelong cerebral palsy and autism—and never medically cleared to drive—Cassidy holds onto Ryan's rear wheelchair push-handles like a rolling walker on foot while anchoring the band in their warm 1980s cosmic synth-prog safe harbor, culminating in her 15:33, four-movement progressive rock autobiography 'Escape Velocity (Ad Astra)'.",
    dossierUrl: '/band/cassidy-oconnell',
    signatureTrack: 'https://music.raggiesoft.com/playlists/cosmic-tidal-lock-sound',
    signatureTrackLabel: '🎧 Explore The Cosmic Tidal Lock Sound™ Playlist'
  },
  {
    name: "Holly O'Connell, J.D., CFA",
    role: 'Band Manager, Legal Architect, Co-Driver (Class A CDL) & Certified Fleet Mechanic',
    badge: 'CPI Class of 1989 • Youngest O’Connell Sibling (Age 18 in ’87) • Class A CDL & ASE Heavy-Vehicle Mechanic • Legal Architect',
    portrait: 'https://assets.raggiesoft.com/stardust-engine/images/band-members/holly.jpg',
    bio: "Ryan and Cassidy's fiercely protective youngest sister (early-admitted to CPI at 16 in 1985; age 18 in 1987). Officially in charge of recording every take of every song throughout the band's early years on Draper Road (1979–1985 shoebox cassette recorder) and Progress Street NE (1985–1990 four-track cassette deck) from age ten onward, Holly drafted the historic 1986 $1.00 Cross-License and—when newly assigned Apex executive Julian Vance blindsided Ryan and Cassidy with 'Shot 12' at the September 18, 1992 'Friction' warehouse shoot—pulled the plug and forced Apex to surrender 100% of the band's master tapes. Because neither Ryan (post-T10 paralysis) nor Cassidy (never medically cleared to drive) can drive, Holly also earned both her Class A CDL and ASE heavy-vehicle/motorcoach mechanic certifications alongside Evan and Tyler so no outside driver or roadside shop ever touches their family fleet.",
    dossierUrl: '/band/holly-oconnell',
    signatureTrack: 'https://music.raggiesoft.com/the-stardust-engine/1997-forger-nation-war-chest',
    signatureTrackLabel: '🎧 Stream "Forger Nation: The War Chest (1997)"'
  },
  {
    name: 'Evan Wright',
    role: 'Bass Guitar, Fretless Bass, Sub-Bass Synth Pedals, Co-Driver (Class A CDL) & Certified Fleet Mechanic',
    badge: 'CPI Class of 1989 • Identical Twin Maternal Cousin (Age 20 in ’87) • Class A CDL & ASE Heavy-Vehicle Mechanic',
    portrait: 'https://assets.raggiesoft.com/stardust-engine/images/band-members/evan.jpg',
    bio: "Ryan, Cassidy, and Holly's maternal cousin (age 20 in 1987). Joining Ryan and Cassidy at CPI in 1986 alongside his identical twin brother Tyler, Evan's melodic basslines and sub-orbital analog bass pedal sustains form the gravitational floor of The Stardust Engine. Holds both a Class A Commercial Driver's License (Passenger & Airbrake) and ASE heavy-vehicle & hydraulic-lift mechanic certifications alongside Tyler and Holly.",
    dossierUrl: '/band/evan-wright',
    signatureTrack: 'https://music.raggiesoft.com/the-stardust-engine/2001-midnight-drivers',
    signatureTrackLabel: '🎧 Stream "Midnight Drivers (2001)"'
  },
  {
    name: 'Tyler Wright',
    role: 'Acoustic & Electronic Drums, Percussion, Lead Fleet Driver (Class A CDL) & Certified Fleet Mechanic',
    badge: 'CPI Class of 1989 • Identical Twin Maternal Cousin (Age 20 in ’87) • Class A CDL & ASE Heavy-Vehicle Mechanic',
    portrait: 'https://assets.raggiesoft.com/stardust-engine/images/band-members/tyler.jpg',
    bio: "Evan's identical twin brother, maternal cousin to Ryan, Cassidy, and Holly O'Connell (age 20 in 1987), and the rhythmic propellant behind every stadium anthem. After the December 10, 1990 I-81 Mile Marker 98 crash ended Ryan's ability to drive, Tyler earned both his Class A CDL (Passenger & Airbrake) and ASE heavy-diesel & motorcoach mechanic certifications alongside Evan and Holly to personally pilot and mechanically maintain the 2002 Sainte-Claire 45H3 ('The Iron Horse') and the 2004 & 2015 Prairie Coachworks RLFD30 shuttles.",
    dossierUrl: '/band/tyler-wright',
    signatureTrack: 'https://music.raggiesoft.com/the-stardust-engine/2004-progress-street',
    signatureTrackLabel: '🎧 Stream "Progress Street (2004)"'
  }
];

/**
 * Renders the Cosmic Home Page (`/`).
 * @param {Array<any>} stardustAlbums
 * @returns {string}
 */
export function renderStardustHome(stardustAlbums) {
  // Sum total tracks across all Stardust Engine albums using `.reduce()` starting at `0`.
  const totalTracks = stardustAlbums.reduce(
    (sum, a) => sum + Number(a.totalTracksCount || a.tracks?.length || 0),
    0
  );

  const bodyHtml = `
    <section class="hero-card" aria-labelledby="cosmic-hero-heading">
      <span class="eyebrow">Ad Astra • The Official Cosmic Sanctuary of The Stardust Engine</span>
      <h1 id="cosmic-hero-heading">The Cosmos Above. The Rockets to Get You There.</h1>
      <p class="lead">
        Welcome to <a href="https://stardust.raggiesoft.com">stardust.raggiesoft.com</a> (also reachable via <code>thestardustengine.com</code>)—the dedicated cosmic lore portal for <strong>The Stardust Engine</strong>.
        Because both <strong>Cassidy and Ryan O'Connell</strong> are autistic, the 1980s cosmic synth-prog genre is their lifelong routine, and Cassidy's enduring child-like wonder shaped her four-movement autobiography <strong>&ldquo;Escape Velocity (Ad Astra)&rdquo;</strong> as a literal voyage through the cosmos: switch between <strong>Dark Mode</strong> (drifting through the lush deep-space nebula of <em>Movement III: The Cosmos</em>) and <strong>Light Mode</strong> (standing on the surface of the distant Earth-like exoplanet where her ship lands in <em>Movement IV: Re-entry — The New World</em>), with full respect for <code>prefers-reduced-motion</code>.
      </p>
      <div class="btn-row">
        <a href="https://music.raggiesoft.com/the-stardust-engine" class="btn btn-primary" target="_blank" rel="noopener noreferrer">
          🎧 Stream All ${stardustAlbums.length} Releases (${totalTracks} Songs) in RaggieSoft Engine Room ↗
        </a>
        <a href="/emancipation-box-set" class="btn btn-gold">
          📦 Explore the 7-Disc Emancipation Box Set Dossier →
        </a>
        <a href="/live-at-the-crucible" class="btn btn-gold">
          🏟️ Explore the 5-Disc Live at the Crucible Dossier →
        </a>
        <a href="/novel" class="btn">
          📖 Read the Band Novel in the Cosmic Reader →
        </a>
        <a href="https://books.raggiesoft.com/stardust-engine" class="btn btn-emerald" target="_blank" rel="noopener noreferrer">
          📚 Open Companion Novel on books.raggiesoft.com ↗
        </a>
      </div>
    </section>

    <!-- 20TH-ANNIVERSARY BOX SET SHOWCASE: FROM PLASTIC SKY TO EMANCIPATION -->
    <section class="section-block" aria-labelledby="emancipation-home-spotlight-heading">
      <div class="section-header">
        <span class="eyebrow">20th-Anniversary Archival Box Set &bull; 7 Discs &bull; 72 Songs</span>
        <h2 id="emancipation-home-spotlight-heading">From Plastic Sky to Emancipation (1979–1992 Vault Collection)</h2>
      </div>
      <div class="card card-accent-gold" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1.5rem; align-items: center;">
        <div style="text-align: center;">
          <a href="/emancipation-box-set">
            <img
              src="https://assets.raggiesoft.com/engine-room-records/artists/the-stardust-engine/2012-from-plastic-sky-to-emancipation/album-art.jpg"
              alt="Box set cover artwork for From Plastic Sky to Emancipation by The Stardust Engine"
              style="width: 100%; max-width: 230px; border-radius: 0.8rem; border: 2px solid var(--accent-gold); box-shadow: 0 12px 30px rgba(0,0,0,0.45);"
              loading="lazy"
            />
          </a>
        </div>
        <div>
          <div class="badge-row" style="margin-bottom: 0.5rem;">
            <span class="badge">September 19, 2012 Hiatus Release</span>
            <span class="badge">7 Compact Discs &bull; 72 Songs</span>
            <span class="badge">Includes Live in Minneapolis</span>
          </div>
          <h3 style="margin: 0 0 0.5rem; font-size: 1.35rem;">Every Draper Road Cassette, Restored Guitar Mix, Club Pressing &amp; The Minneapolis Vault Grail</h3>
          <p style="font-size: 0.94rem; color: var(--text-secondary); margin: 0 0 0.85rem;">
            Unsealed twenty years to the day after Holly O&rsquo;Connell reclaimed 100% of the band&rsquo;s masters from Apex Records, this towering seven-disc retrospective traces every step from fifteen-year-old Ryan and twelve-year-old Cassidy&rsquo;s 1979 upright-piano-and-acoustic-guitar drafts (preserved because Holly was officially in charge of recording every take of every song throughout their Draper Road and Progress Street years) through the uncensored 1987–1989 studio restorations, twelve-inch club and arena remixes, and the legendary October 17, 1989 Northern Lakes Arena soundboard master <strong><em>Live in Minneapolis</em></strong>.
          </p>
          <div class="btn-row">
            <a href="https://music.raggiesoft.com/the-stardust-engine/2012-from-plastic-sky-to-emancipation" class="btn btn-primary" target="_blank" rel="noopener noreferrer">
              🎧 Listen Now at RaggieSoft Engine Room! ↗
            </a>
            <a href="/emancipation-box-set" class="btn btn-gold">
              🗂️ Open Full 7-Disc Box Set Dossier →
            </a>
            <a href="https://music.raggiesoft.com/the-stardust-engine/2012-live-in-minneapolis" class="btn" target="_blank" rel="noopener noreferrer">
              ⚡ Stream Live in Minneapolis ↗
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- COMPANION NOVEL SHOWCASE: THE STARDUST ENGINE (RYAN'S POV) -->
    <section class="section-block" aria-labelledby="companion-novel-heading">
      <div class="section-header">
        <span class="eyebrow">Ocean View Archives Companion Novel • 6 Chronological Books (Ryan O'Connell's POV)</span>
        <h2 id="companion-novel-heading">The Stardust Engine: The Story of the Iron Five</h2>
      </div>
      <div class="card card-accent-gold" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1.5rem; align-items: center;">
        <div style="text-align: center;">
          <a href="https://books.raggiesoft.com/stardust-engine" target="_blank" rel="noopener noreferrer">
            <img
              src="https://assets.raggiesoft.com/raggiesoft-books/images/covers/2x3/stardust-engine.jpg"
              alt="Book cover of The Stardust Engine: The Story of the Iron Five by Michael Ragsdale, showing Ryan O'Connell in his manual wheelchair playing his sunburst electric guitar beside Cassidy, Holly, Evan, and Tyler on stage inside The Crucible under a deep-space nebula."
              style="width: 100%; max-width: 240px; border-radius: 0.75rem; border: 1px solid var(--border-strong); box-shadow: 0 10px 28px rgba(0,0,0,0.45);"
              loading="lazy"
            />
          </a>
        </div>
        <div>
          <div class="badge-row" style="margin-bottom: 0.5rem;">
            <span class="badge">Third-Person Limited (Ryan O'Connell)</span>
            <span class="badge">6 Chronological Eras (1986–2016)</span>
            <span class="badge">EPUB &amp; PDF Editions</span>
          </div>
          <h3 style="margin: 0 0 0.5rem; font-size: 1.35rem;">Read the Band's Journey &amp; <em>Live at the Crucible</em> from Onstage</h3>
          <p style="font-size: 0.94rem; color: var(--text-secondary); margin: 0 0 0.75rem;">
            Synchronized directly between <a href="/novel">stardust.raggiesoft.com/novel</a> and <a href="https://books.raggiesoft.com/stardust-engine" target="_blank" rel="noopener noreferrer">books.raggiesoft.com/stardust-engine</a>, the official companion novel chronicles the Iron Five from their 1986 student contest cassette on Progress Street through the 1995 warehouse sessions of <em>&ldquo;Escape Velocity (Ad Astra)&rdquo;</em> (known to fans simply as <em>&ldquo;Ad Astra&rdquo;</em>) and the complete <strong>6-part May 21, 2016 <em>Live at the Crucible</em> homecoming concert</strong> told from Ryan's onstage perspective—mirroring sophomore <a href="https://books.raggiesoft.com/aubrie/spring-semester-2016/live-at-the-crucible-senior-commencement" target="_blank" rel="noopener noreferrer">Jordan Fuller's front-row perspective in Section 104, Row A</a>.
          </p>
          <div class="btn-row">
            <a href="https://books.raggiesoft.com/stardust-engine" class="btn btn-primary" target="_blank" rel="noopener noreferrer">
              📚 Read on RaggieSoft Book Reader ↗
            </a>
            <a href="https://books.raggiesoft.com/stardust-engine/book-6-reignition-live-at-the-crucible-2015-2016/chapter-1-live-at-the-crucible-may-21-2016" class="btn btn-gold" target="_blank" rel="noopener noreferrer">
              🎸 Book 6: Live at the Crucible (Ryan's POV) ↗
            </a>
            <a href="/novel" class="btn">
              🪐 Read Here in Cosmic View →
            </a>
            <a href="https://assets.raggiesoft.com/raggiesoft-books/books/stardust-engine/stardust-engine.epub" class="btn btn-emerald" target="_blank" rel="noopener noreferrer">
              ⬇ Download Illustrated EPUB
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- THE 1986 BAND NAME CANON -->
    <section class="section-block" aria-labelledby="name-canon-heading">
      <div class="section-header">
        <span class="eyebrow">1986 CPI Origin Canon • Track 13 on Electric Color (1987)</span>
        <h2 id="name-canon-heading">Why We Are Called &ldquo;The Stardust Engine&rdquo;</h2>
      </div>
      <div class="callout-box card-accent-gold">
        <p style="margin: 0 0 0.85rem; font-size: 0.96rem;">
          In <strong>1986</strong>, when identical twin cousins <strong>Evan and Tyler Wright</strong> joined siblings <strong>Cassidy and Ryan O'Connell</strong> at Commonwealth Polytechnic Institute (CPI) in Blacksburg, Virginia, the very first song the four of them wrote together was <a href="https://music.raggiesoft.com/the-stardust-engine/1987-electric-color/the-stardust-engine"><strong>&ldquo;The Stardust Engine&rdquo;</strong></a>—celebrating their shared love of the cosmos (<strong>&ldquo;Stardust&rdquo;</strong>) and the rockets to get you there (<strong>&ldquo;Engine&rdquo;</strong>).
        </p>
        <p style="margin: 0; font-size: 0.94rem; color: var(--text-secondary);">
          Too scared to shop the song around at first, they used its title to name the band before finally releasing it in <strong>1987 as Track 13 on <em>Electric Color</em></strong>. When <strong>Apex Records</strong> signed them, Apex executives screwed around and cheaply branded Cassidy as their <em>&ldquo;Stardust&rdquo;</em> and Ryan as their <em>&ldquo;Engine&rdquo;</em>—a 1980s corporate naming gimmick that the band <strong>hates</strong> because it takes away from their genuine love of the cosmos and the rockets to get you there.
        </p>
      </div>
    </section>

    <!-- PERMANENT CREATOR'S COSMIC DEDICATION: SIR PATRICK STEWART (1940–2026) -->
    <section class="section-block" aria-labelledby="cosmic-dedication-heading">
      <div class="section-header">
        <span class="eyebrow">Creator&rsquo;s Dedication • Second Star to the Right (1940–2026)</span>
        <h2 id="cosmic-dedication-heading">In Memoriam: Sir Patrick Stewart &amp; The Spark Behind This Universe</h2>
      </div>
      <div class="callout-box card-accent-cyan">
        <p style="margin: 0 0 0.85rem; font-size: 0.96rem;">
          In real life, the cosmic soul of <strong>The Stardust Engine</strong>—from Cassidy O&rsquo;Connell&rsquo;s 15-minute four-movement voyage in <a href="https://music.raggiesoft.com/the-stardust-engine/1995-the-warehouse-tapes/escape-velocity-ad-astra" target="_blank" rel="noopener noreferrer"><strong>&ldquo;Escape Velocity (Ad Astra)&rdquo;</strong></a> to the orbital sanctuary of <a href="https://music.raggiesoft.com/the-stardust-engine/2003-sanctuary-zero-g/moon-1-tidal-lock" target="_blank" rel="noopener noreferrer"><strong><em>The Twin Moons</em></strong></a>—began in a childhood living room. Growing up, weekday evening television with my family always followed the same five-part cadence: <em>Local News</em>, <em>National News</em>, <em>Wheel of Fortune</em>, <em>Jeopardy!</em>, and <strong><em>Star Trek: The Next Generation</em></strong>.
        </p>
        <p style="margin: 0 0 1rem; font-size: 0.94rem; color: var(--text-secondary);">
          Watching <strong>Sir Patrick Stewart (July 13, 1940 – October 28, 2026)</strong> command the bridge of the <em>NCC-1701-D</em> with curiosity, empathy, and moral courage taught a kid to look up at the night sky and wonder what is out there. Without those weeknights watching <em>The Next Generation</em> together as a family, this cosmic universe of websites, songs, and stories would never have existed. <em>Ad Astra, Captain.</em>
        </p>
        <div class="btn-row">
          <a href="https://raggiesoft.com/in-memoriam" class="btn btn-gold">
            ✦ Read the Full Creator&rsquo;s Tribute on raggiesoft.com →
          </a>
          <a href="https://music.raggiesoft.com/the-stardust-engine/1995-the-warehouse-tapes/escape-velocity-ad-astra" class="btn btn-primary" target="_blank" rel="noopener noreferrer">
            🎧 Stream &ldquo;Escape Velocity (Ad Astra)&rdquo; ↗
          </a>
        </div>
      </div>
    </section>

    <!-- GATEWAY CARDS -->
    <section class="section-block" aria-labelledby="explore-heading">
      <div class="section-header">
        <span class="eyebrow">Explore the Sanctuary</span>
        <h2 id="explore-heading">Five Portals Into The Stardust Engine Universe</h2>
      </div>
      <div class="grid-3">
        <article class="card card-accent-cyan">
          <div>
            <h3>1. The Iron Five (/band)</h3>
            <p style="font-size: 0.9rem; color: var(--text-secondary);">
              Meet Ryan, Cassidy, and Holly O'Connell and identical twin cousins Evan and Tyler Wright—a five-person family fortress bound by music, accessibility, and sibling sanctuary.
            </p>
          </div>
          <div class="btn-row">
            <a href="/band" class="btn btn-primary">Meet the Band →</a>
          </div>
        </article>

        <article class="card card-accent-gold">
          <div>
            <h3>2. Discography &amp; Playlists (/discography)</h3>
            <p style="font-size: 0.9rem; color: var(--text-secondary);">
              Explore all ${stardustAlbums.length} albums and curated playlists (<em>The Cosmic Tidal Lock Sound™</em> and <em>Before the Distance: The Story of John &amp; Erin</em>), with free <strong>128 kbps MP3 streaming &amp; CC BY-SA 4.0 Community Edition downloads</strong> (plus 320 kbps / Apple Lossless Collector Studio Masters &amp; Story Cinema&trade;) on <a href="https://music.raggiesoft.com/the-stardust-engine">music.raggiesoft.com</a>.
            </p>
          </div>
          <div class="btn-row">
            <a href="/discography" class="btn btn-gold">Explore Discography →</a>
          </div>
        </article>

        <article class="card card-accent-violet">
          <div>
            <h3>3. Deep Band Lore (/lore)</h3>
            <p style="font-size: 0.9rem; color: var(--text-secondary);">
              From the 1992 <em>Friction</em> walkout and <em>Echoes in the Wire</em> (replacing <em>If You Walked Away</em>) to the 2011 <em>Starfield Calibration</em> sessions and the 2016 <em>Live at the Crucible</em> return.
            </p>
          </div>
          <div class="btn-row">
            <a href="/lore" class="btn">Read Full Band Lore →</a>
          </div>
        </article>

        <article class="card card-accent-emerald">
          <div>
            <h3>4. Rolling Sanctuary Fleet (/fleet)</h3>
            <p style="font-size: 0.9rem; color: var(--text-secondary);">
              Step aboard the 2002 <strong>Sainte-Claire 45H3 (&ldquo;The Iron Horse&rdquo;)</strong> with its mid-ship hydraulic wheelchair lift and the 2004 <strong>Prairie Coachworks RLFD30 (Serial #001)</strong> low-floor shuttle on Progress Street.
            </p>
          </div>
          <div class="btn-row">
            <a href="/fleet" class="btn btn-emerald">Inspect the Fleet →</a>
          </div>
        </article>

        <article class="card card-accent-gold">
          <div>
            <h3>5. Companion Novel &amp; Cosmic Reader (/novel)</h3>
            <p style="font-size: 0.9rem; color: var(--text-secondary);">
              Read all six chronological eras of <em>The Stardust Engine</em> (told from Ryan O'Connell's perspective) and <em>Before the Distance: The Story of John &amp; Erin</em> inside our cosmic environment or on <a href="https://books.raggiesoft.com/stardust-engine">books.raggiesoft.com/stardust-engine</a>.
            </p>
          </div>
          <div class="btn-row">
            <a href="/novel" class="btn btn-gold">Open Cosmic Novel Reader →</a>
            <a href="https://books.raggiesoft.com/stardust-engine" class="btn" target="_blank" rel="noopener noreferrer">RaggieSoft Book Reader ↗</a>
          </div>
        </article>

        <article class="card card-accent-cyan">
          <div>
            <h3>6. Corporate Lore Handoff</h3>
            <p style="font-size: 0.9rem; color: var(--text-secondary);">
              Looking for Holly O'Connell's 2015 Delaware corporate ring-fence, <em>Engine Room Records, LLC</em>, and <em>The O'Connell Family Revocable Trust</em>? Visit our sister property at <a href="https://engineroom.raggiesoft.com/corporate">engineroom.raggiesoft.com/corporate</a>.
            </p>
          </div>
          <div class="btn-row">
            <a href="https://engineroom.raggiesoft.com/corporate" class="btn" target="_blank" rel="noopener noreferrer">Corporate Architecture ↗</a>
          </div>
        </article>
      </div>
    </section>
  `;

  return renderCosmicShell({
    title: 'The Stardust Engine | Official Cosmic Band Lore & Portal',
    description: 'Official cosmic lore portal of The Stardust Engine (Blacksburg, VA). Explore the Iron Five, discography, accessible fleet, and cosmic novel.',
    canonicalPath: '/',
    bodyHtml
  });
}

/**
 * Renders `/band` page (The Iron Five).
 * @returns {string}
 */
export function renderBandMembersPage() {
  const membersHtml = BAND_MEMBERS.map(
    (m) => `
    <article class="card card-accent-gold">
      <div>
        <div class="badge-row" style="margin-bottom: 0.65rem;">
          <span class="badge">${escapeHtml(m.badge)}</span>
        </div>
        <div style="display: flex; gap: 1rem; align-items: center; margin-bottom: 1rem;">
          <img
            src="${escapeHtml(m.portrait)}"
            alt="Portrait of ${escapeHtml(m.name)}"
            class="member-portrait"
            width="80"
            height="80"
            loading="lazy"
          />
          <div style="min-width: 0; flex: 1;">
            <h2 style="font-size: 1.25rem; margin: 0 0 0.2rem; overflow-wrap: break-word;">${escapeHtml(m.name)}</h2>
            <p style="margin: 0; font-size: 0.85rem; font-weight: 700; color: var(--accent-cyan); overflow-wrap: break-word;">
              ${escapeHtml(m.role)}
            </p>
          </div>
        </div>
        <p style="font-size: 0.93rem; color: var(--text-secondary); margin: 0 0 1rem;">
          ${escapeHtml(m.bio)}
        </p>
      </div>
      <div class="btn-row">
        <a href="${escapeHtml(m.dossierUrl)}" class="btn btn-gold">
          📄 Full Archival Dossier →
        </a>
        <a href="${escapeHtml(m.signatureTrack)}" class="btn btn-primary" target="_blank" rel="noopener noreferrer">
          ${escapeHtml(m.signatureTrackLabel)} ↗
        </a>
      </div>
    </article>`
  ).join('\n');

  const bodyHtml = `
    <section class="hero-card" aria-labelledby="band-heading">
      <span class="eyebrow">The Iron Five • O'Connell Siblings &amp; Wright Twins</span>
      <h1 id="band-heading">Five Family Members. One Unbreakable Sanctuary.</h1>
      <p class="lead">
        Unlike traditional rock bands assembled by label A&amp;R departments, <strong>The Stardust Engine</strong> is a five-person family unit: siblings <strong>Ryan, Cassidy, and Holly O'Connell</strong> and their identical twin maternal cousins <strong>Evan and Tyler Wright</strong>.
      </p>
      <div class="btn-row">
        <a href="/band/history" class="btn btn-gold">📜 Read Complete Band History (1985–Present) →</a>
        <a href="/band/overview" class="btn">🗂️ View Classic Roster Dossier →</a>
      </div>
    </section>

    <section class="section-block" aria-label="Band Member Dossiers">
      <div class="grid-2">
        ${membersHtml}
      </div>
    </section>
  `;

  return renderCosmicShell({
    title: 'The Iron Five: Band Members | The Stardust Engine',
    description: 'Meet Ryan, Cassidy, and Holly O\'Connell and identical twin cousins Evan and Tyler Wright of The Stardust Engine.',
    canonicalPath: '/band',
    bodyHtml
  });
}

/**
 * Renders `/discography` page from `catalog.json`, grouped into Studio Albums,
 * Live Concert Recordings, and Compilations & Archival Anthologies.
 * @param {Array<any>} stardustAlbums
 * @returns {string}
 */
export function renderDiscographyPage(stardustAlbums) {
  // Helper arrow function converting a single album object from `catalog.json`
  // into a release card with cover art, badges, description, Listening Room link,
  // and optional free CC BY-SA 4.0 128kbps MP3 `.zip` download button.
  const renderAlbumCard = (album) => {
    const streamUrl = `https://music.raggiesoft.com/${album.artistSlug}/${album.slug}`;
    return `
        <article class="card card-accent-cyan">
          <div>
            <div style="display: flex; gap: 1rem; align-items: flex-start; margin-bottom: 0.9rem;">
              <img
                src="${escapeHtml(album.artwork)}"
                alt="Cover art for ${escapeHtml(album.title)}"
                width="84"
                height="84"
                style="border-radius: 0.6rem; object-fit: cover; border: 1px solid var(--border-strong); flex-shrink: 0;"
                loading="lazy"
              />
              <div>
                <div class="badge-row" style="margin-bottom: 0.25rem;">
                  <span class="badge">${escapeHtml(album.year || 'Lore Era')}</span>
                  <span class="badge">${escapeHtml(album.albumTypeLabel || 'Album')}</span>
                  <span class="badge">${Number(album.totalTracksCount || 0)} Songs</span>
                </div>
                <h3 style="margin: 0 0 0.2rem; font-size: 1.15rem;">${escapeHtml(album.title)}</h3>
                ${
                  album.subtitle
                    ? `<p style="margin: 0; font-size: 0.8rem; font-weight: 700; color: var(--accent-gold);">${escapeHtml(album.subtitle)}</p>`
                    : ''
                }
              </div>
            </div>
            <p style="font-size: 0.88rem; color: var(--text-secondary); margin: 0 0 0.75rem;">
              ${escapeHtml(album.description)}
            </p>
          </div>
          <div class="btn-row">
            <a href="${escapeHtml(streamUrl)}" class="btn btn-primary" target="_blank" rel="noopener noreferrer">
              🎧 Stream &amp; Lyrics on music.raggiesoft.com ↗
            </a>
            ${
              album.slug === '2012-from-plastic-sky-to-emancipation'
                ? `<a href="/emancipation-box-set" class="btn btn-gold">🗂️ Open Complete 7-Disc Dossier →</a>`
                : album.slug === '2012-sunset-boulevard-neon'
                  ? `<a href="/emancipation-box-set/disc-4-sunset-boulevard-neon" class="btn btn-gold">🗂️ Open Disc 4 Dossier →</a>`
                  : album.slug === '2012-draper-and-progress-blueprints'
                    ? `<a href="/emancipation-box-set/disc-5-draper-progress-blueprints" class="btn btn-gold">🗂️ Open Disc 5 Dossier →</a>`
                    : album.slug === '2012-without-the-leash'
                      ? `<a href="/emancipation-box-set/disc-6-without-the-leash" class="btn btn-gold">🗂️ Open Disc 6 Dossier →</a>`
                      : album.slug === '2012-live-in-minneapolis'
                        ? `<a href="/emancipation-box-set/disc-7-live-in-minneapolis" class="btn btn-gold">🗂️ Open Disc 7 Dossier →</a>`
                        : album.slug === '2016-live-at-the-crucible'
                          ? `<a href="/live-at-the-crucible" class="btn btn-gold">🗂️ Open Complete 5-Disc Concert Dossier →</a>`
                          : album.slug === '2016-live-at-the-crucible-the-anvil-strike'
                            ? `<a href="/live-at-the-crucible/disc-1-alma-mater-without-the-leash" class="btn btn-gold">🗂️ Open Disc 1 Concert Dossier →</a>`
                            : album.slug === '2016-live-at-the-crucible-commonwealth-mall'
                              ? `<a href="/live-at-the-crucible/disc-2-john-and-erin-empty-arenas" class="btn btn-gold">🗂️ Open Disc 2 Concert Dossier →</a>`
                              : album.slug === '2016-live-at-the-crucible-twin-moons'
                                ? `<a href="/live-at-the-crucible/disc-3-ad-astra-twin-moons-suite" class="btn btn-gold">🗂️ Open Disc 3 Concert Dossier →</a>`
                                : album.slug === '2016-live-at-the-crucible-our-own-frequency'
                                  ? `<a href="/live-at-the-crucible/disc-4-our-own-frequency-after-the-show" class="btn btn-gold">🗂️ Open Disc 4 Concert Dossier →</a>`
                                  : album.slug === '2016-live-at-the-crucible-operation-anvil'
                                    ? `<a href="/live-at-the-crucible/disc-5-saturday-night-lights-operation-anvil" class="btn btn-gold">🗂️ Open Disc 5 Concert Dossier →</a>`
                                    : ''
            }
            ${
              album.freeArchiveUrl
                ? `<a href="${escapeHtml(album.freeArchiveUrl)}" class="btn btn-emerald" download target="_blank" rel="noopener noreferrer">⬇ Free Album Download (.zip)</a>`
                : ''
            }
          </div>
        </article>`;
  };

  // Define the four discography sections matching `album.albumType` (`'studio'`, `'live'`, `'box-set'`, `'compilation'`).
  const categoryDefs = [
    {
      id: 'studio',
      eyebrow: 'Studio Releases • 1987–2015',
      title: '🎙️ Studio Albums, Deluxe Editions & Singles',
      description: 'Original studio albums, 20th-Anniversary 2-Disc Deluxe Editions, concept suites, and singles recorded across Blacksburg, The Fortress, and the Planetarium.'
    },
    {
      id: 'live',
      eyebrow: 'Concert Recordings • 1989–2017',
      title: '⚡ Live Concert Recordings',
      description: 'Full-length live concert albums from Chicago, Minneapolis (Northern Lakes Arena), Charlottesville, Virginia Beach, Norfolk, The Crucible in Blacksburg, and the Reignition World Tour.'
    },
    {
      id: 'box-set',
      eyebrow: 'Multi-Disc Vault Retrospectives • 1979–2012',
      title: '📦 Box Sets & Complete Era Collections',
      description: 'Comprehensive multi-disc archival box sets gathering complete album eras, home worktapes, club mixes, uncensored restorations, and unsealed concert masters.'
    },
    {
      id: 'compilation',
      eyebrow: 'Vault Anthologies • 1997–2016',
      title: '💿 Compilations & Archival Anthologies',
      description: 'Curated war chests, Apex-era rarities (Lost Sounds), and the 30th-Anniversary CPI & Blacksburg archival anthology (The Forger\'s Call).'
    }
  ];

  // Filter `stardustAlbums` into each category bucket; skip any category with 0 matching releases.
  const sectionsHtml = categoryDefs
    .map((cat) => {
      const items = stardustAlbums.filter((a) => (a.albumType || 'studio') === cat.id);
      if (items.length === 0) return '';
      return `
    <section class="section-block" aria-labelledby="discog-cat-${cat.id}">
      <div class="section-header">
        <span class="eyebrow">${escapeHtml(cat.eyebrow)} (${items.length})</span>
        <h2 id="discog-cat-${cat.id}">${escapeHtml(cat.title)}</h2>
        <p style="margin: 0; color: var(--text-secondary);">${escapeHtml(cat.description)}</p>
      </div>
      <div class="grid-2">
        ${items.map(renderAlbumCard).join('\n')}
      </div>
    </section>`;
    })
    .join('\n');

  const bodyHtml = `
    <section class="hero-card" aria-labelledby="discog-heading">
      <span class="eyebrow">Chronological Catalog (1987–2016) • CC BY-SA 4.0 Free Downloads</span>
      <h1 id="discog-heading">Complete Discography &amp; Curated Story Playlists</h1>
      <p class="lead">
        All 128 kbps MP3 streaming, synchronized lyrics, and free <strong>CC BY-SA 4.0 128 kbps MP3 Community Edition downloads</strong> (plus optional 320 kbps / Apple Lossless Collector Studio Masters &amp; Story Cinema&trade; presentations) are hosted in <a href="https://music.raggiesoft.com/the-stardust-engine">RaggieSoft Engine Room</a>.
      </p>
      <div class="btn-row">
        <a href="/emancipation-box-set" class="btn btn-gold">
          📦 Explore From Plastic Sky to Emancipation (7-Disc Dossier) →
        </a>
        <a href="/live-at-the-crucible" class="btn btn-gold">
          🏟️ Explore Live at the Crucible (5-Disc Concert Dossier) →
        </a>
        <a href="https://music.raggiesoft.com/playlists/cosmic-tidal-lock-sound" class="btn" target="_blank" rel="noopener noreferrer">
          🪐 Curated Playlist: The Cosmic Tidal Lock Sound™ ↗
        </a>
        <a href="https://music.raggiesoft.com/playlists/john-and-erin" class="btn btn-primary" target="_blank" rel="noopener noreferrer">
          🚌 Curated Playlist: Before the Distance (John &amp; Erin) ↗
        </a>
      </div>
    </section>

    ${sectionsHtml}
  `;

  return renderCosmicShell({
    title: 'Discography & Playlists | The Stardust Engine',
    description: 'Explore all albums and curated playlists by The Stardust Engine, with direct streaming and CC BY-SA 4.0 MP3 downloads on music.raggiesoft.com.',
    canonicalPath: '/discography',
    bodyHtml
  });
}

/**
 * Renders `/lore` page (Deep Band Lore 1985–2016).
 * @returns {string}
 */
export function renderDeepLorePage() {
  const bodyHtml = `
    <section class="hero-card" aria-labelledby="lore-heading">
      <span class="eyebrow">Canonical Band History • 1985–2016</span>
      <h1 id="lore-heading">Deep Lore of The Stardust Engine</h1>
      <p class="lead">
        This archive documents the personal, musical, and acoustic journey of Ryan, Cassidy, Holly, Evan, and Tyler—from their 1979–1990 Draper Road and Progress Street NE home recordings (where youngest sister Holly was in charge of recording every take of every song) through their emancipation from Apex Records and the birth of <em>The Cosmic Tidal Lock Sound™</em>.
      </p>
    </section>

    <section class="section-block" aria-labelledby="era-1-heading">
      <div class="section-header">
        <span class="eyebrow">Era 01 • 1985–1990 (CPI &amp; The Apex Years)</span>
        <h2 id="era-1-heading">1. 1986: Discovered via &ldquo;Ignition,&rdquo; Writing &ldquo;The Stardust Engine,&rdquo; &amp; The Apex Gimmick</h2>
      </div>
      <div class="grid-2">
        <article class="card card-accent-gold">
          <h3>The True Meaning of &ldquo;Stardust&rdquo; + &ldquo;Engine&rdquo;</h3>
          <p style="font-size: 0.92rem; color: var(--text-secondary);">
            In 1986, when identical twins Evan and Tyler Wright joined Cassidy and Ryan O'Connell at Commonwealth Polytechnic Institute (CPI), the very first song the four of them wrote together was <a href="https://music.raggiesoft.com/the-stardust-engine/1987-electric-color/the-stardust-engine"><em>The Stardust Engine</em></a>. Too nervous to shop the track around at first, they adopted its title as their band name and entered <a href="https://music.raggiesoft.com/the-stardust-engine/2016-the-forgers-call/ignition-the-forgers-call"><em>Ignition</em></a> into the 1986 CPI student cassette contest—where an Apex Records A&amp;R scout heard the tape and signed them prior to 1987's <a href="https://music.raggiesoft.com/the-stardust-engine/1987-electric-color"><em>Electric Color</em></a>. To the family, <strong>&ldquo;Stardust&rdquo;</strong> celebrates the wonder of the cosmos, and <strong>&ldquo;Engine&rdquo;</strong> celebrates the rockets to get you there.
          </p>
        </article>
        <article class="card card-accent-violet">
          <h3>Why the Band Hated Apex Records' 1980s Branding</h3>
          <p style="font-size: 0.92rem; color: var(--text-secondary);">
            When Apex Records signed the group for <a href="https://music.raggiesoft.com/the-stardust-engine/1987-electric-color"><em>Electric Color</em></a> (1987) and <a href="https://music.raggiesoft.com/the-stardust-engine/1989-neon-hearts"><em>Neon Hearts</em></a> (1989)—after sixteen-year-old Holly O'Connell quietly executed her <code>$1.00</code> Perpetual Mutual Cross-License—Apex marketing executives twisted the band's name into a cheap 1980s corporate persona gimmick, branding Cassidy as their <em>&ldquo;Stardust&rdquo;</em> and Ryan as their <em>&ldquo;Engine&rdquo;</em> while forcing them to record manufactured heartbreak ballads like <a href="https://music.raggiesoft.com/the-stardust-engine/1989-neon-hearts/if-you-walked-away"><em>If You Walked Away</em></a>.
          </p>
        </article>
      </div>
    </section>

    <section class="section-block" aria-labelledby="era-2-heading">
      <div class="section-header">
        <span class="eyebrow">Era 02 • 1990–1997 (I-81 Crash, The Beverly Hills Mansion Trap, Friction Walkout &amp; Hard Reset)</span>
        <h2 id="era-2-heading">2. From the 1992 Beverly Hills Mansion &amp; <em>Friction</em> Walkout to <em>Echoes in the Wire</em> (1997)</h2>
      </div>
      <div class="grid-2">
        <article class="card card-accent-cyan">
          <h3>1992: The Rented Beverly Hills Mansion Trap &amp; September 18 Walkout</h3>
          <p style="font-size: 0.92rem; color: var(--text-secondary);">
            Following <a href="https://music.raggiesoft.com/the-stardust-engine/1990-live-in-chicago"><em>Live in Chicago</em></a> (October 1990), the December 10, 1990 black-ice crash on I-81 left Ryan with a complete T10 spinal cord injury. In 1992, newly assigned Apex executive Julian Vance—chasing Sunset Boulevard rumors that pop star Cydele was working on a provocative project called <em>Sanctuary</em>, rumors the band knew nothing about—came up with the project title <em>Friction</em>. When Vance presented that title to the band, they thought Apex was finally letting them explore their love of the cosmos (the atmospheric friction of an orbital shuttle re-entering Earth's atmosphere), enduring a wheelchair-hostile <code>$25,000/month</code> rented mansion in <strong>Beverly Hills</strong> with twenty slick marble front steps and zero ramps (forcing Evan and Tyler to carry Ryan's chair up and down the stairs daily): <strong>it wasn't Blacksburg, and it wasn't home</strong>. Having zero clue the label planned to promote sexual friction until Vance sprung &ldquo;Shot 12&rdquo; at the September 18, 1992 warehouse shoot—completely unaware Ryan and Cassidy were siblings or that 15 Midwest radio program directors at <em>Live in Chicago</em> had witnessed Ryan's unauthorized sibling introduction and threatened an Apex airplay blacklist—Holly triggered the 1986 <code>$1.00</code> Cross-License, the family packed straight home to <strong>Aunt Martha Wright's</strong> house on <strong>Progress Street NE</strong>, and liberated 100% of their masters.
          </p>
        </article>
        <article class="card card-accent-emerald">
          <h3>How <em>Echoes in the Wire</em> Replaced <em>If You Walked Away</em></h3>
          <p style="font-size: 0.92rem; color: var(--text-secondary);">
            On 1997's <a href="https://music.raggiesoft.com/the-stardust-engine/1997-hard-reset"><em>Hard Reset</em></a> (and later on 2011's <a href="https://music.raggiesoft.com/the-stardust-engine/2011-starfield-calibration/inertia-unstoppable"><em>Starfield Calibration</em></a>), the band permanently retired Apex's coerced 1989 ballad <em>If You Walked Away</em> and replaced it in their canon and live setlists with <a href="https://music.raggiesoft.com/the-stardust-engine/1997-hard-reset/echoes-in-the-wire"><strong>&ldquo;Echoes in the Wire&rdquo;</strong></a>. Rather than a fake corporate breakup song, <em>Echoes in the Wire</em> tells the true story of Cassidy finding immediate comfort, grounding, and safety when her brother Ryan is hugging her tightly in the quiet of the studio.
          </p>
        </article>
      </div>
    </section>

    <section class="section-block" aria-labelledby="era-3-heading">
      <div class="section-header">
        <span class="eyebrow">Era 03 • 2001–2016 (Sanctuary Zero-G, Progress Street &amp; Starfield Calibration)</span>
        <h2 id="era-3-heading">3. <em>Starfield Calibration</em> (2011): Why the Lyrics Evolved</h2>
      </div>
      <div class="callout-box card-accent-gold">
        <p style="margin: 0 0 0.75rem; font-size: 0.95rem;">
          When Cassidy and Ryan returned to the dome studio in 2011 to record <a href="https://music.raggiesoft.com/the-stardust-engine/2011-starfield-calibration"><strong>Starfield Calibration</strong></a>, they rebuilt their classic catalog around two foundational pillars:
        </p>
        <ol style="margin: 0; padding-left: 1.4rem; color: var(--text-secondary); font-size: 0.92rem; display: grid; gap: 0.5rem;">
          <li><strong>Celebrating Freedom from Apex Records:</strong> Stripping away the last remnants of 1980s executive interference so every lyric reflects the Iron Five's true voice.</li>
          <li><strong>Acoustic &amp; Phonetic Vowel Extensions (The 74% Cover Protocol):</strong> Opening clipped phrasing into sustained vowel harmonics (<code>ooh</code>, <code>aah</code>, <code>ee</code>, <code>oh</code>) calibrated at a precise 74% audio influence ratio so the vocals float effortlessly inside Cassidy's zero-gravity analog synth field.</li>
        </ol>
      </div>
    </section>

    <section class="section-block" aria-labelledby="era-4-heading">
      <div class="section-header">
        <span class="eyebrow">Era 04 • May 21, 2016 (The 30-Year Full-Circle Homecoming)</span>
        <h2 id="era-4-heading">4. <em>Live at the Crucible</em> &amp; The Companion Novel</h2>
      </div>
      <div class="grid-2">
        <article class="card card-accent-cyan">
          <h3>Thirty Years After 1986: Returning to CPI</h3>
          <p style="font-size: 0.92rem; color: var(--text-secondary);">
            On May 21, 2016—exactly thirty years after writing their namesake track at CPI—the Iron Five returned to Blacksburg to headline the Class of 2016 Senior Commencement Concert at <strong>The Crucible</strong> before 65,632 screaming Forgers, joined on the 50-yard line by the 330-piece <strong>Marching Forgers</strong> and accompanied by the archival anthology <a href="https://music.raggiesoft.com/the-stardust-engine/2016-the-forgers-call"><em>The Forger's Call</em></a>.
          </p>
          <div class="btn-row">
            <a href="https://music.raggiesoft.com/the-stardust-engine/2016-live-at-the-crucible" class="btn btn-primary" target="_blank" rel="noopener noreferrer">🎧 Stream Live at the Crucible ↗</a>
          </div>
        </article>
        <article class="card card-accent-gold">
          <h3>Read the Full Novel in Ryan O'Connell's POV</h3>
          <p style="font-size: 0.92rem; color: var(--text-secondary);">
            Experience the band's entire 30-year journey—including the six-part <em>Live at the Crucible</em> homecoming concert written from Ryan's stage-center perspective—in the official companion novel on <a href="https://books.raggiesoft.com/stardust-engine">books.raggiesoft.com/stardust-engine</a> or inside our <a href="/novel#stardust-engine">Cosmic Novel Reader</a>.
          </p>
          <div class="btn-row">
            <a href="https://books.raggiesoft.com/stardust-engine" class="btn btn-gold" target="_blank" rel="noopener noreferrer">📖 Read on books.raggiesoft.com ↗</a>
            <a href="/novel#stardust-engine" class="btn">🌌 Cosmic Novel Reader →</a>
          </div>
        </article>
      </div>
    </section>
  `;

  return renderCosmicShell({
    title: 'Deep Band Lore (1985–2016) | The Stardust Engine',
    description: 'Canonical history of The Stardust Engine: 1986 CPI origins, the 1992 Friction walkout, Echoes in the Wire, and 2011 Starfield Calibration.',
    canonicalPath: '/lore',
    bodyHtml
  });
}

