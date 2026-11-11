WARHAMMER 40,000 SOLO RPG — RELEASE 3.1 QA REPORT
Дата: 2026-11-09T12:24:57.018Z
Node: v22.16.0

PASS — Smoke/regression suite
PASS syntax app.js
PASS syntax content/armor.js
PASS syntax content/asset-inventory.js
PASS syntax content/assets-availability.js
PASS syntax content/assets.js
PASS syntax content/classes.js
PASS syntax content/codex-lore.js
PASS syntax content/codex.js
PASS syntax content/companions.js
PASS syntax content/dialogues.js
PASS syntax content/enemies.js
PASS syntax content/factions.js
PASS syntax content/intent.js
PASS syntax content/items.js
PASS syntax content/locations.js
PASS syntax content/npcs.js
PASS syntax content/presets.js
PASS syntax content/quests.js
PASS syntax content/rules-lore.js
PASS syntax content/talents.js
PASS syntax content/weapons.js
PASS syntax core/events-bus.js
PASS syntax core/rng.js
PASS syntax core/state.js
PASS syntax engine/audit.js
PASS syntax engine/scene.js
PASS syntax engine/triggers.js
PASS syntax rules/checks.js
PASS syntax rules/conditions.js
PASS syntax rules/damage.js
PASS syntax rules/difficulty.js
PASS syntax rules/effects.js
PASS syntax systems/campaign-director.js
PASS syntax systems/campaign-modes.js
PASS syntax systems/combat.js
PASS syntax systems/companion-bonds.js
PASS syntax systems/companions.js
PASS syntax systems/continuity.js
PASS syntax systems/corruption.js
PASS syntax systems/dialogue.js
PASS syntax systems/expansion.js
PASS syntax systems/expeditions.js
PASS syntax systems/faction-council.js
PASS syntax systems/field-condition.js
PASS syntax systems/intent.js
PASS syntax systems/inventory.js
PASS syntax systems/investigation.js
PASS syntax systems/journal.js
PASS syntax systems/living-sector.js
PASS syntax systems/operation-briefing.js
PASS syntax systems/quests.js
PASS syntax systems/repeat.js
PASS syntax systems/reputation.js
PASS syntax systems/resolver.js
PASS syntax systems/sector-command.js
PASS syntax systems/tactical-command.js
PASS syntax systems/talents-active.js
PASS syntax systems/talents.js
PASS syntax systems/time.js
PASS syntax ui/cutscenes.js
PASS syntax ui/dice-roll.js
PASS syntax ui/hotkeys.js
PASS syntax ui/lore-primer.js
PASS syntax ui/modals.js
PASS syntax ui/panels.js
PASS syntax ui/render.js
PASS syntax ui/save-slots.js
PASS syntax ui/settings.js
PASS syntax ui/sounds.js
PASS syntax ui/tutorial.js
PASS syntax content/campaigns/ch10_silentRoute.js
PASS syntax content/campaigns/ch11_15_continuation.js
PASS syntax content/campaigns/ch1_silentForge.js
PASS syntax content/campaigns/ch2_sealedSector.js
PASS syntax content/campaigns/ch3_warpHeart.js
PASS syntax content/campaigns/ch4_ordoJudgment.js
PASS syntax content/campaigns/ch5_afterJudgment.js
PASS syntax content/campaigns/ch6_newHive.js
PASS syntax content/campaigns/ch7_ashProtocol.js
PASS syntax content/campaigns/ch8_resonanceArchive.js
PASS syntax content/campaigns/ch9_witnessLedger.js
PASS syntax content/campaigns/chapter-expansions.js
PASS syntax content/campaigns/registry.js
PASS conditional choice gates support evidence, operative pressure, district stability and NPC trust
PASS all script src paths exist
PASS all campaign registries are present
[AUDIT] Все кампании валидны.
PASS campaign audit reports no structural errors
PASS chapters IX and X are registered, audited, and have cinematic entries
PASS chapter transitions route from VII to VIII to IX to X without resetting the campaign
PASS chapter VII–X have role-specific procedures and do not promote suspicions to proof
PASS effect idempotency prevents duplicate credit, HP, XP, evidence and consequence rewards
PASS old Chapter V epilogue no longer calls Guardsman or Astartes an Inquisitor
PASS melee uses Strength while ranged attacks use Dexterity, and plasma heat has a one-action recovery
PASS combat UI shows compatible typed reserve instead of disabling reload for every non-generic ammo type
PASS campaign effects survive save/load and new state carries appliedEffectIds
PASS all ready-made character presets point to known classes
PASS presets no longer duplicate NPC names
PASS renamed presets keep their class and lore
PASS chapter II shadow encounter is linked from the catacombs
PASS chapter III has a playable accept/reject choice for the Warp Heart
PASS new campaign initializes character, starting scene and save
PASS save and load round-trip preserves campaign and character
PASS corrupt primary save recovers the valid backup without overwriting it with corrupt data
PASS manual archive slots have bounded keys and classify empty, valid and corrupt slots safely
PASS manual archive slot recovers a validated backup after primary corruption
PASS manual slot serialisation validates before writing and archive release increments the save schema
PASS manual archive modal exposes Escape/backdrop dismissal and cleans its keyboard listener
PASS importGame restores a valid downloaded JSON into an active campaign after confirmation
PASS exportGame creates a downloadable JSON with the supported save envelope
PASS each ready-made character class enters its intended opening scene
PASS chapter III can be started and enters its registered opening scene
PASS d20 checks stay within 1–20 and produce a known result category
PASS healing and damage respect HP boundaries
PASS inventory add/remove and item ownership work
PASS inventory refuses invalid or excessive removal without mutating quantity
PASS invalid location in a save does not crash neighbor lookup
PASS invalid combat target does not consume ammunition
PASS new campaign resets companion roster and one-time dialogue effects
PASS setting Lyra recruitment flag adds exactly one companion
PASS companion wound recovery removes Lyra from active list then restores her
PASS NPC attitude clamps at both ends and rumor access follows trust thresholds
PASS dialogue onEnter greetings execute and node rewards cannot be farmed by revisiting
PASS saving and loading preserves NPC attitude and companion condition
PASS legacy save migration supplies missing NPC, companion and dialogue fields
PASS Lyra joins through the full existing recruitment dialogue branch
PASS dialogue requirement gates locked topics and check routes success/failure branches
PASS free-action parser maps supported verbs to resolvers and handles unknown text safely
PASS partial old save is normalized and unsafe campaign/combat references are repaired
PASS save with a combat whose enemies are all defeated is normalized out of combat mode
PASS malformed save is rejected without overwriting the active character when no valid backup exists
PASS loading a partial legacy save clears stale dialogue and combat from the previous session
PASS chapter I automatic transition enters chapter II through its special target
PASS special restart target opens new-campaign modal instead of treating it as a scene id
PASS last stand falls back to the active chapter opening scene
PASS moveTo safely refuses movement when the current location is invalid
PASS command bar is not rendered anywhere
PASS all chapter II endings offer Chapter III continuation and new-campaign restart
PASS Chapter III opening adapts to prior evidence and the fallen ending
PASS all Chapter III scenes are graph-reachable from the opening scene
PASS Chapter III continuation target starts warpHeart at wh_boot
PASS Gate Voice dialogue is connected to the gate and remains absent from global NPCs
PASS Gate Voice dialogue cannot be launched from unrelated campaign scenes
PASS Kral personal memory tree is available to Cassius Varro from the Shadow scene
PASS Kral personal memory tree is blocked if another class merely uses Cassius name
PASS Kral personal memory tree is blocked for other heroes
PASS Shadow dialogue avoids falsely calling Kral the teacher of other heroes
PASS Gate Voice dialogue addresses all character classes neutrally
PASS Chapter III authored combat scenes are reachable, return safely, and cannot be farmed
PASS all existing Chapter III scene references and campaign dialogue references pass audit
PASS chapter IV is registered and starts at oj_boot
PASS all three chapter III endings offer continuation into chapter IV
PASS chapter IV continuation target starts ordoJudgment at oj_boot
PASS chapter IV oj_boot text adapts to chapter III ending flags
PASS chapter IV truth report names only evidence flags actually known to the character
PASS chapter IV has all required scenes and choices are not broken
PASS chapter IV audit passes without structural errors
PASS side quest definitions are registered with unique ids
PASS patrol quest scenes exist and start scene is reachable
PASS servo skull quest scenes exist and start scene is reachable
PASS false relic quest scenes exist and start scene is reachable
PASS side quest flags are registered in FLAG_REGISTRY
PASS chapter II new scenes are present and reachable
PASS chapter II new flags are registered in FLAG_REGISTRY
PASS chapter II audit passes with new scenes
PASS shadow deal adds corruption and clues
PASS artifact choice: take vs destroy vs leave changes flags
PASS all three classes have talent trees with three branches
PASS every talent node has required fields (id, level, type)
PASS active talents have activeId and correspond to ACTIVE_TALENTS entry
PASS taking a passive talent applies its effect and is idempotent
PASS only one talent per level can be taken
PASS talent of next level can still be taken after one per level
PASS taking an active talent records it and shows in getActiveTalents
PASS branch specialization triggers after three talents in one branch
PASS active talent cannot be reused in the same combat
PASS bestiary flags initialize on new campaign and on combat start
PASS bestiary preserves seen enemies across save/load
PASS legacy save migration adds empty seenEnemies field
PASS choice_made event is logged to journal
PASS journalLine handles choice entries without errors
PASS chapter III has three distinct gate outcomes
PASS gate outcome flags are registered
PASS wh_retreat offers two paths: contain or abandon
PASS wh_contain sets gateContained, wh_abandon sets gateAbandoned
PASS chapter IV oj_verdict has separate verdicts for abandon, corruption, and heart
PASS sf_end has class-specific text for guardsman
PASS sf_end has class-specific text for spaceMarine
PASS sf_end has class-specific text for inquisitor
PASS sf_final_talk: inquisitor knows Kral
PASS sf_final_talk: guardsman does not know Kral
PASS wh_ending_heart uses class-specific whoYouWere
PASS sd_records_read: Cassius sees personal line, others do not
PASS sd_records_anomaly exists and sets knowsKralTimeAnomaly
PASS knowsKralTimeAnomaly is registered
PASS sd_records_read sends player to anomaly when taking folder
PASS oj_krall_fate explains anomaly if player knows it
PASS chapter V is registered and starts at wh5_boot
PASS chapter V has all required scenes
PASS chapter V audit passes
PASS chapter V continuation target starts afterJudgment at wh5_boot
PASS chapter IV oj_final offers chapter V continuation
PASS chapter V picks branch based on character state
PASS chapter V closes its arc but keeps the continuing campaign open
PASS campaign completion stays false while Chapter IV/V transitions continue the story
PASS cutscenes avoid universal or absolute class lore claims
PASS enemy aliases remain balanced rather than contradicting duplicate profiles
PASS repair kit fixes both jam and plasma overheat but is not consumed on a healthy weapon
PASS combat victory gives faction-specific reputation and never creates an undefined loot item
PASS enemies without loot produce an empty-drop message, not an undefined item
PASS enemy catalogue has complete faction/stat metadata and chapter XP rewards avoid the old oversized spikes
PASS lore pass avoids presenting Warp voice as an independently verified statement
PASS lore pass separates anonymous accusations, temporal anomalies and Warp-voice claims from verified facts
PASS scene entry advances time
PASS combat scenes do not advance time twice
PASS level 10 talents are active abilities
PASS new active talents exist in ACTIVE_TALENTS
PASS Word of Inquisitor makes human enemies skip turn
PASS Volley fires twice at the same target
PASS Emperor Wrath requires HP < 50%
PASS Chapter V offers Lyra departure scene if she is angry
PASS Lyra departure scene sets lyraLeaves and lyraAngryAtYou
PASS Lyra forgive scene sets lyraForgiven
PASS wh5_branch_continue offers Lyra departure if she is angry
PASS lyraForgiven is registered in FLAG_REGISTRY
PASS visual effect functions are available
PASS sound module is available
PASS procedural sound settings initialize with controllable defaults
PASS chapter VI is registered and starts at wh6_intro
PASS chapter VI has all required scenes
PASS chapter VI audit passes
PASS chapter VI continuation target starts newHive at wh6_intro
PASS chapter V offers chapter VI continuation
PASS chapter VI flags are registered
PASS chapter VI first choice sets one of three route flags
PASS settings module is available
PASS settings initialize with defaults
PASS legacy sound-disabled settings migrate once to the new audio defaults without changing visual preferences
PASS setSetting and toggleSetting work
PASS procedural Web Audio engine schedules music and effects locally with no network dependency
PASS audio can be muted globally or by context and sound category
PASS codex has settings tab
PASS cutscene module is available
PASS all chapters have cutscenes
PASS every campaign has a complete cinematic and all three classes receive distinct scene perspective
PASS cinematic perspective is framed as character interpretation, not new proof or canon fact
PASS cutscenes use their scene-specific local sound profiles and respect cutscene mute settings
PASS cutscene progress duration follows the actual typewriter duration and lifecycle cleans listeners
PASS cutscene has title, subtitle and lines
PASS cutscene seen flag works
PASS chapter VI has three distinct investigation branches
PASS chapter VI flags are registered
PASS chapter VI lower branch sets flags
PASS chapter VI admin branch sets flags
PASS chapter VI tech branch sets flags
PASS chapter VI first choice goes to three different branches
PASS chapter VI audit passes with new branches
PASS Orks and Chaos cannot be neutral
PASS Inquisitor has positive Inquisition reputation
PASS Mechanicus is suspicious of Inquisitor
PASS Space Marine has positive Astartes reputation
PASS all ten ready-made characters have unique preset-specific opening text
PASS preset selection persists presetId in the created character
PASS location icon registry is active and duplicate portrait key is removed
PASS missing optional location PNGs use embedded symbols and are not preloaded
PASS sound can be toggled off and on without altering game mechanics
PASS the local HTML entrypoint does not require remote font services
PASS a stale chapter cutscene callback cannot overwrite a newer campaign
PASS investigation subsystem registers evidence and deduction catalogs
PASS new world initializes an empty investigation dossier
PASS evidence can be recorded once and duplicate scene visits do not duplicate it
PASS deduction is blocked until every required piece of evidence is collected
PASS administrative deduction requires three independent sources and creates a conditional flag
PASS XI Legion connection remains explicitly a hypothesis, not a confirmed fact
PASS investigation evidence and deductions survive save normalization
PASS chapter I links dossier submission only to the evidence-based deduction
PASS temporal anomaly deduction is based on archive evidence without claiming a cause
PASS chapter II has an evidence-dossier route gated by chapter I preparation
PASS chapter IV chronology evidence route is gated by a recorded deduction
PASS evidence effect IDs and deduction flags are all registered
PASS killing the cultist does not falsely record that the player heard the testimony
PASS eleven symbols do not automatically prove a link to the lost XI Legion
PASS investigation panel renders collected evidence and available deduction controls
PASS chapter II opening does not claim cultist testimony when player killed him before talking
PASS scene hint does not advertise removed free-text controls
PASS continuity system is loaded and visible in navigation
PASS continuity initializes district, faction and NPC relationship state
PASS setting an evidence-based story flag changes the world once, without duplicate farming
PASS structured consequence IDs are idempotent
PASS story decisions are recorded with scene, chapter and category
PASS investigation link network unlocks only when all relevant evidence is present
PASS hypothesis network preserves XI Legion uncertainty
PASS formal interrogation requires a met NPC and matching evidence
PASS formal interrogation saves a bounded result and cannot be repeated for free
PASS Magos Hest alibi interrogation explicitly separates statement from proven alibi
PASS NPC dialogue choices are persisted as memory and decisions
PASS world and faction reactions persist after saving and loading old/new schema
PASS legacy save without continuity state migrates conservatively and preserves existing flags
PASS chapter transition records a summary and shows the continuity note only once
PASS campaign ending profile distinguishes warp acceptance, closed gates and unresolved breach
PASS chapter VI dossier and warp-data descriptions do not overstate unproven guilt or ritual origin
PASS chapter VI has four gated alternative endings and all routes are audited
PASS recorded endings do not duplicate and remain in campaign continuity
PASS default ending profile is recorded when the campaign uses endingFromProfile
PASS new continuity view renders without needing a free-text field
PASS new campaign remains local, excludes AI integrations and free-text entry while audio is optional
PASS every scene in every campaign is reachable from its chapter entry through at least one declared choice path
PASS all scenes in chapters XI–XV are reachable from their opening scenes and every class has a gated procedure
PASS class-gated options in every new chapter are visible only to the matching class
PASS Release 3.1 main-menu emblem is an SVG centered in a square frame on desktop and mobile
PASS New Game+ is gated by the completed campaign archive
PASS tutorial is wired into the local entrypoint and can be skipped or opened again
PASS save files have explicit format metadata and backup-aware import/export actions
PASS operational campaign director survives save/load and migrates old saves safely
PASS prayer narration stays immersive and does not state a canonical miracle as objective fact
PASS prayer lowers corruption only after a successful will check and is limited to once per game day
PASS crash stress: 250 malformed-but-recognizable save payloads normalize safely
PASS crash stress: evidence and deductions remain idempotent under repeated actions
PASS balance simulation samples 10,000 actual d20 checks per class and 30,000 damage rolls
PASS technical closure of the Warp seam is not recorded as faith and carries separate chapter-IV consequences
PASS all four Chapter X endings continue to Chapter XI and do not prematurely close the campaign
PASS all expanded gameplay panels render without a browser DOM or runtime exception
PASS all optional operation destinations exist in the location registry
PASS doctrine progression unlocks at levels 3/6/9/12, applies once, and persists
PASS operation cannot start away from its destination and cannot repeat its reward
PASS failed operation leaves uncertainty explicit and still resolves only once
PASS exploration renderer works; invalid and duplicate actions do not farm progress
PASS NPC contacts require a meeting, create memory and cannot be repeated the same day
PASS Lyra personal quest is gated, grants one reward and cannot be farmed
PASS armory enforces class access and verifies weapon catalog before purchase
PASS enemy tactical profiles are defined, hidden until analysis, and cover tactics are explicit
PASS combat round counter advances after an enemy phase without leaking combat state
PASS tactical aim and cover have distinct, bounded combat states
PASS local campaign workshop accepts a valid draft and rejects a missing target scene
PASS map respects evidence gate and only permits registered adjacent movement
PASS no duplicate lore flag keys and in-game claims are labelled as unverified
PASS new expansion state is preserved on round-trip and legacy saves are normalized
PASS visual beats degrade gracefully when a referenced optional image is absent
PASS lore-specific class and armory content avoids treating campaign inventions as universal canon
PASS ammunition bought from the quartermaster integrates with the existing reload economy
PASS location registry contains one canonical chapel key and preserves its sanctuary metadata
PASS each class has four doctrines so all milestone points through level 12 can be spent
PASS an evidence bonus recognizes dossier evidence IDs as well as story flags
PASS visual release 1.5 provides the Imperial Archive theme, scene fallback, mobile state drawer and reduced-motion support
PASS corruption ending text is role-neutral and does not assert Tzeentch identity as independently proven
PASS scene illustration fallback stays immersive without pretending missing user assets are present

Result: 345 passed, 0 failed.

[Talents] Талант "inq-int-1" недоступен (уровень 10, нужен 2, или уже взят)
[Talents] Талант "inq-pur-1" недоступен (уровень 2, нужен 2, или уже взят)

PASS — Chapter-specific opening encounters and class-sensitive narration
PASS 15 chapters have distinct optional combat routes, enemy assignments, chapter hooks, class-sensitive narration and safe post-combat continuation.

PASS — Scene engine regression: invalid chapters and skipIf order
Scene engine regression: invalid destinations preserve active chapter; skip conditions are evaluated once before side effects.

PASS — Warhammer 40,000 lore consistency guardrails
Lore consistency: Ordos, Astra Militarum, Deathwatch, homebrew rules, local geography, XI Legion hypothesis and Warp ambiguity are explicitly distinguished.

PASS — Visible artwork, centered sigil, typography and beginner lore onboarding
PASS visuals/onboarding: visible local artwork, SVG-aligned cross, coherent typography, lore primer and first-run flow.

PASS — Field fatigue, stress, trauma, rest and save migration
Field condition: normalization, time-based fatigue, check penalties, injury recovery, combat restriction and save migration — PASS.

PASS — Release 3.1 menu, standalone settings and document-relative art paths
Release 3 UI: main menu, standalone help/settings, keyboard combat controls, local art URLs and accessibility — PASS.

PASS — Release package structure and README/root cleanup
PASS release package structure: project root is tidy; auxiliary tools and reports are organized; asset snapshot is clearly scoped to packaged files.

PASS — Quest progression / reward integrity
Quest integrity: duplicate source prevented; failed quests cannot be revived or rewarded; bounds validated.

PASS — Named objective state machine / migration-safe progress
Quest objectives: order, deduplication, explicit completion/failure, skipped-path notation and effect integration — PASS.

PASS — Authored campaign quest-objective coverage
Quest content: 8 quests; 24 named objective keys; no legacy counter-based progress — PASS.

PASS — Campaign director / class checks / world pressure
Campaign director integrity: bounded pressure, idempotent evidence, scene log, choice counter, role bonuses, panel render — PASS.

PASS — Strategic fronts / field incidents / achievement integrity
PASS sector command: deterministic field incidents, one-time resolution, achievement unlock, strategic front panel, save-safe clock.

PASS — Living sector / companion bonds / faction blocs / operation briefing / tactical suppression
PASS new systems: dynamic sector, logistics, companion bonds, faction blocs, operation planning/reporting, suppression and UI rendering.

PASS — Repeatable field expeditions / daily lockout / bounded rewards
PASS expeditions: location gate, cost, rewards, time advance, daily lockout and rendering.

PASS — Tzeentch daemon lore / Pink Horror split and reward integrity
PASS lore combat: Pink Horror splits into two Blue Horrors once; no duplicate XP/loot; aliases use the correct Warp tactics profile.

PASS — Timekeeping / multi-day rollover
Time integrity: minute/hour rollover, multi-day advance and invalid deltas — PASS.

PASS — Campaign graph / all story paths audit
[AUDIT] Все кампании валидны.
Scenarios=15; scenes=365; choices=671; edges=744; classGates=49; auditErrors=0; unreachable=0; brokenTargets=0; dynamicTextErrors=0
Report: ./docs/reports/FULL_PATH_AND_BRANCH_AUDIT.md

PASS — Cutscene coverage audit
Cutscene audit PASS: campaigns=15, roleVariants=45, classIntros=3, missing=0, errors=0
Report: ./docs/reports/CUTSCENE_AUDIT_RELEASE_3_0.md

PASS — Cutscene stress / overlay and keyboard-listener leaks
Cutscene stress: 51 scenarios passed; 0 leaked overlays; 0 leaked keyboard listeners.

PASS — Local script and stylesheet references
HTML local resources checked: 88
Missing HTML local resources: 0
PASS: every local script and stylesheet referenced by index.html exists.

PASS — Complete 126-file asset inventory and catalog behavior
PASS asset inventory: 126 registered (121 images + 5 audio).
PASS registry coverage: 121 image paths + 5 audio paths connected.
INFO packaged asset binaries: 16/126 expected files currently in this working copy; Windows importer resolves the remainder from D:\game\wh40_testvers\assets.
INFO current runtime availability manifest: 16/126 expected files marked available.

PASS — Render all asset-gallery cards against real availability and simulated full import
PASS dynamic gallery rendering: all 126 records rendered; 16 local media files get real src elements, missing user-owned files avoid dead requests.
PASS simulated full import: 121 image elements + 5 playable OGG tracks.
PASS category filters, Russian search and three Ordo Codex image cards.

PASS — Windows source-asset importer / manifest / report contract
PASS asset importer contract: reads 126-entry inventory, copies from the requested Windows source, regenerates availability map, reports missing files and runs before launch.
NOTE: PowerShell execution itself requires Windows; this test checks the importer contract from the build environment.

PASS — Included custom artwork integrity
PASS custom image packaged and referenced: market.jpg (594185 bytes)
PASS custom image packaged and referenced: promzone.jpg (560818 bytes)
PASS custom image packaged and referenced: temple.jpg (592089 bytes)
PASS custom image packaged and referenced: sealed.jpg (464895 bytes)
PASS custom image packaged and referenced: catacombs.jpg (427168 bytes)
PASS legacy backgrounds are packaged; supplied PNGs are mapped to relevant chapters/locations.

PASS — Local ambient soundtrack assets and routing
PASS local ambient track: imperial-archive.ogg (96134 bytes)
PASS local ambient track: hive-industrial.ogg (97412 bytes)
PASS local ambient track: cathedral-crypt.ogg (95570 bytes)
PASS local ambient track: warp-disturbance.ogg (96472 bytes)
PASS local ambient track: combat-underscore.ogg (102858 bytes)
PASS ambient soundtrack routing, loop playback, settings integration, user-gesture unlock, and offline-only playback.

PASS — Asynchronous image-loader regression
[ASSETS] предзагрузка: 137 файлов
[ASSETS] предзагрузка: 137 файлов
PASS image-loader regression: active scene refreshes once after async assets load; boot screen avoids unnecessary rerenders.

PASS — Offline-only / no remote script and AI dependency check
PASS offline integrity: no external script/stylesheet/font dependencies; no external AI/API calls in the core gameplay path.

PASS — Image path inventory (diagnostic)
WARHAMMER 40,000 SOLO RPG — ASSET CHECK
Active image paths requested by browser: 10
Active files present: 10
Active files missing: 0
Optional art paths retained for recovery: 117
Optional files present: 7
Optional art files not supplied in this package: 110

Active files present:
- assets/backgrounds/catacombs.jpg
- assets/backgrounds/industrial-cathedral-user.png
- assets/backgrounds/market-user.png
- assets/backgrounds/market.jpg
- assets/backgrounds/promzone.jpg
- assets/backgrounds/ritual-chamber-user.png
- assets/backgrounds/sealed-gates-user.png
- assets/backgrounds/sealed.jpg
- assets/backgrounds/temple-user.png
- assets/backgrounds/temple.jpg

Missing active files (must be empty):
- none

Optional artwork not supplied:
- assets/armor/carapace.png
- assets/armor/flak-armor.png
- assets/armor/light-plate.png
- assets/armor/power-armor.png
- assets/avatars/enemy/cult-leader.png
- assets/avatars/enemy/cultist.png
- assets/avatars/enemy/daemonette.png
- assets/avatars/enemy/heretic-marine.png
- assets/avatars/enemy/ork.png
- assets/avatars/enemy/pdf.png
- assets/avatars/enemy/renegade.png
- assets/avatars/enemy/servitor.png
- assets/avatars/npc/hest.png
- assets/avatars/npc/kane.png
- assets/avatars/npc/lyra.png
- assets/backgrounds/archive.png
- assets/backgrounds/barracks.png
- assets/backgrounds/catacombs.png
- assets/backgrounds/combat.png
- assets/backgrounds/forbidden.png
- assets/backgrounds/lift.png
- assets/backgrounds/market.png
- assets/backgrounds/morgue.png
- assets/backgrounds/node.png
- assets/backgrounds/promzone.png
- assets/backgrounds/sealed.png
- assets/backgrounds/servitorium.png
- assets/backgrounds/techchapel.png
- assets/backgrounds/temple.png
- assets/backgrounds/tunnel.png
- assets/backgrounds/warehouse.png
- assets/branding/boot.png
- assets/branding/logo.png
- assets/branding/seal.png
- assets/chaos-gods/khorne.png
- assets/chaos-gods/nurgle.png
- assets/chaos-gods/slaanesh.png
- assets/chaos-gods/tzeentch.png
- assets/classes-icons/guardsman.png
- assets/classes-icons/inquisitor.png
- assets/classes-icons/spaceMarine.png
- assets/classes/guardsman.png
- assets/classes/inquisitor.png
- assets/classes/spaceMarine.png
- assets/conditions/bleed.png
- assets/conditions/corruption.png
- assets/conditions/cover.png
- assets/conditions/fatigue.png
- assets/conditions/fear.png
- assets/conditions/inspire.png
- assets/conditions/jam.png
- assets/conditions/poison.png
- assets/conditions/stun.png
- assets/factions/arbites.png
- assets/factions/astartes.png
- assets/factions/chaos.png
- assets/factions/ecclesiarchy.png
- assets/factions/imperium.png
- assets/factions/inquisition.png
- assets/factions/mechanicus.png
- assets/factions/militarum.png
- assets/factions/orks.png
- assets/inquisition/ordo-hereticus.png
- assets/inquisition/ordo-malleus.png
- assets/inquisition/ordo-xenos.png
- assets/items/ammo.png
- assets/items/amulet.png
- assets/items/fragment.png
- assets/items/medkit.png
- assets/items/repair.png
- assets/items/seal.png
- assets/items/wax.png
- assets/legions/loyalist/blood-angels.png
- assets/legions/loyalist/dark-angels.png
- assets/legions/loyalist/imperial-fists.png
- assets/legions/loyalist/iron-hands.png
- assets/legions/loyalist/raven-guard.png
- assets/legions/loyalist/salamanders.png
- assets/legions/loyalist/space-wolves.png
- assets/legions/loyalist/ultramarines.png
- assets/legions/loyalist/white-scars.png
- assets/legions/traitor/alpha-legion.png
- assets/legions/traitor/death-guard.png
- assets/legions/traitor/emperors-children.png
- assets/legions/traitor/iron-warriors.png
- assets/legions/traitor/night-lords.png
- assets/legions/traitor/sons-of-horus.png
- assets/legions/traitor/thousand-sons.png
- assets/legions/traitor/word-bearers.png
- assets/legions/traitor/world-eaters.png
- assets/portraits/guardsman-brek.png
- assets/portraits/guardsman-kane.png
- assets/portraits/guardsman-lyra.png
- assets/portraits/inquisitor-mara.png
- assets/portraits/inquisitor-varro.png
- assets/portraits/inquisitor-vorn.png
- assets/portraits/marine-acheron.png
- assets/portraits/marine-cato.png
- assets/portraits/marine-draco.png
- assets/portraits/marine-io.png
- assets/scenes/cult-truth.png
- assets/scenes/cultist-meeting.png
- assets/scenes/eleven-marks.png
- assets/scenes/sealed-door.png
- assets/weapons/bolter.png
- assets/weapons/chainsword.png
- assets/weapons/improvised.png
- assets/weapons/lasgun.png
- assets/weapons/laspistol.png
- assets/weapons/plasma.png

Policy: unavailable portrait/icon artwork is stored as optionalFile and not requested by the browser; scenes show fallback UI. User-provided five backgrounds and legacy location backgrounds remain active.

PASS — JavaScript syntax: 113 .js/.cjs files passed node --check.

PASS — Local HTTP launcher smoke test
PASS launcher HTTP 200: / (6241 bytes)
PASS launcher HTTP 200: /index.html (6241 bytes)
PASS launcher HTTP 200: /js/app.js (76020 bytes)
PASS launcher HTTP 200: /css/style.css (100109 bytes)
PASS launcher HTTP 200: /css/style-release-2-2.css (20794 bytes)
PASS launcher HTTP 200: /css/lore-ui-overhaul.css (5447 bytes)
PASS launcher HTTP 200: /js/ui/lore-primer.js (14455 bytes)
PASS launcher HTTP 200: /assets/backgrounds/market.jpg (594185 bytes)
PASS launcher HTTP 200: /assets/backgrounds/promzone.jpg (560818 bytes)
PASS launcher HTTP 200: /assets/backgrounds/temple.jpg (592089 bytes)
PASS launcher HTTP 200: /assets/backgrounds/sealed.jpg (464895 bytes)
PASS launcher HTTP 200: /assets/backgrounds/catacombs.jpg (427168 bytes)
PASS launcher HTTP 200: /assets/backgrounds/market-user.png (2575615 bytes)
PASS launcher HTTP 200: /assets/backgrounds/industrial-cathedral-user.png (2414662 bytes)
PASS launcher HTTP 200: /assets/backgrounds/temple-user.png (2500386 bytes)
PASS launcher HTTP 200: /assets/backgrounds/sealed-gates-user.png (2354969 bytes)
PASS launcher HTTP 200: /assets/backgrounds/ritual-chamber-user.png (2109620 bytes)
PASS launcher HTTP 200: /assets/backgrounds/docks.png (2414662 bytes)
PASS launcher HTTP 200: /assets/audio/imperial-archive.ogg (96134 bytes)
PASS launcher HTTP 200: /assets/audio/hive-industrial.ogg (97412 bytes)
PASS launcher HTTP 200: /assets/audio/cathedral-crypt.ogg (95570 bytes)
PASS launcher HTTP 200: /assets/audio/warp-disturbance.ogg (96472 bytes)
PASS launcher HTTP 200: /assets/audio/combat-underscore.ogg (102858 bytes)
PASS all five local soundtrack files are served by the offline launcher as audio/ogg
PASS missing optional asset returns a controlled HTTP 404 (UI fallback is tested separately)
PASS all ten packaged image files and the beginner-lore module are served locally with valid content types
PASS launcher uses loopback-only URL and serves the included user artwork

ASSET DIAGNOSTIC — 10 active files present, 0 active files missing; 110 optional art files not supplied. Optional art uses fallbacks and is not requested by the browser.

SUMMARY
Passing test groups/checks: 31
Failures: 0
STATUS: PASS — all executed automated suites passed; review the asset diagnostic, lore matrix, and browser E2E report for environmental/resource limitations.
