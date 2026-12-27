/**
 * @license MIT
 * ============================================================================
 * src/renderers/pages-live-at-the-crucible.mjs — The Stardust Engine
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW (100-LEVEL JAVASCRIPT & STATIC HTML GUIDE):
 * What is this file?
 *   This ES Module compiles the complete public showcase website on
 *   `stardust.raggiesoft.com` for The Stardust Engine's career-spanning
 *   5-disc, 10-act, 60-song live concert recording, *Live at the Crucible*
 *   (recorded Saturday, May 21, 2016 inside Commonwealth Polytechnic
 *   Institute's 65,000-seat stadium in Blacksburg, Virginia):
 *
 *   1. `renderLiveAtTheCruciblePage(stardustAlbums)` (`/live-at-the-crucible`):
 *      Master 5-disc live concert overview featuring a 100% flush-left
 *      interior sidebar (`left: 0`), the May 21, 2016 event clock (`4:00 PM`
 *      Tailgate, `5:00 PM` Gates, `6:00–8:05 PM` Half 1, `8:05–8:40 PM`
 *      35-Minute Sunset Halftime Intermission, `8:40–11:18 PM` Half 2), an
 *      uncropped 5-disc sleeve gallery, 6 defining concert highlights, and
 *      all 60 songs grouped across Discs 1–5 with a Sunset Halftime divider
 *      between Disc 2 and Disc 3!
 *   2. `renderLiveAtTheCrucibleDiscPages(stardustAlbums)`
 *      (`/live-at-the-crucible/disc-1-...` through `disc-5-...`):
 *      Generates a dedicated SEO-slugged webpage for each of the 5 live
 *      compact discs, complete with its own 1:1 album cover hero, multi-
 *      paragraph concert essay, 3 disc-specific stage highlights, per-song
 *      jump links in the flush-left sidebar, live keyword search, and
 *      Previous / Next disc navigation.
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
    eraBadge: '6:00–6:58 PM • Acts I & II (Half 1)',
    accentClass: 'card-accent-gold',
    iconClass: 'ph-duotone ph-lightning',
    headline:
      'Disc 1 — Live at the Crucible: The Anvil Strike (Acts I & II)',
    coverArtUrl:
      'https://assets.raggiesoft.com/engine-room-records/artists/the-stardust-engine/2016-live-at-the-crucible-the-anvil-strike/album-art.jpg',
    ogImageUrl:
      'https://assets.raggiesoft.com/stardust-engine/images/live-at-the-crucible/disc-1-alma-mater-without-the-leash-og.jpg',
    coverAlt:
      'Cover artwork for Live at the Crucible: The Anvil Strike (Disc 1) by The Stardust Engine — showing 6:00 PM golden-hour Blue Ridge sunlight, twin maroon-and-orange stage pyrotechnics, and 300 CPI Marching Forgers behind the band',
    seoTitle: 'Disc 1: The Anvil Strike | Live at the Crucible',
    seoDescription:
      'Explore Disc 1 of Live at the Crucible (The Anvil Strike, 14 tracks): 300 CPI Marching Forgers, Without the Leash restorations & The Holly Trilogy!',
    summary:
      'Kicks off at 6:00 PM in warm Blacksburg sunlight as all 300 uniformed members of the CPI Marching Forgers join Ryan, Cassidy, Evan, and Tyler for "Ignition: The Forger\'s Call," "CPI Tech Triumph," and 300 brass horns answering Cassidy\'s chorus call on "The Stardust Engine"—before unleashing the uncensored Without the Leash rock restorations ("Same Old Song," Cassidy\'s fierce "Out of Time" straight into "Not Your Doll," "Another Night," "Shadow Dancing") and closing on a three-song salute to younger sister Holly O\'Connell ("The Contract," "Fifth Gear," and "The Iceberg: Submerged").',
    standaloneSlug: '2016-live-at-the-crucible-the-anvil-strike',
    standaloneLabel: 'Open Standalone "The Anvil Strike" Live Album',
    companionBookUrl:
      'https://books.raggiesoft.com/stardust-engine/book-6-reignition-live-at-the-crucible-2015-2016/chapter-1-live-at-the-crucible-may-21-2016/part-2-act-i-the-anvil-strike-the-marching-forgers',
    companionBookLabel: 'Read Book 6, Parts 2–3: The Anvil Strike & Without the Leash',
    extendedEssay: [
      'Promptly at 6:00 PM on Saturday, May 21, 2016—after two hours of $5.00 hickory-smoked pulled pork plates in the Forger Nation Tailgate Plaza and zero-fare Blue Ridge Transit Crucible Shuttles rolling nonstop from every commuter lot in Montgomery County—the field-level tunnel gates of The Crucible swung wide. Marching onto the tiered North End-Stage in locked six-to-five formation came all three hundred uniformed brass and percussion players of the Commonwealth Polytechnic Institute Marching Forgers.',
      'Across Act I ("Ignition: The Forger\'s Call," "CPI Tech Triumph," and "The Stardust Engine"), thirty years of hometown loyalty come full circle. Every student musician on those risers knew how a corporate mobile-truck mixer in 1989 had muted Cassidy O\'Connell\'s beloved four-second chorus chime response out of Live in Chicago—so when forty-nine-year-old Cassidy sent her wordless vocal call soaring into the Blacksburg sky, three hundred un-mutable collegiate brass horns blasted her melody back in thunderous unison with her keyboards.',
      'As a twenty-piece Marching Forgers brass and drumline honor guard holds the upper riser beside the five-piece Orbital Crew touring section (ensuring zero pre-recorded backing tracks ever touch a Stardust Engine stage), Act II brings the 2012 Without the Leash studio restorations roaring to life on home turf: Ryan\'s wide-open guitar stacks answering "Same Old Song," Cassidy throwing on her black leather jacket early for a fiery garage-punk "Out of Time" straight into "Not Your Doll" and belting "FOR GOODNESS SAKE!" three times on "Another Night," 1986\'s "Radio Silence," "Shadow Dancing," and "Break the Walls," culminating in a three-song tribute to manager and younger sister Holly O\'Connell ("The Contract" → "Fifth Gear: The Architect\'s Shield" → "The Iceberg: Submerged").'
    ],
    sessionHighlights: [
      {
        badge: 'Tracks 1-01 to 1-03 • 300 CPI Marching Forgers',
        title: 'Three Hundred Brass Horns Answering Cassidy\'s Pride & Joy',
        body: 'From Tyler\'s forged-iron hammer striking his unmuffled brake-drum anvil on "Ignition" to three hundred trumpets, mellophones, and trombones reinforcing Cassidy\'s 1985 chorus synthesizer response on "The Stardust Engine," Act I shakes the Copernicus Hall seismographs.'
      },
      {
        badge: 'Tracks 1-05 to 1-10 • Without the Leash Unleashed Live',
        title: 'Every Muted 1987–1989 Guitar & Rock Vocal Reclaimed',
        body: 'Four years after unsealing Without the Leash, the family plays the uncensored rock arrangements at stadium scale—pairing Cassidy\'s fearless 1987 garage-punk vocal on "Out of Time" directly with "Not Your Doll" and restoring Ryan\'s weeping solos on "Another Night" and "Shadow Dancing."'
      },
      {
        badge: 'Tracks 1-12 to 1-14 • The Holly O\'Connell Trilogy',
        title: 'Saluting the Sister Guarding Stage Left Since Age Sixteen',
        body: 'Pointing straight over at forty-seven-year-old Holly blushing behind her Stage-Left desk, Cassidy leads 65,000 alumni through "The Contract," "Fifth Gear," and "The Iceberg: Submerged"—closing on Evan and Tyler\'s newly discovered one-instrument rhythmic unison!'
      }
    ]
  },
  2: {
    slug: 'disc-2-john-and-erin-empty-arenas',
    shortTitle: 'Disc 2: John & Erin & Empty Arenas',
    shortLabel: 'Disc 2: John & Erin & 52–0',
    eraBadge: '6:58–8:05 PM • Acts III & IV (Half 1 Closer)',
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
      'Explore Disc 2 of Live at the Crucible (Commonwealth Mall, 14 tracks): Chain Reaction\'s 2-min Arena Vamp, all 5 John & Erin songs, Twin Frequency & Empty Arenas!',
    summary:
      'Ignites with the massive two-minute stadium drum-and-sequencer vamp of "Chain Reaction" before presenting the first-ever complete, chronological five-song live performance of Before the Distance: The Story of John & Erin two blocks from Kincaid Hall and Keystone Bridge. Charges through "Hard Reset," "Static," Evan and Tyler\'s one-instrument bass-and-drum rhythmic-unison clinic on "Twin Frequency," the blazing "CPI 52 — VDU 0" scoreboard roar of "Fifty-Two to Nothing," and Half 1\'s golden-hour closer "Empty Arenas"—where 65,000 Forgers hijack the chorus to vow they have the family\'s back forever.',
    standaloneSlug: '2016-live-at-the-crucible-commonwealth-mall',
    standaloneLabel: 'Open Standalone "Commonwealth Mall" Live Album',
    companionBookUrl:
      'https://books.raggiesoft.com/stardust-engine/book-6-reignition-live-at-the-crucible-2015-2016/chapter-1-live-at-the-crucible-may-21-2016/part-3-act-ii-the-orbital-crew-not-your-doll-fifty-two-to-nothing',
    companionBookLabel: 'Read Book 6, Part 3: John & Erin, 52–0 & Sunset Halftime',
    extendedEssay: [
      'Disc 2 captures the second hour of Half 1 as golden Appalachian light slants low across the West Stands toward sunset. Using the band\'s beloved six-minute Extended Arena Mix blueprint from Sunset Boulevard Neon, "Chain Reaction" opens Act III with a massive two-minute building drum, bass, and sequencer vamp that has all sixty-five thousand fans clapping in unbroken unison before the first guitar chord even drops.',
      'Then comes a historic milestone thirty years in the making. Standing literally two blocks south of Kincaid Hall, Keystone Bridge, Commonwealth Mall, and Progress Street NE—and backed on the 120-foot curved screen by newly filmed dramatic scenes starring two young college-age actors who could pass for a nineteen-eighty-six Ryan and Cassidy—The Stardust Engine performs all five chapters of Before the Distance: The Story of John & Erin in chronological order for the first time ever ("Seconds Into Forever" → "Thunder in the Rain" → "Before the Distance" → and the live concert premieres of "Sanctuary in the Storm" and "Not Her").',
      'Act IV turns the stadium floor into an iron foundry: "Hard Reset" and "Static" give way to identical twins Evan and Tyler Wright\'s five-minute hometown clinic on "Twin Frequency: The Rhythm Section"—where Ryan and Cassidy mute their guitar and keyboards completely so four-string bass and acoustic drums fuse into one single thunderous percussive instrument—followed by "No Strings on the Master," "Midnight Drivers," the cathartic "CPI 52 — VDU 0" scoreboard eruption of "Fifty-Two to Nothing," "Steel and Synthetics," and Half 1\'s sunset closer "Empty Arenas." Written in fear in late 1990 when Ryan and Cassidy worried the arenas were dark forever, "Empty Arenas" becomes a joyous sixty-five-thousand-voice promise from Forger Nation right before the 8:05 PM Sunset Halftime Intermission.'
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
        badge: 'Track 2-14 • 7:58 PM Golden-Hour Half 1 Finale',
        title: '65,000 Forgers Turning "Empty Arenas" Into an Unbreakable Vow',
        body: 'No longer afraid of dark venues after 1990, Ryan and Cassidy step back in awe as sixty-five thousand fans take over the chorus of "Empty Arenas" to promise they have the family\'s back forever—priming the crowd for their takeover of "Huckleberry Trail" on Disc 5!'
      }
    ]
  },
  3: {
    slug: 'disc-3-ad-astra-twin-moons-suite',
    shortTitle: 'Disc 3: Ad Astra & Twin Moons Suite',
    shortLabel: 'Disc 3: Ad Astra & Twin Moons',
    eraBadge: '8:40–9:50 PM • Acts V & VI (Half 2 Launch)',
    accentClass: 'card-accent-violet',
    iconClass: 'ph-duotone ph-planet',
    headline:
      'Disc 3 — Live at the Crucible: Twin Moons (Complete 12-Song Planetarium Suite)',
    coverArtUrl:
      'https://assets.raggiesoft.com/engine-room-records/artists/the-stardust-engine/2016-live-at-the-crucible-twin-moons/album-art.jpg',
    ogImageUrl:
      'https://assets.raggiesoft.com/stardust-engine/images/live-at-the-crucible/disc-3-ad-astra-twin-moons-suite-og.jpg',
    coverAlt:
      'Cover artwork for Live at the Crucible: Twin Moons (Disc 3) by The Stardust Engine — showing twin sapphire and molten-crimson moons in a deep-space nebula above 65,000 glowing stadium wristbands',
    seoTitle: 'Disc 3: Twin Moons (12-Song Suite) | Live at the Crucible',
    seoDescription:
      'Explore Disc 3 of Live at the Crucible (Twin Moons, 12 tracks): Escape Velocity (Ad Astra), Plastic Sky, Tidal Lock, Mile Marker 98, Atmosphere & Touchdown!',
    summary:
      'Launching at 8:40 PM in true astronomical darkness right after the 35-minute Sunset Halftime reset, all four stadium floodlight towers stay dark while 65,000 LED wristbands turn The Crucible into a living deep-space nebula for an unbroken 79-minute (78:50), 12-song planetarium journey: Cassidy\'s 6-song Zero-G orbit ("Escape Velocity [Ad Astra]," the continuous 17:32 three-song Planetarium Rotunda suite "Apoapsis" → "Second Apoapsis" → "The Spectrum," Starfield Calibration\'s "Plastic Sky," and "Moon 1: Tidal Lock") balanced 6-and-6 by Ryan\'s Heavy-Friction orbit ("Moon 2: Roche Limit," "Impact [Mile Marker 98]," "Mayday," Engine Room Records\' 100th official 2026 QTAHP recording "Star City: Orbital Ward," Starfield Calibration\'s finalized "Atmosphere" re-entry burn, and "Twin Moons: Touchdown").',
    standaloneSlug: '2016-live-at-the-crucible-twin-moons',
    standaloneLabel: 'Open Standalone "Twin Moons" Live Album',
    companionBookUrl:
      'https://books.raggiesoft.com/stardust-engine/book-6-reignition-live-at-the-crucible-2015-2016/chapter-1-live-at-the-crucible-may-21-2016/part-4-acts-iii-iv-ad-astra-cosmic-tidal-lock-mile-marker-98',
    companionBookLabel: 'Read Book 6, Part 4: Escape Velocity (Ad Astra) & Twin Moons',
    extendedEssay: [
      'Scheduling the thirty-five-minute Sunset Halftime Intermission from 8:05 to 8:40 PM paid a double dividend: Ryan and Cassidy returned from Holly\'s green room completely rested on a fresh Protocol T-10 clock, and Blacksburg\'s 8:28 PM sunset had deepened into pitch-black Appalachian starlight. With all four stadium floodlight towers switched completely off, The Crucible became the largest open-air planetarium dome on Earth.',
      'Without a single word of stage banter, forty-nine-year-old Cassidy stepped alone to the dark center lip of the stage for the first-ever live concert performance of her thirteen-minute-and-three-second progressive rock autobiography, "Escape Velocity (Ad Astra)." From the stark white searchlight bars of Movement I ("The Cage") and Ryan\'s instantaneous master kill-switch Main Engine Cutoff at 6:30—where sixty-five thousand wristbands bloomed simultaneously into a swirling crimson, sapphire, ultraviolet, and solar-gold galaxy—to sixty-five thousand voices roaring "HELD BY THE SUN!" on Movement IV\'s exoplanet arrival, Track 3-01 fulfills a twenty-one-year dream before gliding directly into the unbroken 17:32 Planetarium Rotunda suite ("Apoapsis" → "Second Apoapsis" → "The Spectrum [True Color]"), Starfield Calibration\'s "Plastic Sky," and "Moon 1: Tidal Lock."',
      'Expanded to a perfectly symmetrical twelve-song, seventy-nine-minute (78:50) Red Book CD arc, Ryan\'s six-song Moon 2 orbit confronts the December 10, 1990 Interstate 81 crash across "Moon 2: Roche Limit," "Impact (Mile Marker 98)," and "Mayday: The Intercept"—culminating on Track 3-10 ("Star City: Orbital Ward," honored in the Engine Room Records master ledger as official 2026 recording #100, QTAHP2600100), where Cassidy and all sixty-five thousand Forgers refuse to let Ryan sing his Protocol T-10 survival routine alone, trading every verse and chorus line across seven minutes and twenty-one seconds right before "Atmosphere" ignites their glowing heat-shield re-entry into "Twin Moons: Touchdown."'
    ],
    sessionHighlights: [
      {
        badge: 'Track 3-01 & Tracks 3-02→3-04 • 13:03 Debut & 17:32 Gapless Suite',
        title: '"Escape Velocity (Ad Astra)" Into the Continuous Apoapsis Suite',
        body: 'After 65,000 voices roar "HELD BY THE SUN!" on the live premiere of "Escape Velocity (Ad Astra)," tracks 3-02, 3-03, and 3-04 flow without a seam across 17 minutes and 32 seconds of continuous progressive space-rock—followed by Starfield Calibration\'s "Plastic Sky" and "Moon 1: Tidal Lock."'
      },
      {
        badge: 'Track 3-10 • Catalog Milestone QTAHP2600100 (Song #100)',
        title: 'Ryan, Cassidy & 65,000 Forgers Share Every Line of "Star City: Orbital Ward"',
        body: 'Commemorated as Engine Room Records\' 100th official 2026 QTAHP recording (QTAHP2600100), this 7:21 stadium power ballad transforms Ryan\'s solitary 1990 hospital memory into a three-way vocal exchange as brother, sister, and 65,000 fans trade every four-hour and fifteen-minute survival line.'
      },
      {
        badge: 'Tracks 3-07 to 3-12 • Ryan\'s Moon 2 Orbit & Atmospheric Re-Entry',
        title: 'From "Roche Limit" & Mile Marker 98 Through "Atmosphere" to Touchdown',
        body: 'Even on Ryan\'s heaviest Moon 2 tracks ("Roche Limit," "Impact," and "Mayday"), Cassidy steps up beside her brother on the bridges and harmonies before their finalized Starfield Calibration arrangement of "Atmosphere" burns home into "Twin Moons: Touchdown."'
      }
    ]
  },
  4: {
    slug: 'disc-4-our-own-frequency-after-the-show',
    shortTitle: 'Disc 4: Our Own Frequency & After the Show',
    shortLabel: 'Disc 4: Our Own Frequency',
    eraBadge: '9:50–10:35 PM • Acts VII & VIII',
    accentClass: 'card-accent-emerald',
    iconClass: 'ph-duotone ph-piano-keys',
    headline:
      'Disc 4 — Live at the Crucible: Our Own Frequency (Acts VII & VIII)',
    coverArtUrl:
      'https://assets.raggiesoft.com/engine-room-records/artists/the-stardust-engine/2016-live-at-the-crucible-our-own-frequency/album-art.jpg',
    ogImageUrl:
      'https://assets.raggiesoft.com/stardust-engine/images/live-at-the-crucible/disc-4-our-own-frequency-after-the-show-og.jpg',
    coverAlt:
      'Cover artwork for Live at the Crucible: Our Own Frequency (Disc 4) by The Stardust Engine — showing Ryan O\'Connell fingerpicking acoustic guitar in his manual wheelchair beside Cassidy O\'Connell at her black grand piano under warm living-room spotlights surrounded by 65,000 candlelights',
    seoTitle: 'Disc 4: Our Own Frequency | Live at the Crucible',
    seoDescription:
      'Explore Disc 4 of Live at the Crucible (Our Own Frequency, 9 tracks): 6 bare piano-and-guitar songs, Summer Festival reveal & After the Show\'s 0:44 crash-in!',
    summary:
      'Dims the entire 65,000-seat stadium down to two warm living-room spotlights as Evan, Tyler, and the Orbital Crew step backstage, leaving Ryan\'s manual wheelchair locked hip-to-hip beside Cassidy\'s black grand piano for six bare acoustic-and-piano songs ("Our Own Frequency," "Upright & Amplifier," "Ten Years in the Quiet," "Brother\'s Keeper" with the August 2017 Blacksburg Summer Festival announcement, "Safe Person," and "Still Your Safe Person")—before "After the Show" bridges from 44 seconds of bare piano and six-string straight into Tyler\'s thunderous gated drum fill and the full band\'s electric return on "Echoes in the Wire" and "Worlds Apart."',
    standaloneSlug: '2016-live-at-the-crucible-our-own-frequency',
    standaloneLabel: 'Open Standalone "Our Own Frequency" Live Album',
    companionBookUrl:
      'https://books.raggiesoft.com/stardust-engine/book-6-reignition-live-at-the-crucible-2015-2016/chapter-1-live-at-the-crucible-may-21-2016/part-5-act-v-our-own-frequency-brother-s-keeper-the-summer-festival',
    companionBookLabel: 'Read Book 6, Part 5: Brother\'s Keeper & Summer Festival',
    extendedEssay: [
      'When "Twin Moons: Touchdown" lands safely back in Earth\'s gravity at 9:50 PM, twins Evan and Tyler Wright wrap Ryan and Cassidy in a long hug at center stage and walk off into the wings alongside the entire Orbital Crew. Every towering amplifier stack and orbital truss goes dark until only two warm amber living-room spotlights remain over Cassidy\'s gleaming black acoustic grand piano and Ryan\'s manual wheelchair locked flush against the left side of her bench.',
      'Across Tracks 4-01 through 4-06, sixty-five thousand people turn the loudest college football stadium in Virginia into a pin-drop Blacksburg living room. Returning to the exact Stage-1 piano-and-six-string setup where every song in their lives began on Draper Road in 1979, brother and sister play "Our Own Frequency," "Upright & Amplifier," and a stripped-down acoustic "Ten Years in the Quiet" before Ryan speaks with unfiltered honesty about T10 daily care, human bed-rails, ending global road touring after tonight, and launching the annual free Blacksburg Summer Festival starting August 2017—leading into sixty-five thousand quiet white phone lights on "Brother\'s Keeper," "Safe Person," and "Still Your Safe Person."',
      'Then comes one of the most magical transitions of the entire concert on Track 4-07 ("After the Show"). Staying seated in their two amber spotlights right "after the show" of their six-song acoustic sanctuary set, Ryan and Cassidy play the opening forty-four seconds of their 1989 album closer on bare grand piano and acoustic guitar—until 0:44, when Tyler\'s colossal gated-reverb drum fill detonates out of the dark and the full electric stadium band crashes in with the Without the Leash slower-rocker anthem arrangement, soaring straight into "Echoes in the Wire" and "Worlds Apart"!'
    ],
    sessionHighlights: [
      {
        badge: 'Tracks 4-01 to 4-03 • Back to Draper Road Stage 1',
        title: 'Just a Grand Piano, a Six-String & Sixty-Five Thousand Friends',
        body: 'Never toured upon its quiet Tuesday-morning upload in 2008, Our Own Frequency finally reaches a live audience—"Upright & Amplifier" celebrating the exact piano-first songwriting ritual Ryan and Cassidy have shared since age fifteen and twelve.'
      },
      {
        badge: 'Tracks 4-04 to 4-06 • "We Aren\'t Retiring—Come to Blacksburg!"',
        title: '"Brother\'s Keeper," The Summer Festival & "Still Your Safe Person"',
        body: 'Before "Brother\'s Keeper," Ryan announces the end of exhausting global bus-and-hotel tours and Cassidy unveils the annual August Blacksburg Summer Festival—followed by back-to-back acoustic renditions of "Safe Person" and "Still Your Safe Person."'
      },
      {
        badge: 'Tracks 4-07 to 4-09 • The 0:44 Electric Stadium Crash-In',
        title: '"After the Show" Bridges Acoustic Quiet Into Arena Thunder',
        body: 'Beginning right "after the show" of their acoustic duo set on bare piano and acoustic guitar, "After the Show" erupts at 0:44 on Tyler\'s gated drum fill into a swaying full-band lighter anthem, setting up "Echoes in the Wire" and "Worlds Apart."'
      }
    ]
  },
  5: {
    slug: 'disc-5-saturday-night-lights-operation-anvil',
    shortTitle: 'Disc 5: Saturday Night Lights & Operation Anvil',
    shortLabel: 'Disc 5: Huckleberry & Anvil',
    eraBadge: '10:35–11:18 PM • Acts IX & X (Grand Finale)',
    accentClass: 'card-accent-gold',
    iconClass: 'ph-duotone ph-fire',
    headline:
      'Disc 5 — Live at the Crucible: Operation Anvil (Acts IX & X)',
    coverArtUrl:
      'https://assets.raggiesoft.com/engine-room-records/artists/the-stardust-engine/2016-live-at-the-crucible-operation-anvil/album-art.jpg',
    ogImageUrl:
      'https://assets.raggiesoft.com/stardust-engine/images/live-at-the-crucible/disc-5-saturday-night-lights-operation-anvil-og.jpg',
    coverAlt:
      'Cover artwork for Live at the Crucible: Operation Anvil (Disc 5) by The Stardust Engine — showing blazing fourth-quarter floodlights, sweeping rainbow LED wristbands, 300 Marching Forgers, and midnight fireworks over the Gothic arches',
    seoTitle: 'Disc 5: Operation Anvil | Live at the Crucible',
    seoDescription:
      'Explore Disc 5 of Live at the Crucible (Operation Anvil, 11 tracks): Huckleberry Trail, 300-horn Electric Color & The Flight Path with Crimson Node!',
    summary:
      'Throws all four Ironstone floodlight towers on at 100% fourth-quarter daylight for the concert debut of "Saturday Night Lights: The Crucible," "Progress Street," "Route 1: Midnight Headlights," and Forger Nation\'s spontaneous 65,000-voice takeover of "Neon on the Huckleberry Trail"—sprinting through "Neon Hearts," "My Anchor Holds," "Reignition," "Where the Stars Still Burn," and two unforgettable false endings ("Last Bus Home" into Operation Anvil\'s 300-horn Stadium Rock reclamation of "Electric Color") before welcoming Charlottesville labelmates Crimson Node onto stage alongside all 300 CPI Marching Forgers for the true 60th-song concert finale, "The Flight Path."',
    standaloneSlug: '2016-live-at-the-crucible-operation-anvil',
    standaloneLabel: 'Open Standalone "Operation Anvil" Live Album',
    companionBookUrl:
      'https://books.raggiesoft.com/stardust-engine/book-6-reignition-live-at-the-crucible-2015-2016/chapter-1-live-at-the-crucible-may-21-2016/part-6-act-vi-neon-on-the-huckleberry-trail-saturday-night-lights',
    companionBookLabel: 'Read Book 6, Parts 6–7: Huckleberry Trail & Operation Anvil',
    extendedEssay: [
      'At 10:35 PM, the instant "Worlds Apart" fades out on Disc 4, every massive floodlight bank high atop the east and west Ironstone towers blazes back on at one hundred percent fourth-quarter power. With sixty-five thousand fans holding four fingers high in the night air, Ryan and Cassidy keep a twelve-year promise by playing 2004\'s stadium jump-around anthem "Saturday Night Lights: The Crucible" live at a concert for the very first time—sprinting straight through "Progress Street: Where the Fire Began" and "Route 1: Midnight Headlights."',
      'Then Marcus Vance hands Ryan his twelve-string electric guitar, and without a single word of introduction, Ryan chimes the opening arpeggio of "Neon on the Huckleberry Trail." Primed two and a half hours earlier when they hijacked "Empty Arenas" before Halftime, sixty-five thousand Blacksburg neighbors, students, and alumni—from undergrads in The Anvil to eighty-year-old Class of 1956 alumnus Santa Walt Pendleton at the Section 104 railing—drown out the stage monitors completely, prompting Ryan\'s joyous shout ("Take it, Forger Nation! It\'s yours!") as brother and sister step back and let the valley carry the chorus.',
      'Following "Neon Hearts," candlelight-gold "My Anchor Holds," "Reignition: Lights Up on Progress Street," and the sweeping horizon of "Where the Stars Still Burn," Disc 5 stages two back-to-back false endings before the true 7:17 curtain call. First, Ryan flips his amplifier toggle switch down on "Last Bus Home: Lights Out on Progress Street" (False Ending #1), plunging the stadium into pitch black while all three hundred CPI Marching Forgers file silently back onto the darkened risers under their $300,000 tuition-escrow NDA ("Exercise 87-B") to reclaim "Electric Color" in thirty-tier rainbow glory. And when Cassidy shouts "Goodnight!" at the end of "Electric Color" (False Ending #2), none of the three hundred Marching Forgers pack up their horns: fourteen years after five CPI Ironheads wore UP Navy Blue and Old Gold into Charlottesville\'s Chancellery to introduce Crimson Node right after "Electric Color," Emily Miller, Courtney Evans Miller, Shiloh Brooks, Jessica Brooks, and Rachel Miller take The Crucible stage in CPI Maroon and Burnt Orange cotton tees—while out at the Front-of-House soundboard, overwhelmed producer Matt Miller cries happy tears as Dr. Sarah Miller and Holly O\'Connell (after receiving permission from Sarah and Matt\'s double-tap) kneel on either side of his wheelchair to calm him down together while retiring 27-year veteran engineer Gordy solo-pilots the entire 64-channel stadium soundboard—65,000 Forgers trading chorus lines with Cassidy, Emily, and Courtney at 4:15, Shiloh and Ryan shredding a blazing twin-lead guitar duel at 5:36, and all 300 Marching Forgers closing Song #60 on "The Flight Path."'
    ],
    sessionHighlights: [
      {
        badge: 'Tracks 5-01 to 5-04 • Fourth-Quarter Floodlights & Home',
        title: '"Take It, Forger Nation! It\'s Yours!" on Huckleberry Trail',
        body: 'In out-of-state arenas, 99% of the crowd listened politely to a song about a six-mile paved bike path. Inside The Crucible, sixty-five thousand locals claim "Neon on the Huckleberry Trail" so loudly that Ryan and Cassidy step completely off their mics.'
      },
      {
        badge: 'Tracks 5-09 & 5-10 • Two Back-to-Back False Endings',
        title: '"Last Bus Home" Blackout Into 300-Horn "Electric Color"',
        body: 'After Ryan\'s toggle-switch click on "Last Bus Home" (False Ending #1), three hundred Marching Forgers unleash 77 seconds of mystery 1980s rock-and-brass thunder until 1:40—when Cassidy reveals "Electric Color" and shouts "Goodnight!" (False Ending #2).'
      },
      {
        badge: 'Track 5-11 • The True Ending (7:17 • Song #60 of 60)',
        title: 'Crimson Node, 300 Horns & Gordy\'s Solo Final Mix on "The Flight Path"',
        body: 'When overwhelmed joy leaves Matt crying at the soundboard, Holly receives permission to join Dr. Sarah in calming him down on either side of his chair while retiring engineer Gordy solo-monitors the entire board across Cassidy, Emily, and Courtney\'s 4:15 crowd trade-off and Shiloh & Ryan\'s 5:36 shred!'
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
  const disc3Album = findAlbum('2016-live-at-the-crucible-twin-moons');
  const disc4Album = findAlbum('2016-live-at-the-crucible-our-own-frequency');
  const disc5Album = findAlbum('2016-live-at-the-crucible-operation-anvil');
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
                    aria-label="Listen to ${escapeHtml(tr.title || '')} (Live at the Crucible) in The Listening Room"
                  >
                    <i class="ph-bold ph-headphones" aria-hidden="true"></i>
                    <span>Listen Now ↗</span>
                  </a>`
    : `<a
                    href="${escapeHtml(trackStreamUrl)}"
                    class="btn boxset-track-play-btn"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Read lyrics and stage story for ${escapeHtml(tr.title || '')} in The Listening Room"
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
 * Renders the 8:05–8:40 PM Sunset Halftime Intermission banner placed right
 * between Disc 2 (end of Half 1) and Disc 3 (Half 2 nightfall launch).
 *
 * @returns {string}
 */
function renderSunsetHalftimeBannerHtml() {
  return `
        <aside
          id="sunset-halftime"
          class="callout-box card-accent-gold"
          aria-labelledby="sunset-halftime-heading"
          style="margin: 1.75rem 0; padding: 1.35rem 1.5rem;"
        >
          <div class="badge-row" style="margin-bottom: 0.45rem;">
            <span class="badge"><i class="ph-duotone ph-sun-horizon" aria-hidden="true"></i> 8:05 PM – 8:40 PM EDT &bull; Between Disc 2 &amp; Disc 3</span>
            <span class="badge">Blacksburg Sunset: 8:28 PM</span>
            <span class="badge">Protocol T-10 &amp; Sensory Reset</span>
          </div>
          <h3 id="sunset-halftime-heading" style="font-size: 1.28rem; margin: 0 0 0.45rem;">
            35-Minute Sunset Halftime Intermission — Built Around Human Dignity &amp; True Nightfall
          </h3>
          <p style="margin: 0; font-size: 0.93rem; color: var(--text-secondary); max-width: 78ch;">
            Rather than pushing fifty-two-year-old Ryan O&rsquo;Connell (T10 paraplegia) and forty-nine-year-old Cassidy O&rsquo;Connell (autistic sensory load and cerebral palsy) through a reckless four-and-a-half-hour marathon against Ryan&rsquo;s four-hour care clock, manager Holly O&rsquo;Connell scheduled a relaxed thirty-five-minute halftime break right after <em>&ldquo;Empty Arenas.&rdquo;</em> Fifty feet off Stage Left inside their quiet seventy-degree green room, Ryan and Cassidy reset in total privacy while sixty-five thousand fans stretched their legs along the accessible concourses and watched the 8:28 PM May sun sink behind the Blue Ridge—ensuring Half 2&rsquo;s twelve-song <em>Ad Astra</em> Planetarium Suite launched on Disc 3 under pitch-black mountain stars.
          </p>
        </aside>`;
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
    : 'Open Album at The Listening Room!';

  const overviewNavSectionHtml =
    activeDisc === null
      ? `
        <div class="rs-sidebar-group-heading">On This Concert Page</div>
        <ul class="rs-sidebar-list">
          <li><a href="#overview"><i class="ph ph-compass" aria-hidden="true"></i> May 21, 2016 Event Clock</a></li>
          <li><a href="#disc-pages-gallery"><i class="ph ph-squares-four" aria-hidden="true"></i> 5 Individual Disc Pages</a></li>
          <li><a href="#six-pillars"><i class="ph ph-microphone-stage" aria-hidden="true"></i> 6 Defining Stage Milestones</a></li>
          <li><a href="#sunset-halftime"><i class="ph ph-sun-horizon" aria-hidden="true"></i> 8:05 PM Sunset Halftime</a></li>
          <li><a href="#companion-releases"><i class="ph ph-disc" aria-hidden="true"></i> 2015–2017 Era Releases</a></li>
          <li><a href="#complete-track-dossier"><i class="ph ph-magnifying-glass" aria-hidden="true"></i> Search All ${totalTrackCount} Songs</a></li>
        </ul>

        <div class="rs-sidebar-group-heading">Jump on Page (Discs 1–5)</div>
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
              <span><i class="ph-bold ph-arrow-left" aria-hidden="true"></i> All 5 Discs Concert Overview</span>
              <span class="rs-sidebar-count">${totalTrackCount}</span>
            </a>
          </li>
        </ul>`;

  const dedicatedDiscPagesListHtml = `
        <div class="rs-sidebar-group-heading">Dedicated Disc Pages (1–5)</div>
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
          <i class="ph-duotone ph-microphone-stage" aria-hidden="true"></i> 5-Disc Live Concert Album
        </span>
        <strong class="rs-sidebar-title">Live at the Crucible</strong>
        <p class="rs-sidebar-meta">${discs.length} Discs &bull; 10 Acts &bull; ${totalTrackCount} Songs &bull; ${escapeHtml(totalHumanRuntime)}</p>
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
        <a href="/live-at-the-crucible" class="rs-mobile-disc-pill"${activeDiscNum === null ? ' aria-current="page"' : ''}>All 5</a>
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
      badge: 'Complete 5-Disc Live Album • 60 Songs',
      accent: 'card-accent-gold',
      url: CRUCIBLE_LISTENING_URL,
      blurb:
        'The complete four-and-a-half-hour May 21, 2016 Blacksburg homecoming concert across all 5 discs and 10 acts—linked with all five standalone disc releases via Other Versions in The Listening Room.'
    },
    {
      album: disc1Album,
      title: 'Live at the Crucible: The Anvil Strike',
      badge: 'Standalone Disc 1 Live Album • 14 Songs',
      accent: 'card-accent-gold',
      url: 'https://music.raggiesoft.com/the-stardust-engine/2016-live-at-the-crucible-the-anvil-strike',
      blurb:
        '6:00 PM golden-hour downbeat: all 300 CPI Marching Forgers ("Ignition," "CPI Tech Triumph," "The Stardust Engine"), Without the Leash rock restorations, and the three-song tribute to Holly O\'Connell.'
    },
    {
      album: disc2Album,
      title: 'Live at the Crucible: Commonwealth Mall',
      badge: 'Standalone Disc 2 Live Album • 14 Songs',
      accent: 'card-accent-cyan',
      url: 'https://music.raggiesoft.com/the-stardust-engine/2016-live-at-the-crucible-commonwealth-mall',
      blurb:
        '7:00 PM crimson Appalachian sunset: the two-minute "Chain Reaction" Arena Vamp, all five chapters of The Story of John & Erin in order, Evan & Tyler\'s "Twin Frequency" clinic, "Fifty-Two to Nothing," and "Empty Arenas."'
    },
    {
      album: disc3Album,
      title: 'Live at the Crucible: Twin Moons',
      badge: 'Standalone Disc 3 Live Album • 12 Songs',
      accent: 'card-accent-violet',
      url: 'https://music.raggiesoft.com/the-stardust-engine/2016-live-at-the-crucible-twin-moons',
      blurb:
        '8:40 PM pitch-black mountain nightfall: the unbroken 70-minute, 12-song Twin Moons Planetarium Suite ("Escape Velocity [Ad Astra]," "Plastic Sky," "Moon 1: Tidal Lock," "Impact," "Atmosphere," and "Twin Moons: Touchdown").'
    },
    {
      album: disc4Album,
      title: 'Live at the Crucible: Our Own Frequency',
      badge: 'Standalone Disc 4 Live Album • 9 Songs',
      accent: 'card-accent-emerald',
      url: 'https://music.raggiesoft.com/the-stardust-engine/2016-live-at-the-crucible-our-own-frequency',
      blurb:
        '9:50 PM twin amber spotlights: six bare grand-piano and six-string acoustic songs (including the August 2017 Summer Festival reveal before "Brother\'s Keeper") bridging at 0:44 of "After the Show" into full-band arena thunder.'
    },
    {
      album: disc5Album,
      title: 'Live at the Crucible: Operation Anvil',
      badge: 'Standalone Disc 5 Live Album • 11 Songs',
      accent: 'card-accent-gold',
      url: 'https://music.raggiesoft.com/the-stardust-engine/2016-live-at-the-crucible-operation-anvil',
      blurb:
        '10:35 PM fourth-quarter floodlights & midnight fireworks: "Saturday Night Lights," Forger Nation\'s takeover of "Neon on the Huckleberry Trail," two false endings ("Last Bus Home" & 300-horn "Electric Color"), and the true finale welcoming Crimson Node and all 300 Marching Forgers on "The Flight Path."'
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

      const halftimePrefix = disc.discNum === 3 ? renderSunsetHalftimeBannerHtml() : '';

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
                  <span>Open Disc ${disc.discNum} in The Listening Room ↗</span>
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
        <strong>Story-World Multimedia Concert Dossier:</strong> <em>The Stardust Engine</em>, <em>Commonwealth Polytechnic Institute (CPI)</em>, <em>The Crucible</em>, <em>The Marching Forgers</em>, and <em>Blue Ridge Transit</em> exist exclusively within the fictional <strong>Ocean View Archives</strong> &amp; <strong>Engine Room Records</strong> story world by Michael P. Ragsdale (there is no physical brick-and-mortar venue to visit). Experience the live concert album, complete lyrics, and companion novel chapters online right inside <a href="${CRUCIBLE_LISTENING_URL}" target="_blank" rel="noopener noreferrer"><strong>The Listening Room</strong></a>.
      </p>
    </div>

    <!-- HERO CONCERT DOSSIER SHOWCASE -->
    <section id="overview" class="hero-card" aria-labelledby="crucible-hero-heading">
      <div class="boxset-hero-grid">
        <div class="boxset-hero-art-col">
          <a href="${CRUCIBLE_LISTENING_URL}" target="_blank" rel="noopener noreferrer" aria-label="Open Live at the Crucible at The Listening Room">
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
          <span class="eyebrow">30th-Anniversary Hometown Tour Finale &bull; Saturday, May 21, 2016</span>
          <h1 id="crucible-hero-heading">Live at the Crucible</h1>
          <p style="margin: -0.4rem 0 0.9rem; font-size: 1.05rem; font-weight: 700; color: var(--accent-gold);">
            5-Disc, 10-Act, 60-Song Live Concert Recording &bull; Blacksburg, Virginia
          </p>

          <div class="badge-row">
            <span class="badge"><i class="ph-duotone ph-microphone-stage" aria-hidden="true"></i> ${discs.length}-Disc Live Concert Album</span>
            <span class="badge"><i class="ph-duotone ph-music-notes" aria-hidden="true"></i> ${tracks.length} Live Songs (${escapeHtml(totalHumanRuntime)} Music)</span>
            <span class="badge"><i class="ph-duotone ph-sun-horizon" aria-hidden="true"></i> 4:00 PM Tailgate &bull; 6:00 PM Show &bull; 8:05 PM Sunset Halftime</span>
          </div>

          <p class="lead" style="margin-bottom: 0.95rem;">
            Thirty years after four CPI undergraduates and their sixteen-year-old sister won a 1986 student anthem contest with a garage cassette protected by <strong>Holly O&rsquo;Connell&rsquo;s</strong> famous <code>$1.00</code> Cross-License, <strong>The Stardust Engine</strong> came home to Blacksburg on <strong>Saturday, May 21, 2016</strong> for the final concert of their global touring career.
          </p>
          <p style="font-size: 0.95rem; color: var(--text-secondary); margin: 0 0 1.25rem; max-width: 76ch;">
            Leaving <code>$15,000,000</code> in dynamic-pricing broker markups on the table so 35,000 lower-bowl and accessible terrace seats went strictly at cost to students, faculty, and alumni, Holly opened the Forger Nation Tailgate Plaza at <strong>4:00 PM</strong>, bowl gates at <strong>5:00 PM</strong>, and stage call at <strong>6:00 PM</strong>—building a scheduled <strong>35-minute Sunset Halftime Intermission (8:05–8:40 PM)</strong> right at the two-hour mark for Ryan&rsquo;s Protocol T-10 care and brother-and-sister autistic sensory quiet before Half 2 launched under pitch-black mountain stars.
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
              <span>Listen &amp; Read Lyrics at The Listening Room! (${tracks.length} Songs) ↗</span>
            </a>
            <a
              href="#disc-pages-gallery"
              class="btn btn-gold"
            >
              <i class="ph-bold ph-squares-four" aria-hidden="true"></i>
              <span>Browse All 5 Individual Disc Sleeves ↓</span>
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
        <span class="eyebrow">Five Individual Concert Discs &bull; Dedicated Act-by-Act &amp; Track-by-Track Pages</span>
        <h2 id="crucible-disc-gallery-heading">Open Any Disc&rsquo;s Individual Concert Sleeve &amp; Setlist Booklet</h2>
        <p style="margin: 0; color: var(--text-secondary);">
          Every disc in <em>Live at the Crucible</em> carries its own dedicated concert dossier page—tracing Half 1 across Discs 1 and 2 into the 8:05 PM Sunset Halftime Intermission and Half 2 across Discs 3, 4, and 5.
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
            <div class="badge-row"><span class="badge">Disc 1 &bull; 300 Horns, Without the Leash &amp; Holly&rsquo;s Trilogy</span></div>
            <h3>1. Three Hundred Marching Forgers &amp; Uncensored 1987–1989 Rock Restorations</h3>
            <p style="font-size: 0.91rem; color: var(--text-secondary); margin: 0;">
              Opening at 6:00 PM with all three hundred uniformed members of the <strong>CPI Marching Forgers</strong> blasting Cassidy&rsquo;s 1985 chorus synthesizer response back to her on <em>&ldquo;The Stardust Engine&rdquo;</em> so no mixer could ever mute her call again, Disc 1 brings the uncensored <em>Without the Leash</em> arrangements home to 65,000 fans (<em>&ldquo;Same Old Song,&rdquo;</em> Cassidy&rsquo;s ferocious 1987 garage-punk <em>&ldquo;Out of Time&rdquo;</em> straight into <em>&ldquo;Not Your Doll,&rdquo;</em> <em>&ldquo;Another Night,&rdquo;</em> and <em>&ldquo;Shadow Dancing&rdquo;</em>) before closing on a three-song tribute to younger sister <strong>Holly O&rsquo;Connell</strong> (<em>&ldquo;The Contract&rdquo;</em> → <em>&ldquo;Fifth Gear&rdquo;</em> → <em>&ldquo;The Iceberg: Submerged&rdquo;</em>).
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
            <div class="badge-row"><span class="badge">Tracks 1-14, 2-09 &amp; 2-14 &bull; Twins&rsquo; Signature &amp; Half 1 Vow</span></div>
            <h3>3. Evan &amp; Tyler&rsquo;s One-Instrument Rhythmic Unison &amp; Forger Nation&rsquo;s Vow on <em>&ldquo;Empty Arenas&rdquo;</em></h3>
            <p style="font-size: 0.91rem; color: var(--text-secondary); margin: 0;">
              During the 2015 studio sessions for <em>&ldquo;The Iceberg: Submerged,&rdquo;</em> identical twins <strong>Evan</strong> and <strong>Tyler Wright</strong> discovered a razor-tight sixteenth-note kick-and-bass rhythmic unison and stop-time ensemble punch where four-string bass and acoustic drums fuse into one single massive instrument—unleashing an unaccompanied bass-and-drums clinic halfway through Disc 2&rsquo;s <em>&ldquo;Twin Frequency.&rdquo;</em> Minutes later at sunset, 65,000 Forgers hijack Half 1 closer <em>&ldquo;Empty Arenas&rdquo;</em> to promise Ryan and Cassidy they have the family&rsquo;s back forever right into the <strong>8:05 PM Sunset Halftime Intermission</strong>.
            </p>
          </div>
        </article>

        <article class="card card-accent-violet">
          <div>
            <div class="badge-row"><span class="badge">Disc 3 &bull; 8:40 PM Nightfall &bull; 12 Songs (70:13)</span></div>
            <h3>4. The Symmetrical 12-Song <em>Twin Moons</em> Planetarium Suite</h3>
            <p style="font-size: 0.91rem; color: var(--text-secondary); margin: 0;">
              With all four floodlight towers switched off under pitch-black mountain stars and 65,000 LED wristbands glowing like a deep-space nebula, Disc 3 pairs Cassidy&rsquo;s six-song Zero-G orbit (the 15:33 live debut of <em>&ldquo;Escape Velocity [Ad Astra],&rdquo;</em> <em>&ldquo;Apoapsis,&rdquo;</em> <em>&ldquo;Second Apoapsis,&rdquo;</em> <em>&ldquo;The Spectrum,&rdquo;</em> <em>Starfield Calibration&rsquo;s</em> <em>&ldquo;Plastic Sky,&rdquo;</em> and <em>&ldquo;Moon 1: Tidal Lock&rdquo;</em>) with Ryan&rsquo;s six-song Heavy-Friction orbit (<em>&ldquo;Moon 2: Roche Limit,&rdquo;</em> <em>&ldquo;Impact,&rdquo;</em> <em>&ldquo;Mayday,&rdquo;</em> <em>&ldquo;Star City: Orbital Ward,&rdquo;</em> the finalized <em>Starfield Calibration</em> re-entry burn of <em>&ldquo;Atmosphere,&rdquo;</em> and <em>&ldquo;Twin Moons: Touchdown&rdquo;</em>).
            </p>
          </div>
        </article>

        <article class="card card-accent-emerald">
          <div>
            <div class="badge-row"><span class="badge">Disc 4 &bull; Living-Room Sanctuary &amp; 0:44 Electric Crash-In</span></div>
            <h3>5. Six Acoustic <em>Our Own Frequency</em> Songs Into <em>&ldquo;After the Show&rdquo;</em></h3>
            <p style="font-size: 0.91rem; color: var(--text-secondary); margin: 0;">
              Under two warm amber spotlights with Ryan&rsquo;s chair locked flush against Cassidy&rsquo;s black grand piano, brother and sister perform six bare piano-and-acoustic-guitar songs—announcing the end of global road touring and unveiling the annual free <strong>Blacksburg Summer Festival</strong> (starting August 2017) before <em>&ldquo;Brother&rsquo;s Keeper,&rdquo;</em> <em>&ldquo;Safe Person,&rdquo;</em> and <em>&ldquo;Still Your Safe Person.&rdquo;</em> Staying in those two spotlights right &ldquo;after the show&rdquo; of their acoustic duo set, <em>&ldquo;After the Show&rdquo;</em> plays forty-four seconds acoustic before Tyler&rsquo;s gated drum fill crashes the full stadium band back in!
            </p>
          </div>
        </article>

        <article class="card card-accent-gold">
          <div>
            <div class="badge-row"><span class="badge">Disc 5 &bull; Two False Endings &amp; The True Ending</span></div>
            <h3>6. Operation Anvil&rsquo;s <em>&ldquo;Electric Color&rdquo;</em> Into Crimson Node &amp; 300 Horns on <em>&ldquo;The Flight Path&rdquo;</em></h3>
            <p style="font-size: 0.91rem; color: var(--text-secondary); margin: 0;">
              After Forger Nation&rsquo;s thunderous takeover of <em>&ldquo;Neon on the Huckleberry Trail,&rdquo;</em> Disc 5 delivers two back-to-back false endings: first the pitch-black blackout of <em>&ldquo;Last Bus Home,&rdquo;</em> then all 300 Marching Forgers retaking the stage in the dark for seventy-seven seconds of mystery 1980s rock-and-brass overture into the 1:40 reveal of <em>&ldquo;Electric Color.&rdquo;</em> And even after Cassidy shouts <em>&ldquo;Goodnight!&rdquo;</em>, none of the 300 Marching Forgers leave the risers—as Charlottesville labelmates <strong>Crimson Node</strong> roll out in CPI Maroon and Burnt Orange cotton tees with dual drum kits and dual wheelchair rigs to join all 300 Marching Forgers on Song #60, <em>&ldquo;The Flight Path.&rdquo;</em>
            </p>
          </div>
        </article>
      </div>
    </section>

    <!-- COMPANION REIGNITION & HOMECOMING ERA RELEASES -->
    <section id="companion-releases" class="section-block" aria-labelledby="crucible-quartet-heading">
      <div class="section-header">
        <span class="eyebrow">The 2015–2017 Reignition &amp; 30th-Anniversary Homecoming Cycle</span>
        <h2 id="crucible-quartet-heading">Companion Releases in The Listening Room</h2>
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
              <span>Open in The Listening Room ↗</span>
            </a>
          </div>
        </article>`;
          })
          .join('\n')}
      </div>
    </section>

    <!-- INTERACTIVE 5-DISC / 60-SONG COMPLETE CONCERT DOSSIER -->
    <section id="complete-track-dossier" class="section-block" aria-labelledby="crucible-master-tracklist-heading">
      <div class="section-header">
        <span class="eyebrow">Complete Track-by-Track Concert Ledger &bull; Discs 1–5 (${tracks.length} Songs)</span>
        <h2 id="crucible-master-tracklist-heading">Complete 5-Disc Concert Setlist &amp; Listening Guide</h2>
        <p style="margin: 0; color: var(--text-secondary);">
          Filter by disc, open any disc&rsquo;s dedicated page via its cover artwork on the right, or search any song title, act name, or stage story below.
        </p>
      </div>

      <!-- Progressive-Enhancement Filter Controls (powered by cosmic-client.js) -->
      <div class="boxset-filter-bar" role="region" aria-label="Filter Live at the Crucible songs by disc or keyword">
        <div class="boxset-disc-tabs" role="toolbar" aria-label="Filter by Compact Disc">
          <button type="button" class="boxset-tab-btn is-active" data-boxset-disc-filter="all" aria-pressed="true">
            All 5 Discs (${tracks.length})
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
      <h2 id="crucible-closing-cta">Listen in The Listening Room &amp; Read Both Companion Novels</h2>
      <p class="lead" style="margin-left: auto; margin-right: auto;">
        Stream the live recordings with synchronized sing-along lyrics in The Listening Room, then experience May 21, 2016 from both sides of the fifty-yard line: Ryan O&rsquo;Connell&rsquo;s onstage view in <em>The Stardust Engine</em> and sophomore Jordan Fuller&rsquo;s accessible front-row view in <em>The Eleventh Child</em>.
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
          <span>Open Live at the Crucible in The Listening Room! ↗</span>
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
    title: 'Live at the Crucible | 5-Disc Live Concert Dossier',
    description:
      'Complete 5-disc, 10-act, 60-song dossier for The Stardust Engine\'s May 21, 2016 Live at the Crucible concert album. Stream & read lyrics free!',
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
          alt="Live at the Crucible 5-disc live concert album cover"
          class="disc-pager-thumb"
          width="60"
          height="60"
          loading="lazy"
        />
        <div>
          <span style="display:block;font-size:0.74rem;font-weight:800;color:var(--accent-cyan);text-transform:uppercase;">Master 5-Disc Concert Overview</span>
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
        <strong>Story-World Multimedia Concert Dossier:</strong> <em>The Stardust Engine</em>, <em>Commonwealth Polytechnic Institute (CPI)</em>, and <em>The Crucible</em> exist exclusively in the fictional <strong>Ocean View Archives</strong> &amp; <strong>Engine Room Records</strong> universe by Michael P. Ragsdale. Explore all ${disc.tracks.length} live songs and lyrics on Disc ${disc.discNum} online inside <a href="${escapeHtml(discStreamUrl)}" target="_blank" rel="noopener noreferrer"><strong>The Listening Room</strong></a>.
      </p>
    </div>

    <nav class="disc-breadcrumb" aria-label="Breadcrumb">
      <a href="/live-at-the-crucible"><i class="ph-bold ph-microphone-stage" aria-hidden="true"></i> Live at the Crucible (5-Disc Live Album)</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page">${escapeHtml(disc.meta.shortTitle)}</span>
    </nav>

    <!-- DEDICATED DISC HERO SHOWCASE -->
    <section class="hero-card" aria-labelledby="crucible-disc-page-hero-heading">
      <div class="boxset-hero-grid">
        <div class="boxset-hero-art-col">
          <a href="${escapeHtml(discStreamUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Open ${escapeHtml(disc.meta.shortTitle)} in The Listening Room">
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
              <span>Open Disc ${disc.discNum} at The Listening Room! (${disc.tracks.length} Songs) ↗</span>
            </a>
            ${standaloneBtnHtml}
            ${companionBookBtnHtml}
            <a href="/live-at-the-crucible" class="btn">
              <i class="ph-bold ph-arrow-left" aria-hidden="true"></i>
              <span>All 5 Discs Concert Overview</span>
            </a>
          </div>
        </div>
      </div>

      <!-- Mobile / Tablet Quick-Jump Disc Bar -->
      <nav class="mobile-disc-strip" aria-label="Switch between Live at the Crucible disc pages">
        <a href="/live-at-the-crucible" class="btn" style="padding: 0.4rem 0.75rem; font-size: 0.8rem;">All 5 Discs</a>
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
          Open any song below to stream live audio or read full lyrics and stage banter in The Listening Room.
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
