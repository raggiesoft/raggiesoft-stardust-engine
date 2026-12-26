/**
 * @license MIT
 * ============================================================================
 * src/renderers/pages-emancipation-box-set.mjs — The Stardust Engine
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW (100-LEVEL JAVASCRIPT & STATIC HTML GUIDE):
 * What is this file?
 *   This ES Module compiles the complete public showcase dossier at
 *   `https://stardust.raggiesoft.com/emancipation-box-set` for The Stardust
 *   Engine's 7-disc, 73-song 20th-Anniversary archival box set,
 *   *From Plastic Sky to Emancipation*, along with its three companion
 *   September 19, 2012 Burnout Hiatus releases (*Live in Minneapolis*,
 *   *Electric Color [Deluxe Edition]*, and *Neon Hearts [Deluxe Edition]*).
 *
 * Where does its data come from at build time?
 *   `scripts/build.mjs` reads `raggiesoft-assets/engine-room-records/catalog.json`
 *   and passes `stardustAlbums` into `renderEmancipationBoxSetPage(stardustAlbums)`.
 *   Reading directly from `catalog.json` guarantees zero drift: every song title,
 *   version subtitle, disc grouping, runtime (`MM:SS`), album cover URL, and
 *   direct Listening Room playback link (`music.raggiesoft.com`) stays 100%
 *   synchronized with the audio catalog automatically.
 *
 * What layout & accessibility rules does this page demonstrate?
 *   1. Flush-Left Interior Sidebar (`left: 0`): Passes `sidebarHtml` into
 *      `renderCosmicShell()` so desktop visitors get a sticky left-edge rail
 *      jumping instantly to any of the 7 discs, the 4 companion releases, or
 *      the 6 historical pillars, while mobile visitors (`< 1024px`) get those
 *      same jump links inside the single-hamburger top drawer and quick strip.
 *   2. Everyday Music-Fan Copy: Strips internal studio/pipeline shorthand so
 *      every track story reads like an approachable archival liner-note booklet.
 *   3. Progressive Enhancement: All 7 discs and 73 track cards render as pure
 *      semantic HTML first (working with JavaScript turned off), and are
 *      upgraded in the browser by `cosmic-client.js` with instant disc tabs
 *      and live keyword filtering (`aria-live="polite"`).
 * ============================================================================
 */

import { escapeHtml, renderCosmicShell } from './shell.mjs';

/**
 * Rich, consumer-friendly disc introductions for Discs 1 through 7 of
 * *From Plastic Sky to Emancipation*. Indexed by `discNumber` (`1..7`).
 */
const DISC_DOSSIER_METADATA = {
  1: {
    shortLabel: 'Disc 1: Electric Color (1987)',
    eraBadge: 'Summer 1987 • Original Debut Album',
    accentClass: 'card-accent-cyan',
    iconClass: 'ph-duotone ph-disc',
    headline: 'Electric Color — Original Summer 1987 Studio Album',
    summary:
      'Preserves the untouched thirteen-song August 1987 debut release—from the #2 title single held out of the top spot for six weeks by the summer novelty hit "La Rumba Loca" to the keyboard-only studio cut of "Another Night," the sped-up 95-second CD cut of "Out of Time," and Track 13\'s unpromoted FM radio request phenomenon "The Stardust Engine."',
    standaloneSlug: '1987-electric-color',
    standaloneLabel: 'Open Original 1987 Album in The Listening Room'
  },
  2: {
    shortLabel: 'Disc 2: Neon Hearts (1989)',
    eraBadge: 'April 18, 1989 • Pure 10-Song Sequence',
    accentClass: 'card-accent-violet',
    iconClass: 'ph-duotone ph-heart-half',
    headline: 'Neon Hearts — Original April 1989 Studio Album',
    summary:
      'Restores the pure ten-song album sequence that shipped in April 1989 after Apex Records abruptly canceled February\'s forced gospel-pop single ("The Promise") and ordered an entire sophomore record built from scratch in forty-two days—moving both "The Promise" reels over to Disc 5 so Neon Hearts closes once more on "After the Show."',
    standaloneSlug: '1989-neon-hearts',
    standaloneLabel: 'Open Neon Hearts in The Listening Room'
  },
  3: {
    shortLabel: 'Disc 3: Live in Chicago (1990)',
    eraBadge: 'Recorded Oct 14, 1989 • Released May 1990',
    accentClass: 'card-accent-gold',
    iconClass: 'ph-duotone ph-microphone-stage',
    headline: 'Live in Chicago — Original 1990 Concert Release',
    summary:
      'Kept permanently in print by family vote as a historical receipt: the compromised twenty-five-minute Midwest Horizon Arena set where a label mixer buried Cassidy\'s four-second chorus chime response, forced the sole live performance of "If You Walked Away," and captured twenty-five-year-old Ryan introducing Cassidy onstage as his sister in front of fifteen Midwest radio directors.',
    standaloneSlug: '1990-live-in-chicago',
    standaloneLabel: 'Open Live in Chicago in The Listening Room'
  },
  4: {
    shortLabel: 'Disc 4: Sunset Blvd. Neon',
    eraBadge: '1987–1989 • Club Mixes, Dubs & Radio Edits',
    accentClass: 'card-accent-violet',
    iconClass: 'ph-duotone ph-sliders',
    headline: 'Sunset Boulevard Neon — Singles, Radio Edits & Extended Mixes',
    summary:
      'Gathers Sunset Boulevard\'s twelve-inch nightclub pressings and seven-inch broadcast reels: the Cassidy-only Los Angeles club mix of "Electric Color," the roller-rink dance mix of "Dancing in the Neon," Apex\'s six-figure "Light Up the Night" radio single alongside Cassidy\'s favorite echoing B-side Neon Dub, the confiscated razor-spliced "Hollow Sound" promo reel, and late-October 1989\'s face-saving "Chain Reaction" Arena Mix.'
  },
  5: {
    shortLabel: 'Disc 5: Draper & Progress Blueprints',
    eraBadge: '1979–1989 • Upright Piano & Basement Tapes',
    accentClass: 'card-accent-gold',
    iconClass: 'ph-duotone ph-piano-keys',
    headline: 'Draper Road & Progress Street Blueprints — Early Worktapes & Rejected Songs',
    summary:
      'Opens the family\'s home cassette archive—preserved across the early years on Draper Road and Progress Street NE because youngest sister Holly O\'Connell was officially in charge of recording every take of every song from age ten onward. Follows "The Stardust Engine" across seven evolutionary takes (Takes 1, 4, 9 for Mom and Dad, 10 for all four parents together, 12 for Evan and Tyler on the basement stairs, 13\'s first four-cousin jam, and 16\'s 1:15 AM rock breakthrough) straight into late-1986\'s Sunset Strip glam-rock misfire ("The Rejected Mix") and both brother-and-sister upright-piano duet takes of "Electric Color."'
  },
  6: {
    shortLabel: 'Disc 6: Without the Leash',
    eraBadge: '1987–1992 • Restored Guitars & Emancipation',
    accentClass: 'card-accent-emerald',
    iconClass: 'ph-duotone ph-guitar',
    headline: 'Without the Leash — Uncensored Mixes & The Emancipation Vault',
    summary:
      'Un-mutes every guitar amplifier, drum kit, fierce Cassidy rock vocal, and sibling duet Sunset Boulevard banned: the band\'s beloved 3:17 rock ballad master of "Another Night," Cassidy\'s fiery 2:56 garage-rock lead on "Out of Time," the stadium-shaking "Same Old Song" and "Shadow Dancing" guitar restorations, the midnight "After the Show" full-band rehearsal, Ryan and Cassidy\'s shelved 4:23 "Electric Color" Band Club Mix, both halves of "Empty Arenas" back-to-back (1990 into 2004), and the September 1992 emancipation demos.'
  },
  7: {
    shortLabel: 'Disc 7: Live in Minneapolis',
    eraBadge: 'October 17, 1989 • Northern Lakes Arena (36:22)',
    accentClass: 'card-accent-cyan',
    iconClass: 'ph-duotone ph-radio',
    headline: 'Live in Minneapolis — October 17, 1989 (Northern Lakes Arena)',
    summary:
      'The crown jewel of David Gideon\'s legal vault, recorded seventy-two hours after Chicago. Unaware that Uncle Ray Dalton had bought Twin Cities ads out of his own pocket to pack fifteen thousand fans in before 7:30 PM, the four cousins walked past the wing curtain in eyeglasses and maroon Blacksburg sweatshirts to play an unhurried 36-minute triumph with Cassidy\'s keyboard channels wide open—legally syndicated to Midwestern FM radio in late 1989 and traded as the band\'s most famous cassette bootleg for twenty-three years.',
    standaloneSlug: '2012-live-in-minneapolis',
    standaloneLabel: 'Open Standalone Live in Minneapolis Album'
  }
};

/**
 * Curated fallback track story notes for tracks on Discs 1–3 (and vault cuts)
 * in case an inherited `loreNote` in `catalog.json` is concise or absent, ensuring
 * all 73 rows in the dossier provide vivid, consumer-friendly historical context.
 */
const FALLBACK_TRACK_STORIES = {
  '1-01-electric-color':
    'The summer 1987 synth-pop breakthrough single that climbed to #2 nationwide—held out of the #1 spot for six consecutive weeks by the inescapable summer novelty hit "La Rumba Loca." Although originally written in Blacksburg as a brother-and-sister upright-piano duet (heard on Disc 5, Tracks 13–14), producer Vance Sterling vetoed Ryan\'s vocals in Los Angeles ("No—Cassidy only").',
  '1-02-plastic-sky':
    'An early glimpse of Ryan and Cassidy smuggling double-edged lyrics past Sunset Boulevard: beneath shimmering 1987 analog arpeggios sits a quiet portrait of homesick Virginia students staring up at artificial Hollywood studio lights.',
  '1-03-my-anchor-holds':
    'Written about the unbreakable grounding bond between brother and sister whenever sensory overload threatened to pull the room apart—marketed by Apex Records in 1987 as a soft-focus romantic power ballad, and reclaimed onstage in Chicago and Minneapolis as the family\'s permanent concert anchor.',
  '1-04-dancing-in-the-neon':
    'A brisk 2:24 burst of kinetic 1987 synth-pop energy built for summer car radios and roller rinks, later stretched nearly two full minutes longer on Disc 4\'s Extended Dance Mix.',
  '1-05-running-on-the-edge':
    'Driven by Evan Wright\'s propulsive eighth-note bassline and Tyler Wright\'s crisp snare pulse, capturing the restless momentum of balancing Commonwealth Polytechnic engineering exams with cross-country studio flights.',
  '1-06-just-a-girl':
    'Cassidy pushing gently back against wardrobe stylists and magazine photographers who treated the band\'s chief audio architect like a silent poster model.',
  '1-07-light-up-the-night':
    'The glossy, studio-mandated synth-pop track Sunset Boulevard swore would be their #1 "Big Money Maker"—pouring six figures into an overbudget pyrotechnic backlot shoot (with Ryan\'s and Cassidy\'s eyeglasses confiscated off-camera) while nighttime radio listeners called request lines for Track 13 instead.',
  '1-08-break-the-walls':
    'Side B\'s pure-rock pressure valve ("Smiling for the cameras on a plastic stage"), where Ryan\'s overdriven electric guitar finally broke past Studio A\'s polite pop ceiling.',
  '1-09-worlds-apart':
    'A sweeping two-voice sibling harmony centerpiece contrasting the quiet Blue Ridge skyline of Progress Street NE against two thousand miles of long-distance copper wire.',
  '1-10-another-night':
    'The stripped-down 2:42 keyboard-only version that shipped on the 1987 LP after Vance Sterling scrawled "NO GUITAR ALLOWED" across the mixing console—muting Ryan\'s electric guitar from the band\'s beloved 3:17 full-band power ballad (restored at last on Disc 6, Track 1).',
  '1-11-out-of-time':
    'Omitted from the 12-track 1987 vinyl pressing and hidden on CD as a 95-second sped-up California surfer-band throwaway after Cassidy\'s fierce original 2:56 punk-rock lead vocal (unsealed on Disc 6, Track 2) rattled Studio A.',
  '1-12-rearview-mirror':
    'Penultimate nocturnal highway reflection looking back toward Montgomery County at the end of a long West Coast tracking block.',
  '1-13-the-stardust-engine':
    'The band\'s namesake anthem celebrating the cosmos ("Stardust") and the rockets to get you there ("Engine")—the sole track on the 1987 album where Cassidy\'s four-second chime-bell chorus response and Ryan\'s rock guitar stood side by side. Kept ineligible for the singles chart because Apex refused to press a commercial 7-inch single despite heavy late-night FM request airplay.',
  '2-01-neon-hearts':
    'Assembled in forty-eight frantic hours in early March 1989 to replace the aborted "The Promise" as Album Two\'s title track, complete with an executive-ordered lyric callback ("an electric-colored feeling") and locked distortion pedals.',
  '2-02-hollow-sound':
    'Ryan\'s five-and-a-half-minute Trojan Horse protest cut written the weekend Apex panicked over Cydele\'s "Worship" controversy—deliberately stretched to 5:31 with "They\'re all afraid of the burning cross" in Verse 3 to keep it off daytime Top-40 playlists (until junior A&R secretly razor-spliced Disc 4, Track 7).',
  '2-03-side-by-side':
    'Sunset Boulevard\'s sub-two-minute runtime overcorrection after "Hollow Sound" consumed five and a half minutes of Side A vinyl—sung privately among the cousins as a coded promise to stick together.',
  '2-04-if-you-walked-away':
    'Tracked calmly by Cassidy in two April 1989 vocal passes as a standard 1980s piano ballad months before the cruel October 1989 Chicago video ambush poisoned it onstage—later climbing to #1 nationwide with Cassidy\'s blessing on Midwestern FM radio while remaining permanently retired from live concerts.',
  '2-05-same-old-song':
    'A bright-keyboard Trojan Horse openly mocking Vance Sterling\'s locked-safe studio rules ("Turn on the keyboard, keep the guitar low")—heard here in its polite 3:31 album dress before Disc 6, Track 3 unleashes the band\'s 4:07 Raw Guitar Mix.',
  '2-06-chain-reaction':
    'Track 1 of the glorious April 4, 1989 "Side B Rebellion": with eleven days left before the mastering deadline and zero time to hire outside pop writers, Sterling had to unlock Ryan\'s overdrive pedals and let the four cousins cut pure Blacksburg arena rock live off the floor.',
  '2-07-not-your-doll':
    'Cassidy\'s roof-rattling hard-rock declaration of independence ("I\'m not your pretty toy!"), tracked back-to-back with "Chain Reaction" during the single afternoon Studio A unlocked the guitar safe.',
  '2-08-quiet-on-the-set':
    'Atmospheric tension piece capturing the hush behind soundstage doors right before red tally lamps flash on.',
  '2-09-shadow-dancing':
    'The nocturnal Side B duet after Vance Sterling muted Ryan\'s delay-drenched electric guitar channels during the midnight mix pass to calm the album down—compare directly against Disc 6, Track 4\'s 4:37 Restored Guitar Mix.',
  '2-10-after-the-show':
    'Restored to its rightful place as the quiet final track of April 1989\'s ten-song LP: barred from using live drums on the closer, Ryan rhythmically slapped the wooden spruce body of his acoustic guitar beside Cassidy\'s piano (hear the full four-cousin stadium rehearsal on Disc 6, Track 5).',
  '3-01-the-stardust-engine-live-in-chicago':
    'Recorded October 14, 1989 at Midwest Horizon Arena: opens with People\'s Exhibit B—Ryan defying Sunset Boulevard on a live mic ("And this is my sister, Cassidy!") before an Apex mixer buries Cassidy\'s beloved chorus chime response under dry rhythm guitars.',
  '3-02-neon-hearts-live-in-chicago':
    'Sprinted under Arthur Pembrook\'s thirty-minute opening-act stopwatch threat in Illinois—compare against the relaxed, 61-second-longer sibling rock duet seventy-two hours later on Disc 7, Track 2.',
  '3-03-dancing-in-the-neon-live-in-chicago':
    'Kept in Slot 3 on Pembrook\'s laminated corporate clipboard in Chicago—the exact slot replaced three nights later in Minneapolis by the five-minute rock roar of "Chain Reaction."',
  '3-04-if-you-walked-away-live-in-chicago':
    'The first, last, and only live concert performance of "If You Walked Away" in band history—performed under an isolated cold blue spotlight hours after the Chicago warehouse shoot before Ryan vowed backstage that Cassidy would never have to sing it live again.',
  '3-05-light-up-the-night-live-in-chicago':
    'Pushed through at brisk tour- sprint tempo in Slot 5 as the cousins raced the thirty-minute power-breaker curfew.',
  '3-06-my-anchor-holds-live-in-chicago':
    'Performed in urgent onstage sensory triage with Ryan standing spine-to-spine beside Cassidy\'s riser to ground her after Slot 4, trimming two lines of Verse 1 to beat the eight-o\'clock clock.',
  '3-07-electric-color-live-in-chicago':
    'Closes the compromised twenty-five-minute Chicago truck tape that Apex wrapped in a despised pastel newlywed cartoon cover in May 1990.',
  '5-10-radio-silence':
    'Tracked onto cassette by Holly O\'Connell on Progress Street in 1986, this moody, driving synth-rock cut was turned down by Sunset Boulevard A&R for refusing to fit daytime teen-pop playlists.',
  '5-16-the-promise-corporate-demo':
    'February 1989\'s "Reel One" from the aborted Cobalt Cola / Cydele gospel-pop scramble: five non-religious science and pre-law kids toeing the contractual line to avoid delivery default, complete with Ryan\'s squeaky-clean eight-bar direct-box solo.',
  '5-17-the-promise-sabotage-demo':
    'February 1989\'s legendary "Reel Two": asked for "a little more conviction out of the bridge," Ryan stepped on a hidden overdrive box, hit a flattened-fifth blues tritone, and unleashed sixty bars of roaring rock-and-roll guitar straight through Apex\'s choir arrangement until Vance Sterling cut the tape and locked his pedals in the office safe.',
  '6-07-empty-arenas-early-demo':
    'Quietly recorded by Holly O\'Connell onto the Progress Street cassette deck on acoustic guitar and upright piano in late 1990 when tour venues went dark—a fragile, haunted snapshot of wondering whether anyone would ever come hear them play again, answered immediately by Track 6-08 right after it.',
  '6-09-atmosphere-warehouse-demo':
    'Recorded in late summer 1992 when Julian Vance pitched the album word "Friction" and the innocent Blacksburg cousins poured their hearts into a song about an orbital space shuttle glowing white-hot as it re-enters Earth\'s upper atmosphere—having zero clue what Sunset Boulevard was actually planning until September 18.',
  '6-10-the-contract':
    'Three minutes and eighteen seconds of raw, cathartic emancipation rock slamming the door on sixty-two pages of California boilerplate forever.'
};

/**
 * Scrubs internal studio/technical shorthand from raw `loreNote` strings so
 * every description on `stardust.raggiesoft.com/emancipation-box-set` reads in
 * warm, everyday music-fan prose (zero file extensions, bitrate acronyms, or
 * raw patch identifiers).
 *
 * @param {string} rawText
 * @returns {string}
 */
function polishConsumerDossierCopy(rawText) {
  let text = String(rawText || '').trim();
  if (!text) return '';

  // Remove Markdown italic/bold asterisks and internal patch/tape jargon cleanly.
  text = text
    .replace(/\*\*\*([^*]+)\*\*\*/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/`Chime_EP_Lead_04`/g, 'her signature chime-bell synthesizer setting')
    .replace(/\bChime_EP_Lead_04\b/g, 'her signature chime-bell synthesizer setting')
    .replace(/\bvarispeed\b/gi, 'tape-speed pitch wheel')
    .replace(/\bvarisped\b/gi, 'sped-up')
    .replace(/\b24-track\b/gi, 'multi-track')
    .replace(/\bISRC\b/g, 'catalog recording')
    .replace(/\b(?:WAV|FLAC|OGG|MP3|WebVTT|VTT)\b/g, 'audio');

  return text;
}

/**
 * Parses a `"MM:SS"` or `"HH:MM:SS"` duration string into integer seconds so
 * we can display exact per-disc and full-box-set runtimes (`4 hr 49 min`).
 *
 * @param {string} dur
 * @returns {number}
 */
function parseDurationSeconds(dur) {
  const parts = String(dur || '')
    .trim()
    .split(':')
    .map((n) => parseInt(n, 10));
  if (parts.some((n) => Number.isNaN(n))) return 0;
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  return 0;
}

/**
 * Formats integer seconds as `"MM:SS"` for individual compact-disc runtimes.
 *
 * @param {number} sec
 * @returns {string}
 */
function formatDiscRuntime(sec) {
  if (!sec || sec <= 0) return '0:00';
  const mins = Math.floor(sec / 60);
  const rem = sec % 60;
  return `${mins}:${String(rem).padStart(2, '0')}`;
}

/**
 * Formats integer seconds as `"X hr Y min"` for multi-hour box-set totals.
 *
 * @param {number} sec
 * @returns {string}
 */
function formatHoursMinutes(sec) {
  if (!sec || sec <= 0) return '0 min';
  const hrs = Math.floor(sec / 3600);
  const mins = Math.round((sec % 3600) / 60);
  return hrs > 0 ? `${hrs} hr ${mins} min` : `${mins} min`;
}

/**
 * Renders the complete `/emancipation-box-set` dossier webpage, complete with
 * a 100% flush-left interior navigation rail (`left: 0`), companion release
 * cards, six archival pillars, and all 7 discs / 73 songs.
 *
 * @param {Array<any>} stardustAlbums - Stardust Engine entries from `catalog.json`.
 * @returns {string} Complete HTML5 document string.
 */
export function renderEmancipationBoxSetPage(stardustAlbums) {
  // Locate the 7-disc box set and its three September 19, 2012 companion releases.
  const findAlbum = (slug) => stardustAlbums.find((a) => a.slug === slug) || null;
  const boxSet = findAlbum('2012-from-plastic-sky-to-emancipation');
  const minneapolis = findAlbum('2012-live-in-minneapolis');
  const ecDeluxe = findAlbum('2012-electric-color-deluxe-edition');
  const nhDeluxe = findAlbum('2012-neon-hearts-deluxe-edition');

  const tracks = Array.isArray(boxSet?.tracks) ? boxSet.tracks : [];
  const boxSetListeningUrl =
    'https://music.raggiesoft.com/the-stardust-engine/2012-from-plastic-sky-to-emancipation';
  const boxSetCoverUrl =
    boxSet?.artwork ||
    'https://assets.raggiesoft.com/engine-room-records/artists/the-stardust-engine/2012-from-plastic-sky-to-emancipation/album-art.jpg';
  const boxSetOgImage =
    boxSet?.socialPreview ||
    'https://assets.raggiesoft.com/engine-room-records/artists/the-stardust-engine/2012-from-plastic-sky-to-emancipation/social-preview.jpg';

  // Group all 73 tracks into Discs 1..7 and compute exact per-disc and total runtimes.
  const discMap = new Map();
  for (const tr of tracks) {
    const dNum = Number(tr.disc || 1);
    if (!discMap.has(dNum)) {
      discMap.set(dNum, []);
    }
    discMap.get(dNum).push(tr);
  }

  const discs = Array.from(discMap.entries())
    .sort(([a], [b]) => a - b)
    .map(([discNum, discTracks]) => {
      const meta = DISC_DOSSIER_METADATA[discNum] || {
        shortLabel: `Disc ${discNum}`,
        eraBadge: 'Archival Disc',
        accentClass: 'card-accent-cyan',
        iconClass: 'ph-duotone ph-disc',
        headline: discTracks[0]?.discName || `Disc ${discNum}`,
        summary: ''
      };
      const runtimeSeconds = discTracks.reduce(
        (acc, t) => acc + parseDurationSeconds(t.duration),
        0
      );
      return {
        discNum,
        meta,
        tracks: discTracks,
        runtimeSeconds,
        runtimeFormatted: formatDiscRuntime(runtimeSeconds)
      };
    });

  const totalBoxSeconds = discs.reduce((sum, d) => sum + d.runtimeSeconds, 0);
  const totalBoxHumanRuntime = formatHoursMinutes(totalBoxSeconds);

  // Build the 100% Flush-Left Interior Sidebar (`left: 0` on desktop).
  const sidebarHtml = `
    <div class="rs-sidebar-inner">
      <div class="rs-sidebar-cta-box">
        <span class="rs-sidebar-kicker">
          <i class="ph-duotone ph-package" aria-hidden="true"></i> 20th-Anniversary Box Set
        </span>
        <strong class="rs-sidebar-title">From Plastic Sky to Emancipation</strong>
        <p class="rs-sidebar-meta">${discs.length} Discs &bull; ${tracks.length} Songs &bull; ${escapeHtml(totalBoxHumanRuntime)}</p>
        <a
          href="${boxSetListeningUrl}"
          class="btn btn-primary rs-sidebar-listen-btn"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i class="ph-bold ph-headphones" aria-hidden="true"></i>
          <span>Listen Now at The Listening Room!</span>
        </a>
      </div>

      <nav aria-label="Box Set Dossier Sections" class="rs-sidebar-nav">
        <div class="rs-sidebar-group-heading">Dossier Overview</div>
        <ul class="rs-sidebar-list">
          <li><a href="#overview"><i class="ph ph-compass" aria-hidden="true"></i> Why Unsealed in 2012</a></li>
          <li><a href="#companion-releases"><i class="ph ph-disc" aria-hidden="true"></i> All 4 Sept. 19 Releases</a></li>
          <li><a href="#six-pillars"><i class="ph ph-scales" aria-hidden="true"></i> 6 Historical Vault Pillars</a></li>
          <li><a href="#complete-track-dossier"><i class="ph ph-magnifying-glass" aria-hidden="true"></i> Search All ${tracks.length} Songs</a></li>
        </ul>

        <div class="rs-sidebar-group-heading">Jump to Disc (1–7)</div>
        <ul class="rs-sidebar-list">
          ${discs
            .map(
              (d) => `
          <li>
            <a href="#disc-${d.discNum}" class="rs-sidebar-disc-link">
              <span><i class="${escapeHtml(d.meta.iconClass)}" aria-hidden="true"></i> ${escapeHtml(d.meta.shortLabel)}</span>
              <span class="rs-sidebar-count">${d.tracks.length}</span>
            </a>
          </li>`
            )
            .join('')}
        </ul>

        <div class="rs-sidebar-group-heading">Companion Story &amp; Vault</div>
        <ul class="rs-sidebar-list">
          <li>
            <a href="https://books.raggiesoft.com/stardust-engine/book-5-burnout-hiatus-our-own-frequency-neon-on-the-huckleberry-trail-2005-2016/chapter-1-cutting-the-bridges-unbundling-the-catalog-the-ironwood-collective-buying-century-city-2005-2009/part-3-twenty-years-free-unsealing-the-apex-vaults-september-19-2012" target="_blank" rel="noopener noreferrer">
              <i class="ph ph-book-open" aria-hidden="true"></i> Read Book 5 Vault Chapter ↗
            </a>
          </li>
          <li>
            <a href="https://backstage.raggiesoft.com/music/from-plastic-sky-to-emancipation-and-2012-deluxe-editions" target="_blank" rel="noopener noreferrer">
              <i class="ph ph-film-slate" aria-hidden="true"></i> RaggieSoft Backstage Dossier ↗
            </a>
          </li>
          <li>
            <a href="/discography">
              <i class="ph ph-music-notes" aria-hidden="true"></i> Full Band Discography →
            </a>
          </li>
        </ul>
      </nav>
    </div>`;

  // Extra mobile drawer section injected inside `#primary-navigation` on `< 1080px` screens
  // so mobile visitors get one-tap access to all 7 discs right inside the single hamburger menu.
  const mobileDrawerExtraHtml = `
    <li class="rs-mobile-boxset-jumps">
      <div class="rs-mobile-boxset-label">Box Set Dossier Jump:</div>
      <div class="rs-mobile-boxset-pills">
        ${discs
          .map(
            (d) =>
              `<a href="#disc-${d.discNum}" class="rs-mobile-disc-pill">D${d.discNum} (${d.tracks.length})</a>`
          )
          .join('')}
      </div>
    </li>`;

  // Companion 4-Release Shelf Cards (September 19, 2012 Master Reclamation Day Quartet).
  const companionCards = [
    {
      album: boxSet,
      title: 'From Plastic Sky to Emancipation',
      badge: '7-Disc Box Set • 73 Songs',
      accent: 'card-accent-gold',
      url: boxSetListeningUrl,
      blurb:
        'The complete 1979–1992 historical portrait: all three original Apex-era releases, twelve-inch club and arena mixes, Holly\'s Draper Road and Progress Street home cassettes, uncensored band masters, and Disc 7\'s Live in Minneapolis.'
    },
    {
      album: minneapolis,
      title: 'Live in Minneapolis',
      badge: 'Standalone Live Album • 7 Songs (36:22)',
      accent: 'card-accent-cyan',
      url: 'https://music.raggiesoft.com/the-stardust-engine/2012-live-in-minneapolis',
      blurb:
        'Issued simultaneously as its own standalone concert album with dedicated stage artwork: Gordy\'s untouched October 17, 1989 Northern Lakes Arena soundboard recording—the band\'s most famous FM radio bootleg for twenty-three years.'
    },
    {
      album: ecDeluxe,
      title: 'Electric Color (Deluxe Edition)',
      badge: '2-Disc Deluxe Edition • 36 Songs',
      accent: 'card-accent-emerald',
      url: 'https://music.raggiesoft.com/the-stardust-engine/2012-electric-color-deluxe-edition',
      blurb:
        'Pairs the original thirteen-song 1987 debut album on Disc 1 with twenty-three bonus recordings on Disc 2—leading off with "Another Night (Restored Guitar Mix)," Cassidy\'s fierce "Out of Time," both club mixes, and all seven early takes of "The Stardust Engine."'
    },
    {
      album: nhDeluxe,
      title: 'Neon Hearts (Deluxe Edition)',
      badge: '2-Disc Deluxe Edition • 23 Songs',
      accent: 'card-accent-violet',
      url: 'https://music.raggiesoft.com/the-stardust-engine/2012-neon-hearts-deluxe-edition',
      blurb:
        'Restores April 1989\'s pure ten-song album on Disc 1 and adds thirteen archival tracks on Disc 2—unleashing "Same Old Song," "Shadow Dancing," "After the Show (Full Band Rehearsal)," the confiscated "Hollow Sound" radio splice, and both halves of "Empty Arenas."'
    }
  ];

  // Render all 7 discs and 73 track cards.
  const discsHtml = discs
    .map((disc) => {
      const discStreamUrl = `${boxSetListeningUrl}?track=${encodeURIComponent(disc.tracks[0]?.fileName || '')}`;
      const standaloneHtml = disc.meta.standaloneSlug
        ? `<a href="https://music.raggiesoft.com/the-stardust-engine/${encodeURIComponent(disc.meta.standaloneSlug)}" class="btn" target="_blank" rel="noopener noreferrer">
             <i class="ph ph-arrow-square-out" aria-hidden="true"></i>
             <span>${escapeHtml(disc.meta.standaloneLabel || 'Open Standalone Release')}</span>
           </a>`
        : '';

      const tracksRowsHtml = disc.tracks
        .map((tr) => {
          const trackNumberCode = `${disc.discNum}-${String(tr.track || 1).padStart(2, '0')}`;
          const trackStreamUrl = tr.slug
            ? `${boxSetListeningUrl}/${encodeURIComponent(tr.slug)}`
            : `${boxSetListeningUrl}?track=${encodeURIComponent(tr.fileName || '')}`;
          const rawStory =
            tr.loreNote || FALLBACK_TRACK_STORIES[tr.fileName] || '';
          const cleanStory = polishConsumerDossierCopy(rawStory);
          const searchHaystack = `${trackNumberCode} ${tr.title || ''} ${tr.version || ''} ${tr.legacyTier || ''} ${cleanStory}`.toLowerCase();

          return `
            <article
              class="boxset-track-row"
              id="track-${escapeHtml(tr.fileName || trackNumberCode)}"
              data-boxset-track
              data-disc="${disc.discNum}"
              data-search="${escapeHtml(searchHaystack)}"
            >
              <div class="boxset-track-top">
                <div class="boxset-track-title-group">
                  <span class="boxset-track-num">${escapeHtml(trackNumberCode)}</span>
                  <div>
                    <div class="boxset-track-heading-line">
                      <h4 class="boxset-track-title">
                        <a href="${escapeHtml(trackStreamUrl)}" target="_blank" rel="noopener noreferrer">
                          ${escapeHtml(tr.title || '')}
                        </a>
                      </h4>
                      ${
                        tr.version
                          ? `<span class="badge boxset-version-badge">${escapeHtml(tr.version)}</span>`
                          : ''
                      }
                      ${
                        tr.legacyTier
                          ? `<span class="badge">${escapeHtml(tr.legacyTier)}</span>`
                          : ''
                      }
                    </div>
                  </div>
                </div>

                <div class="boxset-track-actions">
                  <span class="boxset-track-duration" aria-label="Duration ${escapeHtml(tr.duration || '')}">
                    <i class="ph ph-clock" aria-hidden="true"></i> ${escapeHtml(tr.duration || '')}
                  </span>
                  <a
                    href="${escapeHtml(trackStreamUrl)}"
                    class="btn btn-primary boxset-track-play-btn"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Listen to ${escapeHtml(tr.title || '')}${tr.version ? ` (${escapeHtml(tr.version)})` : ''} in The Listening Room"
                  >
                    <i class="ph-bold ph-headphones" aria-hidden="true"></i>
                    <span>Listen Now ↗</span>
                  </a>
                </div>
              </div>

              ${
                cleanStory
                  ? `<p class="boxset-track-story">${escapeHtml(cleanStory)}</p>`
                  : ''
              }
            </article>`;
        })
        .join('\n');

      return `
        <section
          id="disc-${disc.discNum}"
          class="section-block boxset-disc-section ${escapeHtml(disc.meta.accentClass)}"
          data-boxset-disc-section="${disc.discNum}"
          aria-labelledby="disc-${disc.discNum}-heading"
        >
          <div class="boxset-disc-header">
            <div>
              <div class="badge-row" style="margin-bottom: 0.45rem;">
                <span class="badge"><i class="${escapeHtml(disc.meta.iconClass)}" aria-hidden="true"></i> Disc ${disc.discNum} of ${discs.length}</span>
                <span class="badge">${escapeHtml(disc.meta.eraBadge)}</span>
                <span class="badge">${disc.tracks.length} Songs &bull; ${escapeHtml(disc.runtimeFormatted)}</span>
              </div>
              <h3 id="disc-${disc.discNum}-heading" style="font-size: 1.45rem; margin: 0 0 0.45rem;">
                ${escapeHtml(disc.meta.headline)}
              </h3>
              <p style="margin: 0; font-size: 0.93rem; color: var(--text-secondary); max-width: 78ch;">
                ${escapeHtml(disc.meta.summary)}
              </p>
            </div>
            <div class="btn-row" style="margin-top: 0.75rem;">
              <a
                href="${escapeHtml(discStreamUrl)}"
                class="btn btn-primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i class="ph-bold ph-play-circle" aria-hidden="true"></i>
                <span>Play Disc ${disc.discNum} at The Listening Room ↗</span>
              </a>
              ${standaloneHtml}
            </div>
          </div>

          <div class="boxset-track-list">
            ${tracksRowsHtml}
          </div>
        </section>`;
    })
    .join('\n');

  const bodyHtml = `
    <!-- UPFRONT FICTIONAL STORY-WORLD FRAMING NOTICE (CMS §12E) -->
    <div class="callout-box card-accent-cyan" role="note" aria-label="Story-World Audio Archive Notice" style="margin-top: 0; margin-bottom: 1.5rem; padding: 0.9rem 1.2rem;">
      <p style="margin: 0; font-size: 0.87rem; color: var(--text-secondary);">
        <i class="ph-duotone ph-planet" aria-hidden="true"></i>
        <strong>Story-World Multimedia Dossier:</strong> <em>The Stardust Engine</em>, <em>Apex Records</em>, <em>Northern Lakes Arena</em>, and <em>Stardust Studios</em> are fictional creations within the <strong>Ocean View Archives</strong> &amp; <strong>Engine Room Records</strong> universe by Michael P. Ragsdale. Stream all ${tracks.length} real-world full-length recordings, read synchronized lyrics, and download free albums online right inside <a href="${boxSetListeningUrl}" target="_blank" rel="noopener noreferrer"><strong>The Listening Room</strong></a>.
      </p>
    </div>

    <!-- HERO DOSSIER SHOWCASE -->
    <section id="overview" class="hero-card" aria-labelledby="emancipation-hero-heading">
      <div class="boxset-hero-grid">
        <div class="boxset-hero-art-col">
          <a href="${boxSetListeningUrl}" target="_blank" rel="noopener noreferrer" aria-label="Listen to From Plastic Sky to Emancipation at The Listening Room">
            <img
              src="${escapeHtml(boxSetCoverUrl)}"
              alt="Box set cover artwork for From Plastic Sky to Emancipation by The Stardust Engine"
              class="boxset-hero-cover"
              width="360"
              height="360"
            />
          </a>
        </div>

        <div>
          <span class="eyebrow">20th-Anniversary Emancipation Collection &bull; September 19, 2012</span>
          <h1 id="emancipation-hero-heading">From Plastic Sky to Emancipation</h1>
          <p style="margin: -0.4rem 0 0.9rem; font-size: 1.05rem; font-weight: 700; color: var(--accent-gold);">
            The Complete Songwriting, Major-Label &amp; Reclamation Archives (1979–1992)
          </p>

          <div class="badge-row">
            <span class="badge"><i class="ph-duotone ph-package" aria-hidden="true"></i> ${discs.length}-Disc Archival Box Set</span>
            <span class="badge"><i class="ph-duotone ph-music-notes" aria-hidden="true"></i> ${tracks.length} Complete Songs (${escapeHtml(totalBoxHumanRuntime)})</span>
            <span class="badge"><i class="ph-duotone ph-shield-check" aria-hidden="true"></i> 100% Family-Owned Masters</span>
          </div>

          <p class="lead" style="margin-bottom: 0.95rem;">
            On <strong>September 19, 1992</strong>—twenty-four hours after walking out of a downtown Los Angeles warehouse shoot—twenty-three-year-old manager and law clerk <strong>Holly O&rsquo;Connell</strong> and entertainment attorney <strong>David Gideon</strong> walked out of court owning 100% of <strong>The Stardust Engine&rsquo;s</strong> master reels, publishing, trademarks, and Sunset Boulevard vault canisters.
          </p>
          <p style="font-size: 0.95rem; color: var(--text-secondary); margin: 0 0 1.25rem; max-width: 76ch;">
            Twenty years later to the day—on <strong>Wednesday, September 19, 2012</strong>, resting quietly at home in Blacksburg seven years into their decade-long <strong>Burnout Hiatus (2005–2014)</strong> with zero pressure to tour or record new songs—Ryan, Cassidy, Holly, Evan, and Tyler unsealed every steel canister on that 1992 freight pallet alongside Holly&rsquo;s childhood cassette shoebox to let all seventy-three recordings tell the truth for themselves.
          </p>

          <div class="btn-row">
            <a
              href="${boxSetListeningUrl}"
              class="btn btn-primary"
              style="font-size: 0.98rem; padding: 0.78rem 1.35rem;"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i class="ph-bold ph-headphones" aria-hidden="true"></i>
              <span>Listen Now at The Listening Room! (${tracks.length} Songs) ↗</span>
            </a>
            <a
              href="#complete-track-dossier"
              class="btn btn-gold"
            >
              <i class="ph-bold ph-list-numbers" aria-hidden="true"></i>
              <span>Explore All 7 Discs &amp; 73 Song Dossiers ↓</span>
            </a>
            <a
              href="https://books.raggiesoft.com/stardust-engine/book-5-burnout-hiatus-our-own-frequency-neon-on-the-huckleberry-trail-2005-2016/chapter-1-cutting-the-bridges-unbundling-the-catalog-the-ironwood-collective-buying-century-city-2005-2009/part-3-twenty-years-free-unsealing-the-apex-vaults-september-19-2012"
              class="btn btn-emerald"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i class="ph-bold ph-book-open" aria-hidden="true"></i>
              <span>Read the 2012 Vault Chapter in the Novel ↗</span>
            </a>
          </div>
        </div>
      </div>

      <!-- Mobile / Tablet Quick-Jump Disc Bar (visible when desktop left rail collapses) -->
      <nav class="mobile-disc-strip" aria-label="Quick jump to box set discs">
        ${discs
          .map(
            (d) =>
              `<a href="#disc-${d.discNum}" class="btn" style="padding: 0.4rem 0.75rem; font-size: 0.8rem;">Disc ${d.discNum} (${d.tracks.length})</a>`
          )
          .join('\n        ')}
      </nav>
    </section>

    <!-- ALL FOUR SEPTEMBER 19, 2012 EMANCIPATION DAY RELEASES -->
    <section id="companion-releases" class="section-block" aria-labelledby="quartet-heading">
      <div class="section-header">
        <span class="eyebrow">Four Simultaneous Hiatus Releases &bull; Switch Seamless Editions in The Listening Room</span>
        <h2 id="quartet-heading">The September 19, 2012 Emancipation Quartet</h2>
        <p style="margin: 0; color: var(--text-secondary);">
          Alongside the flagship 7-disc box set, Engine Room Records issued three standalone companion editions on the exact same morning—and you can bounce effortlessly between original albums, Deluxe Editions, and the Box Set using <strong>Other Versions</strong> inside The Listening Room.
        </p>
      </div>

      <div class="grid-2">
        ${companionCards
          .map((c) => {
            const art =
              c.album?.artwork || boxSetCoverUrl;
            return `
        <article class="card ${c.accent}">
          <div>
            <div style="display: flex; gap: 1rem; align-items: flex-start; margin-bottom: 0.9rem;">
              <img
                src="${escapeHtml(art)}"
                alt="Cover artwork for ${escapeHtml(c.title)}"
                width="88"
                height="88"
                loading="lazy"
                style="border-radius: 0.65rem; object-fit: cover; border: 1px solid var(--border-strong); flex-shrink: 0;"
              />
              <div>
                <div class="badge-row" style="margin-bottom: 0.3rem;">
                  <span class="badge">${escapeHtml(c.badge)}</span>
                </div>
                <h3 style="margin: 0; font-size: 1.18rem;">${escapeHtml(c.title)}</h3>
              </div>
            </div>
            <p style="font-size: 0.9rem; color: var(--text-secondary); margin: 0 0 0.85rem;">
              ${escapeHtml(c.blurb)}
            </p>
          </div>
          <div class="btn-row" style="margin-top: 0.5rem;">
            <a href="${escapeHtml(c.url)}" class="btn btn-primary" target="_blank" rel="noopener noreferrer">
              <i class="ph-bold ph-headphones" aria-hidden="true"></i>
              <span>Listen Now at The Listening Room ↗</span>
            </a>
          </div>
        </article>`;
          })
          .join('\n')}
      </div>
    </section>

    <!-- SIX HISTORICAL PILLARS OF THE COLLECTION -->
    <section id="six-pillars" class="section-block" aria-labelledby="pillars-heading">
      <div class="section-header">
        <span class="eyebrow">Behind the Master Reels &bull; Draper Road, Sunset Boulevard &amp; Minneapolis</span>
        <h2 id="pillars-heading">Six Secrets Unlocked Inside the Box Set</h2>
        <p style="margin: 0; color: var(--text-secondary);">
          Every disc in <em>From Plastic Sky to Emancipation</em> answers a piece of band history that Sunset Boulevard spent six years trying to hide or rewrite.
        </p>
      </div>

      <div class="grid-2">
        <article class="card card-accent-gold">
          <div>
            <div class="badge-row"><span class="badge">Disc 5 &bull; Two-Stage Songwriting Architecture</span></div>
            <h3>1. Upright Piano &amp; Acoustic Guitar First—With Holly Recording Every Take</h3>
            <p style="font-size: 0.91rem; color: var(--text-secondary); margin: 0;">
              Every song in The Stardust Engine&rsquo;s catalog begins privately in <strong>Stage 1</strong> with <strong>Cassidy</strong> at the walnut upright piano and <strong>Ryan</strong> on six-string acoustic guitar—and every early Draper Road and Progress Street tape across their entire catalog exists because youngest sister <strong>Holly O&rsquo;Connell</strong> was officially in charge of recording <strong>every take of every song</strong> throughout those early years, setting microphone levels, pressing <em>Record</em> and <em>Stop</em>, and hand-lettering every cassette card from age ten onward. Only once brother and sister love the frame do twin cousins <strong>Evan</strong> and <strong>Tyler Wright</strong> plug in for <strong>Stage 2</strong> while Holly rolls the full-band takes—heard across both 1986 brother-and-sister vocal duet blueprints of <em>&ldquo;Electric Color&rdquo;</em> (before Los Angeles decreed <em>&ldquo;No—Cassidy only!&rdquo;</em>) and 1987&rsquo;s <em>&ldquo;Midnight Drivers (Basement Demo).&rdquo;</em>
            </p>
          </div>
        </article>

        <article class="card card-accent-cyan">
          <div>
            <div class="badge-row"><span class="badge">Tracks 5-01 to 5-07 &bull; Six Years in the Making</span></div>
            <h3>2. Seven Takes From Draper Road (1979) to Progress Street (1985)</h3>
            <p style="font-size: 0.91rem; color: var(--text-secondary); margin: 0;">
              Begun in February 1979 right after twelve-year-old Cassidy touched the <code>$150</code> Vektron Z-1 synthesizer in Holloway&rsquo;s pawn shop window, <em>&ldquo;The Stardust Engine&rdquo;</em> took six full years before the twins joined in: slow <em>First Draft Take 1</em> and mid-tempo <em>Take 4</em> behind latched parlor doors; full-speed <em>Take 9</em> when parents <strong>Daniel and Sarah O&rsquo;Connell</strong> came home early, stood silently in the foyer holding grocery sacks, and heard their kids&rsquo; music for the very first time; <em>Take 10</em> played minutes later once <strong>Aunt Martha and Uncle Jack Wright</strong> joined Mom and Dad so <strong>all four parents</strong> listened together (prompting Martha and Jack to insist Evan and Tyler hear it next); August 1985&rsquo;s <em>Sibling Showcase Take 12</em> locking in the rough-draft Pride and Joy melody on Ryan&rsquo;s acoustic guitar while the twins sat on the basement stairs; <em>First Cousins Jam Take 13</em> twenty minutes later; and December 12, 1985&rsquo;s 1:15 AM electric breakthrough (<em>Take 16</em>) opening the four-second chorus pocket for Cassidy&rsquo;s gleaming chime-bell synthesizer answer.
            </p>
          </div>
        </article>

        <article class="card card-accent-violet">
          <div>
            <div class="badge-row"><span class="badge">Track 5-08 &amp; Disc 6 &bull; 1986–1987 Studio Whiplash</span></div>
            <h3>3. Sunset Strip Glam-Rock Whiplash Into &ldquo;No Guitar Allowed&rdquo;</h3>
            <p style="font-size: 0.91rem; color: var(--text-secondary); margin: 0;">
              Corporate 1986 Los Angeles only knew two extreme boxes: Sunset Strip glam rock or daytime mall synth-pop. Placing <em>&ldquo;The Stardust Engine (The Rejected Mix)&rdquo;</em> immediately after <em>Take 16</em> solves a longtime fan mystery: Apex&rsquo;s rock desk first threw the band into a West Hollywood booth where a glam-rock engineer chopped out Cassidy&rsquo;s four-second chorus pocket as <em>&ldquo;dead air&rdquo;</em> under double-kick drums and thirty-five seconds of shred. Both Apex&rsquo;s panicked board and the horrified band hated it—triggering a 180-degree swing to producer Vance Sterling scrawling <em>&ldquo;NO GUITAR ALLOWED&rdquo;</em> on the family&rsquo;s beloved 3:17 rock power ballad <em>&ldquo;Another Night&rdquo;</em> and replacing nineteen-year-old Cassidy&rsquo;s ferocious 2:56 punk-rock lead on <em>&ldquo;Out of Time&rdquo;</em> with a sped-up 95-second surfer-band camouflage cut.
            </p>
          </div>
        </article>

        <article class="card card-accent-emerald">
          <div>
            <div class="badge-row"><span class="badge">Discs 4 &amp; 6 &bull; Club, Dance, Dub &amp; Arena Remixes</span></div>
            <h3>4. Two &ldquo;Electric Color&rdquo; Club Mixes, Cassidy&rsquo;s Favorite Dub &amp; The Razor-Spliced Reel</h3>
            <p style="font-size: 0.91rem; color: var(--text-secondary); margin: 0;">
              When Dance Promotion requested an extended twelve-inch nightclub pressing of <em>&ldquo;Electric Color&rdquo;</em> with turntable beat-matching runways, Cassidy and Ryan stayed up past midnight programming their own 4:23 <em>Original Band Club Mix</em> (<code>6-06</code>) with Ryan&rsquo;s high tenor singing Verse 2—only for Sunset Boulevard to shelve it and hire an outside LA engineer for a 4:20 Cassidy-only club pressing (<code>4-01</code>). Disc 4 also pairs Cassidy&rsquo;s beloved B-side <em>&ldquo;Light Up the Night (Neon Dub Mix)&rdquo;</em> (which stripped out the plastic verses she disliked and echoed <em>&ldquo;stars&rdquo;</em> across spacious tape delays) with two 1989 corporate scrambles: an unissued May 1989 A&amp;R razor-splice excising Verse 3 from Ryan&rsquo;s 5:31 protest song <em>&ldquo;Hollow Sound,&rdquo;</em> and October 1989&rsquo;s six-minute <em>&ldquo;Chain Reaction (Extended Arena Mix)&rdquo;</em> with its massive two-minute stadium intro vamp.
            </p>
          </div>
        </article>

        <article class="card card-accent-gold">
          <div>
            <div class="badge-row"><span class="badge">Tracks 6-03 to 6-08 &bull; 1989 Restorations &amp; 2004 Answer</span></div>
            <h3>5. Un-Muting &ldquo;Neon Hearts&rdquo; &amp; Answering 1990&rsquo;s &ldquo;Empty Arenas&rdquo;</h3>
            <p style="font-size: 0.91rem; color: var(--text-secondary); margin: 0;">
              Built from scratch in forty-two days after Cydele&rsquo;s fiery <em>&ldquo;Worship&rdquo;</em> broadcast torpedoed February 1989&rsquo;s forced gospel-pop single <em>&ldquo;The Promise,&rdquo;</em> <em>Neon Hearts</em> hid stadium rockers under muted console channels. Disc 6 restores the dinner-break <em>Raw Guitar Mix</em> of <em>&ldquo;Same Old Song&rdquo;</em> (literally fulfilling <em>&ldquo;feedback wail / drum kit hit like a hammer on a nail&rdquo;</em>), Ryan&rsquo;s crying nocturnal guitar solo on <em>&ldquo;Shadow Dancing,&rdquo;</em> and the midnight <em>Full Band Rehearsal</em> of <em>&ldquo;After the Show&rdquo;</em> blooming at 0:44 from bare upright piano and acoustic guitar into a swaying stadium lighter anthem—followed at Cassidy&rsquo;s request by late 1990&rsquo;s lonely <em>&ldquo;Empty Arenas (Early Demo)&rdquo;</em> answered immediately by 2004&rsquo;s triumphant full-band <em>Progress Street</em> master.
            </p>
          </div>
        </article>

        <article class="card card-accent-cyan">
          <div>
            <div class="badge-row"><span class="badge">Disc 7 &bull; October 17, 1989 &bull; Northern Lakes Arena</span></div>
            <h3>6. Bruised Apex Egos &amp; Why Minneapolis Topped 23 Years of Radio Bootlegs</h3>
            <p style="font-size: 0.91rem; color: var(--text-secondary); margin: 0;">
              Seventy-two hours after Chicago—months before <em>Live in Chicago</em> would ever hit store shelves in 1990, when nearly every fan in America still believed Apex&rsquo;s two-year husband-and-wife marketing—Uncle Ray Dalton quietly paid for Twin Cities ads to pack Northern Lakes Arena early, flew LA powerhouse <strong>David Gideon</strong> to Minnesota, and kept 15,000 waiting fans a secret behind the black wing curtain. When Ryan introduced Evan and Tyler as his twin cousins, Holly at the soundboard, and Cassidy as his <strong>sister</strong>, it caught the entire Twin Cities bowl off guard in a stunned split-second double-take before detonating into an unforgettable 36:22 triumph. Bruised Apex executives refused to touch the tape commercially, so Gideon cleared Gordy&rsquo;s master for Midwestern FM radio broadcasts under Paragraph 19(c), spawning twenty-three years of prized off-air cassette bootlegs until September 19, 2012.
            </p>
          </div>
        </article>
      </div>
    </section>

    <!-- INTERACTIVE 7-DISC / 73-SONG COMPLETE DOSSIER -->
    <section id="complete-track-dossier" class="section-block" aria-labelledby="master-tracklist-heading">
      <div class="section-header">
        <span class="eyebrow">Complete Track-by-Track Archival Ledger &bull; Discs 1–7 (${tracks.length} Songs)</span>
        <h2 id="master-tracklist-heading">Complete 7-Disc Box Set Dossier &amp; Listening Guide</h2>
        <p style="margin: 0; color: var(--text-secondary);">
          Filter by disc or search any song title, take number, remix style, or story detail below—and click <strong>Listen Now</strong> on any row to stream that exact recording with synchronized lyrics in The Listening Room.
        </p>
      </div>

      <!-- Progressive-Enhancement Filter Controls (100% functional static HTML if JS is off) -->
      <div class="boxset-filter-bar" role="region" aria-label="Filter box set songs by disc or keyword">
        <div class="boxset-disc-tabs" role="toolbar" aria-label="Filter by Compact Disc">
          <button type="button" class="boxset-tab-btn is-active" data-boxset-disc-filter="all" aria-pressed="true">
            All 7 Discs (${tracks.length})
          </button>
          ${discs
            .map(
              (d) => `
          <button type="button" class="boxset-tab-btn" data-boxset-disc-filter="${d.discNum}" aria-pressed="false">
            Disc ${d.discNum} (${d.tracks.length})
          </button>`
            )
            .join('')}
        </div>

        <div class="boxset-search-row">
          <label for="boxset-track-search" class="boxset-search-label">
            <i class="ph-bold ph-magnifying-glass" aria-hidden="true"></i>
            <span>Filter songs or stories:</span>
          </label>
          <input
            type="search"
            id="boxset-track-search"
            class="boxset-search-input"
            placeholder="Try Take 9, Holly, Another Night, Club Mix, Minneapolis, Empty Arenas..."
            autocomplete="off"
          />
          <span id="boxset-filter-status" class="boxset-filter-status" aria-live="polite">
            Showing all ${tracks.length} songs across ${discs.length} discs
          </span>
        </div>
      </div>

      ${discsHtml}
    </section>

    <!-- BOTTOM CALL TO ACTION -->
    <section class="hero-card" aria-labelledby="emancipation-closing-cta" style="text-align: center;">
      <span class="eyebrow">Free Streaming &amp; Synchronized Sing-Along Lyrics</span>
      <h2 id="emancipation-closing-cta">Experience All ${tracks.length} Recordings in The Listening Room</h2>
      <p class="lead" style="margin-left: auto; margin-right: auto;">
        Stream every disc continuously, follow word-by-word synchronized lyrics on full-screen Stage View, or switch seamlessly between the 1987 &amp; 1989 originals, the 2-Disc Deluxe Editions, <em>Live in Minneapolis</em>, and the complete 7-Disc Box Set.
      </p>
      <div class="btn-row" style="justify-content: center;">
        <a
          href="${boxSetListeningUrl}"
          class="btn btn-primary"
          style="font-size: 1rem; padding: 0.8rem 1.45rem;"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i class="ph-bold ph-headphones" aria-hidden="true"></i>
          <span>Listen Now at The Listening Room! ↗</span>
        </a>
        <a
          href="https://music.raggiesoft.com/the-stardust-engine/2012-live-in-minneapolis"
          class="btn btn-gold"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i class="ph-bold ph-radio" aria-hidden="true"></i>
          <span>Stream Live in Minneapolis ↗</span>
        </a>
        <a
          href="https://backstage.raggiesoft.com/music/from-plastic-sky-to-emancipation-and-2012-deluxe-editions"
          class="btn"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i class="ph-bold ph-film-slate" aria-hidden="true"></i>
          <span>Open RaggieSoft Backstage Vault ↗</span>
        </a>
      </div>
    </section>
  `;

  return renderCosmicShell({
    title: 'From Plastic Sky to Emancipation | 7-Disc Box Set Dossier',
    description:
      'Complete 7-disc, 73-song dossier for The Stardust Engine\'s From Plastic Sky to Emancipation box set. Stream free now in The Listening Room!',
    canonicalPath: '/emancipation-box-set',
    ogImage: boxSetOgImage,
    sidebarHtml,
    mobileDrawerExtraHtml,
    bodyHtml
  });
}
