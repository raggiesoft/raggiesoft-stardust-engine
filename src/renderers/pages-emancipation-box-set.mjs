/**
 * @license MIT
 * ============================================================================
 * src/renderers/pages-emancipation-box-set.mjs — The Stardust Engine
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW (100-LEVEL JAVASCRIPT & STATIC HTML GUIDE):
 * What is this file?
 *   This ES Module compiles the complete public showcase website on
 *   `stardust.raggiesoft.com` for The Stardust Engine's 7-disc, 72-song
 *   20th-Anniversary archival box set, *From Plastic Sky to Emancipation*,
 *   along with its three companion September 19, 2012 Burnout Hiatus releases
 *   (*Live in Minneapolis*, *Electric Color [Deluxe Edition]*, and
 *   *Neon Hearts [Deluxe Edition]*):
 *
 *   1. `renderEmancipationBoxSetPage(stardustAlbums)` (`/emancipation-box-set`):
 *      Master 7-disc overview featuring the 100% flush-left interior sidebar
 *      (`left: 0`), the 4 simultaneous September 19, 2012 releases, a 7-disc
 *      cover-sleeve gallery, 6 historical vault pillars, and all 72 songs
 *      grouped by disc—with each disc's 1:1 album cover art placed on the
 *      right end of its disc header and linked directly to its own page!
 *   2. `renderEmancipationDiscPages(stardustAlbums)` (`/emancipation-box-set/disc-1`
 *      through `/emancipation-box-set/disc-7`):
 *      Generates a dedicated standalone webpage for each of the 7 compact discs,
 *      complete with its own 1:1 album cover hero, multi-paragraph era essay,
 *      3 disc-specific studio & historical deep-dive cards, per-track jump
 *      navigation in the flush-left sidebar, live track search, and Previous /
 *      Next disc cover navigation.
 *
 * Where does its data come from at build time?
 *   `scripts/build.mjs` reads `raggiesoft-assets/engine-room-records/catalog.json`
 *   and passes `stardustAlbums` into both functions so every song title, version
 *   subtitle, disc grouping, runtime (`MM:SS`), and Listening Room link stays
 *   100% synchronized with the audio catalog automatically.
 * ============================================================================
 */

import { escapeHtml, renderCosmicShell } from './shell.mjs';

const BOX_SET_LISTENING_URL =
  'https://music.raggiesoft.com/the-stardust-engine/2012-from-plastic-sky-to-emancipation';

/**
 * Rich, consumer-friendly disc metadata, 1:1 album cover art, 1200x630 Open Graph
 * banners, extended era essays, and 3 disc-specific deep-dive cards for Discs 1–7.
 */
const DISC_DOSSIER_METADATA = {
  1: {
    slug: 'disc-1-electric-color',
    shortTitle: 'Electric Color (1987)',
    shortLabel: 'Disc 1: Electric Color (1987)',
    eraBadge: 'Summer 1987 • Original Debut Album',
    accentClass: 'card-accent-cyan',
    iconClass: 'ph-duotone ph-disc',
    headline: 'Electric Color — Original Summer 1987 Studio Album',
    coverArtUrl:
      'https://assets.raggiesoft.com/engine-room-records/artists/the-stardust-engine/1987-electric-color/album-art.jpg',
    ogImageUrl:
      'https://assets.raggiesoft.com/stardust-engine/images/emancipation-box-set/disc-1-electric-color-og.jpg',
    coverAlt:
      'Cover artwork for Disc 1: Electric Color (Original Summer 1987 Studio Album) by The Stardust Engine',
    seoTitle: 'Disc 1: Electric Color (1987) | Emancipation Box Set',
    seoDescription:
      'Explore Disc 1 of From Plastic Sky to Emancipation: The Stardust Engine\'s untouched 13-song 1987 debut album Electric Color. Stream free now!',
    summary:
      'Preserves the untouched thirteen-song August 1987 debut release—from the #2 title single held out of the top spot for six weeks by the summer novelty hit "La Rumba Loca" to the keyboard-only studio cut of "Another Night," the sped-up 95-second CD cut of "Out of Time," and Track 13\'s unpromoted FM radio request phenomenon "The Stardust Engine."',
    standaloneSlug: '1987-electric-color',
    standaloneLabel: 'Open Original 1987 Album in RaggieSoft Engine Room',
    companionBookUrl:
      'https://books.raggiesoft.com/stardust-engine/book-1-analog-heart-teenager-in-the-valley-1978-1989/chapter-3-ignition-the-1-00-cross-license-the-apex-years-1986-1989/ignition-the-1-00-cross-license-the-apex-years-1986-1989',
    companionBookLabel: 'Read Book 1, Chapter 3: The 1987 Electric Color Sessions',
    extendedEssay: [
      'When Holly O\'Connell sequenced From Plastic Sky to Emancipation in the summer of 2012, she insisted Disc 1 preserve the exact thirteen-song debut album that arrived in record stores in August 1987 without altering a single fader. To appreciate everything unsealed later on Discs 5 and 6, listeners first get to hear the bright, shimmering synth-pop record the general public met in 1987—and feel the tug-of-war hiding right underneath the polish.',
      'After rejecting their own rock division\'s West Hollywood glam-rock test session in late 1986, Apex Records handed four Virginia engineering and music students over to pop producer Vance Sterling in Sunset Boulevard\'s Studio A. Across twelve of the thirteen songs, Sterling treated Ryan O\'Connell\'s guitar amplifiers and duet vocals like contraband—vetoing Ryan\'s voice off the #2 title single ("Cassidy only!"), scrawling "NO GUITAR ALLOWED" across the console on "Another Night," and replacing Cassidy\'s fierce punk-rock snarl on "Out of Time" with a sped-up ninety-five-second surfer-band CD bonus track.',
      'Only at the very end of Side B—on Track 13, "The Stardust Engine"—did Cassidy\'s four-second chime-bell chorus synthesizer response ("Stardust") and Ryan\'s distorted rock guitar ("Engine") stand side by side the way the family built them on Progress Street. Even when nighttime FM DJs across America flipped the record over and flooded airwaves with Track 13 by listener request, Sunset Boulevard refused to press a commercial seven-inch retail single so it could never outchart their chosen pop singles.'
    ],
    sessionHighlights: [
      {
        badge: 'Track 1-01 • Six Weeks at #2',
        title: 'Blocked From #1 by "La Rumba Loca"',
        body: 'Even though the bouncy studio-mandated synth-pop arrangement of "Electric Color" had stripped away Ryan\'s co-lead vocals (compare Disc 5, Tracks 12–13), the cousins had worked tirelessly on it—and sitting around Aunt Martha\'s kitchen table watching a three-chord summer novelty craze ("La Rumba Loca") block their debut single from #1 for six straight weeks genuinely stung all five of them.'
      },
      {
        badge: 'Tracks 1-10 & 1-11 • Studio A Censorship',
        title: 'What Sunset Boulevard Hid Behind the Console',
        body: 'Compare Track 1-10 ("Another Night" at 2:42, keyboards only) and Track 1-11 ("Out of Time" at 1:35, sped-up beach-band camouflage omitted from vinyl) directly against Disc 6, Tracks 1 and 2 to hear the soaring 3:17 full-band heartbreak ballad and 2:56 Cassidy garage-rock blitz the family actually brought to California.'
      },
      {
        badge: 'Track 1-13 • Late-Night FM Phenomenon',
        title: 'The Uncharted Anthem That Refused to Stay Buried',
        body: 'Under 1987 retail chart rules, any album track without a physical seven-inch 45 RPM single in stores was legally ineligible for the Top 100 chart. Apex refused to press one for Track 13—yet request lines lit up coast to coast asking for "the cosmos-and-rockets song with the chime synth in the chorus."'
      }
    ]
  },
  2: {
    slug: 'disc-2-neon-hearts',
    shortTitle: 'Neon Hearts (1989)',
    shortLabel: 'Disc 2: Neon Hearts (1989)',
    eraBadge: 'April 18, 1989 • Pure 10-Song Sequence',
    accentClass: 'card-accent-violet',
    iconClass: 'ph-duotone ph-heart-half',
    headline: 'Neon Hearts — Original April 1989 Studio Album',
    coverArtUrl:
      'https://assets.raggiesoft.com/engine-room-records/artists/the-stardust-engine/1989-neon-hearts/album-art.jpg',
    ogImageUrl:
      'https://assets.raggiesoft.com/stardust-engine/images/emancipation-box-set/disc-2-neon-hearts-og.jpg',
    coverAlt:
      'Cover artwork for Disc 2: Neon Hearts (Original April 1989 Studio Album) by The Stardust Engine',
    seoTitle: 'Disc 2: Neon Hearts (1989) | Emancipation Box Set',
    seoDescription:
      'Explore Disc 2 of From Plastic Sky to Emancipation: Neon Hearts restored to its pure 10-song April 1989 sequence. Stream free in RaggieSoft Engine Room!',
    summary:
      'Restores the pure ten-song album sequence that shipped in April 1989 after Apex Records abruptly canceled February\'s forced gospel-pop single ("The Promise") and ordered an entire sophomore record built from scratch in forty-two days—moving both "The Promise" reels over to Disc 5 so Neon Hearts closes once more on "After the Show."',
    standaloneSlug: '1989-neon-hearts',
    standaloneLabel: 'Open Neon Hearts in RaggieSoft Engine Room',
    companionBookUrl:
      'https://books.raggiesoft.com/stardust-engine/book-1-analog-heart-teenager-in-the-valley-1978-1989/chapter-4-the-promise-the-six-week-neon-hearts-rush-the-glasses-concession-1989/part-1-count-your-blessings-cydele-s-worship-six-weeks-to-build-neon-hearts-from-scratch',
    companionBookLabel: 'Read Book 1, Chapter 4: Six Weeks to Build Neon Hearts',
    extendedEssay: [
      'No album in The Stardust Engine\'s catalog was born out of wilder corporate whiplash than April 18, 1989\'s Neon Hearts. In February 1989, chasing pop superstar Cydele\'s rumored gospel-pop beverage tie-in, Apex Records ordered five non-religious Virginia science and pre-law students into Studio A to track a choir-backed inspirational single called "The Promise." Less than forty-eight hours after Cydele\'s fiery "Worship" broadcast blew up network sponsors on March 2, terrified executives scrapped the entire campaign, locked Ryan\'s distortion pedals in the office safe, and demanded a brand-new ten-song synth-pop sophomore album delivered in forty-two days.',
      'For Engine Room Records\' 1999 tenth-anniversary CD reissue, Holly had appended both aborted February 1989 "The Promise" demos onto the end of Neon Hearts as bonus tracks. Here on Disc 2 (and on Disc 1 of the companion 2-Disc Neon Hearts Deluxe Edition), Holly restores the exact ten-song vinyl and CD sequence that shipped in April 1989—moving both "The Promise" reels to their proper home on Disc 5 so the album once again comes to rest on the quiet acoustic-body taps and upright piano of "After the Show."',
      'Listening straight through all ten songs reveals a band turning every studio constraint into coded rebellion: stretching "Hollow Sound" to 5:31 so daytime radio wouldn\'t touch it, hiding a razor-sharp satire of formulaic A&R inside "Same Old Song," and waiting until eleven days before the mastering deadline—when Studio A ran out of time to hire outside songwriters—to force the safe open and unleash "Chain Reaction" and "Not Your Doll" on Side B.'
    ],
    sessionHighlights: [
      {
        badge: 'Tracks 2-02 & 2-05 • Trojan Horse Songwriting',
        title: 'Smuggling Protest Past the Fourth Floor',
        body: 'Ryan stretched "Hollow Sound" to five and a half minutes and placed "They\'re all afraid of the burning cross" in Verse 3 to block single edits—while dressing "Same Old Song" ("Turn on the keyboard, keep the guitar low") in bright studio synths so executives tapped their toes to lyrics mocking their own rulebook.'
      },
      {
        badge: 'Tracks 2-06 & 2-07 • The April 4 Side B Rebellion',
        title: 'The Afternoon Vance Sterling Unlocked the Guitar Safe',
        body: 'With eleven days left before the pressing-plant deadline and twenty minutes of empty tape remaining on Side B, Vance Sterling finally had to unlock Ryan\'s overdrive pedals—yielding back-to-back live floor takes of "Chain Reaction" and Cassidy\'s roof-rattling "Not Your Doll."'
      },
      {
        badge: 'Tracks 2-09 & 2-10 • Muted Midnight Channels',
        title: 'Calming Down Side B Behind Closed Doors',
        body: 'Alarmed by how hard Tracks 6 and 7 rocked, Sterling muted Ryan\'s electric guitars on "Shadow Dancing" and forbade pounding drums on "After the Show" (forcing Ryan to slap his wooden acoustic guitar body for rhythm)—restrictions reversed in full on Disc 6, Tracks 3 through 5.'
      }
    ]
  },
  3: {
    slug: 'disc-3-live-in-chicago',
    shortTitle: 'Live in Chicago (1990)',
    shortLabel: 'Disc 3: Live in Chicago (1990)',
    eraBadge: 'Recorded Oct 14, 1989 • Released May 1990',
    accentClass: 'card-accent-gold',
    iconClass: 'ph-duotone ph-microphone-stage',
    headline: 'Live in Chicago — Original 1990 Concert Release',
    coverArtUrl:
      'https://assets.raggiesoft.com/engine-room-records/artists/the-stardust-engine/1990-live-in-chicago/album-art.jpg',
    ogImageUrl:
      'https://assets.raggiesoft.com/stardust-engine/images/emancipation-box-set/disc-3-live-in-chicago-og.jpg',
    coverAlt:
      'Cover artwork for Disc 3: Live in Chicago (Original 1990 Concert Release) by The Stardust Engine',
    seoTitle: 'Disc 3: Live in Chicago (1990) | Emancipation Box Set',
    seoDescription:
      'Explore Disc 3 of From Plastic Sky to Emancipation: 1990\'s Live in Chicago preserved intact as a historical receipt before Disc 7\'s Minneapolis triumph.',
    summary:
      'Kept permanently in print by family vote as a historical receipt: the compromised twenty-five-minute Midwest Horizon Arena set where a label mixer buried Cassidy\'s four-second chorus chime response, forced the sole live performance of "If You Walked Away," and captured twenty-five-year-old Ryan introducing Cassidy onstage as his sister in front of fifteen Midwest radio directors.',
    standaloneSlug: '1990-live-in-chicago',
    standaloneLabel: 'Open Live in Chicago in RaggieSoft Engine Room',
    companionBookUrl:
      'https://books.raggiesoft.com/stardust-engine/book-2-live-in-chicago-mile-marker-98-1989-1990/chapter-1-live-in-chicago-the-thirty-minute-box-the-backstage-vow-october-14-1989/part-1-forty-five-minutes-until-doors-the-thirty-minute-leash',
    companionBookLabel: 'Read Book 2, Chapter 1: The Thirty-Minute Box in Chicago',
    extendedEssay: [
      'Fans often ask why The Stardust Engine voted unanimously to keep May 1990\'s compromised Live in Chicago in print—pastel newlywed cartoon cover and all—even after reclaiming 100% of their catalog in 1992. Holly O\'Connell\'s answer has never changed: you never shred People\'s Exhibit B.',
      'Recorded on Saturday night, October 14, 1989 at Midwest Horizon Arena while opening for family mentor Uncle Ray Dalton and Iron Ridge, Chicago captured the band\'s hardest half hour onstage. Ambushed that morning at an unscheduled warehouse video shoot pushing fake husband-and-wife breakup tabloid rumors around "If You Walked Away," held to a strict thirty-minute stopwatch threat by A&R executive Arthur Pembrook, and mixed inside a $45,000 mobile recording truck whose label engineer buried Cassidy\'s beloved chime-bell synthesizer channels under dry rhythm guitars, the four cousins still refused to stay silent.',
      'Seconds into Track 1, twenty-five-year-old Ryan stepped up to the live arena microphone in front of eighteen thousand Illinois rock fans and fifteen visiting Midwestern FM program directors—the soon-to-be-legendary "Midwest Fifteen"—and introduced Cassidy loud and clear as his sister. Paired side-by-side in this box set with Disc 7\'s triumphant Live in Minneapolis recorded seventy-two hours later, Disc 3 turns a painful corporate ambush into the sharpest before-and-after proof in rock history.'
    ],
    sessionHighlights: [
      {
        badge: 'Track 3-01 • People\'s Exhibit B',
        title: '"And This Is My Sister, Cassidy!"',
        body: 'Apex\'s mobile truck engineer tried to trim Ryan\'s spoken band introduction before pressing the May 1990 LP, but the room bleed across the drum overheads locked it permanently onto the master—witnessed live in the arena suites by fifteen Midwest radio directors who threatened an airplay blacklist if Apex retaliated.'
      },
      {
        badge: 'Track 3-04 • First, Last & Only Live Performance',
        title: 'The Backstage Vow After "If You Walked Away"',
        body: 'Performed once under a cold blue spotlight hours after the Chicago warehouse ambush, Track 4 marks the only time Cassidy ever sang "If You Walked Away" onstage. Backstage in the tunnel minutes later, Ryan promised his sister she would never have to perform it live again—a vow kept for the rest of their career.'
      },
      {
        badge: 'Compare Directly With Disc 7 • 72 Hours Later',
        title: '25 Sabotaged Minutes vs. 36 Triumphant Minutes',
        body: 'Every scar on Disc 3—muted chime channels, rushed tempos, cut verses on "My Anchor Holds," and Pembrook\'s laminated pop setlist—sets up the exhilarating payoff three nights later in Minneapolis on Disc 7.'
      }
    ]
  },
  4: {
    slug: 'disc-4-sunset-boulevard-neon',
    shortTitle: 'Sunset Boulevard Neon',
    shortLabel: 'Disc 4: Sunset Blvd. Neon',
    eraBadge: '1987–1989 • Club Mixes, Dubs & Radio Edits',
    accentClass: 'card-accent-violet',
    iconClass: 'ph-duotone ph-sliders',
    headline: 'Sunset Boulevard Neon — Singles, Radio Edits & Extended Mixes',
    coverArtUrl:
      'https://assets.raggiesoft.com/engine-room-records/artists/the-stardust-engine/2012-sunset-boulevard-neon/album-art.jpg',
    ogImageUrl:
      'https://assets.raggiesoft.com/stardust-engine/images/emancipation-box-set/disc-4-sunset-boulevard-neon-og.jpg',
    coverAlt:
      'Cover artwork for Disc 4: Sunset Boulevard Neon — showing a translucent magenta-and-cyan 12-inch vinyl record on a dark DJ turntable beside a razor-spliced 7-inch promo tape reel',
    seoTitle: 'Disc 4: Sunset Boulevard Neon | Emancipation Box Set',
    seoDescription:
      'Explore Disc 4 of From Plastic Sky to Emancipation: 1987–1989 12-inch club mixes, dance mixes, Cassidy\'s favorite Neon Dub, and confiscated radio edits!',
    summary:
      'Gathers Sunset Boulevard\'s twelve-inch nightclub pressings and seven-inch broadcast reels: the Cassidy-only Los Angeles club mix of "Electric Color," the roller-rink dance mix of "Dancing in the Neon," Apex\'s six-figure "Light Up the Night" radio single alongside Cassidy\'s favorite echoing B-side Neon Dub, the confiscated razor-spliced "Hollow Sound" promo reel, and late-October 1989\'s face-saving "Chain Reaction" Arena Mix.',
    standaloneSlug: '2012-sunset-boulevard-neon',
    standaloneLabel: 'Open Standalone Sunset Boulevard Neon Album',
    companionBookUrl:
      'https://books.raggiesoft.com/stardust-engine/book-1-analog-heart-teenager-in-the-valley-1978-1989/chapter-3-ignition-the-1-00-cross-license-the-apex-years-1986-1989/ignition-the-1-00-cross-license-the-apex-years-1986-1989',
    companionBookLabel: 'Read Book 1, Chapters 3–4: The 1987–1989 Single & Club Push',
    extendedEssay: [
      'When Holly O\'Connell drafted the master-transfer schedule on September 19, 1992, she didn\'t stop at the two-inch album reels. She demanded every twelve-inch 45 RPM nightclub stamper, B-side dub plate, Adult Contemporary radio cart, and unissued promotion reel sitting on the fourth floor of Apex Records\' Sunset Boulevard tape library—gathered together for the first time on Disc 4, Sunset Boulevard Neon.',
      'Across eight tracks, Disc 4 serves as a guided tour through late-1980s record-company remix culture—revealing the sharp differences between an underground DJ Club Mix (built with clean 122 BPM sixteen-to-thirty-two-bar electronic drum runways for beat-matching across twin turntables, like Track 4-01\'s Cassidy-only LA pressing of "Electric Color"), a crossover Dance Mix (built with freestyle percussion breaks and sparkling synth solos for roller rinks and peak-hour Top-40 floors on "Dancing in the Neon"), a late-night B-side Dub Mix, and a face-saving rock Arena Mix.',
      'Best of all, Disc 4 preserves two of the family\'s favorite ironies from the vault: Track 4-04 ("Light Up the Night [Neon Dub Mix]"), which Cassidy secretly kept beside her turntable in Blacksburg because muting the plastic verses she disliked let Evan\'s bassline and her echoing arpeggiator lead own the room; and Track 4-07 ("Hollow Sound [Promo Radio Edit]"), where a junior A&R coordinator literally took a razor blade to quarter-inch tape in May 1989 to chop Verse 3 out of Ryan\'s 5:31 protest song behind the band\'s back!'
    ],
    sessionHighlights: [
      {
        badge: 'Tracks 4-01, 4-02 & 4-04 • Club vs. Dance vs. Dub',
        title: 'Why Cassidy Loved the B-Side "Neon Dub Mix"',
        body: 'Apex poured six figures into Track 4-03\'s cold-open Promo Radio Edit of "Light Up the Night" thinking it would be their #1 money maker. Listeners shrugged—yet Cassidy loved its twelve-inch B-side Neon Dub (4-04) for stripping away the forced verses, sending "stars" bouncing through spacious multi-tap tape delay while her 2:17 arpeggiator solo shone.'
      },
      {
        badge: 'Track 4-07 • White Splicing Tape on the Hub',
        title: 'The Confiscated Razor-Blade Edit of "Hollow Sound"',
        body: 'Unsealed inside a gray canister marked "VERSE 3 EXCISED PER BIZ AFFAIRS — HOLD FOR CLEARANCE," Track 4-07 proves someone on Sunset Boulevard tried to chop Ryan\'s 5:31 protest song down to a polite 3:08 summer single before Holly seized the vault.'
      },
      {
        badge: 'Track 4-08 • Massive Two-Minute Stadium Intro Vamp',
        title: 'The "Chain Reaction" Arena Mix That Became Live Canon',
        body: 'After the Midwest Fifteen broke "Chain Reaction" on FM rock radio without permission and 15,000 Minneapolis fans roared every word back, embarrassed Rock Promotion staffers rushed out this 5:59 Arena Mix with a thrilling two-minute intro vamp—which the band loved so much they adopted it whenever "Chain Reaction" opens a concert!'
      }
    ]
  },
  5: {
    slug: 'disc-5-draper-progress-blueprints',
    shortTitle: 'Draper & Progress Blueprints',
    shortLabel: 'Disc 5: Draper & Progress Blueprints',
    eraBadge: '1979–1989 • Upright Piano & Basement Tapes',
    accentClass: 'card-accent-gold',
    iconClass: 'ph-duotone ph-piano-keys',
    headline: 'Draper Road & Progress Street Blueprints — Early Worktapes & Rejected Songs',
    coverArtUrl:
      'https://assets.raggiesoft.com/engine-room-records/artists/the-stardust-engine/2012-draper-and-progress-blueprints/album-art.jpg',
    ogImageUrl:
      'https://assets.raggiesoft.com/stardust-engine/images/emancipation-box-set/disc-5-draper-and-progress-blueprints-og.jpg',
    coverAlt:
      'Cover artwork for Disc 5: Draper & Progress Blueprints — showing Aunt Martha\'s walnut upright piano, Ryan\'s acoustic guitar, Holly\'s shoebox cassette recorder with the red Record key pressed, a coin-filled mason jar, starship blueprint, and hot chocolate',
    seoTitle: 'Disc 5: Draper & Progress Blueprints | Emancipation Box',
    seoDescription:
      'Explore Disc 5 of From Plastic Sky to Emancipation: 17 early Draper Rd & Progress St worktapes recorded by Holly O\'Connell (1979–1989). Stream free!',
    summary:
      'Opens the family\'s home cassette archive—preserved across the early years on Draper Road and Progress Street NE because youngest sister Holly O\'Connell was officially in charge of recording every take of every song from age ten onward. Follows "The Stardust Engine" across seven evolutionary takes (Takes 1, 4, 9 for Mom and Dad, 10 for all four parents together, 12 for Evan and Tyler on the basement stairs, 13\'s first four-cousin jam, and 16\'s 1:15 AM rock breakthrough) straight into late-1986\'s Sunset Strip glam-rock misfire ("The Rejected Mix") and both brother-and-sister upright-piano duet takes of "Electric Color."',
    standaloneSlug: '2012-draper-and-progress-blueprints',
    standaloneLabel: 'Open Standalone Draper & Progress Blueprints Album',
    companionBookUrl:
      'https://books.raggiesoft.com/stardust-engine/book-1-analog-heart-teenager-in-the-valley-1978-1989/chapter-2-the-analog-years-the-sonic-signature-1979-1985/the-analog-years-the-sonic-signature-1979-1985',
    companionBookLabel: 'Read Book 1, Chapter 2: Draper Road, Holloway\'s & Take 16',
    extendedEssay: [
      'Disc 5 is the emotional heart of From Plastic Sky to Emancipation. Every single song in The Stardust Engine\'s catalog begins behind closed doors in Stage 1 with Cassidy at the scarred walnut upright piano and Ryan on steel-string acoustic guitar—and every single tape across these seventeen tracks survived for one reason: from the rainy spring of 1979 on Draper Road (age ten) through the Progress Street NE basement and garage years (1985–1990), youngest sister Holly O\'Connell was officially in charge of recording every take of every song. Nobody touched the shoebox recorder or the four-track cassette keys unless Holly had set the microphone levels and hand-lettered the index card.',
      'Because "The Stardust Engine" was the very first song Ryan and Cassidy ever wrote—and carried the longest six-year gap in band history before identical twin cousins Evan and Tyler Wright stepped in on bass and drums—Tracks 5-01 through 5-07 let you hear the band\'s namesake anthem grow up in real time: slow 78 BPM First Draft Take 1 after visiting Holloway\'s pawn shop; Take 4 sketching an early seed of Cassidy\'s Pride and Joy; full-speed Take 9 when parents Daniel and Sarah O\'Connell came home early and stood silently in the foyer in awe; Take 10 played minutes later once Aunt Martha and Uncle Jack Wright joined Mom and Dad in the parlor (putting all four parents in the room with zero cousins present, prompting Martha and Jack to insist Evan and Tyler hear it next!); August 1985\'s Sibling Showcase Take 12 locking in the rough-draft Pride and Joy on Ryan\'s acoustic guitar for the twins sitting on the basement stairs; First Cousins Jam Take 13 twenty minutes later; and December 12, 1985\'s 1:15 AM electric rock breakthrough on Take 16.',
      'Placing Track 5-08 ("The Stardust Engine [The Rejected Mix]") immediately after Take 16 finally solves a five-year Lost Sounds fan mystery—revealing how a baffled 1986 West Hollywood Sunset Strip glam-rock engineer spliced out Cassidy\'s four-second chorus chime pocket as "dead air" over double-kick drums and thirty-five seconds of shred before Apex swung 180 degrees into plastic synth-pop. Rounding out Disc 5 are three rejected 1986 rock and John-and-Erin cuts ("Radio Silence," "Sanctuary in the Storm," and "Not Her"—while the band\'s October 1986 CPI stadium entrance anthem remained deliberately unissued outside The Crucible until its 2016 30th-Anniversary homecoming), both brother-and-sister upright-piano vocal duet blueprints of "Electric Color" (before Los Angeles ordered "Cassidy only"), 1987\'s "Midnight Drivers (Basement Demo)," both February 1989 reels of "The Promise," and the tender Stage-1 sketch of "Neon Hearts."'
    ],
    sessionHighlights: [
      {
        badge: 'Holly\'s Early-Years Chain of Command • 1979–1990',
        title: 'One Young Archivist Guarding Every Single Take',
        body: 'From the physical click of ten-year-old Holly\'s thumb stopping the Draper Road shoebox cassette player at the end of Takes 9 and 10 to seventeen-year-old Holly rolling back-to-back four-track basement blueprints of "Electric Color" and "Midnight Drivers" on Progress Street, Disc 5 exists because recording every take of every song was Holly\'s domain from day one.'
      },
      {
        badge: 'Tracks 5-03, 5-04, 5-05 & 5-06 • Family Milestones',
        title: 'Two Parents → Four Parents → The Twins on the Stairs',
        body: 'Hear the exact chain reaction that formed the band: Mom and Dad discovering Ryan and Cassidy on Take 9 (and Dad laying a $10 overtime bill beside Holly\'s $141.85 keyboard jar), all four parents listening together on Take 10 so Aunt Martha and Uncle Jack send Evan and Tyler in, Take 12\'s showcase for the twins, and Take 13\'s very first four-cousin jam!'
      },
      {
        badge: 'Tracks 5-08, 5-12 & 5-13 • Before Studio A Interfered',
        title: 'The Sunset Strip Glam Misfire & Brother-Sister "Electric Color"',
        body: 'Contrast 1986\'s Sunset Strip glam-rock test ("The Rejected Mix," which erased Cassidy\'s chorus pocket) with Takes 1 and 2 of "Electric Color" on Aunt Martha\'s walnut upright piano—proving their #2 hit began as a joyful brother-and-sister vocal duet before Vance Sterling cut Ryan\'s voice off the single.'
      }
    ]
  },
  6: {
    slug: 'disc-6-without-the-leash',
    shortTitle: 'Without the Leash',
    shortLabel: 'Disc 6: Without the Leash',
    eraBadge: '1987–1992 • Restored Guitars & Emancipation',
    accentClass: 'card-accent-emerald',
    iconClass: 'ph-duotone ph-guitar',
    headline: 'Without the Leash — Uncensored Mixes & The Emancipation Vault',
    coverArtUrl:
      'https://assets.raggiesoft.com/engine-room-records/artists/the-stardust-engine/2012-without-the-leash/album-art.jpg',
    ogImageUrl:
      'https://assets.raggiesoft.com/stardust-engine/images/emancipation-box-set/disc-6-without-the-leash-og.jpg',
    coverAlt:
      'Cover artwork for Disc 6: Without the Leash — showing an unbranded cherry-sunburst electric guitar plugged into a glowing vacuum-tube rock amplifier stack beside two-tier analog synthesizers and an un-muted mixing console',
    seoTitle: 'Disc 6: Without the Leash | Emancipation Box Set',
    seoDescription:
      'Explore Disc 6 of From Plastic Sky to Emancipation: uncensored 1987–1989 rock restorations, the shelved Band Club Mix, paired Empty Arenas & 1992 demos!',
    summary:
      'Un-mutes every guitar amplifier, drum kit, fierce Cassidy rock vocal, and sibling duet Sunset Boulevard banned: the band\'s beloved 3:17 rock ballad master of "Another Night," Cassidy\'s fiery 2:56 garage-rock lead on "Out of Time," the stadium-shaking "Same Old Song" and "Shadow Dancing" guitar restorations, the midnight "After the Show" full-band rehearsal, Ryan and Cassidy\'s shelved 4:23 "Electric Color" Band Club Mix, both halves of "Empty Arenas" back-to-back (1990 into 2004), and the September 1992 emancipation demos.',
    standaloneSlug: '2012-without-the-leash',
    standaloneLabel: 'Open Standalone Without the Leash Album',
    companionBookUrl:
      'https://books.raggiesoft.com/stardust-engine/book-3-emancipation-the-warehouse-years-1991-1995/chapter-1-beverly-hills-the-friction-ambush-september-1992/part-2-shot-12-she-s-my-sister-the-september-18-walkout',
    companionBookLabel: 'Read Book 3: The Walkout & Master Reclamation Day',
    extendedEssay: [
      'If Discs 1 and 2 show how Sunset Boulevard packaged The Stardust Engine for shopping-mall endcaps, Disc 6—Without the Leash—throws open the studio doors and plays back the towering 1980s arena-rock band that was standing inside Studio A all along. Across its opening six tracks, every infamous Vance Sterling restriction is reversed one by one.',
      'Track 6-01 restores the original 3:17 full-band master of "Another Night" that the family proudly presented in 1987 before Sterling scrawled "NO GUITAR ALLOWED" across the console—a soaring breakup power ballad whose lyrics never bothered Cassidy in the slightest, driven by Ryan\'s weeping electric guitar solo and Cassidy belting "FOR GOODNESS SAKE!" three times to the rafters (now the band\'s permanent live arrangement). Track 6-02 unseals twenty-year-old Cassidy\'s ferocious 2:56 garage-rock vocal on "Out of Time," explaining overnight why terrified executives pulled her off the mic and sped Ryan\'s tape up into a 95-second beach-band throwaway. Tracks 6-03 through 6-05 unleash the April 6, 1989 dinner-break and midnight rock passes of "Same Old Song," "Shadow Dancing," and the slow stadium lighter anthem "After the Show," followed on Track 6-06 by Cassidy and Ryan\'s self-produced 4:23 "Electric Color (Original Band Club Mix)" keeping Ryan\'s bright high tenor on Verse 2.',
      'To close the pre-emancipation studio arc, Cassidy asked to place late 1990\'s fragile acoustic-and-piano "Empty Arenas (Early Demo)"—recorded quietly by Holly on Progress Street when tour venues went dark after Mile Marker 98—right beside 2004\'s thunderous full-band Progress Street stadium master ("reaching back through the tape and telling our younger selves that everything turned out okay"), leading straight into 1992\'s innocent orbital-shuttle demo "Atmosphere" and the three-minute emancipation punk slam of "The Contract."'
    ],
    sessionHighlights: [
      {
        badge: 'Tracks 6-01 & 6-02 • Reclaiming 1987',
        title: '"For Goodness Sake!" & Cassidy\'s Garage-Rock Snarl',
        body: 'Hear why the whole family adored "Another Night" with Ryan\'s electric guitar un-muted—and hear nineteen-year-old Cassidy roar "This ain\'t your product, this life is mine!" on "Out of Time" with the exact rock ferocity that later fueled "Not Your Doll."'
      },
      {
        badge: 'Tracks 6-03, 6-04 & 6-05 • April 6, 1989 After Hours',
        title: 'Three Arena Anthems Tracked When Sterling Stepped Out',
        body: '"Same Old Song (Raw Guitar Mix)" fulfills its own Verse 2 lyrics ("feedback wail / drum kit hit like a hammer on a nail"), "Shadow Dancing" restores Ryan\'s 36-second nocturnal guitar solo, and "After the Show" blooms at 0:44 from Stage-1 upright piano and acoustic guitar into a swaying stadium anthem.'
      },
      {
        badge: 'Tracks 6-07 & 6-08 • Fourteen Years Apart',
        title: 'Answering 1990\'s Lonely Demo With 2004\'s Full-Band Roar',
        body: 'Sequenced back-to-back at Cassidy\'s request (both here and on Neon Hearts Deluxe Edition), what began in late 1990 as a young family\'s quiet fear that the arenas were dark forever is answered immediately by Tyler\'s gated drums and Ryan\'s soaring 2004 stadium guitar.'
      }
    ]
  },
  7: {
    slug: 'disc-7-live-in-minneapolis',
    shortTitle: 'Live in Minneapolis',
    shortLabel: 'Disc 7: Live in Minneapolis',
    eraBadge: 'October 17, 1989 • Northern Lakes Arena (36:22)',
    accentClass: 'card-accent-cyan',
    iconClass: 'ph-duotone ph-radio',
    headline: 'Live in Minneapolis — October 17, 1989 (Northern Lakes Arena)',
    coverArtUrl:
      'https://assets.raggiesoft.com/engine-room-records/artists/the-stardust-engine/2012-live-in-minneapolis/album-art.jpg',
    ogImageUrl:
      'https://assets.raggiesoft.com/stardust-engine/images/emancipation-box-set/disc-7-live-in-minneapolis-og.jpg',
    coverAlt:
      'Cover artwork for Disc 7: Live in Minneapolis — showing Evan, Cassidy, Tyler, and Ryan performing onstage in eyeglasses and maroon Blacksburg sweatshirts at Northern Lakes Arena',
    seoTitle: 'Disc 7: Live in Minneapolis | Emancipation Box Set',
    seoDescription:
      'Explore Disc 7 of From Plastic Sky to Emancipation: Live in Minneapolis (Oct 17, 1989), the unsealed 36:22 Northern Lakes Arena concert grail!',
    summary:
      'The crown jewel of David Gideon\'s legal vault, recorded seventy-two hours after Chicago. Unaware that Uncle Ray Dalton had bought Twin Cities ads out of his own pocket to pack fifteen thousand fans in before 7:30 PM, the four cousins walked past the wing curtain in eyeglasses and maroon Blacksburg sweatshirts to play an unhurried 36-minute triumph with Cassidy\'s keyboard channels wide open—legally syndicated to Midwestern FM radio in late 1989 and traded as the band\'s most famous cassette bootleg for twenty-three years.',
    standaloneSlug: '2012-live-in-minneapolis',
    standaloneLabel: 'Open Standalone Live in Minneapolis Album',
    companionBookUrl:
      'https://books.raggiesoft.com/stardust-engine/book-2-live-in-chicago-mile-marker-98-1989-1990/chapter-1-live-in-chicago-the-thirty-minute-box-the-backstage-vow-october-14-1989/part-6-live-in-minneapolis-fifteen-thousand-voices-waiting-breaking-the-thirty-minute-cage',
    companionBookLabel: 'Read Book 2, Part 6: Fifteen Thousand Voices Waiting in Minneapolis',
    extendedEssay: [
      'Crowning From Plastic Sky to Emancipation on Disc 7—and released simultaneously on September 19, 2012 as its own standalone concert album—is the most legendary live recording in The Stardust Engine\'s vault: Tuesday night, October 17, 1989 at Northern Lakes Arena in downtown Minneapolis, Minnesota, just seventy-two hours after the disaster in Chicago.',
      'Down in the soundproof concrete tunnel before the 7:30 PM downbeat, the four twenty-something Blacksburg cousins braced themselves to walk out in front of rows of empty plastic arena seats—still convinced after two years of Sunset Boulevard gaslighting that nobody actually knew or liked their real rock sound. They had zero idea that headliner Uncle Ray Dalton had quietly paid out of his own pocket for three days of Twin Cities newspaper and FM rock radio ads urging fans to be in their seats by 7:15 PM, or that Ray had flown Los Angeles entertainment powerhouse David Gideon to Minnesota (with top Hennepin County litigators on speed dial at Front-of-House alongside twenty-year-old Holly) to shut down Apex Records\' desperate 6:40 PM backstage courier stunt before it reached the dressing-room door.',
      'When Ryan, Cassidy, Evan, and Tyler stepped past the black velour wing curtain in their prescription eyeglasses and faded maroon CPI sweatshirts, fifteen thousand Twin Cities rock fans were already standing shoulder-to-shoulder from the barricade to the upper rafters beneath a hand-painted bedsheet reading PLAY SIDE B! And because Saturday\'s Chicago concert had happened only three nights earlier—seven months before Live in Chicago would reach store shelves in May 1990—nearly everyone in the building still only knew two years of Apex marketing portraying Ryan and Cassidy as husband and wife. When Ryan introduced Evan and Tyler as their twin cousins, Holly at the soundboard, and Cassidy as his sister, fifteen thousand people froze in a stunned split-second double-take before blowing the roof off the arena while Iron Ridge engineer Gordy rode Cassidy\'s keyboard channels 9 through 14 wide open across thirty-six unforgettable minutes.'
    ],
    sessionHighlights: [
      {
        badge: 'Track 7-01 • The Packed-Bowl Secret & Family Reveal',
        title: '15,000 Fans Caught Off Guard—Then Twice as Loud',
        body: 'Expecting a half-empty 7:30 PM arena, the band walked out cold into a packed 15,000-seat roar kept secret by Uncle Ray, Gordy, and David Gideon—and caught an audience raised on Apex\'s husband-and-wife marketing completely off guard when Ryan introduced his twin cousins and sisters!'
      },
      {
        badge: 'Tracks 7-03, 7-04 & 7-06 • Tearing Up the Clipboard',
        title: 'Replacing Chicago\'s Pop Leash With Pure Arena Rock',
        body: 'With Pembrook\'s thirty-minute stopwatch banished, the cousins tore into "Chain Reaction," reclaimed Slot 4 permanently with Cassidy\'s fierce "Not Your Doll," sang uncut Verse 1 of "My Anchor Holds," and blew straight past 8:00 PM on "Break the Walls."'
      },
      {
        badge: '23 Years on Off-Air C-90 Cassettes • 1989–2012',
        title: 'Why Bruised Apex Egos Spawned a Famous FM Bootleg',
        body: 'Embarrassed that Gordy\'s free Front-of-House mix without "If You Walked Away" outshone their $45,000 Chicago truck, Apex refused to release Minneapolis commercially—so David Gideon cleared it for non-commercial FM broadcasts across the Midwest Fifteen under Paragraph 19(c), making off-air radio dubs prized fan treasures until 2012.'
      }
    ]
  }
};

/**
 * Curated fallback track story notes for tracks on Discs 1–3 (and vault cuts)
 * in case an inherited `loreNote` in `catalog.json` is concise or absent, ensuring
 * all 73 rows in the dossier provide vivid, consumer-friendly historical context.
 */
const FALLBACK_TRACK_STORIES = {
  '1-01-electric-color':
    'The summer 1987 synth-pop breakthrough single that climbed to #2 nationwide—held out of the #1 spot for six consecutive weeks by the inescapable summer novelty hit "La Rumba Loca." Although originally written in Blacksburg as a brother-and-sister upright-piano duet (heard on Disc 5, Tracks 12–13), producer Vance Sterling vetoed Ryan\'s vocals in Los Angeles ("No—Cassidy only").',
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
    'Pushed through at brisk tour-sprint tempo in Slot 5 as the cousins raced the thirty-minute power-breaker curfew.',
  '3-06-my-anchor-holds-live-in-chicago':
    'Performed in urgent onstage sensory triage with Ryan standing spine-to-spine beside Cassidy\'s riser to ground her after Slot 4, trimming two lines of Verse 1 to beat the eight-o\'clock clock.',
  '3-07-electric-color-live-in-chicago':
    'Closes the compromised twenty-five-minute Chicago truck tape that Apex wrapped in a despised pastel newlywed cartoon cover in May 1990.',
  '5-09-radio-silence':
    'Tracked onto cassette by Holly O\'Connell on Progress Street in 1986, this moody, driving synth-rock cut was turned down by Sunset Boulevard A&R for refusing to fit daytime teen-pop playlists.',
  '5-15-the-promise-corporate-demo':
    'February 1989\'s "Reel One" from the aborted Cobalt Cola / Cydele gospel-pop scramble: five non-religious science and pre-law kids toeing the contractual line to avoid delivery default, complete with Ryan\'s squeaky-clean eight-bar direct-box solo.',
  '5-16-the-promise-sabotage-demo':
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
 * we can display exact per-disc and full-box-set runtimes (`4 hr 47 min`).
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
 * Groups all 72 tracks of *From Plastic Sky to Emancipation* into enriched
 * `Disc 1..7` objects shared by both the master overview and the 7 disc pages.
 *
 * @param {Array<any>} stardustAlbums
 * @returns {{ boxSet: any, minneapolis: any, ecDeluxe: any, nhDeluxe: any, tracks: Array<any>, discs: Array<any>, totalBoxHumanRuntime: string, boxSetCoverUrl: string, boxSetOgImage: string }}
 */
function buildBoxSetModel(stardustAlbums) {
  const findAlbum = (slug) => stardustAlbums.find((a) => a.slug === slug) || null;
  const boxSet = findAlbum('2012-from-plastic-sky-to-emancipation');
  const minneapolis = findAlbum('2012-live-in-minneapolis');
  const ecDeluxe = findAlbum('2012-electric-color-deluxe-edition');
  const nhDeluxe = findAlbum('2012-neon-hearts-deluxe-edition');
  const sunsetNeon = findAlbum('2012-sunset-boulevard-neon');
  const draperBlueprints = findAlbum('2012-draper-and-progress-blueprints');
  const withoutLeash = findAlbum('2012-without-the-leash');

  const tracks = Array.isArray(boxSet?.tracks) ? boxSet.tracks : [];
  const boxSetCoverUrl =
    boxSet?.artwork ||
    'https://assets.raggiesoft.com/engine-room-records/artists/the-stardust-engine/2012-from-plastic-sky-to-emancipation/album-art.jpg';
  const boxSetOgImage =
    boxSet?.socialPreview ||
    'https://assets.raggiesoft.com/engine-room-records/artists/the-stardust-engine/2012-from-plastic-sky-to-emancipation/social-preview.jpg';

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
        slug: `disc-${discNum}`,
        shortTitle: `Disc ${discNum}`,
        shortLabel: `Disc ${discNum}`,
        eraBadge: 'Archival Disc',
        accentClass: 'card-accent-cyan',
        iconClass: 'ph-duotone ph-disc',
        headline: discTracks[0]?.discName || `Disc ${discNum}`,
        coverArtUrl: boxSetCoverUrl,
        ogImageUrl: boxSetOgImage,
        coverAlt: `Cover artwork for Disc ${discNum}`,
        seoTitle: `Disc ${discNum} | Emancipation Box Set`,
        seoDescription: `Explore Disc ${discNum} of From Plastic Sky to Emancipation by The Stardust Engine.`,
        summary: '',
        extendedEssay: [],
        sessionHighlights: []
      };
      const runtimeSeconds = discTracks.reduce(
        (acc, t) => acc + parseDurationSeconds(t.duration),
        0
      );
      return {
        discNum,
        route: `/emancipation-box-set/${meta.slug || `disc-${discNum}`}`,
        meta,
        tracks: discTracks,
        runtimeSeconds,
        runtimeFormatted: formatDiscRuntime(runtimeSeconds)
      };
    });

  const totalBoxSeconds = discs.reduce((sum, d) => sum + d.runtimeSeconds, 0);
  const totalBoxHumanRuntime = formatHoursMinutes(totalBoxSeconds);

  return {
    boxSet,
    minneapolis,
    ecDeluxe,
    nhDeluxe,
    sunsetNeon,
    draperBlueprints,
    withoutLeash,
    tracks,
    discs,
    totalBoxHumanRuntime,
    boxSetCoverUrl,
    boxSetOgImage
  };
}

/**
 * Renders an individual track dossier row (`<article class="boxset-track-row">`),
 * shared identically across both `/emancipation-box-set` and `/emancipation-box-set/disc-X`.
 *
 * @param {any} tr - Track object from `catalog.json`.
 * @param {number} discNum - Disc number (`1..7`).
 * @returns {string}
 */
function renderTrackRowHtml(tr, discNum) {
  const trackNumberCode = `${discNum}-${String(tr.track || 1).padStart(2, '0')}`;
  const trackStreamUrl = tr.slug
    ? `${BOX_SET_LISTENING_URL}/${encodeURIComponent(tr.slug)}`
    : `${BOX_SET_LISTENING_URL}?track=${encodeURIComponent(tr.fileName || '')}`;
  const rawStory = tr.loreNote || FALLBACK_TRACK_STORIES[tr.fileName] || '';
  const cleanStory = polishConsumerDossierCopy(rawStory);
  const searchHaystack =
    `${trackNumberCode} ${tr.title || ''} ${tr.version || ''} ${tr.legacyTier || ''} ${cleanStory}`.toLowerCase();

  return `
            <article
              class="boxset-track-row"
              id="track-${escapeHtml(tr.fileName || trackNumberCode)}"
              data-boxset-track
              data-disc="${discNum}"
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
                    aria-label="Listen to ${escapeHtml(tr.title || '')}${tr.version ? ` (${escapeHtml(tr.version)})` : ''} in RaggieSoft Engine Room"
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
}

/**
 * Builds the 100% flush-left (`left: 0`) interior sidebar shared by the master
 * `/emancipation-box-set` page (`activeDiscNum = null`) and each dedicated
 * `/emancipation-box-set/disc-X` page (`activeDiscNum = 1..7`).
 *
 * @param {Object} opts
 * @param {Array<any>} opts.discs
 * @param {number} opts.totalTrackCount
 * @param {string} opts.totalBoxHumanRuntime
 * @param {number|null} [opts.activeDiscNum=null]
 * @returns {{ sidebarHtml: string, mobileDrawerExtraHtml: string }}
 */
function buildEmancipationNavigation({
  discs,
  totalTrackCount,
  totalBoxHumanRuntime,
  activeDiscNum = null
}) {
  const activeDisc = activeDiscNum
    ? discs.find((d) => d.discNum === activeDiscNum) || null
    : null;
  const ctaStreamUrl = activeDisc
    ? `${BOX_SET_LISTENING_URL}?track=${encodeURIComponent(activeDisc.tracks[0]?.fileName || '')}`
    : BOX_SET_LISTENING_URL;
  const ctaButtonLabel = activeDisc
    ? `Play Disc ${activeDisc.discNum} in Listening Room!`
    : 'Listen Now at RaggieSoft Engine Room!';

  const overviewNavSectionHtml =
    activeDisc === null
      ? `
        <div class="rs-sidebar-group-heading">On This Master Page</div>
        <ul class="rs-sidebar-list">
          <li><a href="#overview"><i class="ph ph-compass" aria-hidden="true"></i> Why Unsealed in 2012</a></li>
          <li><a href="#disc-pages-gallery"><i class="ph ph-squares-four" aria-hidden="true"></i> 7 Individual Disc Pages</a></li>
          <li><a href="#companion-releases"><i class="ph ph-disc" aria-hidden="true"></i> All 7 Sept. 19 Releases</a></li>
          <li><a href="#six-pillars"><i class="ph ph-scales" aria-hidden="true"></i> 6 Historical Vault Pillars</a></li>
          <li><a href="#complete-track-dossier"><i class="ph ph-magnifying-glass" aria-hidden="true"></i> Search All ${totalTrackCount} Songs</a></li>
        </ul>

        <div class="rs-sidebar-group-heading">Jump on Page (Discs 1–7)</div>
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
        </ul>`
      : `
        <div class="rs-sidebar-group-heading">Box Set Hub</div>
        <ul class="rs-sidebar-list">
          <li>
            <a href="/emancipation-box-set">
              <span><i class="ph-bold ph-arrow-left" aria-hidden="true"></i> All 7 Discs Master Overview</span>
              <span class="rs-sidebar-count">${totalTrackCount}</span>
            </a>
          </li>
        </ul>`;

  const dedicatedDiscPagesListHtml = `
        <div class="rs-sidebar-group-heading">Dedicated Disc Pages (1–7)</div>
        <ul class="rs-sidebar-list">
          ${discs
            .map((d) => {
              const isCurrent = activeDiscNum === d.discNum;
              return `
          <li>
            <a href="${escapeHtml(d.route)}" class="rs-sidebar-disc-link"${isCurrent ? ' aria-current="page"' : ''}>
              <span><i class="${escapeHtml(d.meta.iconClass)}" aria-hidden="true"></i> ${escapeHtml(d.meta.shortLabel)}</span>
              <span class="rs-sidebar-count">${d.tracks.length}</span>
            </a>
          </li>`;
            })
            .join('')}
        </ul>`;

  const onThisDiscTracksHtml = activeDisc
    ? `
        <div class="rs-sidebar-group-heading">Songs on Disc ${activeDisc.discNum} (${activeDisc.tracks.length})</div>
        <ul class="rs-sidebar-list">
          ${activeDisc.tracks
            .map((tr) => {
              const code = `${activeDisc.discNum}-${String(tr.track || 1).padStart(2, '0')}`;
              return `
          <li>
            <a href="#track-${escapeHtml(tr.fileName || code)}">
              <span>${escapeHtml(code)} &bull; ${escapeHtml(tr.title || '')}${tr.version ? ` (${escapeHtml(tr.version)})` : ''}</span>
            </a>
          </li>`;
            })
            .join('')}
        </ul>`
    : '';

  const sidebarHtml = `
    <div class="rs-sidebar-inner">
      <div class="rs-sidebar-cta-box">
        <span class="rs-sidebar-kicker">
          <i class="ph-duotone ph-package" aria-hidden="true"></i> 20th-Anniversary Box Set
        </span>
        <strong class="rs-sidebar-title">From Plastic Sky to Emancipation</strong>
        <p class="rs-sidebar-meta">${discs.length} Discs &bull; ${totalTrackCount} Songs &bull; ${escapeHtml(totalBoxHumanRuntime)}</p>
        <a
          href="${escapeHtml(ctaStreamUrl)}"
          class="btn btn-primary rs-sidebar-listen-btn"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i class="ph-bold ph-headphones" aria-hidden="true"></i>
          <span>${escapeHtml(ctaButtonLabel)}</span>
        </a>
      </div>

      <nav aria-label="Box Set Dossier Sections" class="rs-sidebar-nav">
        ${overviewNavSectionHtml}
        ${dedicatedDiscPagesListHtml}
        ${onThisDiscTracksHtml}

        <div class="rs-sidebar-group-heading">Companion Story &amp; Vault</div>
        <ul class="rs-sidebar-list">
          <li>
            <a href="https://books.raggiesoft.com/stardust-engine/book-5-burnout-hiatus-our-own-frequency-neon-on-the-huckleberry-trail-2005-2016/chapter-1-cutting-the-bridges-unbundling-the-catalog-the-ironwood-collective-buying-century-city-2005-2009/part-3-twenty-years-free-unsealing-the-apex-vaults-september-19-2012" target="_blank" rel="noopener noreferrer">
              <span><i class="ph ph-book-open" aria-hidden="true"></i> Read Book 5 Vault Chapter ↗</span>
            </a>
          </li>
          <li>
            <a href="https://backstage.raggiesoft.com/music/from-plastic-sky-to-emancipation-and-2012-deluxe-editions" target="_blank" rel="noopener noreferrer">
              <span><i class="ph ph-film-slate" aria-hidden="true"></i> RaggieSoft Backstage Dossier ↗</span>
            </a>
          </li>
          <li>
            <a href="/discography">
              <span><i class="ph ph-music-notes" aria-hidden="true"></i> Full Band Discography →</span>
            </a>
          </li>
        </ul>
      </nav>
    </div>`;

  const mobileDrawerExtraHtml = `
    <li class="rs-mobile-boxset-jumps">
      <div class="rs-mobile-boxset-label">Box Set Disc Pages:</div>
      <div class="rs-mobile-boxset-pills">
        <a href="/emancipation-box-set" class="rs-mobile-disc-pill"${activeDiscNum === null ? ' aria-current="page"' : ''}>All 7</a>
        ${discs
          .map(
            (d) =>
              `<a href="${escapeHtml(d.route)}" class="rs-mobile-disc-pill"${activeDiscNum === d.discNum ? ' aria-current="page"' : ''}>D${d.discNum} (${d.tracks.length})</a>`
          )
          .join('')}
      </div>
    </li>`;

  return { sidebarHtml, mobileDrawerExtraHtml };
}

/**
 * Renders the master `/emancipation-box-set` dossier webpage—now displaying
 * each disc's 1:1 album cover art on the right end of its `.boxset-disc-header`,
 * plus a 7-disc cover-sleeve gallery and direct links into `/emancipation-box-set/disc-1..7`.
 *
 * @param {Array<any>} stardustAlbums - Stardust Engine entries from `catalog.json`.
 * @returns {string} Complete HTML5 document string.
 */
export function renderEmancipationBoxSetPage(stardustAlbums) {
  const {
    boxSet,
    minneapolis,
    ecDeluxe,
    nhDeluxe,
    sunsetNeon,
    draperBlueprints,
    withoutLeash,
    tracks,
    discs,
    totalBoxHumanRuntime,
    boxSetCoverUrl,
    boxSetOgImage
  } = buildBoxSetModel(stardustAlbums);

  const { sidebarHtml, mobileDrawerExtraHtml } = buildEmancipationNavigation({
    discs,
    totalTrackCount: tracks.length,
    totalBoxHumanRuntime,
    activeDiscNum: null
  });

  const companionCards = [
    {
      album: boxSet,
      title: 'From Plastic Sky to Emancipation',
      badge: '7-Disc Box Set • 72 Songs',
      accent: 'card-accent-gold',
      url: BOX_SET_LISTENING_URL,
      blurb:
        'The complete 1979–1992 historical portrait: all three original Apex-era releases, twelve-inch club and arena mixes, Holly\'s Draper Road and Progress Street home cassettes, uncensored band masters, and Disc 7\'s Live in Minneapolis.'
    },
    {
      album: minneapolis,
      title: 'Live in Minneapolis',
      badge: 'Standalone Live Album (Disc 7) • 7 Songs',
      accent: 'card-accent-cyan',
      url: 'https://music.raggiesoft.com/the-stardust-engine/2012-live-in-minneapolis',
      blurb:
        'Issued simultaneously as its own standalone concert album with dedicated stage artwork: Gordy\'s untouched October 17, 1989 Northern Lakes Arena soundboard recording—the band\'s most famous FM radio bootleg for twenty-three years.'
    },
    {
      album: sunsetNeon,
      title: 'Sunset Boulevard Neon',
      badge: 'Standalone Bonus Album (Disc 4) • 8 Songs',
      accent: 'card-accent-violet',
      url: 'https://music.raggiesoft.com/the-stardust-engine/2012-sunset-boulevard-neon',
      blurb:
        'Disc 4 issued as its own standalone album: 1987–1989 twelve-inch club and dance mixes, Cassidy\'s beloved B-side "Light Up the Night (Neon Dub Mix)," the confiscated "Hollow Sound" radio splice, and the six-minute "Chain Reaction" Arena Mix.'
    },
    {
      album: draperBlueprints,
      title: 'Draper & Progress Blueprints',
      badge: 'Standalone Bonus Album (Disc 5) • 17 Songs',
      accent: 'card-accent-gold',
      url: 'https://music.raggiesoft.com/the-stardust-engine/2012-draper-and-progress-blueprints',
      blurb:
        'Disc 5 issued as its own standalone album: Holly O\'Connell\'s 1979–1989 home cassette archive, featuring seven evolutionary takes of "The Stardust Engine," 1986\'s Sunset Strip "Rejected Mix," brother-and-sister "Electric Color" blueprints, and "The Promise" reels.'
    },
    {
      album: withoutLeash,
      title: 'Without the Leash',
      badge: 'Standalone Bonus Album (Disc 6) • 10 Songs',
      accent: 'card-accent-emerald',
      url: 'https://music.raggiesoft.com/the-stardust-engine/2012-without-the-leash',
      blurb:
        'Disc 6 issued as its own standalone album: every uncensored 1987–1989 rock restoration ("Another Night," Cassidy\'s fierce "Out of Time," "Same Old Song," "Shadow Dancing," "After the Show"), the Band Club Mix, paired "Empty Arenas," and 1992 demos.'
    },
    {
      album: ecDeluxe,
      title: 'Electric Color (Deluxe Edition)',
      badge: '2-Disc Deluxe Edition • 35 Songs',
      accent: 'card-accent-cyan',
      url: 'https://music.raggiesoft.com/the-stardust-engine/2012-electric-color-deluxe-edition',
      blurb:
        'Pairs the original thirteen-song 1987 debut album on Disc 1 with twenty-two bonus recordings on Disc 2—leading off with "Another Night (Restored Guitar Mix)," Cassidy\'s fierce "Out of Time," both club mixes, and all seven early takes of "The Stardust Engine."'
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

  // Render all 7 disc sections with 1:1 album cover art placed on the right end of `.boxset-disc-header`!
  const discsHtml = discs
    .map((disc) => {
      const discStreamUrl = `${BOX_SET_LISTENING_URL}?track=${encodeURIComponent(disc.tracks[0]?.fileName || '')}`;
      const standaloneHtml = disc.meta.standaloneSlug
        ? `<a href="https://music.raggiesoft.com/the-stardust-engine/${encodeURIComponent(disc.meta.standaloneSlug)}" class="btn" target="_blank" rel="noopener noreferrer">
             <i class="ph ph-arrow-square-out" aria-hidden="true"></i>
             <span>${escapeHtml(disc.meta.standaloneLabel || 'Open Standalone Release')}</span>
           </a>`
        : '';

      const tracksRowsHtml = disc.tracks
        .map((tr) => renderTrackRowHtml(tr, disc.discNum))
        .join('\n');

      return `
        <section
          id="disc-${disc.discNum}"
          class="section-block boxset-disc-section ${escapeHtml(disc.meta.accentClass)}"
          data-boxset-disc-section="${disc.discNum}"
          aria-labelledby="disc-${disc.discNum}-heading"
        >
          <div class="boxset-disc-header">
            <div class="boxset-disc-header-copy">
              <div class="badge-row" style="margin-bottom: 0.45rem;">
                <span class="badge"><i class="${escapeHtml(disc.meta.iconClass)}" aria-hidden="true"></i> Disc ${disc.discNum} of ${discs.length}</span>
                <span class="badge">${escapeHtml(disc.meta.eraBadge)}</span>
                <span class="badge">${disc.tracks.length} Songs &bull; ${escapeHtml(disc.runtimeFormatted)}</span>
              </div>
              <h3 id="disc-${disc.discNum}-heading" style="font-size: 1.45rem; margin: 0 0 0.45rem;">
                <a href="${escapeHtml(disc.route)}" style="color: inherit; text-decoration: none;">
                  ${escapeHtml(disc.meta.headline)}
                </a>
              </h3>
              <p style="margin: 0; font-size: 0.93rem; color: var(--text-secondary); max-width: 74ch;">
                ${escapeHtml(disc.meta.summary)}
              </p>
              <div class="btn-row" style="margin-top: 0.85rem;">
                <a
                  href="${escapeHtml(discStreamUrl)}"
                  class="btn btn-primary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i class="ph-bold ph-play-circle" aria-hidden="true"></i>
                  <span>Play Disc ${disc.discNum} at RaggieSoft Engine Room ↗</span>
                </a>
                <a
                  href="${escapeHtml(disc.route)}"
                  class="btn btn-gold"
                >
                  <i class="ph-bold ph-disc" aria-hidden="true"></i>
                  <span>Open Disc ${disc.discNum} Dossier Page →</span>
                </a>
                ${standaloneHtml}
              </div>
            </div>

            <div class="boxset-disc-art-col">
              <a
                href="${escapeHtml(disc.route)}"
                class="boxset-disc-art-link"
                aria-label="Open dedicated dossier page for Disc ${disc.discNum}: ${escapeHtml(disc.meta.shortTitle)}"
              >
                <img
                  src="${escapeHtml(disc.meta.coverArtUrl)}"
                  alt="${escapeHtml(disc.meta.coverAlt)}"
                  class="boxset-disc-cover"
                  width="192"
                  height="192"
                  loading="lazy"
                />
              </a>
              <a href="${escapeHtml(disc.route)}" class="boxset-disc-art-caption">
                Disc ${disc.discNum} Page →
              </a>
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
        <strong>Story-World Multimedia Dossier:</strong> <em>The Stardust Engine</em>, <em>Apex Records</em>, <em>Northern Lakes Arena</em>, and <em>Stardust Studios</em> are fictional creations within the <strong>Ocean View Archives</strong> &amp; <strong>Engine Room Records</strong> universe by Michael P. Ragsdale. Stream all ${tracks.length} real-world full-length recordings, read synchronized lyrics, and download free albums online right inside <a href="${BOX_SET_LISTENING_URL}" target="_blank" rel="noopener noreferrer"><strong>RaggieSoft Engine Room</strong></a>.
      </p>
    </div>

    <!-- HERO DOSSIER SHOWCASE -->
    <section id="overview" class="hero-card" aria-labelledby="emancipation-hero-heading">
      <div class="boxset-hero-grid">
        <div class="boxset-hero-art-col">
          <a href="${BOX_SET_LISTENING_URL}" target="_blank" rel="noopener noreferrer" aria-label="Listen to From Plastic Sky to Emancipation at RaggieSoft Engine Room">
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
            Twenty years later to the day—on <strong>Wednesday, September 19, 2012</strong>, resting quietly at home in Blacksburg seven years into their decade-long <strong>Burnout Hiatus (2005–2014)</strong> with zero pressure to tour or record new songs—Ryan, Cassidy, Holly, Evan, and Tyler unsealed every steel canister on that 1992 freight pallet alongside Holly&rsquo;s childhood cassette archive to let all seventy-two recordings tell the truth for themselves.
          </p>

          <div class="btn-row">
            <a
              href="${BOX_SET_LISTENING_URL}"
              class="btn btn-primary"
              style="font-size: 0.98rem; padding: 0.78rem 1.35rem;"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i class="ph-bold ph-headphones" aria-hidden="true"></i>
              <span>Listen Now at RaggieSoft Engine Room! (${tracks.length} Songs) ↗</span>
            </a>
            <a
              href="#disc-pages-gallery"
              class="btn btn-gold"
            >
              <i class="ph-bold ph-squares-four" aria-hidden="true"></i>
              <span>Browse All 7 Individual Disc Sleeves ↓</span>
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
      <nav class="mobile-disc-strip" aria-label="Quick jump to box set disc pages">
        ${discs
          .map(
            (d) =>
              `<a href="${escapeHtml(d.route)}" class="btn" style="padding: 0.4rem 0.75rem; font-size: 0.8rem;">Disc ${d.discNum} Page (${d.tracks.length})</a>`
          )
          .join('\n        ')}
      </nav>
    </section>

    <!-- 7 INDIVIDUAL DISC SLEEVE GALLERY & DEDICATED PAGES -->
    <section id="disc-pages-gallery" class="section-block" aria-labelledby="disc-gallery-heading">
      <div class="section-header">
        <span class="eyebrow">Seven Individual Sleeves &bull; Dedicated Era &amp; Track-by-Track Pages</span>
        <h2 id="disc-gallery-heading">Open Any Disc&rsquo;s Individual Sleeve &amp; Liner-Note Booklet</h2>
        <p style="margin: 0; color: var(--text-secondary);">
          Every disc in <em>From Plastic Sky to Emancipation</em> carries its own dedicated cover artwork and full historical dossier page—from the three original 1987–1990 releases to <em>Sunset Boulevard Neon</em>, <em>Draper &amp; Progress Blueprints</em>, <em>Without the Leash</em>, and <em>Live in Minneapolis</em>.
        </p>
      </div>

      <div class="disc-sleeve-gallery">
        ${discs
          .map(
            (d) => `
        <article class="disc-sleeve-card ${escapeHtml(d.meta.accentClass)}">
          <div>
            <a href="${escapeHtml(d.route)}" aria-label="Open Disc ${d.discNum}: ${escapeHtml(d.meta.shortTitle)}">
              <img
                src="${escapeHtml(d.meta.coverArtUrl)}"
                alt="${escapeHtml(d.meta.coverAlt)}"
                class="disc-sleeve-thumb"
                width="360"
                height="360"
                loading="lazy"
              />
            </a>
            <div class="badge-row" style="margin-top: 0.7rem; margin-bottom: 0.3rem;">
              <span class="badge">Disc ${d.discNum} of ${discs.length}</span>
              <span class="badge">${d.tracks.length} Songs &bull; ${escapeHtml(d.runtimeFormatted)}</span>
            </div>
            <h3 style="font-size: 1.05rem; margin: 0 0 0.25rem;">
              <a href="${escapeHtml(d.route)}" style="color: var(--text-primary); text-decoration: none;">
                ${escapeHtml(d.meta.shortTitle)}
              </a>
            </h3>
            <p style="margin: 0; font-size: 0.82rem; color: var(--text-secondary);">
              ${escapeHtml(d.meta.eraBadge)}
            </p>
          </div>
          <div class="btn-row" style="margin-top: 0.4rem;">
            <a href="${escapeHtml(d.route)}" class="btn btn-gold" style="width: 100%; justify-content: center; font-size: 0.82rem; padding: 0.48rem 0.75rem;">
              <span>Open Disc ${d.discNum} Dossier →</span>
            </a>
          </div>
        </article>`
          )
          .join('\n')}
      </div>
    </section>

    <!-- ALL SEVEN SEPTEMBER 19, 2012 EMANCIPATION DAY RELEASES -->
    <section id="companion-releases" class="section-block" aria-labelledby="quartet-heading">
      <div class="section-header">
        <span class="eyebrow">Seven Simultaneous Hiatus Releases &bull; Stream Each Bonus Disc Standalone in RaggieSoft Engine Room</span>
        <h2 id="quartet-heading">The Complete September 19, 2012 Emancipation Suite</h2>
        <p style="margin: 0; color: var(--text-secondary);">
          Alongside the flagship 7-disc box set, Engine Room Records issued every archival bonus volume—<em>Sunset Boulevard Neon</em>, <em>Draper &amp; Progress Blueprints</em>, <em>Without the Leash</em>, and <em>Live in Minneapolis</em>—plus both 2-Disc Deluxe Editions as standalone albums so listeners can stream or collect each disc on its own and bounce effortlessly between editions using <strong>Other Versions</strong> inside RaggieSoft Engine Room.
        </p>
      </div>

      <div class="grid-2">
        ${companionCards
          .map((c) => {
            const art = c.album?.artwork || boxSetCoverUrl;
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
              <span>Listen Now at RaggieSoft Engine Room ↗</span>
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
          Filter by disc, open any disc&rsquo;s dedicated page via its cover artwork on the right, or search any song title, take number, remix style, or story detail below—and click <strong>Listen Now</strong> on any row to stream that exact recording with synchronized lyrics in RaggieSoft Engine Room.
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
      <h2 id="emancipation-closing-cta">Experience All ${tracks.length} Recordings in RaggieSoft Engine Room</h2>
      <p class="lead" style="margin-left: auto; margin-right: auto;">
        Stream every disc continuously, follow word-by-word synchronized lyrics on full-screen Stage View, or switch seamlessly between the 1987 &amp; 1989 originals, the 2-Disc Deluxe Editions, <em>Live in Minneapolis</em>, and the complete 7-Disc Box Set.
      </p>
      <div class="btn-row" style="justify-content: center;">
        <a
          href="${BOX_SET_LISTENING_URL}"
          class="btn btn-primary"
          style="font-size: 1rem; padding: 0.8rem 1.45rem;"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i class="ph-bold ph-headphones" aria-hidden="true"></i>
          <span>Listen Now at RaggieSoft Engine Room! ↗</span>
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
      'Complete 7-disc, 72-song dossier for The Stardust Engine\'s From Plastic Sky to Emancipation box set. Stream free now in RaggieSoft Engine Room!',
    canonicalPath: '/emancipation-box-set',
    ogImage: boxSetOgImage,
    sidebarHtml,
    mobileDrawerExtraHtml,
    bodyHtml
  });
}

/**
 * Generates dedicated standalone webpages for all 7 compact discs in
 * *From Plastic Sky to Emancipation* (`/emancipation-box-set/disc-1` through
 * `/emancipation-box-set/disc-7`).
 *
 * @param {Array<any>} stardustAlbums - Stardust Engine entries from `catalog.json`.
 * @returns {Array<{ discNum: number, route: string, relFile: string, html: string }>}
 */
export function renderEmancipationDiscPages(stardustAlbums) {
  const { tracks, discs, totalBoxHumanRuntime } = buildBoxSetModel(stardustAlbums);

  return discs.map((disc, idx) => {
    const prevDisc = idx > 0 ? discs[idx - 1] : null;
    const nextDisc = idx < discs.length - 1 ? discs[idx + 1] : null;
    const discStreamUrl = `${BOX_SET_LISTENING_URL}?track=${encodeURIComponent(disc.tracks[0]?.fileName || '')}`;

    const { sidebarHtml, mobileDrawerExtraHtml } = buildEmancipationNavigation({
      discs,
      totalTrackCount: tracks.length,
      totalBoxHumanRuntime,
      activeDiscNum: disc.discNum
    });

    const standaloneBtnHtml = disc.meta.standaloneSlug
      ? `<a
          href="https://music.raggiesoft.com/the-stardust-engine/${encodeURIComponent(disc.meta.standaloneSlug)}"
          class="btn btn-gold"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i class="ph-bold ph-disc" aria-hidden="true"></i>
          <span>${escapeHtml(disc.meta.standaloneLabel || 'Open Standalone Album')} ↗</span>
        </a>`
      : '';

    const companionBookBtnHtml = disc.meta.companionBookUrl
      ? `<a
          href="${escapeHtml(disc.meta.companionBookUrl)}"
          class="btn btn-emerald"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i class="ph-bold ph-book-open" aria-hidden="true"></i>
          <span>${escapeHtml(disc.meta.companionBookLabel || 'Read Companion Novel Chapter')} ↗</span>
        </a>`
      : '';

    const essayParagraphsHtml = (disc.meta.extendedEssay || [disc.meta.summary])
      .map(
        (para, pIdx) =>
          `<p class="${pIdx === 0 ? 'lead' : ''}" style="${
            pIdx === 0
              ? 'margin-bottom: 0.9rem;'
              : 'font-size: 0.95rem; color: var(--text-secondary); margin: 0 0 0.9rem; max-width: 76ch;'
          }">${escapeHtml(para)}</p>`
      )
      .join('\n          ');

    const highlightsHtml = Array.isArray(disc.meta.sessionHighlights) && disc.meta.sessionHighlights.length > 0
      ? `
    <section class="section-block" aria-labelledby="disc-${disc.discNum}-highlights-heading">
      <div class="section-header">
        <span class="eyebrow">Behind Disc ${disc.discNum} &bull; Archival Liner-Note Highlights</span>
        <h2 id="disc-${disc.discNum}-highlights-heading">Three Defining Moments on ${escapeHtml(disc.meta.shortTitle)}</h2>
      </div>
      <div class="grid-3">
        ${disc.meta.sessionHighlights
          .map(
            (h) => `
        <article class="card ${escapeHtml(disc.meta.accentClass)}">
          <div>
            <div class="badge-row"><span class="badge">${escapeHtml(h.badge)}</span></div>
            <h3 style="font-size: 1.12rem;">${escapeHtml(h.title)}</h3>
            <p style="font-size: 0.9rem; color: var(--text-secondary); margin: 0;">
              ${escapeHtml(h.body)}
            </p>
          </div>
        </article>`
          )
          .join('\n')}
      </div>
    </section>`
      : '';

    const tracksRowsHtml = disc.tracks
      .map((tr) => renderTrackRowHtml(tr, disc.discNum))
      .join('\n');

    const pagerHtml = `
    <nav class="disc-pager-grid" aria-label="Navigate between box set discs">
      ${
        prevDisc
          ? `<a href="${escapeHtml(prevDisc.route)}" class="disc-pager-card">
              <img
                src="${escapeHtml(prevDisc.meta.coverArtUrl)}"
                alt="${escapeHtml(prevDisc.meta.coverAlt)}"
                class="disc-pager-thumb"
                width="60"
                height="60"
                loading="lazy"
              />
              <div>
                <span style="display:block;font-size:0.74rem;font-weight:800;color:var(--accent-gold);text-transform:uppercase;">← Previous Disc (${prevDisc.discNum} of ${discs.length})</span>
                <strong style="font-size:0.96rem;">${escapeHtml(prevDisc.meta.shortTitle)}</strong>
              </div>
            </a>`
          : ''
      }
      <a href="/emancipation-box-set" class="disc-pager-card">
        <img
          src="https://assets.raggiesoft.com/engine-room-records/artists/the-stardust-engine/2012-from-plastic-sky-to-emancipation/album-art.jpg"
          alt="From Plastic Sky to Emancipation 7-disc box set cover"
          class="disc-pager-thumb"
          width="60"
          height="60"
          loading="lazy"
        />
        <div>
          <span style="display:block;font-size:0.74rem;font-weight:800;color:var(--accent-cyan);text-transform:uppercase;">Master 7-Disc Overview</span>
          <strong style="font-size:0.96rem;">All ${discs.length} Discs &amp; ${tracks.length} Songs</strong>
        </div>
      </a>
      ${
        nextDisc
          ? `<a href="${escapeHtml(nextDisc.route)}" class="disc-pager-card">
              <img
                src="${escapeHtml(nextDisc.meta.coverArtUrl)}"
                alt="${escapeHtml(nextDisc.meta.coverAlt)}"
                class="disc-pager-thumb"
                width="60"
                height="60"
                loading="lazy"
              />
              <div>
                <span style="display:block;font-size:0.74rem;font-weight:800;color:var(--accent-gold);text-transform:uppercase;">Next Disc (${nextDisc.discNum} of ${discs.length}) →</span>
                <strong style="font-size:0.96rem;">${escapeHtml(nextDisc.meta.shortTitle)}</strong>
              </div>
            </a>`
          : ''
      }
    </nav>`;

    const bodyHtml = `
    <!-- UPFRONT FICTIONAL STORY-WORLD FRAMING NOTICE (CMS §12E) -->
    <div class="callout-box card-accent-cyan" role="note" aria-label="Story-World Audio Archive Notice" style="margin-top: 0; margin-bottom: 1.25rem; padding: 0.9rem 1.2rem;">
      <p style="margin: 0; font-size: 0.87rem; color: var(--text-secondary);">
        <i class="ph-duotone ph-planet" aria-hidden="true"></i>
        <strong>Story-World Multimedia Dossier:</strong> <em>The Stardust Engine</em>, <em>Apex Records</em>, <em>Northern Lakes Arena</em>, and <em>Stardust Studios</em> are fictional creations within the <strong>Ocean View Archives</strong> &amp; <strong>Engine Room Records</strong> universe by Michael P. Ragsdale. Stream all ${disc.tracks.length} recordings on Disc ${disc.discNum} right inside <a href="${escapeHtml(discStreamUrl)}" target="_blank" rel="noopener noreferrer"><strong>RaggieSoft Engine Room</strong></a>.
      </p>
    </div>

    <nav class="disc-breadcrumb" aria-label="Breadcrumb">
      <a href="/emancipation-box-set"><i class="ph-bold ph-package" aria-hidden="true"></i> From Plastic Sky to Emancipation (7-Disc Box Set)</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page">Disc ${disc.discNum} of ${discs.length}: ${escapeHtml(disc.meta.shortTitle)}</span>
    </nav>

    <!-- DEDICATED DISC HERO SHOWCASE -->
    <section class="hero-card" aria-labelledby="disc-page-hero-heading">
      <div class="boxset-hero-grid">
        <div class="boxset-hero-art-col">
          <a href="${escapeHtml(discStreamUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Play Disc ${disc.discNum}: ${escapeHtml(disc.meta.shortTitle)} in RaggieSoft Engine Room">
            <img
              src="${escapeHtml(disc.meta.coverArtUrl)}"
              alt="${escapeHtml(disc.meta.coverAlt)}"
              class="boxset-hero-cover"
              width="340"
              height="340"
            />
          </a>
        </div>

        <div>
          <span class="eyebrow">From Plastic Sky to Emancipation &bull; Disc ${disc.discNum} of ${discs.length}</span>
          <h1 id="disc-page-hero-heading">${escapeHtml(disc.meta.headline)}</h1>

          <div class="badge-row">
            <span class="badge"><i class="${escapeHtml(disc.meta.iconClass)}" aria-hidden="true"></i> ${escapeHtml(disc.meta.eraBadge)}</span>
            <span class="badge"><i class="ph-duotone ph-music-notes" aria-hidden="true"></i> ${disc.tracks.length} Complete Songs</span>
            <span class="badge"><i class="ph-duotone ph-clock" aria-hidden="true"></i> Runtime ${escapeHtml(disc.runtimeFormatted)}</span>
          </div>

          ${essayParagraphsHtml}

          <div class="btn-row">
            <a
              href="${escapeHtml(discStreamUrl)}"
              class="btn btn-primary"
              style="font-size: 0.96rem; padding: 0.75rem 1.3rem;"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i class="ph-bold ph-headphones" aria-hidden="true"></i>
              <span>Play Disc ${disc.discNum} at RaggieSoft Engine Room! (${disc.tracks.length} Songs) ↗</span>
            </a>
            ${standaloneBtnHtml}
            ${companionBookBtnHtml}
            <a href="/emancipation-box-set" class="btn">
              <i class="ph-bold ph-arrow-left" aria-hidden="true"></i>
              <span>All 7 Discs Master Overview</span>
            </a>
          </div>
        </div>
      </div>

      <!-- Mobile / Tablet Quick-Jump Disc Bar -->
      <nav class="mobile-disc-strip" aria-label="Switch between box set disc pages">
        <a href="/emancipation-box-set" class="btn" style="padding: 0.4rem 0.75rem; font-size: 0.8rem;">All 7 Discs</a>
        ${discs
          .map(
            (d) =>
              `<a href="${escapeHtml(d.route)}" class="btn ${d.discNum === disc.discNum ? 'btn-primary' : ''}" style="padding: 0.4rem 0.75rem; font-size: 0.8rem;"${d.discNum === disc.discNum ? ' aria-current="page"' : ''}>Disc ${d.discNum} (${d.tracks.length})</a>`
          )
          .join('\n        ')}
      </nav>
    </section>

    ${highlightsHtml}

    <!-- COMPLETE TRACK-BY-TRACK DOSSIER FOR THIS DISC -->
    <section class="section-block" aria-labelledby="disc-${disc.discNum}-tracklist-heading">
      <div class="section-header">
        <span class="eyebrow">Disc ${disc.discNum} Track-by-Track Liner Notes &bull; ${disc.tracks.length} Songs (${escapeHtml(disc.runtimeFormatted)})</span>
        <h2 id="disc-${disc.discNum}-tracklist-heading">Complete Song Dossier: ${escapeHtml(disc.meta.shortTitle)}</h2>
        <p style="margin: 0; color: var(--text-secondary);">
          Click <strong>Listen Now</strong> on any song below to stream that exact recording with synchronized word-by-word lyrics in RaggieSoft Engine Room.
        </p>
      </div>

      <div class="boxset-filter-bar" role="region" aria-label="Filter songs on Disc ${disc.discNum}">
        <div class="boxset-search-row">
          <label for="boxset-track-search" class="boxset-search-label">
            <i class="ph-bold ph-magnifying-glass" aria-hidden="true"></i>
            <span>Filter Disc ${disc.discNum} songs or stories:</span>
          </label>
          <input
            type="search"
            id="boxset-track-search"
            class="boxset-search-input"
            placeholder="Search titles, versions, or liner-note stories on Disc ${disc.discNum}..."
            autocomplete="off"
          />
          <span id="boxset-filter-status" class="boxset-filter-status" aria-live="polite">
            Showing all ${disc.tracks.length} songs on Disc ${disc.discNum}
          </span>
        </div>
      </div>

      <div
        class="boxset-disc-section ${escapeHtml(disc.meta.accentClass)}"
        data-boxset-disc-section="${disc.discNum}"
      >
        <div class="boxset-track-list">
          ${tracksRowsHtml}
        </div>
      </div>

      ${pagerHtml}
    </section>`;

    const relFile = `emancipation-box-set/${disc.meta.slug || `disc-${disc.discNum}`}/index.html`;
    const html = renderCosmicShell({
      title: disc.meta.seoTitle,
      description: disc.meta.seoDescription,
      canonicalPath: disc.route,
      ogImage: disc.meta.ogImageUrl,
      sidebarHtml,
      mobileDrawerExtraHtml,
      bodyHtml
    });

    return {
      discNum: disc.discNum,
      route: disc.route,
      relFile,
      html
    };
  });
}
