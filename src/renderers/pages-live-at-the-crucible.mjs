/**
 * @license MIT
 * ============================================================================
 * src/renderers/pages-live-at-the-crucible.mjs — The Stardust Engine
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW (100-LEVEL JAVASCRIPT & STATIC HTML GUIDE):
 * What is this file?
 *   This ES Module compiles the complete public showcase website on
 *   `stardust.raggiesoft.com` for The Stardust Engine's career-spanning
 *   6-disc, 12-act, 69-song live concert recording, *Live at the Crucible*
 *   ("An Evening with The Stardust Engine", recorded Saturday, May 21, 2016
 *   inside Commonwealth Polytechnic Institute's 65,000-seat stadium in
 *   Blacksburg, Virginia):
 *
 *   1. `renderLiveAtTheCruciblePage(stardustAlbums)` (`/live-at-the-crucible`):
 *      Master 6-disc live concert overview featuring a 100% flush-left
 *      interior sidebar (`left: 0`), the May 21, 2016 evening clock (`12:00 PM`
 *      Tailgate, `3:00 PM` Gates, `4:30–6:51 PM` Discs 1–2, `6:51–8:00 PM`
 *      Sunset Dinner Intermission #1, `8:00–9:10 PM` Disc 3 Moon 1,
 *      `9:10–9:35 PM` Planetarium Intermission #2, `9:35–10:36 PM` Disc 4
 *      Moon 2, `10:36–11:00 PM` Living-Room Stage Conversion Intermission #3,
 *      `11:00 PM–12:43 AM` Discs 5–6), an uncropped 6-disc sleeve gallery,
 *      6 defining concert highlights, and all 69 songs grouped across Discs 1–6!
 *   2. `renderLiveAtTheCrucibleDiscPages(stardustAlbums)`
 *      (`/live-at-the-crucible/disc-1-...` through `disc-6-...`):
 *      Generates a dedicated SEO-slugged webpage for each of the 6 live
 *      compact discs (every CD strictly <= 74:00), complete with its own 1:1
 *      album cover hero, multi-paragraph concert essay, 3 disc-specific stage
 *      highlights, per-song jump links in the flush-left sidebar, live keyword
 *      search, and Previous / Next disc navigation.
 *
 * Where does its data come from at build time?
 *   `scripts/build.mjs` reads `raggiesoft-assets/engine-room-records/catalog.json`
 *   and passes `stardustAlbums` into both functions so every song title, disc
 *   grouping, runtime (`MM:SS`), playable audio status (`tr.isPlayable`), and
 *   Listening Room URL stays 100% synchronized with the audio catalog.
 * ============================================================================
 */

import { escapeHtml, renderCosmicShell } from './shell.mjs';

// Base Listening Room URL for the complete 5-disc Live at the Crucible concert album.
const CRUCIBLE_LISTENING_URL =
  'https://music.raggiesoft.com/the-stardust-engine/2016-live-at-the-crucible';

// Default 1:1 album cover and 1200x630 Open Graph preview image for Live at the Crucible
// (used until individual custom disc covers and disc OG cards are swapped into each disc slot).
const DEFAULT_CRUCIBLE_COVER_URL =
  'https://assets.raggiesoft.com/engine-room-records/artists/the-stardust-engine/2016-live-at-the-crucible/album-art.jpg';
const DEFAULT_CRUCIBLE_OG_URL =
  'https://assets.raggiesoft.com/engine-room-records/artists/the-stardust-engine/2016-live-at-the-crucible/social-preview.jpg';

/**
 * Rich, consumer-friendly metadata, SEO slugs, cover art paths, multi-paragraph
 * concert essays, and 3 stage-highlight cards for each of the 5 live discs.
 */
const CRUCIBLE_DISC_METADATA = {
  1: {
    slug: 'disc-1-alma-mater-without-the-leash',
    shortTitle: 'Disc 1: Alma Mater & Without the Leash',
    shortLabel: 'Disc 1: Alma Mater & Unleashed',
    eraBadge: '4:30–5:40 PM • Acts I & II (Set 1)',
    accentClass: 'card-accent-gold',
    iconClass: 'ph-duotone ph-lightning',
    headline:
      'Disc 1 — Live at the Crucible: The Anvil Strike (Acts I & II)',
    coverArtUrl:
      'https://assets.raggiesoft.com/engine-room-records/artists/the-stardust-engine/2016-live-at-the-crucible-the-anvil-strike/album-art.jpg',
    ogImageUrl:
      'https://assets.raggiesoft.com/stardust-engine/images/live-at-the-crucible/disc-1-alma-mater-without-the-leash-og.jpg',
    coverAlt:
      'Cover artwork for Live at the Crucible: The Anvil Strike (Disc 1) by The Stardust Engine — showing afternoon Blue Ridge sunlight, twin maroon-and-orange stage pyrotechnics, and 300 CPI Marching Forgers behind the band',
    seoTitle: 'Disc 1: The Anvil Strike | Live at the Crucible',
    seoDescription:
      'Explore Disc 1 of Live at the Crucible (The Anvil Strike, 16 tracks): 5-song 300-piece Marching Forgers blitz (52–0 & Saturday Night Lights) & Without the Leash!',
    summary:
      'Kicks off at 4:30 PM in warm Blacksburg sunlight as all 300 uniformed members of the CPI Marching Forgers join Ryan, Cassidy, Evan, and Tyler across a five-song collegiate stadium opening blitz—"Ignition: The Forger\'s Call," "CPI Tech Triumph," 300 brass horns answering Cassidy\'s chorus call on "The Stardust Engine," the blazing "CPI 52 — VDU 0" scoreboard reckoning of "Fifty-Two to Nothing," and the four-fingers-high live concert debut of "Saturday Night Lights: The Crucible"—before unleashing "Main Engine Start," the uncensored Without the Leash rock restorations ("Same Old Song," Cassidy\'s fierce "Out of Time" straight into "Not Your Doll," "Another Night," "Shadow Dancing"), and a three-song salute to younger sister Holly O\'Connell ("The Contract," "Fifth Gear," and "The Iceberg: Submerged").',
    standaloneSlug: '2016-live-at-the-crucible-the-anvil-strike',
    standaloneLabel: 'Open Standalone "The Anvil Strike" Live Album',
    companionBookUrl:
      'https://books.raggiesoft.com/stardust-engine/book-6-reignition-live-at-the-crucible-2015-2016/chapter-1-live-at-the-crucible-may-21-2016/part-2-act-i-the-anvil-strike-the-marching-forgers',
    companionBookLabel: 'Read Book 6, Parts 2–3: The Anvil Strike, 52–0, Saturday Night Lights & Without the Leash',
    extendedEssay: [
      'Promptly at 4:30 PM on Saturday, May 21, 2016—after an afternoon of $5.00 hickory-smoked pulled pork plates in the Forger Nation Tailgate Plaza and zero-fare Blue Ridge Transit Crucible Shuttles rolling nonstop from every commuter lot in Montgomery County—the field-level tunnel gates of The Crucible swung wide. Marching onto the tiered End-Stage in locked six-to-five formation came all three hundred uniformed brass and percussion players of the Commonwealth Polytechnic Institute Marching Forgers.',
      'Across a five-song Act I stadium blitz ("Ignition: The Forger\'s Call," "CPI Tech Triumph," "The Stardust Engine," "Fifty-Two to Nothing: The Norfolk Reckoning," and "Saturday Night Lights: The Crucible"), thirty years of hometown loyalty come full circle. Three hundred un-mutable collegiate brass horns blast Cassidy O\'Connell\'s 1985 chorus melody back to her in thunderous unison on "The Stardust Engine," shatter the North End Zone scoreboard into blazing gold "CPI 52 — VDU 0" numerals on "Fifty-Two to Nothing," and turn the live concert debut of 2004\'s "Saturday Night Lights: The Crucible" into a sixty-five-thousand-person jump-around with four fingers held high in the mountain sky.',
      'As a twenty-piece Marching Forgers brass and drumline honor guard holds the upper riser beside the five-piece Orbital Crew touring section (ensuring zero pre-recorded backing tracks ever touch a Stardust Engine stage), Act II ignites with "Main Engine Start" and brings the 2012 Without the Leash studio restorations roaring to life on home turf: Ryan\'s wide-open guitar stacks answering "Same Old Song," Cassidy throwing on her black leather jacket early for a fiery garage-punk "Out of Time" straight into "Not Your Doll" and belting "FOR GOODNESS SAKE!" three times on "Another Night," 1986\'s "Radio Silence," "Shadow Dancing," and "Break the Walls," culminating in a three-song tribute to manager and younger sister Holly O\'Connell ("The Contract" → "Fifth Gear: The Architect\'s Shield" → "The Iceberg: Submerged").'
    ],
    sessionHighlights: [
      {
        badge: 'Tracks 1-01 to 1-05 • 300 CPI Marching Forgers',
        title: 'Five-Song Stadium Blitz: "52–0" Into "Saturday Night Lights"',
        body: 'Uniting every CPI stadium anthem on one stage with all 300 Marching Forgers—from "Ignition" and 300 horns on "The Stardust Engine" to "Fifty-Two to Nothing" and the 300-horn concert debut of "Saturday Night Lights: The Crucible"!'
      },
      {
        badge: 'Tracks 1-07 to 1-13 • Without the Leash Unleashed Live',
        title: 'Every Muted 1987–1989 Guitar & Fierce Female Rock Vocal Reclaimed',
        body: 'Four years after unsealing Without the Leash, the family plays the uncensored rock arrangements at stadium scale—pairing Cassidy\'s fearless 1987 garage-punk vocal on "Out of Time" directly with her roof-shattering hard-rock belt on "Not Your Doll."'
      },
      {
        badge: 'Tracks 1-14 to 1-16 • The Holly O\'Connell Trilogy',
        title: 'Saluting the Sister Guarding Stage Left Since Age Sixteen',
        body: 'Pointing straight over at forty-seven-year-old Holly blushing behind her Stage-Left desk, Cassidy leads 65,000 alumni through "The Contract," "Fifth Gear," and "The Iceberg: Submerged"—closing on Evan and Tyler\'s newly discovered one-instrument rhythmic unison!'
      }
    ]
  },
  2: {
    slug: 'disc-2-john-and-erin-empty-arenas',
    shortTitle: 'Disc 2: John & Erin & Empty Arenas',
    shortLabel: 'Disc 2: John & Erin & Twins',
    eraBadge: '5:45–6:47 PM • Acts III & IV (Golden Hour)',
    accentClass: 'card-accent-cyan',
    iconClass: 'ph-duotone ph-users-four',
    headline:
      'Disc 2 — Live at the Crucible: Commonwealth Mall (Acts III & IV)',
    coverArtUrl:
      'https://assets.raggiesoft.com/engine-room-records/artists/the-stardust-engine/2016-live-at-the-crucible-commonwealth-mall/album-art.jpg',
    ogImageUrl:
      'https://assets.raggiesoft.com/stardust-engine/images/live-at-the-crucible/disc-2-john-and-erin-empty-arenas-og.jpg',
    coverAlt:
      'Cover artwork for Live at the Crucible: Commonwealth Mall (Disc 2) by The Stardust Engine — showing a blazing crimson-amber Appalachian sunset over the packed 65,000-seat Gothic stadium bowl',
    seoTitle: 'Disc 2: Commonwealth Mall | Live at the Crucible',
    seoDescription:
      'Explore Disc 2 of Live at the Crucible (Commonwealth Mall, 13 tracks): Chain Reaction\'s 2-min Arena Vamp, all 5 John & Erin songs, Twin Frequency & Empty Arenas!',
    summary:
      'Ignites with the massive two-minute stadium drum-and-sequencer vamp of "Chain Reaction" before presenting the first-ever complete, chronological five-song live performance of Before the Distance: The Story of John & Erin two blocks from Kincaid Hall and Keystone Bridge. Charges through "Hard Reset," "Static," Evan and Tyler\'s one-instrument bass-and-drum rhythmic-unison clinic on "Twin Frequency," "No Strings on the Master," "Midnight Drivers," "Steel and Synthetics," and golden-hour closer "Empty Arenas"—where 65,000 Forgers hijack the chorus to vow they have the family\'s back forever.',
    standaloneSlug: '2016-live-at-the-crucible-commonwealth-mall',
    standaloneLabel: 'Open Standalone "Commonwealth Mall" Live Album',
    companionBookUrl:
      'https://books.raggiesoft.com/stardust-engine/book-6-reignition-live-at-the-crucible-2015-2016/chapter-1-live-at-the-crucible-may-21-2016/part-3-act-ii-the-orbital-crew-not-your-doll-the-story-of-john-erin',
    companionBookLabel: 'Read Book 6, Part 3: Not Your Doll, John & Erin & Sunset Intermission',
    extendedEssay: [
      'Disc 2 captures the golden-hour second set as warm Appalachian light slants low across the West Stands toward sunset. Using the band\'s beloved six-minute Extended Arena Mix blueprint from Sunset Boulevard Neon, "Chain Reaction" opens Act III with a massive two-minute building drum, bass, and sequencer vamp that has all sixty-five thousand fans clapping in unbroken unison before the first guitar chord even drops.',
      'Then comes a historic milestone thirty years in the making. Standing literally two blocks south of Kincaid Hall, Keystone Bridge, Commonwealth Mall, and Progress Street NE—and backed on the 120-foot curved screen by newly filmed dramatic scenes starring two young college-age actors who could pass for a nineteen-eighty-six Ryan and Cassidy—The Stardust Engine performs all five chapters of Before the Distance: The Story of John & Erin in chronological order for the first time ever ("Seconds Into Forever" → "Thunder in the Rain" → "Before the Distance" → and the live concert premieres of "Sanctuary in the Storm" and "Not Her").',
      'Act IV turns the stadium floor into an iron foundry: "Hard Reset" and "Static" give way to identical twins Evan and Tyler Wright\'s five-minute hometown clinic on "Twin Frequency: The Rhythm Section"—where Ryan and Cassidy mute their guitar and keyboards completely so four-string bass and acoustic drums fuse into one single thunderous percussive instrument—followed by "No Strings on the Master," "Midnight Drivers," "Steel and Synthetics," and golden-hour closer "Empty Arenas." Written in fear in late 1990 when Ryan and Cassidy worried the arenas were dark forever, "Empty Arenas" becomes a joyous sixty-five-thousand-voice promise from Forger Nation right before Sunset Dinner Intermission #1.'
    ],
    sessionHighlights: [
      {
        badge: 'Tracks 2-02 to 2-06 • Historic 5-Song Live Premiere',
        title: 'The Complete Story of John & Erin Two Blocks From Kincaid Hall',
        body: 'Because "Sanctuary in the Storm" and "Not Her" sat vaulted until 2007\'s Lost Sounds, May 21, 2016 marks the very first time all five chapters of fraternal twins John and Erin were ever played live in order—centered on Cassidy\'s rafters-shaking "Before the Distance."'
      },
      {
        badge: 'Track 2-09 • Evan & Tyler Wright\'s Twin Signature',
        title: 'When Four-String Bass & Acoustic Drums Become One Instrument',
        body: 'Expanding the tight sixteenth-note kick-and-bass rhythmic unison and stop-time ensemble punches they discovered at the end of "The Iceberg: Submerged," twins Evan and Tyler take center spotlight unaccompanied halfway through "Twin Frequency."'
      },
      {
        badge: 'Track 2-13 • Golden-Hour Pre-Intermission Finale',
        title: '65,000 Forgers Turning "Empty Arenas" Into an Unbreakable Vow',
        body: 'No longer afraid of dark venues after 1990, Ryan and Cassidy step back in awe as sixty-five thousand fans take over the chorus of "Empty Arenas" to promise they have the family\'s back forever—priming the crowd for their takeover of "Huckleberry Trail" on Disc 6!'
      }
    ]
  },
  3: {
    slug: 'disc-3-sanctuary-moon-1-planetarium',
    shortTitle: 'Disc 3: Sanctuary (Moon 1 Planetarium)',
    shortLabel: 'Disc 3: Sanctuary (Moon 1)',
    eraBadge: '8:00–9:10 PM • Acts V & VI (Moon 1)',
    accentClass: 'card-accent-cyan',
    iconClass: 'ph-duotone ph-planet',
    headline:
      'Disc 3 — Live at the Crucible: Sanctuary (Moon 1 Planetarium Suite)',
    coverArtUrl:
      'https://assets.raggiesoft.com/engine-room-records/artists/the-stardust-engine/2016-live-at-the-crucible-sanctuary-moon-1/album-art.jpg',
    ogImageUrl:
      'https://assets.raggiesoft.com/stardust-engine/images/live-at-the-crucible/disc-3-sanctuary-moon-1-planetarium-og.jpg',
    coverAlt:
      'Cover artwork for Live at the Crucible: Sanctuary (Disc 3) by The Stardust Engine — showing a luminous sapphire Moon 1 and shimmering Goldilocks orbital ring above 65,000 glowing stadium wristbands',
    seoTitle: 'Disc 3: Sanctuary (Moon 1) | Live at the Crucible',
    seoDescription:
      'Explore Disc 3 of Live at the Crucible (Sanctuary, 11 tracks): Escape Velocity, Silent Ocean, Goldilocks Zone & 120-voice CPI Theatre Company Choir!',
    summary:
      'Launching at 8:00 PM across Blacksburg\'s 8:28 PM sunset into pitch-black mountain starlight right after the Sunset Dinner Intermission, all four stadium floodlight towers stay dark while 65,000 sapphire and emerald-gold wristbands turn The Crucible into an open-air planetarium for Cassidy\'s complete 11-song, 69:46 Moon 1 Zero-G journey: "Escape Velocity (Ad Astra)," the continuous 17:31 Planetarium Rotunda trio ("Apoapsis" → "Second Apoapsis" → "The Spectrum"), "Plastic Sky," "Moon 1: Tidal Lock," the Planetarium Narrator\'s opening welcome on "Periapsis (Closest Approach)," the Sea of Tranquility ballad "Silent Ocean (Mare Tranquillitatis)," "The Penumbra," "Goldilocks Zone," and the 120-voice CPI Theatre Company & University Choir finale on "Sanctuary: Zero G."',
    standaloneSlug: '2016-live-at-the-crucible-sanctuary-moon-1',
    standaloneLabel: 'Open Standalone "Sanctuary" Live Album',
    companionBookUrl:
      'https://books.raggiesoft.com/stardust-engine/book-6-reignition-live-at-the-crucible-2015-2016/chapter-1-live-at-the-crucible-may-21-2016/part-4-acts-iii-iv-ad-astra-cosmic-tidal-lock-mile-marker-98',
    companionBookLabel: 'Read Book 6, Part 4: Escape Velocity (Ad Astra) & Twin Moons',
    extendedEssay: [
      'Timed precisely to Blacksburg\'s 8:28 PM May 21 sunset right after the relaxed Sunset Dinner Intermission, Disc 3 begins at 8:00 PM with Ryan and Cassidy completely refreshed. As twilight deepens into pitch-black Appalachian starlight and all four stadium floodlight towers stay off, forty-nine-year-old Cassidy steps to the center stage edge for the 13:03 live premiere of "Escape Velocity (Ad Astra)"—culminating in sixty-five thousand voices roaring "HELD BY THE SUN!" before gliding without a seam across the 17:31 Planetarium Rotunda Suite ("Apoapsis" → "Second Apoapsis" → "The Spectrum [True Color]"), "Plastic Sky," and "Moon 1: Tidal Lock."',
      'Now under full mountain stars, the Engine Room Records Planetarium Narrator welcomes sixty-five thousand fans to the Sanctuary exhibition at the top of "Periapsis (Closest Approach)" before Cassidy slows the stadium heartbeat down to a whisper for "Silent Ocean (Mare Tranquillitatis)"—sharing how gazing up at the Sea of Tranquility from Progress Street inspired the entire Planetarium.',
      'After the Planetarium Narrator\'s eclipse warning plunges every wristband dark across "The Penumbra," sixty-five thousand emerald-and-gold lights burst back to life on "Goldilocks Zone"—leading into the monumental Moon 1 finale "Sanctuary: Zero G," where the 120-member CPI Department of Theatre Arts Company & University Choir fills the eight-tier stage risers to sing "Welcome to the Sanctuary, welcome to the clear!" before the narrator announces the 25-minute Planetarium Intermission.'
    ],
    sessionHighlights: [
      {
        badge: 'Tracks 3-01 to 3-04 • 13:03 Debut & 17:31 Gapless Suite',
        title: '"Escape Velocity (Ad Astra)" Into the Continuous Rotunda Trio',
        body: 'After 65,000 voices roar "HELD BY THE SUN!" on "Escape Velocity (Ad Astra)," tracks 3-02, 3-03, and 3-04 flow without a seam across 17 minutes and 31 seconds of continuous space-rock as twilight turns to night.'
      },
      {
        badge: 'Tracks 3-07 to 3-10 • Sea of Tranquility & Goldilocks Sunrise',
        title: 'Planetarium Narrator Welcome, "Silent Ocean" & "Goldilocks Zone"',
        body: 'Following the Planetarium Narrator\'s opening greeting on "Periapsis," Cassidy performs the Sea of Tranquility vacuum ballad "Silent Ocean" and breaks out of the shadow of "The Penumbra" into "Goldilocks Zone."'
      },
      {
        badge: 'Track 3-11 • 120-Voice CPI Theatre Company & Choir Finale',
        title: 'Massive Theatrical Harmony on "Sanctuary: Zero G" Into Intermission #2',
        body: 'Joined on the risers by 120 CPI theatre and choir vocalists alongside Ryan\'s intercepted radio transmission, "Sanctuary: Zero G" closes with the Planetarium Narrator announcing the 25-minute Planetarium Intermission.'
      }
    ]
  },
  4: {
    slug: 'disc-4-mile-marker-98-moon-2-planetarium',
    shortTitle: 'Disc 4: Mile Marker 98 (Moon 2 Planetarium)',
    shortLabel: 'Disc 4: Mile Marker 98',
    eraBadge: '9:35–10:36 PM • Acts VII & VIII (Moon 2)',
    accentClass: 'card-accent-violet',
    iconClass: 'ph-duotone ph-meteor',
    headline:
      'Disc 4 — Live at the Crucible: Mile Marker 98 (Moon 2 Planetarium Suite)',
    coverArtUrl:
      'https://assets.raggiesoft.com/engine-room-records/artists/the-stardust-engine/2016-live-at-the-crucible-mile-marker-98-moon-2/album-art.jpg',
    ogImageUrl:
      'https://assets.raggiesoft.com/stardust-engine/images/live-at-the-crucible/disc-4-mile-marker-98-moon-2-planetarium-og.jpg',
    coverAlt:
      'Cover artwork for Live at the Crucible: Mile Marker 98 (Disc 4) by The Stardust Engine — showing a fracturing molten-crimson Moon 2 crossing the Roche Limit above 65,000 crimson and amber stadium wristbands',
    seoTitle: 'Disc 4: Mile Marker 98 (Moon 2) | Live at the Crucible',
    seoDescription:
      'Explore Disc 4 of Live at the Crucible (Mile Marker 98, 10 tracks): Roche Limit, Fragmentation, Star City: Orbital Ward, Artificial Gravity & Touchdown!',
    summary:
      'Returning at 9:35 PM from the 25-minute Planetarium Intermission (making the narrator\'s "Welcome back to the Engine Room Records Planetarium" 100% literal!), Ryan and Cassidy steer the complete 10-song, 61:01 Moon 2 Heavy-Friction orbit across "Moon 2: Roche Limit," Tyler\'s snare crack cutting off the narrator on "Fragmentation: Debris Field," "Impact (Mile Marker 98)," "Mayday: The Intercept," catalog milestone #100 "Star City: Orbital Ward," "The Anchor\'s Hold," "The Penumbra: Transit," "Artificial Gravity," "Atmosphere," and "Twin Moons: Touchdown."',
    standaloneSlug: '2016-live-at-the-crucible-mile-marker-98-moon-2',
    standaloneLabel: 'Open Standalone "Mile Marker 98" Live Album',
    companionBookUrl:
      'https://books.raggiesoft.com/stardust-engine/book-6-reignition-live-at-the-crucible-2015-2016/chapter-1-live-at-the-crucible-may-21-2016/part-4-acts-iii-iv-ad-astra-cosmic-tidal-lock-mile-marker-98',
    companionBookLabel: 'Read Book 6, Part 4: Roche Limit, Star City & Touchdown',
    extendedEssay: [
      'Returning refreshed at 9:35 PM after the 25-minute Planetarium Intermission, fifty-two-year-old Ryan O\'Connell opens Disc 4 with thirteen and a half seconds of unaccompanied screaming electric guitar on "Moon 2: Roche Limit" (with Cassidy jumping in on both pre-choruses!) before the Planetarium Narrator\'s calm structural-failure report on "Fragmentation: Debris Field" is blown wide open by Tyler Wright\'s snare crack straight into "Impact (Mile Marker 98)" and "Mayday: The Intercept."',
      'At the heart of Disc 4 stands Track 4-05 ("Star City: Orbital Ward," 7:21—celebrated in the Engine Room Records master ledger as official 2026 recording #100), where Cassidy and all sixty-five thousand Forgers refuse to let Ryan sing his hospital survival routine alone, followed by Ryan\'s quiet spoken tribute to Cassidy sleeping in the corner of his hospital ward on the heavy 1980s power ballad "The Anchor\'s Hold."',
      'Mirroring Disc 3\'s celestial arc from the co-pilot seat, brother and sister trade blistering distorted guitar and icy analog synthesizer solos through "The Penumbra: Transit," Ryan rests an acoustic six-string across the lap of his wheelchair to tell the story of 1991 on "Artificial Gravity" (his direct counterpart to Cassidy\'s "Goldilocks Zone"), and the finalized Starfield Calibration arrangement of "Atmosphere" burns home into the Planetarium Narrator\'s warm farewell on "Twin Moons: Touchdown."'
    ],
    sessionHighlights: [
      {
        badge: 'Tracks 4-01 to 4-04 • Crossing the Roche Limit After Intermission',
        title: '"Roche Limit" Into the Shattered Snare Crack of "Fragmentation"',
        body: 'Right after the Planetarium Intermission, Ryan\'s screaming guitar on "Moon 2: Roche Limit" leads into the narrator\'s calm telemetry alert on "Fragmentation: Debris Field"—cut off mid-sentence by arena-rock thunder into "Impact" and "Mayday."'
      },
      {
        badge: 'Tracks 4-05 & 4-06 • Recording #100 & Hospital Tribute',
        title: '65,000 Voices on "Star City: Orbital Ward" Into "The Anchor\'s Hold"',
        body: 'After brother, sister, and 65,000 fans trade every survival line across 7:21 of "Star City: Orbital Ward," Ryan dedicates "The Anchor\'s Hold" to Cassidy for refusing to leave his December 1990 hospital room.'
      },
      {
        badge: 'Tracks 4-07 to 4-10 • Twin-Moon Mirrors & Safe Touchdown',
        title: '"The Penumbra: Transit," "Artificial Gravity" & "Atmosphere" Home',
        body: 'Answering Disc 3\'s "The Penumbra" and "Goldilocks Zone" with sibling guitar-and-synth solos and seated six-string resilience, Disc 4 ignites "Atmosphere" straight into "Twin Moons: Touchdown."'
      }
    ]
  },
  5: {
    slug: 'disc-5-our-own-frequency-after-the-show',
    shortTitle: 'Disc 5: Our Own Frequency & After the Show',
    shortLabel: 'Disc 5: Our Own Frequency',
    eraBadge: '11:00–11:40 PM • Acts IX & X',
    accentClass: 'card-accent-emerald',
    iconClass: 'ph-duotone ph-piano-keys',
    headline:
      'Disc 5 — Live at the Crucible: Our Own Frequency (Acts IX & X)',
    coverArtUrl:
      'https://assets.raggiesoft.com/engine-room-records/artists/the-stardust-engine/2016-live-at-the-crucible-our-own-frequency/album-art.jpg',
    ogImageUrl:
      'https://assets.raggiesoft.com/stardust-engine/images/live-at-the-crucible/disc-5-our-own-frequency-after-the-show-og.jpg',
    coverAlt:
      'Cover artwork for Live at the Crucible: Our Own Frequency (Disc 5) by The Stardust Engine — showing Ryan O\'Connell fingerpicking acoustic guitar in his manual wheelchair beside Cassidy O\'Connell at her black grand piano under warm living-room spotlights surrounded by 65,000 candlelights',
    seoTitle: 'Disc 5: Our Own Frequency | Live at the Crucible',
    seoDescription:
      'Explore Disc 5 of Live at the Crucible (Our Own Frequency, 9 tracks): 6 bare piano-and-guitar songs, Summer Festival reveal & After the Show\'s 0:44 crash-in!',
    summary:
      'Returning at 11:00 PM after Intermission #3\'s living-room stage conversion, the entire 65,000-seat stadium dims to two warm amber spotlights with Ryan\'s manual wheelchair locked hip-to-hip beside Cassidy\'s black grand piano for six bare acoustic-and-piano songs ("Our Own Frequency," "Upright & Amplifier," "Ten Years in the Quiet," "Brother\'s Keeper" with the August 2017 Blacksburg Summer Festival announcement, "Safe Person," and "Still Your Safe Person")—before "After the Show" crashes electric at 0:44 into "Echoes in the Wire" and "Worlds Apart."',
    standaloneSlug: '2016-live-at-the-crucible-our-own-frequency',
    standaloneLabel: 'Open Standalone "Our Own Frequency" Live Album',
    companionBookUrl:
      'https://books.raggiesoft.com/stardust-engine/book-6-reignition-live-at-the-crucible-2015-2016/chapter-1-live-at-the-crucible-may-21-2016/part-5-act-v-our-own-frequency-brother-s-keeper-the-summer-festival',
    companionBookLabel: 'Read Book 6, Part 5: Brother\'s Keeper & Summer Festival',
    extendedEssay: [
      'Following Intermission #3\'s twenty-four-minute stage conversion and quiet sensory reset after "Twin Moons: Touchdown," Disc 5 opens at 11:00 PM under two solitary warm amber living-room spotlights over Cassidy\'s gleaming black acoustic grand piano and Ryan\'s manual wheelchair locked flush against the left side of her bench.',
      'Across Tracks 5-01 through 5-06, sixty-five thousand people turn the loudest college football stadium in Virginia into a pin-drop Blacksburg living room. Returning to the exact Stage-1 piano-and-six-string setup where every song in their lives began on Draper Road in 1979, brother and sister play "Our Own Frequency," "Upright & Amplifier," and a stripped-down acoustic "Ten Years in the Quiet" before Ryan speaks with unfiltered honesty about T10 daily care, human bed-rails, ending global road touring after tonight, and launching the annual free Blacksburg Summer Festival starting August 2017—leading into sixty-five thousand quiet white phone lights on "Brother\'s Keeper," "Safe Person," and "Still Your Safe Person."',
      'Then comes one of the most magical transitions of the entire concert on Track 5-07 ("After the Show"). Staying seated in their two amber spotlights right "after the show" of their six-song acoustic sanctuary set, Ryan and Cassidy play the opening forty-four seconds of their 1989 album closer on bare grand piano and acoustic guitar—until 0:44, when Tyler\'s colossal gated-reverb drum fill detonates out of the dark and the full electric stadium band crashes in with the Without the Leash slower-rocker anthem arrangement, soaring straight into "Echoes in the Wire" and "Worlds Apart"!'
    ],
    sessionHighlights: [
      {
        badge: 'Tracks 5-01 to 5-03 • Back to Draper Road Stage 1',
        title: 'Just a Grand Piano, a Six-String & Sixty-Five Thousand Friends',
        body: 'Never toured upon its quiet Tuesday-morning upload in 2008, Our Own Frequency finally reaches a live audience—"Upright & Amplifier" celebrating the exact piano-first songwriting ritual Ryan and Cassidy have shared since age fifteen and twelve.'
      },
      {
        badge: 'Tracks 5-04 to 5-06 • "We Aren\'t Retiring—Come to Blacksburg!"',
        title: '"Brother\'s Keeper," The Summer Festival & "Still Your Safe Person"',
        body: 'Before "Brother\'s Keeper," Ryan announces the end of exhausting global bus-and-hotel tours and Cassidy unveils the annual August Blacksburg Summer Festival—followed by back-to-back acoustic renditions of "Safe Person" and "Still Your Safe Person."'
      },
      {
        badge: 'Tracks 5-07 to 5-09 • The 0:44 Electric Stadium Crash-In',
        title: '"After the Show" Bridges Acoustic Quiet Into Arena Thunder',
        body: 'Beginning right "after the show" of their acoustic duo set on bare piano and acoustic guitar, "After the Show" erupts at 0:44 on Tyler\'s gated drum fill into a swaying full-band lighter anthem, setting up "Echoes in the Wire" and "Worlds Apart."'
      }
    ]
  },
  6: {
    slug: 'disc-6-saturday-night-lights-operation-anvil',
    shortTitle: 'Disc 6: Progress Street & Operation Anvil',
    shortLabel: 'Disc 6: Huckleberry & Anvil',
    eraBadge: '11:45 PM–12:38 AM • Acts XI & XII (Midnight Finale)',
    accentClass: 'card-accent-gold',
    iconClass: 'ph-duotone ph-fire',
    headline:
      'Disc 6 — Live at the Crucible: Operation Anvil (Acts XI & XII)',
    coverArtUrl:
      'https://assets.raggiesoft.com/engine-room-records/artists/the-stardust-engine/2016-live-at-the-crucible-operation-anvil/album-art.jpg',
    ogImageUrl:
      'https://assets.raggiesoft.com/stardust-engine/images/live-at-the-crucible/disc-6-saturday-night-lights-operation-anvil-og.jpg',
    coverAlt:
      'Cover artwork for Live at the Crucible: Operation Anvil (Disc 6) by The Stardust Engine — showing blazing fourth-quarter floodlights, sweeping rainbow LED wristbands, 300 Marching Forgers, and midnight fireworks over the Gothic arches',
    seoTitle: 'Disc 6: Operation Anvil | Live at the Crucible',
    seoDescription:
      'Explore Disc 6 of Live at the Crucible (Operation Anvil, 10 tracks): Progress Street, Huckleberry Trail, 300-horn Electric Color & The Flight Path with Crimson Node!',
    summary:
      'Throws all four Ironstone floodlight towers on at 100% power at 11:45 PM for "Progress Street: Where the Fire Began," "Route 1: Midnight Headlights," and Forger Nation\'s spontaneous 65,000-voice takeover of "Neon on the Huckleberry Trail"—sprinting across midnight through "Neon Hearts," "My Anchor Holds," "Reignition: Lights Up on Progress Street," "Where the Stars Still Burn," and two unforgettable false endings ("Last Bus Home: Lights Out on Progress Street" into Operation Anvil\'s 300-horn Stadium Rock reclamation of "Electric Color") before welcoming Charlottesville labelmates Crimson Node onto stage alongside all 300 CPI Marching Forgers for the true 69th-song concert finale, "The Flight Path."',
    standaloneSlug: '2016-live-at-the-crucible-operation-anvil',
    standaloneLabel: 'Open Standalone "Operation Anvil" Live Album',
    companionBookUrl:
      'https://books.raggiesoft.com/stardust-engine/book-6-reignition-live-at-the-crucible-2015-2016/chapter-1-live-at-the-crucible-may-21-2016/part-6-act-vi-progress-street-neon-on-the-huckleberry-trail-my-anchor-holds',
    companionBookLabel: 'Read Book 6, Parts 6–7: Huckleberry Trail & Operation Anvil',
    extendedEssay: [
      'At 11:45 PM inside CPI\'s own non-corporate stadium cathedral, every massive floodlight bank high atop the east and west Ironstone towers blazes back on at one hundred percent power, kicking off the midnight Blacksburg homecoming sprint directly on "Progress Street: Where the Fire Began" and "Route 1: Midnight Headlights."',
      'Then Marcus Vance hands Ryan his twelve-string electric guitar, and without a single word of introduction, Ryan chimes the opening arpeggio of "Neon on the Huckleberry Trail." Primed hours earlier when they hijacked "Empty Arenas," sixty-five thousand Blacksburg neighbors, students, and alumni—from undergrads in The Anvil to eighty-year-old Class of 1956 alumnus Santa Walt Pendleton at the Section 104 railing—drown out the stage monitors completely, prompting Ryan\'s joyous shout ("Take it, Forger Nation! It\'s yours!") as brother and sister step back and let the valley carry the chorus.',
      'Following "Neon Hearts," candlelight-gold "My Anchor Holds," "Reignition: Lights Up on Progress Street," and the sweeping midnight horizon of "Where the Stars Still Burn," Disc 6 stages two back-to-back false endings before the true 7:17 curtain call. First, Ryan flips his amplifier toggle switch down on "Last Bus Home: Lights Out on Progress Street" (False Ending #1), plunging the stadium into pitch black while all three hundred CPI Marching Forgers file silently back onto the darkened risers under their $300,000 tuition-escrow NDA ("Exercise 87-B") to reclaim "Electric Color" in thirty-tier rainbow glory. And when Cassidy shouts "Goodnight!" at the end of "Electric Color" (False Ending #2), none of the three hundred Marching Forgers pack up their horns: fourteen years after five CPI Ironheads wore UP Navy Blue and Old Gold into Charlottesville\'s Chancellery to introduce Crimson Node right after "Electric Color," Emily Miller, Courtney Evans Miller, Shiloh Brooks, Jessica Brooks, and Rachel Miller roll up the accessible stage ramp in CPI Maroon and Burnt Orange cotton tees—while out at the Front-of-House soundboard, overwhelmed producer Matt Miller cries happy tears as Dr. Sarah Miller and Holly O\'Connell kneel on either side of his wheelchair to calm him down together while retiring veteran engineer Gordy solo-pilots all sixty-four channels across Cassidy, Emily, and Courtney\'s 4:15 crowd trade-off, Shiloh and Ryan\'s 5:36 twin-lead shred, and Song #69, "The Flight Path."'
    ],
    sessionHighlights: [
      {
        badge: 'Tracks 6-01 to 6-03 • Progress Street Into Huckleberry Trail',
        title: '"Take It, Forger Nation! It\'s Yours!" on Huckleberry Trail',
        body: 'In out-of-state arenas, 99% of the crowd listened politely to a song about a six-mile paved bike path. Inside The Crucible, sixty-five thousand locals claim "Neon on the Huckleberry Trail" so loudly that Ryan and Cassidy step completely off their mics.'
      },
      {
        badge: 'Tracks 6-08 & 6-09 • Two Back-to-Back False Endings',
        title: '"Last Bus Home" Blackout Into 300-Horn "Electric Color"',
        body: 'After Ryan\'s toggle-switch click on "Last Bus Home" (False Ending #1), three hundred Marching Forgers unleash 77 seconds of mystery 1980s rock-and-brass thunder until 1:40—when Cassidy reveals "Electric Color" and shouts "Goodnight!" (False Ending #2).'
      },
      {
        badge: 'Track 6-10 • The True Ending (7:17 • Song #69 of 69)',
        title: 'Crimson Node, 300 Horns & 15-Scene Story Cinema™ on "The Flight Path"',
        body: 'When overwhelmed joy leaves Matt crying at the soundboard, Holly receives permission to join Dr. Sarah in grounding him on either side of his chair while retiring engineer Gordy solo-monitors all 64 faders across the 4:15 crowd trade-off and Shiloh & Ryan\'s 5:36 shred!'
      }
    ]
  }
};

/**
 * Scrubs internal studio/technical shorthand and Markdown emphasis markers from
 * raw `loreNote` strings so every track story on `stardust.raggiesoft.com/live-at-the-crucible`
 * reads in warm, everyday music-fan prose.
 *
 * @param {string} rawText
 * @returns {string}
 */
function polishConsumerConcertCopy(rawText) {
  let text = String(rawText || '').trim();
  if (!text) return '';

  text = text
    .replace(/\*\*\*([^*]+)\*\*\*/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/->/g, '→')
    .replace(/\bISRC\b/g, 'catalog recording')
    .replace(/\b(?:WAV|FLAC|OGG|MP3|WebVTT|VTT)\b/g, 'audio');

  return text;
}

/**
 * Parses a `"MM:SS"` or `"HH:MM:SS"` duration string into integer seconds.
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
 * Formats integer seconds as `"X hr Y min"` for the full 5-disc concert total.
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
 * Groups all 60 tracks of *Live at the Crucible* (`2016-live-at-the-crucible`)
 * into enriched `Disc 1..5` objects shared by both `/live-at-the-crucible` and
 * the 5 dedicated `/live-at-the-crucible/disc-X-...` subpages.
 *
 * @param {Array<any>} stardustAlbums
 * @returns {{ crucible: any, forgersCall: any, reignition: any, reignitionLive: any, tracks: Array<any>, discs: Array<any>, playableCount: number, totalHumanRuntime: string, crucibleCoverUrl: string, crucibleOgImage: string }}
 */
function buildCrucibleModel(stardustAlbums) {
  const findAlbum = (slug) => stardustAlbums.find((a) => a.slug === slug) || null;
  const crucible = findAlbum('2016-live-at-the-crucible');
  const disc1Album = findAlbum('2016-live-at-the-crucible-the-anvil-strike');
  const disc2Album = findAlbum('2016-live-at-the-crucible-commonwealth-mall');
  const disc3Album = findAlbum('2016-live-at-the-crucible-sanctuary-moon-1');
  const disc4Album = findAlbum('2016-live-at-the-crucible-mile-marker-98-moon-2');
  const disc5Album = findAlbum('2016-live-at-the-crucible-our-own-frequency');
  const disc6Album = findAlbum('2016-live-at-the-crucible-operation-anvil');
  const forgersCall = findAlbum('2016-the-forgers-call');
  const reignition = findAlbum('2015-reignition');
  const reignitionLive = findAlbum('2017-reignition-live');

  const tracks = Array.isArray(crucible?.tracks) ? crucible.tracks : [];
  const playableCount = tracks.filter((t) => Boolean(t.isPlayable)).length;
  const crucibleCoverUrl = crucible?.artwork || DEFAULT_CRUCIBLE_COVER_URL;
  const crucibleOgImage = crucible?.socialPreview || DEFAULT_CRUCIBLE_OG_URL;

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
      const meta = CRUCIBLE_DISC_METADATA[discNum] || {
        slug: `disc-${discNum}`,
        shortTitle: `Disc ${discNum}`,
        shortLabel: `Disc ${discNum}`,
        eraBadge: 'Live Concert Disc',
        accentClass: 'card-accent-cyan',
        iconClass: 'ph-duotone ph-disc',
        headline: discTracks[0]?.discName || `Disc ${discNum}`,
        coverArtUrl: crucibleCoverUrl,
        ogImageUrl: crucibleOgImage,
        coverAlt: `Cover artwork for Live at the Crucible Disc ${discNum}`,
        seoTitle: `Disc ${discNum} | Live at the Crucible`,
        seoDescription: `Explore Disc ${discNum} of Live at the Crucible by The Stardust Engine.`,
        summary: '',
        extendedEssay: [],
        sessionHighlights: []
      };
      const runtimeSeconds = discTracks.reduce(
        (acc, t) => acc + parseDurationSeconds(t.duration),
        0
      );
      const discPlayableCount = discTracks.filter((t) => Boolean(t.isPlayable)).length;
      return {
        discNum,
        route: `/live-at-the-crucible/${meta.slug || `disc-${discNum}`}`,
        meta,
        tracks: discTracks,
        playableCount: discPlayableCount,
        runtimeSeconds,
        runtimeFormatted: formatDiscRuntime(runtimeSeconds)
      };
    });

  const totalConcertSeconds = discs.reduce((sum, d) => sum + d.runtimeSeconds, 0);
  const totalHumanRuntime = formatHoursMinutes(totalConcertSeconds);

  return {
    crucible,
    disc1Album,
    disc2Album,
    disc3Album,
    disc4Album,
    disc5Album,
    disc6Album,
    forgersCall,
    reignition,
    reignitionLive,
    tracks,
    discs,
    playableCount,
    totalHumanRuntime,
    crucibleCoverUrl,
    crucibleOgImage
  };
}

/**
 * Renders an individual concert song row (`<article class="boxset-track-row">`),
 * using the exact `[data-boxset-track]` progressive-enhancement attributes so
 * `cosmic-client.js` powers instant disc-tab & keyword filtering out of the box!
 *
 * When `tr.isPlayable` is true, renders a primary `"Listen Now ↗"` button; when
 * a live track is still in mastering, renders `"Lyrics & Story ↗"` pointing to
 * its Listening Room song page and flips automatically once audio is mastered.
 *
 * @param {any} tr - Track object from `catalog.json`.
 * @param {number} discNum - Disc number (`1..5`).
 * @returns {string}
 */
function renderCrucibleTrackRowHtml(tr, discNum) {
  const trackNumberCode = `${discNum}-${String(tr.track || 1).padStart(2, '0')}`;
  const trackStreamUrl = tr.slug
    ? `${CRUCIBLE_LISTENING_URL}/${encodeURIComponent(tr.slug)}`
    : `${CRUCIBLE_LISTENING_URL}?track=${encodeURIComponent(tr.fileName || '')}`;
  const cleanStory = polishConsumerConcertCopy(tr.loreNote || '');
  const suiteLabel = String(tr.suiteName || '').trim();
  const isPlayable = Boolean(tr.isPlayable);
  const searchHaystack =
    `${trackNumberCode} ${tr.title || ''} ${suiteLabel} ${tr.legacyTier || ''} ${cleanStory}`.toLowerCase();

  const actionButtonHtml = isPlayable
    ? `<a
                    href="${escapeHtml(trackStreamUrl)}"
                    class="btn btn-primary boxset-track-play-btn"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Listen to ${escapeHtml(tr.title || '')} (Live at the Crucible) in RaggieSoft Engine Room"
                  >
                    <i class="ph-bold ph-headphones" aria-hidden="true"></i>
                    <span>Listen Now ↗</span>
                  </a>`
    : `<a
                    href="${escapeHtml(trackStreamUrl)}"
                    class="btn boxset-track-play-btn"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Read lyrics and stage story for ${escapeHtml(tr.title || '')} in RaggieSoft Engine Room"
                  >
                    <i class="ph-bold ph-music-notes" aria-hidden="true"></i>
                    <span>Lyrics &amp; Story ↗</span>
                  </a>`;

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
                        tr.featuredArtist
                          ? `<span class="badge" style="border-color: rgba(129, 140, 248, 0.55); color: #a5b4fc;"><i class="ph-bold ph-users-three" aria-hidden="true"></i> feat. ${escapeHtml(tr.featuredArtist)}</span>`
                          : ''
                      }
                      ${
                        suiteLabel
                          ? `<span class="badge boxset-version-badge">${escapeHtml(suiteLabel)}</span>`
                          : ''
                      }
                      ${
                        tr.legacyTier
                          ? `<span class="badge">${escapeHtml(tr.legacyTier)}</span>`
                          : ''
                      }
                      ${
                        isPlayable
                          ? `<span class="badge" style="border-color: rgba(16, 185, 129, 0.55); color: var(--accent-emerald);"><i class="ph-bold ph-play" aria-hidden="true"></i> Streaming Now</span>`
                          : ''
                      }
                    </div>
                  </div>
                </div>

                <div class="boxset-track-actions">
                  <span class="boxset-track-duration" aria-label="Duration ${escapeHtml(tr.duration || '')}">
                    <i class="ph ph-clock" aria-hidden="true"></i> ${escapeHtml(tr.duration || '')}
                  </span>
                  ${actionButtonHtml}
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
 * Renders the three disability-first backstage Intermission callouts across
 * "An Evening with The Stardust Engine":
 *   - Before Disc 3 (`6:51–8:00 PM`): Sunset Dinner & Sensory Reset #1
 *   - Before Disc 4 (`9:10–9:35 PM`): The Planetarium Intermission (Reset #2)
 *   - Before Disc 5 (`10:36–11:00 PM`): Living-Room Stage Conversion (Reset #3)
 *
 * @param {number} discNum
 * @returns {string}
 */
function renderIntermissionBannerHtml(discNum) {
  if (discNum === 3) {
    return `
        <aside
          id="sunset-halftime"
          class="callout-box card-accent-gold"
          aria-labelledby="sunset-halftime-heading"
          style="margin: 1.75rem 0; padding: 1.35rem 1.5rem;"
        >
          <div class="badge-row" style="margin-bottom: 0.45rem;">
            <span class="badge"><i class="ph-duotone ph-sun-horizon" aria-hidden="true"></i> Intermission #1 &bull; 6:51 PM – 8:00 PM EDT</span>
            <span class="badge">Approaching 8:28 PM Sunset</span>
            <span class="badge">T10 Care &amp; Sensory Reset #1</span>
          </div>
          <h3 id="sunset-halftime-heading" style="font-size: 1.28rem; margin: 0 0 0.45rem;">
            69-Minute Sunset Dinner Intermission — Waiting for Dusk &amp; Resetting Backstage
          </h3>
          <p style="margin: 0; font-size: 0.93rem; color: var(--text-secondary); max-width: 78ch;">
            Just as outdoor planetarium concerts wait for twilight, manager Holly O&rsquo;Connell scheduled an unhurried sixty-nine-minute Sunset Dinner Intermission right after <em>&ldquo;Empty Arenas.&rdquo;</em> Backstage inside their quiet seventy-degree green room, fifty-two-year-old Ryan O&rsquo;Connell and forty-nine-year-old Cassidy O&rsquo;Connell enjoy a hot meal, full pressure-relief care, and weighted-blanket quiet while sixty-five thousand fans grab dinner along the concourses as the sun drops toward the Blue Ridge.
          </p>
        </aside>`;
  }
  if (discNum === 4) {
    return `
        <aside
          id="planetarium-intermission"
          class="callout-box card-accent-cyan"
          aria-labelledby="planetarium-intermission-heading"
          style="margin: 1.75rem 0; padding: 1.35rem 1.5rem;"
        >
          <div class="badge-row" style="margin-bottom: 0.45rem;">
            <span class="badge"><i class="ph-duotone ph-planet" aria-hidden="true"></i> Intermission #2 &bull; 9:10 PM – 9:35 PM EDT</span>
            <span class="badge">Between Moon 1 &amp; Moon 2</span>
            <span class="badge">T10 Care &amp; Sensory Reset #2</span>
          </div>
          <h3 id="planetarium-intermission-heading" style="font-size: 1.28rem; margin: 0 0 0.45rem;">
            25-Minute Planetarium Intermission — Bridging Sanctuary Into Mile Marker 98
          </h3>
          <p style="margin: 0; font-size: 0.93rem; color: var(--text-secondary); max-width: 78ch;">
            Announced in-universe by the Engine Room Records Planetarium Narrator at the close of <em>&ldquo;Sanctuary: Zero G,&rdquo;</em> Intermission #2 gives Ryan and Cassidy twenty-five quiet minutes to decompress after seventy minutes of symphonic space-rock before tackling the intense 1990 crash storyline of <em>Moon 2</em>—making the narrator&rsquo;s <em>&ldquo;Welcome back to the Engine Room Records Planetarium&rdquo;</em> greeting on Disc 4 completely literal!
          </p>
        </aside>`;
  }
  if (discNum === 5) {
    return `
        <aside
          id="living-room-intermission"
          class="callout-box card-accent-emerald"
          aria-labelledby="living-room-intermission-heading"
          style="margin: 1.75rem 0; padding: 1.35rem 1.5rem;"
        >
          <div class="badge-row" style="margin-bottom: 0.45rem;">
            <span class="badge"><i class="ph-duotone ph-piano-keys" aria-hidden="true"></i> Intermission #3 &bull; 10:36 PM – 11:00 PM EDT</span>
            <span class="badge">Grand Piano Stage Conversion</span>
            <span class="badge">T10 Care &amp; Sensory Reset #3</span>
          </div>
          <h3 id="living-room-intermission-heading" style="font-size: 1.28rem; margin: 0 0 0.45rem;">
            24-Minute Farmhouse Living-Room Stage Conversion — Preparing for the Midnight Home Stretch
          </h3>
          <p style="margin: 0; font-size: 0.93rem; color: var(--text-secondary); max-width: 78ch;">
            Once <em>&ldquo;Twin Moons: Touchdown&rdquo;</em> brings the spacecraft safely home, the crew rolls Cassidy&rsquo;s black acoustic grand piano to center stage and dims the stadium rig down to two warm living-room spotlights while brother and sister take their third physical and sensory reset ahead of <em>Our Own Frequency</em> and the midnight <em>Operation Anvil</em> finale.
          </p>
        </aside>`;
  }
  return '';
}

/**
 * Builds the 100% flush-left (`left: 0`) interior sidebar shared by the master
 * `/live-at-the-crucible` page (`activeDiscNum = null`) and each dedicated
 * `/live-at-the-crucible/disc-X-...` page (`activeDiscNum = 1..5`).
 *
 * @param {Object} opts
 * @param {Array<any>} opts.discs
 * @param {number} opts.totalTrackCount
 * @param {string} opts.totalHumanRuntime
 * @param {number|null} [opts.activeDiscNum=null]
 * @returns {{ sidebarHtml: string, mobileDrawerExtraHtml: string }}
 */
function buildCrucibleNavigation({
  discs,
  totalTrackCount,
  totalHumanRuntime,
  activeDiscNum = null
}) {
  const activeDisc = activeDiscNum
    ? discs.find((d) => d.discNum === activeDiscNum) || null
    : null;
  const firstPlayableOnDisc = activeDisc?.tracks.find((t) => Boolean(t.isPlayable));
  const ctaTrack = firstPlayableOnDisc || activeDisc?.tracks[0] || null;
  const ctaStreamUrl = activeDisc && ctaTrack
    ? `${CRUCIBLE_LISTENING_URL}?track=${encodeURIComponent(ctaTrack.fileName || '')}`
    : CRUCIBLE_LISTENING_URL;
  const ctaButtonLabel = activeDisc
    ? `Open Disc ${activeDisc.discNum} in Listening Room!`
    : 'Open Album at RaggieSoft Engine Room!';

  const overviewNavSectionHtml =
    activeDisc === null
      ? `
        <div class="rs-sidebar-group-heading">On This Concert Page</div>
        <ul class="rs-sidebar-list">
          <li><a href="#overview"><i class="ph ph-compass" aria-hidden="true"></i> May 21, 2016 Evening Clock</a></li>
          <li><a href="#disc-pages-gallery"><i class="ph ph-squares-four" aria-hidden="true"></i> 6 Individual Disc Pages</a></li>
          <li><a href="#six-pillars"><i class="ph ph-microphone-stage" aria-hidden="true"></i> 6 Defining Stage Milestones</a></li>
          <li><a href="#sunset-halftime"><i class="ph ph-sun-horizon" aria-hidden="true"></i> 3 Accessible Intermissions</a></li>
          <li><a href="#companion-releases"><i class="ph ph-disc" aria-hidden="true"></i> 2015–2017 Era Releases</a></li>
          <li><a href="#complete-track-dossier"><i class="ph ph-magnifying-glass" aria-hidden="true"></i> Search All ${totalTrackCount} Songs</a></li>
        </ul>

        <div class="rs-sidebar-group-heading">Jump on Page (Discs 1–6)</div>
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
        <div class="rs-sidebar-group-heading">Live Album Hub</div>
        <ul class="rs-sidebar-list">
          <li>
            <a href="/live-at-the-crucible">
              <span><i class="ph-bold ph-arrow-left" aria-hidden="true"></i> All 6 Discs Concert Overview</span>
              <span class="rs-sidebar-count">${totalTrackCount}</span>
            </a>
          </li>
        </ul>`;

  const dedicatedDiscPagesListHtml = `
        <div class="rs-sidebar-group-heading">Dedicated Disc Pages (1–6)</div>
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
              <span>${escapeHtml(code)} &bull; ${escapeHtml(tr.title || '')}</span>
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
          <i class="ph-duotone ph-microphone-stage" aria-hidden="true"></i> 6-Disc Live Concert Album
        </span>
        <strong class="rs-sidebar-title">Live at the Crucible</strong>
        <p class="rs-sidebar-meta">${discs.length} Discs &bull; 12 Acts &bull; ${totalTrackCount} Songs &bull; ${escapeHtml(totalHumanRuntime)}</p>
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

      <nav aria-label="Live at the Crucible Dossier Sections" class="rs-sidebar-nav">
        ${overviewNavSectionHtml}
        ${dedicatedDiscPagesListHtml}
        ${onThisDiscTracksHtml}

        <div class="rs-sidebar-group-heading">Companion Novels &amp; Vault</div>
        <ul class="rs-sidebar-list">
          <li>
            <a href="https://books.raggiesoft.com/stardust-engine/book-6-reignition-live-at-the-crucible-2015-2016/chapter-1-live-at-the-crucible-may-21-2016/part-1-protocol-t-10-the-15m-lockout-operation-anvil" target="_blank" rel="noopener noreferrer">
              <span><i class="ph ph-book-open" aria-hidden="true"></i> Read Ryan&rsquo;s Onstage POV (Book 6) ↗</span>
            </a>
          </li>
          <li>
            <a href="https://books.raggiesoft.com/aubrie/spring-semester-2016/live-at-the-crucible-senior-commencement/part-1-the-crucible-shuttle-the-forger-nation-tailgate" target="_blank" rel="noopener noreferrer">
              <span><i class="ph ph-users" aria-hidden="true"></i> Read Jordan&rsquo;s Row A POV ↗</span>
            </a>
          </li>
          <li>
            <a href="https://backstage.raggiesoft.com/music/the-stardust-engine/2016-live-at-the-crucible" target="_blank" rel="noopener noreferrer">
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
      <div class="rs-mobile-boxset-label">Crucible Live Disc Pages:</div>
      <div class="rs-mobile-boxset-pills">
        <a href="/live-at-the-crucible" class="rs-mobile-disc-pill"${activeDiscNum === null ? ' aria-current="page"' : ''}>All 6</a>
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
 * Renders the master `/live-at-the-crucible` 5-disc live concert dossier page.
 *
 * @param {Array<any>} stardustAlbums - Stardust Engine entries from `catalog.json`.
 * @returns {string} Complete HTML5 document string.
 */
export function renderLiveAtTheCruciblePage(stardustAlbums) {
  const {
    crucible,
    disc1Album,
    disc2Album,
    disc3Album,
    disc4Album,
    disc5Album,
    disc6Album,
    forgersCall,
    reignition,
    reignitionLive,
    tracks,
    discs,
    totalHumanRuntime,
    crucibleCoverUrl,
    crucibleOgImage
  } = buildCrucibleModel(stardustAlbums);

  const { sidebarHtml, mobileDrawerExtraHtml } = buildCrucibleNavigation({
    discs,
    totalTrackCount: tracks.length,
    totalHumanRuntime,
    activeDiscNum: null
  });

  const companionCards = [
    {
      album: crucible,
      title: 'Live at the Crucible',
      badge: 'Complete 6-Disc Live Album • 69 Songs',
      accent: 'card-accent-gold',
      url: CRUCIBLE_LISTENING_URL,
      blurb:
        'An Evening with The Stardust Engine: the complete May 21, 2016 Blacksburg homecoming concert across all 6 compact discs (every CD <= 74:00) and 12 acts—linked with all six standalone disc releases via Other Versions in RaggieSoft Engine Room.'
    },
    {
      album: disc1Album,
      title: 'Live at the Crucible: The Anvil Strike',
      badge: 'Standalone Disc 1 Live Album • 16 Songs (71:14)',
      accent: 'card-accent-gold',
      url: 'https://music.raggiesoft.com/the-stardust-engine/2016-live-at-the-crucible-the-anvil-strike',
      blurb:
        '4:30 PM sunny afternoon kickoff: all 300 CPI Marching Forgers across a 5-song collegiate stadium blitz ("Ignition," "CPI Tech Triumph," "The Stardust Engine," "Fifty-Two to Nothing," and "Saturday Night Lights: The Crucible"), Without the Leash rock restorations, and the three-song tribute to Holly O\'Connell.'
    },
    {
      album: disc2Album,
      title: 'Live at the Crucible: Commonwealth Mall',
      badge: 'Standalone Disc 2 Live Album • 13 Songs (62:57)',
      accent: 'card-accent-cyan',
      url: 'https://music.raggiesoft.com/the-stardust-engine/2016-live-at-the-crucible-commonwealth-mall',
      blurb:
        '5:45 PM golden hour: the two-minute "Chain Reaction" Arena Vamp, all five chapters of The Story of John & Erin in order, Evan & Tyler\'s "Twin Frequency" clinic, "Midnight Drivers," "Steel and Synthetics," and "Empty Arenas" ahead of Sunset Dinner Intermission #1.'
    },
    {
      album: disc3Album,
      title: 'Live at the Crucible: Sanctuary',
      badge: 'Standalone Disc 3 Live Album • 11 Songs (69:58)',
      accent: 'card-accent-cyan',
      url: 'https://music.raggiesoft.com/the-stardust-engine/2016-live-at-the-crucible-sanctuary-moon-1',
      blurb:
        '8:00 PM sunset into stars (Moon 1 Planetarium): "Escape Velocity (Ad Astra)," the continuous 17:31 Rotunda Trio, "Plastic Sky," "Moon 1: Tidal Lock," "Periapsis," "Silent Ocean," "Goldilocks Zone," and the 120-voice CPI Theatre Company & Choir on "Sanctuary: Zero G."'
    },
    {
      album: disc4Album,
      title: 'Live at the Crucible: Mile Marker 98',
      badge: 'Standalone Disc 4 Live Album • 10 Songs (61:01)',
      accent: 'card-accent-violet',
      url: 'https://music.raggiesoft.com/the-stardust-engine/2016-live-at-the-crucible-mile-marker-98-moon-2',
      blurb:
        '9:35 PM after Planetarium Intermission #2 (Moon 2 Planetarium): "Moon 2: Roche Limit," "Fragmentation: Debris Field," "Impact," "Mayday," Recording #100 "Star City: Orbital Ward," "The Anchor\'s Hold," "Artificial Gravity," "Atmosphere," and "Twin Moons: Touchdown."'
    },
    {
      album: disc5Album,
      title: 'Live at the Crucible: Our Own Frequency',
      badge: 'Standalone Disc 5 Live Album • 9 Songs (41:03)',
      accent: 'card-accent-emerald',
      url: 'https://music.raggiesoft.com/the-stardust-engine/2016-live-at-the-crucible-our-own-frequency',
      blurb:
        '11:00 PM twin amber spotlights after Intermission #3: six bare grand-piano and six-string acoustic songs (with the August 2017 Summer Festival reveal before "Brother\'s Keeper") bridging at 0:44 of "After the Show" into full-band arena thunder.'
    },
    {
      album: disc6Album,
      title: 'Live at the Crucible: Operation Anvil',
      badge: 'Standalone Disc 6 Live Album • 10 Songs (53:09)',
      accent: 'card-accent-gold',
      url: 'https://music.raggiesoft.com/the-stardust-engine/2016-live-at-the-crucible-operation-anvil',
      blurb:
        '11:45 PM floodlights across midnight: "Progress Street: Where the Fire Began," Forger Nation\'s takeover of "Neon on the Huckleberry Trail," two false endings ("Last Bus Home" & 300-horn "Electric Color"), and Crimson Node + 300 Marching Forgers on Song #69, "The Flight Path."'
    },
    {
      album: forgersCall,
      title: 'The Forger\'s Call',
      badge: '30th-Anniversary Archival Companion • 16 Songs',
      accent: 'card-accent-cyan',
      url: 'https://music.raggiesoft.com/the-stardust-engine/2016-the-forgers-call',
      blurb:
        'Issued alongside Live at the Crucible at the CPI Campus Bookstore on Homecoming Weekend (October 15, 2016), bookended by both original October 1986 recordings of "Ignition: The Forger\'s Call" plus fourteen uncollected Blacksburg & CPI vault songs.'
    },
    {
      album: reignition,
      title: 'Reignition',
      badge: '2015 Comeback Studio Album • 11 Songs',
      accent: 'card-accent-violet',
      url: 'https://music.raggiesoft.com/the-stardust-engine/2015-reignition',
      blurb:
        'The studio album that ended the decade-long Burnout Hiatus—introducing "Main Engine Start," "The Iceberg: Submerged" (where twins Evan and Tyler discovered their one-instrument rhythmic unison), "Fifty-Two to Nothing," "Twin Frequency," and "Neon on the Huckleberry Trail."'
    }
  ];

  // Render all 5 disc sections, inserting the 8:05–8:40 PM Sunset Halftime banner right before Disc 3!
  const discsHtml = discs
    .map((disc) => {
      const firstPlayable = disc.tracks.find((t) => Boolean(t.isPlayable));
      const targetTrack = firstPlayable || disc.tracks[0];
      const discStreamUrl = `${CRUCIBLE_LISTENING_URL}?track=${encodeURIComponent(targetTrack?.fileName || '')}`;
      const standaloneHtml = disc.meta.standaloneSlug
        ? `<a href="https://music.raggiesoft.com/the-stardust-engine/${encodeURIComponent(disc.meta.standaloneSlug)}" class="btn" target="_blank" rel="noopener noreferrer">
             <i class="ph ph-arrow-square-out" aria-hidden="true"></i>
             <span>${escapeHtml(disc.meta.standaloneLabel || 'Open Standalone Disc Album')}</span>
           </a>`
        : '';

      const tracksRowsHtml = disc.tracks
        .map((tr) => renderCrucibleTrackRowHtml(tr, disc.discNum))
        .join('\n');

      const halftimePrefix = renderIntermissionBannerHtml(disc.discNum);

      return `${halftimePrefix}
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
                  <i class="ph-bold ph-headphones" aria-hidden="true"></i>
                  <span>Open Disc ${disc.discNum} in RaggieSoft Engine Room ↗</span>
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
                aria-label="Open dedicated dossier page for ${escapeHtml(disc.meta.shortTitle)}"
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
    <div class="callout-box card-accent-cyan" role="note" aria-label="Story-World Concert Archive Notice" style="margin-top: 0; margin-bottom: 1.5rem; padding: 0.9rem 1.2rem;">
      <p style="margin: 0; font-size: 0.87rem; color: var(--text-secondary);">
        <i class="ph-duotone ph-planet" aria-hidden="true"></i>
        <strong>Story-World Multimedia Concert Dossier:</strong> <em>The Stardust Engine</em>, <em>Commonwealth Polytechnic Institute (CPI)</em>, <em>The Crucible</em>, <em>The Marching Forgers</em>, and <em>Blue Ridge Transit</em> exist exclusively within the fictional <strong>Ocean View Archives</strong> &amp; <strong>Engine Room Records</strong> story world by Michael P. Ragsdale (there is no physical brick-and-mortar venue to visit). Experience the live concert album, complete lyrics, and companion novel chapters online right inside <a href="${CRUCIBLE_LISTENING_URL}" target="_blank" rel="noopener noreferrer"><strong>RaggieSoft Engine Room</strong></a>.
      </p>
    </div>

    <!-- HERO CONCERT DOSSIER SHOWCASE -->
    <section id="overview" class="hero-card" aria-labelledby="crucible-hero-heading">
      <div class="boxset-hero-grid">
        <div class="boxset-hero-art-col">
          <a href="${CRUCIBLE_LISTENING_URL}" target="_blank" rel="noopener noreferrer" aria-label="Open Live at the Crucible at RaggieSoft Engine Room">
            <img
              src="${escapeHtml(crucibleCoverUrl)}"
              alt="Live album cover artwork for Live at the Crucible by The Stardust Engine"
              class="boxset-hero-cover"
              width="360"
              height="360"
            />
          </a>
        </div>

        <div>
          <span class="eyebrow">An Evening with The Stardust Engine &bull; Saturday, May 21, 2016</span>
          <h1 id="crucible-hero-heading">Live at the Crucible</h1>
          <p style="margin: -0.4rem 0 0.9rem; font-size: 1.05rem; font-weight: 700; color: var(--accent-gold);">
            6-Disc, 12-Act, 69-Song Live Concert Recording &bull; Blacksburg, Virginia
          </p>

          <div class="badge-row">
            <span class="badge"><i class="ph-duotone ph-microphone-stage" aria-hidden="true"></i> ${discs.length}-Disc Live Concert Album</span>
            <span class="badge"><i class="ph-duotone ph-music-notes" aria-hidden="true"></i> ${tracks.length} Live Songs (${escapeHtml(totalHumanRuntime)} Music)</span>
            <span class="badge"><i class="ph-duotone ph-sun-horizon" aria-hidden="true"></i> 12:00 PM Tailgate &bull; 4:30 PM Show &bull; 3 Accessible Intermissions</span>
          </div>

          <p class="lead" style="margin-bottom: 0.95rem;">
            Thirty years after four CPI undergraduates and their sixteen-year-old sister won a 1986 student anthem contest with a garage cassette protected by <strong>Holly O&rsquo;Connell&rsquo;s</strong> famous <code>$1.00</code> Cross-License, <strong>The Stardust Engine</strong> came home to Blacksburg on <strong>Saturday, May 21, 2016</strong> for a once-in-a-lifetime all-evening homecoming celebration.
          </p>
          <p style="font-size: 0.95rem; color: var(--text-secondary); margin: 0 0 1.25rem; max-width: 76ch;">
            Leaving <code>$15,000,000</code> in dynamic-pricing broker markups on the table so 35,000 lower-bowl and accessible floor seats went strictly at cost to students, faculty, and alumni, Holly opened the Forger Nation Tailgate Plaza at <strong>12:00 PM</strong>, bowl gates at <strong>3:00 PM</strong>, and stage call at <strong>4:30 PM</strong>—building <strong>three full backstage intermissions</strong> across the evening for Ryan&rsquo;s physical care and brother-and-sister autistic sensory quiet as afternoon sunshine gave way to a two-disc open-air Planetarium voyage and a past-midnight 300-horn finale.
          </p>

          <div class="btn-row">
            <a
              href="${CRUCIBLE_LISTENING_URL}"
              class="btn btn-primary"
              style="font-size: 0.98rem; padding: 0.78rem 1.35rem;"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i class="ph-bold ph-headphones" aria-hidden="true"></i>
              <span>Listen &amp; Read Lyrics at RaggieSoft Engine Room! (${tracks.length} Songs) ↗</span>
            </a>
            <a
              href="#disc-pages-gallery"
              class="btn btn-gold"
            >
              <i class="ph-bold ph-squares-four" aria-hidden="true"></i>
              <span>Browse All 6 Individual Disc Sleeves ↓</span>
            </a>
            <a
              href="https://books.raggiesoft.com/stardust-engine/book-6-reignition-live-at-the-crucible-2015-2016/chapter-1-live-at-the-crucible-may-21-2016/part-1-protocol-t-10-the-15m-lockout-operation-anvil"
              class="btn btn-emerald"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i class="ph-bold ph-book-open" aria-hidden="true"></i>
              <span>Read Book 6: Live at the Crucible (Ryan&rsquo;s POV) ↗</span>
            </a>
          </div>
        </div>
      </div>

      <!-- Mobile / Tablet Quick-Jump Disc Bar -->
      <nav class="mobile-disc-strip" aria-label="Quick jump to Live at the Crucible disc pages">
        ${discs
          .map(
            (d) =>
              `<a href="${escapeHtml(d.route)}" class="btn" style="padding: 0.4rem 0.75rem; font-size: 0.8rem;">Disc ${d.discNum} Page (${d.tracks.length})</a>`
          )
          .join('\n        ')}
      </nav>
    </section>

    <!-- 5 INDIVIDUAL DISC SLEEVE GALLERY & DEDICATED PAGES -->
    <section id="disc-pages-gallery" class="section-block" aria-labelledby="crucible-disc-gallery-heading">
      <div class="section-header">
        <span class="eyebrow">Six Individual Concert Discs &bull; Dedicated Act-by-Act &amp; Track-by-Track Pages</span>
        <h2 id="crucible-disc-gallery-heading">Open Any Disc&rsquo;s Individual Concert Sleeve &amp; Setlist Booklet</h2>
        <p style="margin: 0; color: var(--text-secondary);">
          Every compact disc in <em>Live at the Crucible</em> carries its own dedicated concert dossier page—tracing the sunny afternoon sets (Discs 1 &amp; 2), both starlit Planetarium discs (<em>Sanctuary: Moon 1</em> &amp; <em>Mile Marker 98: Moon 2</em>), the living-room piano set (Disc 5), and the midnight finale (Disc 6).
        </p>
      </div>

      <div class="disc-sleeve-gallery">
        ${discs
          .map(
            (d) => `
        <article class="disc-sleeve-card ${escapeHtml(d.meta.accentClass)}">
          <div>
            <a href="${escapeHtml(d.route)}" aria-label="Open ${escapeHtml(d.meta.shortTitle)}">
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

    <!-- SIX DEFINING STAGE MILESTONES OF MAY 21, 2016 -->
    <section id="six-pillars" class="section-block" aria-labelledby="crucible-pillars-heading">
      <div class="section-header">
        <span class="eyebrow">Ten Acts Across Four and a Half Hours &bull; Inside the May 21, 2016 Setlist</span>
        <h2 id="crucible-pillars-heading">Six Historic Milestones Captured on <em>Live at the Crucible</em></h2>
        <p style="margin: 0; color: var(--text-secondary);">
          Every disc of the Blacksburg tour finale brings home a chapter of the family&rsquo;s thirty-year story that could only happen inside their alma mater&rsquo;s house.
        </p>
      </div>

      <div class="grid-2">
        <article class="card card-accent-gold">
          <div>
            <div class="badge-row"><span class="badge">Disc 1 &bull; 300 Horns (52–0 &amp; SNL), Without the Leash &amp; Holly</span></div>
            <h3>1. Five-Song 300-Piece Marching Forgers Blitz &amp; Uncensored 1987–1989 Rock Restorations</h3>
            <p style="font-size: 0.91rem; color: var(--text-secondary); margin: 0;">
              Opening at 4:30 PM with all three hundred uniformed members of the <strong>CPI Marching Forgers</strong> across five back-to-back stadium anthems—<em>&ldquo;Ignition,&rdquo;</em> <em>&ldquo;CPI Tech Triumph,&rdquo;</em> 300 horns answering Cassidy on <em>&ldquo;The Stardust Engine,&rdquo;</em> <code>CPI 52 &mdash; VDU 0</code> on <em>&ldquo;Fifty-Two to Nothing,&rdquo;</em> and the four-fingers-high live concert debut of <em>&ldquo;Saturday Night Lights: The Crucible&rdquo;</em>—Disc 1 unleashes <em>Without the Leash</em> (<em>&ldquo;Out of Time&rdquo;</em> straight into <em>&ldquo;Not Your Doll&rdquo;</em>) and a three-song tribute to younger sister <strong>Holly O&rsquo;Connell</strong> (<em>&ldquo;The Contract&rdquo;</em> → <em>&ldquo;Fifth Gear&rdquo;</em> → <em>&ldquo;The Iceberg: Submerged&rdquo;</em>).
            </p>
          </div>
        </article>

        <article class="card card-accent-cyan">
          <div>
            <div class="badge-row"><span class="badge">Disc 2 &bull; Tracks 2-02 to 2-06 &bull; Historic Live Premiere</span></div>
            <h3>2. All Five Songs of <em>The Story of John &amp; Erin</em> Played in Order for the First Time</h3>
            <p style="font-size: 0.91rem; color: var(--text-secondary); margin: 0;">
              After kicking off Disc 2 with the thrilling two-minute Arena Mix stadium vamp of <em>&ldquo;Chain Reaction,&rdquo;</em> Ryan points two blocks north toward Kincaid Hall, Keystone Bridge, and Commonwealth Mall for the first-ever complete chronological performance of <em>Before the Distance: The Story of John &amp; Erin</em>—accompanied on the 120-foot screen by narrative scenes starring two college-age actors resembling a 1986 Ryan and Cassidy across <em>&ldquo;Seconds Into Forever,&rdquo;</em> <em>&ldquo;Thunder in the Rain,&rdquo;</em> <em>&ldquo;Before the Distance,&rdquo;</em> and the live debuts of <em>&ldquo;Sanctuary in the Storm&rdquo;</em> and <em>&ldquo;Not Her.&rdquo;</em>
            </p>
          </div>
        </article>

        <article class="card card-accent-violet">
          <div>
            <div class="badge-row"><span class="badge">Tracks 1-16, 2-09 &amp; 2-13 &bull; Twins&rsquo; Signature &amp; Forger Nation&rsquo;s Vow</span></div>
            <h3>3. Evan &amp; Tyler&rsquo;s One-Instrument Rhythmic Unison &amp; Forger Nation&rsquo;s Vow on <em>&ldquo;Empty Arenas&rdquo;</em></h3>
            <p style="font-size: 0.91rem; color: var(--text-secondary); margin: 0;">
              During the 2015 studio sessions for <em>&ldquo;The Iceberg: Submerged,&rdquo;</em> identical twins <strong>Evan</strong> and <strong>Tyler Wright</strong> discovered a razor-tight sixteenth-note kick-and-bass rhythmic unison and stop-time ensemble punch where four-string bass and acoustic drums fuse into one single massive instrument—unleashing an unaccompanied bass-and-drums clinic halfway through Disc 2&rsquo;s <em>&ldquo;Twin Frequency.&rdquo;</em> Minutes later at golden hour, 65,000 Forgers hijack Disc 2 closer <em>&ldquo;Empty Arenas&rdquo;</em> to promise Ryan and Cassidy they have the family&rsquo;s back forever right into <strong>Sunset Dinner Intermission #1</strong>.
            </p>
          </div>
        </article>

        <article class="card card-accent-violet">
          <div>
            <div class="badge-row"><span class="badge">Discs 3 &amp; 4 &bull; Two Dedicated Planetarium Discs (21 Songs)</span></div>
            <h3>4. <em>Sanctuary (Moon 1)</em> &amp; <em>Mile Marker 98 (Moon 2)</em> Across Two Starlit Discs</h3>
            <p style="font-size: 0.91rem; color: var(--text-secondary); margin: 0;">
              With all four floodlight towers switched off after Sunset Dinner Intermission #1, <strong>Disc 3 (<em>Sanctuary</em>)</strong> journeys through <em>&ldquo;Escape Velocity (Ad Astra),&rdquo;</em> the unbroken 17:31 Rotunda Trio, <em>&ldquo;Silent Ocean (Mare Tranquillitatis),&rdquo;</em> <em>&ldquo;Goldilocks Zone,&rdquo;</em> and the 120-voice CPI Theatre Company &amp; Choir on <em>&ldquo;Sanctuary: Zero G&rdquo;</em>—pausing for <strong>Planetarium Intermission #2</strong> before <strong>Disc 4 (<em>Mile Marker 98</em>)</strong> unleashes <em>&ldquo;Roche Limit,&rdquo;</em> <em>&ldquo;Fragmentation,&rdquo;</em> Recording #100 <em>&ldquo;Star City: Orbital Ward,&rdquo;</em> <em>&ldquo;Artificial Gravity,&rdquo;</em> <em>&ldquo;Atmosphere,&rdquo;</em> and <em>&ldquo;Twin Moons: Touchdown.&rdquo;</em>
            </p>
          </div>
        </article>

        <article class="card card-accent-emerald">
          <div>
            <div class="badge-row"><span class="badge">Disc 5 &bull; Living-Room Sanctuary &amp; 0:44 Electric Crash-In</span></div>
            <h3>5. Six Acoustic <em>Our Own Frequency</em> Songs Into <em>&ldquo;After the Show&rdquo;</em></h3>
            <p style="font-size: 0.91rem; color: var(--text-secondary); margin: 0;">
              Under two warm amber spotlights with Ryan&rsquo;s chair locked flush against Cassidy&rsquo;s black grand piano, brother and sister perform six bare piano-and-acoustic-guitar songs—announcing the end of global road touring and unveiling the annual free <strong>Blacksburg Summer Festival</strong> (starting August 2017) before <em>&ldquo;Brother&rsquo;s Keeper,&rdquo;</em> <em>&ldquo;Safe Person,&rdquo;</em> and <em>&ldquo;Still Your Safe Person.&rdquo;</em> Staying in those two spotlights right &ldquo;after the show&rdquo; of their acoustic duo set, <em>&ldquo;After the Show&rdquo;</em> plays forty-four seconds acoustic before Tyler&rsquo;s gated drum fill crashes the full stadium band back in!
            </p>
          </div>
        </article>

        <article class="card card-accent-gold">
          <div>
            <div class="badge-row"><span class="badge">Disc 6 &bull; Two False Endings &amp; The True Ending (Song #69)</span></div>
            <h3>6. Operation Anvil&rsquo;s <em>&ldquo;Electric Color&rdquo;</em> Into Crimson Node &amp; 300 Horns on <em>&ldquo;The Flight Path&rdquo;</em></h3>
            <p style="font-size: 0.91rem; color: var(--text-secondary); margin: 0;">
              After Forger Nation&rsquo;s thunderous takeover of <em>&ldquo;Neon on the Huckleberry Trail,&rdquo;</em> Disc 6 delivers two back-to-back false endings: first the pitch-black blackout of <em>&ldquo;Last Bus Home,&rdquo;</em> then all 300 Marching Forgers retaking the stage in the dark for seventy-seven seconds of mystery 1980s rock-and-brass overture into the 1:40 reveal of <em>&ldquo;Electric Color.&rdquo;</em> And even after Cassidy shouts <em>&ldquo;Goodnight!&rdquo;</em>, none of the 300 Marching Forgers leave the risers—as Charlottesville labelmates <strong>Crimson Node</strong> roll out in CPI Maroon and Burnt Orange cotton tees with dual drum kits and dual wheelchair rigs to join all 300 Marching Forgers on Song #69, <em>&ldquo;The Flight Path.&rdquo;</em>
            </p>
          </div>
        </article>
      </div>
    </section>

    <!-- COMPANION REIGNITION & HOMECOMING ERA RELEASES -->
    <section id="companion-releases" class="section-block" aria-labelledby="crucible-quartet-heading">
      <div class="section-header">
        <span class="eyebrow">The 2015–2017 Reignition &amp; 30th-Anniversary Homecoming Cycle</span>
        <h2 id="crucible-quartet-heading">Companion Releases in RaggieSoft Engine Room</h2>
        <p style="margin: 0; color: var(--text-secondary);">
          Explore the complete comeback and homecoming chapter surrounding May 21, 2016—from 2015&rsquo;s studio return <em>Reignition</em> and the out-of-state arena tour document <em>Reignition Live</em> to the 16-song campus archival anthology <em>The Forger&rsquo;s Call</em>.
        </p>
      </div>

      <div class="grid-2">
        ${companionCards
          .map((c) => {
            const art = c.album?.artwork || crucibleCoverUrl;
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
              <span>Open in RaggieSoft Engine Room ↗</span>
            </a>
          </div>
        </article>`;
          })
          .join('\n')}
      </div>
    </section>

    <!-- INTERACTIVE 6-DISC / 69-SONG COMPLETE CONCERT DOSSIER -->
    <section id="complete-track-dossier" class="section-block" aria-labelledby="crucible-master-tracklist-heading">
      <div class="section-header">
        <span class="eyebrow">Complete Track-by-Track Concert Ledger &bull; Discs 1–6 (${tracks.length} Songs)</span>
        <h2 id="crucible-master-tracklist-heading">Complete 6-Disc Concert Setlist &amp; Listening Guide</h2>
        <p style="margin: 0; color: var(--text-secondary);">
          Filter by disc, open any disc&rsquo;s dedicated page via its cover artwork on the right, or search any song title, act name, or stage story below.
        </p>
      </div>

      <!-- Progressive-Enhancement Filter Controls (powered by cosmic-client.js) -->
      <div class="boxset-filter-bar" role="region" aria-label="Filter Live at the Crucible songs by disc or keyword">
        <div class="boxset-disc-tabs" role="toolbar" aria-label="Filter by Compact Disc">
          <button type="button" class="boxset-tab-btn is-active" data-boxset-disc-filter="all" aria-pressed="true">
            All 6 Discs (${tracks.length})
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
            <span>Filter songs or stage stories:</span>
          </label>
          <input
            type="search"
            id="boxset-track-search"
            class="boxset-search-input"
            placeholder="Try Ignition, John & Erin, Twin Frequency, Ad Astra, After the Show, Huckleberry..."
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
    <section class="hero-card" aria-labelledby="crucible-closing-cta" style="text-align: center;">
      <span class="eyebrow">Two Front-Row Perspectives &bull; Onstage &amp; Section 104, Row A</span>
      <h2 id="crucible-closing-cta">Listen in RaggieSoft Engine Room &amp; Read Both Companion Novels</h2>
      <p class="lead" style="margin-left: auto; margin-right: auto;">
        Stream the live recordings with synchronized sing-along lyrics in RaggieSoft Engine Room, then experience May 21, 2016 from both sides of the fifty-yard line: Ryan O&rsquo;Connell&rsquo;s onstage view in <em>The Stardust Engine</em> and sophomore Jordan Fuller&rsquo;s accessible front-row view in <em>The Eleventh Child</em>.
      </p>
      <div class="btn-row" style="justify-content: center;">
        <a
          href="${CRUCIBLE_LISTENING_URL}"
          class="btn btn-primary"
          style="font-size: 1rem; padding: 0.8rem 1.45rem;"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i class="ph-bold ph-headphones" aria-hidden="true"></i>
          <span>Open Live at the Crucible in RaggieSoft Engine Room! ↗</span>
        </a>
        <a
          href="https://books.raggiesoft.com/stardust-engine/book-6-reignition-live-at-the-crucible-2015-2016/chapter-1-live-at-the-crucible-may-21-2016/part-1-protocol-t-10-the-15m-lockout-operation-anvil"
          class="btn btn-gold"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i class="ph-bold ph-book-open" aria-hidden="true"></i>
          <span>Read Ryan&rsquo;s Onstage POV (Book 6) ↗</span>
        </a>
        <a
          href="https://books.raggiesoft.com/aubrie/spring-semester-2016/live-at-the-crucible-senior-commencement/part-1-the-crucible-shuttle-the-forger-nation-tailgate"
          class="btn"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i class="ph-bold ph-users" aria-hidden="true"></i>
          <span>Read Jordan&rsquo;s Section 104 POV ↗</span>
        </a>
      </div>
    </section>
  `;

  return renderCosmicShell({
    title: 'Live at the Crucible | 6-Disc Live Concert Dossier',
    description:
      'Complete 6-disc, 12-act, 69-song dossier for The Stardust Engine\'s May 21, 2016 Live at the Crucible concert album. Stream & read lyrics free!',
    canonicalPath: '/live-at-the-crucible',
    ogImage: crucibleOgImage,
    sidebarHtml,
    mobileDrawerExtraHtml,
    bodyHtml
  });
}

/**
 * Generates dedicated standalone SEO-slugged webpages for all 5 compact discs in
 * *Live at the Crucible* (`/live-at-the-crucible/disc-1-...` through `disc-5-...`).
 *
 * @param {Array<any>} stardustAlbums - Stardust Engine entries from `catalog.json`.
 * @returns {Array<{ discNum: number, route: string, relFile: string, html: string }>}
 */
export function renderLiveAtTheCrucibleDiscPages(stardustAlbums) {
  const { tracks, discs, totalHumanRuntime, crucibleCoverUrl } =
    buildCrucibleModel(stardustAlbums);

  return discs.map((disc, idx) => {
    const prevDisc = idx > 0 ? discs[idx - 1] : null;
    const nextDisc = idx < discs.length - 1 ? discs[idx + 1] : null;
    const firstPlayable = disc.tracks.find((t) => Boolean(t.isPlayable));
    const targetTrack = firstPlayable || disc.tracks[0];
    const discStreamUrl = `${CRUCIBLE_LISTENING_URL}?track=${encodeURIComponent(targetTrack?.fileName || '')}`;

    const { sidebarHtml, mobileDrawerExtraHtml } = buildCrucibleNavigation({
      discs,
      totalTrackCount: tracks.length,
      totalHumanRuntime,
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
          <span>${escapeHtml(disc.meta.standaloneLabel || 'Open Standalone Disc Album')} ↗</span>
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

    const highlightsHtml =
      Array.isArray(disc.meta.sessionHighlights) && disc.meta.sessionHighlights.length > 0
        ? `
    <section class="section-block" aria-labelledby="crucible-disc-${disc.discNum}-highlights-heading">
      <div class="section-header">
        <span class="eyebrow">Behind Disc ${disc.discNum} &bull; Live Stage Highlights</span>
        <h2 id="crucible-disc-${disc.discNum}-highlights-heading">Three Defining Moments on ${escapeHtml(disc.meta.shortTitle)}</h2>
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
      .map((tr) => renderCrucibleTrackRowHtml(tr, disc.discNum))
      .join('\n');

    const pagerHtml = `
    <nav class="disc-pager-grid" aria-label="Navigate between Live at the Crucible discs">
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
      <a href="/live-at-the-crucible" class="disc-pager-card">
        <img
          src="${escapeHtml(crucibleCoverUrl)}"
          alt="Live at the Crucible 6-disc live concert album cover"
          class="disc-pager-thumb"
          width="60"
          height="60"
          loading="lazy"
        />
        <div>
          <span style="display:block;font-size:0.74rem;font-weight:800;color:var(--accent-cyan);text-transform:uppercase;">Master 6-Disc Concert Overview</span>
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
    <div class="callout-box card-accent-cyan" role="note" aria-label="Story-World Concert Archive Notice" style="margin-top: 0; margin-bottom: 1.25rem; padding: 0.9rem 1.2rem;">
      <p style="margin: 0; font-size: 0.87rem; color: var(--text-secondary);">
        <i class="ph-duotone ph-planet" aria-hidden="true"></i>
        <strong>Story-World Multimedia Concert Dossier:</strong> <em>The Stardust Engine</em>, <em>Commonwealth Polytechnic Institute (CPI)</em>, and <em>The Crucible</em> exist exclusively in the fictional <strong>Ocean View Archives</strong> &amp; <strong>Engine Room Records</strong> universe by Michael P. Ragsdale. Explore all ${disc.tracks.length} live songs and lyrics on Disc ${disc.discNum} online inside <a href="${escapeHtml(discStreamUrl)}" target="_blank" rel="noopener noreferrer"><strong>RaggieSoft Engine Room</strong></a>.
      </p>
    </div>

    <nav class="disc-breadcrumb" aria-label="Breadcrumb">
      <a href="/live-at-the-crucible"><i class="ph-bold ph-microphone-stage" aria-hidden="true"></i> Live at the Crucible (6-Disc Live Album)</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page">${escapeHtml(disc.meta.shortTitle)}</span>
    </nav>

    <!-- DEDICATED DISC HERO SHOWCASE -->
    <section class="hero-card" aria-labelledby="crucible-disc-page-hero-heading">
      <div class="boxset-hero-grid">
        <div class="boxset-hero-art-col">
          <a href="${escapeHtml(discStreamUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Open ${escapeHtml(disc.meta.shortTitle)} in RaggieSoft Engine Room">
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
          <span class="eyebrow">Live at the Crucible &bull; Disc ${disc.discNum} of ${discs.length} &bull; May 21, 2016</span>
          <h1 id="crucible-disc-page-hero-heading">${escapeHtml(disc.meta.headline)}</h1>

          <div class="badge-row">
            <span class="badge"><i class="${escapeHtml(disc.meta.iconClass)}" aria-hidden="true"></i> ${escapeHtml(disc.meta.eraBadge)}</span>
            <span class="badge"><i class="ph-duotone ph-music-notes" aria-hidden="true"></i> ${disc.tracks.length} Live Songs</span>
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
              <span>Open Disc ${disc.discNum} at RaggieSoft Engine Room! (${disc.tracks.length} Songs) ↗</span>
            </a>
            ${standaloneBtnHtml}
            ${companionBookBtnHtml}
            <a href="/live-at-the-crucible" class="btn">
              <i class="ph-bold ph-arrow-left" aria-hidden="true"></i>
              <span>All 6 Discs Concert Overview</span>
            </a>
          </div>
        </div>
      </div>

      <!-- Mobile / Tablet Quick-Jump Disc Bar -->
      <nav class="mobile-disc-strip" aria-label="Switch between Live at the Crucible disc pages">
        <a href="/live-at-the-crucible" class="btn" style="padding: 0.4rem 0.75rem; font-size: 0.8rem;">All 6 Discs</a>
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
    <section class="section-block" aria-labelledby="crucible-disc-${disc.discNum}-tracklist-heading">
      <div class="section-header">
        <span class="eyebrow">Disc ${disc.discNum} Track-by-Track Stage Notes &bull; ${disc.tracks.length} Songs (${escapeHtml(disc.runtimeFormatted)})</span>
        <h2 id="crucible-disc-${disc.discNum}-tracklist-heading">Complete Setlist Dossier: ${escapeHtml(disc.meta.shortTitle)}</h2>
        <p style="margin: 0; color: var(--text-secondary);">
          Open any song below to stream live audio or read full lyrics and stage banter in RaggieSoft Engine Room.
        </p>
      </div>

      <div class="boxset-filter-bar" role="region" aria-label="Filter songs on Disc ${disc.discNum}">
        <div class="boxset-search-row">
          <label for="boxset-track-search" class="boxset-search-label">
            <i class="ph-bold ph-magnifying-glass" aria-hidden="true"></i>
            <span>Filter Disc ${disc.discNum} songs or stage stories:</span>
          </label>
          <input
            type="search"
            id="boxset-track-search"
            class="boxset-search-input"
            placeholder="Search titles, acts, or stage stories on Disc ${disc.discNum}..."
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

    const relFile = `live-at-the-crucible/${disc.meta.slug || `disc-${disc.discNum}`}/index.html`;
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
