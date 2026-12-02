WARHAMMER 40,000 SOLO RPG — RELEASE 16.0 QA REPORT
Дата: 2026-11-30T11:20:51.688Z
Node: v24.12.0

FAIL — Smoke/regression suite
PASS syntax app.js
PASS syntax content\armor.js
PASS syntax content\asset-inventory.js
PASS syntax content\assets-availability.js
PASS syntax content\assets.js
PASS syntax content\classes.js
PASS syntax content\codex-lore.js
PASS syntax content\codex.js
PASS syntax content\companions.js
PASS syntax content\dialogues.js
PASS syntax content\enemies.js
PASS syntax content\factions.js
PASS syntax content\intent.js
PASS syntax content\items.js
PASS syntax content\locations.js
PASS syntax content\npcs.js
PASS syntax content\presets.js
PASS syntax content\quests.js
PASS syntax content\rules-lore.js
PASS syntax content\talents.js
PASS syntax content\weapons.js
PASS syntax core\events-bus.js
PASS syntax core\rng.js
PASS syntax core\state.js
PASS syntax engine\audit.js
PASS syntax engine\scene.js
PASS syntax engine\triggers.js
PASS syntax modules\vite-entry.js
PASS syntax rules\checks.js
PASS syntax rules\conditions.js
PASS syntax rules\damage.js
PASS syntax rules\difficulty.js
PASS syntax rules\effects.js
PASS syntax systems\campaign-chronicle.js
PASS syntax systems\campaign-director.js
PASS syntax systems\campaign-modes.js
PASS syntax systems\campaign-story-director.js
PASS syntax systems\combat.js
PASS syntax systems\companion-bonds.js
PASS syntax systems\companions.js
PASS syntax systems\continuity.js
PASS syntax systems\corruption.js
PASS syntax systems\dialogue.js
PASS syntax systems\difficulty.js
PASS syntax systems\expansion.js
PASS syntax systems\expeditions.js
PASS syntax systems\faction-council.js
PASS syntax systems\field-condition.js
PASS syntax systems\imperial-frontier.js
PASS syntax systems\imperial-services.js
PASS syntax systems\imperial-war-council.js
PASS syntax systems\intent.js
PASS syntax systems\inventory.js
PASS syntax systems\investigation.js
PASS syntax systems\journal.js
PASS syntax systems\legacy-campaign.js
PASS syntax systems\living-sector.js
PASS syntax systems\operation-briefing.js
PASS syntax systems\quests.js
PASS syntax systems\repeat.js
PASS syntax systems\reputation.js
PASS syntax systems\resolver.js
PASS syntax systems\sector-command.js
PASS syntax systems\statistics.js
PASS syntax systems\tactical-command.js
PASS syntax systems\talents-active.js
PASS syntax systems\talents.js
PASS syntax systems\time.js
PASS syntax ui\cutscenes.js
PASS syntax ui\dice-roll.js
PASS syntax ui\hotkeys.js
PASS syntax ui\lore-primer.js
PASS syntax ui\modals.js
PASS syntax ui\panels.js
PASS syntax ui\render.js
PASS syntax ui\save-slots.js
PASS syntax ui\settings.js
PASS syntax ui\sounds.js
PASS syntax ui\tutorial.js
PASS syntax content\campaigns\ch10_silentRoute.js
PASS syntax content\campaigns\ch11_15_continuation.js
PASS syntax content\campaigns\ch1_silentForge.js
PASS syntax content\campaigns\ch2_sealedSector.js
PASS syntax content\campaigns\ch3_warpHeart.js
PASS syntax content\campaigns\ch4_ordoJudgment.js
PASS syntax content\campaigns\ch5_afterJudgment.js
PASS syntax content\campaigns\ch6_newHive.js
PASS syntax content\campaigns\ch7_ashProtocol.js
PASS syntax content\campaigns\ch8_resonanceArchive.js
PASS syntax content\campaigns\ch9_witnessLedger.js
PASS syntax content\campaigns\chapter-expansions.js
PASS syntax content\campaigns\registry.js
PASS conditional choice gates support evidence, operative pressure, district stability and NPC trust
PASS all script src paths exist
PASS all campaign registries are present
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
PASS chapter IV is registered and starts at oj_boot
PASS all three chapter III endings offer continuation into chapter IV
PASS chapter IV continuation target starts ordoJudgment at oj_boot
PASS chapter IV truth report names only evidence flags actually known to the character
PASS chapter IV has all required scenes and choices are not broken
PASS side quest definitions are registered with unique ids
PASS patrol quest scenes exist and start scene is reachable
PASS servo skull quest scenes exist and start scene is reachable
PASS false relic quest scenes exist and start scene is reachable
PASS side quest flags are registered in FLAG_REGISTRY
PASS chapter II new scenes are present and reachable
PASS chapter II new flags are registered in FLAG_REGISTRY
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
PASS recorded endings do not duplicate and remain in campaign continuity
PASS default ending profile is recorded when the campaign uses endingFromProfile
PASS new continuity view renders without needing a free-text field
PASS new campaign remains local, excludes AI integrations and free-text entry while audio is optional
PASS every scene in every campaign is reachable from its chapter entry through at least one declared choice path
PASS all scenes in chapters XI–XV are reachable from their opening scenes and every class has a gated procedure
PASS class-gated options in every new chapter are visible only to the matching class
PASS Imperial Gothic main-menu emblem is an SVG centered in a square frame on desktop and mobile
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

Result: 343 passed, 11 failed.

[AUDIT] Найдены проблемы:
=== silentForge ===
  ch1_opening_assault: combat → враг «Среди остановленных прессов раздаётся огонь. Кто-то пытается уничтожить сменные ведомости прежде, чем их увидит следственная группа. Бумага горит быстро — времени мало.» не найден
=== sealedSector ===
  ch2_opening_assault: combat → враг «За гермодверью просыпается охранный сервитор. Его приказ устарел, но оружейные контуры всё ещё активны. Металл скрипит, как будто просыпается от долгого сна.» не найден
=== warpHeart ===
  ch3_opening_assault: combat → враг «Из аварийного коридора вырываются вооружённые фанатики. Их присутствие не доказывает природу аномалии — только непосредственную угрозу, которую нужно остановить сейчас.» не найден
=== ordoJudgment ===
  ch4_opening_assault: combat → враг «Переговоры прерывает попытка вооружённого задержания. Сначала необходимо обезопасить зал. Потом — выяснять, кто отдал приказ и зачем.» не найден
=== afterJudgment ===
  ch5_opening_assault: combat → враг «На маршруте конвоя устроена засада. Нападавшие стремятся задержать доставку. Понятного знака принадлежности они не оставляют.» не найден
=== newHive ===
  ch6_opening_assault: combat → враг «В узком переходе между жилыми ярусами начинается перестрелка. Гражданские укрываются за грузовыми тележками. Крики смешиваются с эхом выстрелов.» не найден
=== ashProtocol ===
  ch7_opening_assault: combat → враг «Патруль сталкивается с ренегатами у аварийного шлюза. Разрушение оборудования может оказаться опаснее самого противника — здесь легко устроить новую аварию.» не найден
=== resonanceArchive ===
  ch8_opening_assault: combat → враг «Охрана архива открывает огонь после сбоя идентификации. До выяснения причин нельзя считать всех защитников предателями. Сначала — выжить, потом — разбираться.» не найден
=== witnessLedger ===
  ch9_opening_assault: combat → враг «Группа вооружённых налётчиков пытается добраться до реестра свидетелей. Сохранить записи и защитить людей одинаково важно — одно без другого теряет смысл.» не найден
=== silentRoute ===
  ch10_opening_assault: combat → враг «В транспортном тоннеле противник перекрывает путь огнём. Положение укрытий и ограниченный обзор важнее поспешного преследования. Здесь легко попасть в перекрёстный огонь.» не найден
=== priceOfEvidence ===
  ch11_opening_assault: combat → враг «Перед совещанием неизвестные пытаются похитить опечатанный пакет доказательств. Содержимое пакета ещё не раскрывает личность заказчика — только то, что за ним охотятся.» не найден
=== rightToMemory ===
  ch12_opening_assault: combat → враг «У хранилища данных срабатывает автономная оборона. Носители и журналы доступа должны пережить столкновение. Иначе расследование потеряет половину оснований.» не найден
=== lastTransport ===
  ch13_opening_assault: combat → враг «Погрузка превращается в бой у рампы. Приоритет — удержать проход и не повредить транспорт с эвакуируемыми. Люди важнее скорости.» не найден
=== beyondHive ===
  ch14_opening_assault: combat → враг «На внешнем перевалочном пункте начинается короткое столкновение. Следы противника следует зафиксировать, не приписывая им неизвестную фракцию без доказательств.» не найден
=== verdictNameless ===
  ch15_opening_assault: combat → враг «Последняя попытка сорвать передачу отчёта вынуждает группу занять оборону. После боя решение должно опираться на собранные факты — а не на страх или спешку.» не найден
FAIL campaign audit reports no structural errors: === silentForge ===
  ch1_opening_assault: combat → враг «Среди остановленных прессов раздаётся огонь. Кто-то пытается уничтожить сменные ведомости прежде, чем их увидит следственная группа. Бумага горит быстро — времени мало.» не найден
=== sealedSector ===
  ch2_opening_assault: combat → враг «За гермодверью просыпается охранный сервитор. Его приказ устарел, но оружейные контуры всё ещё активны. Металл скрипит, как будто просыпается от долгого сна.» не найден
=== warpHeart ===
  ch3_opening_assault: combat → враг «Из аварийного коридора вырываются вооружённые фанатики. Их присутствие не доказывает природу аномалии — только непосредственную угрозу, которую нужно остановить сейчас.» не найден
=== ordoJudgment ===
  ch4_opening_assault: combat → враг «Переговоры прерывает попытка вооружённого задержания. Сначала необходимо обезопасить зал. Потом — выяснять, кто отдал приказ и зачем.» не найден
=== afterJudgment ===
  ch5_opening_assault: combat → враг «На маршруте конвоя устроена засада. Нападавшие стремятся задержать доставку. Понятного знака принадлежности они не оставляют.» не найден
=== newHive ===
  ch6_opening_assault: combat → враг «В узком переходе между жилыми ярусами начинается перестрелка. Гражданские укрываются за грузовыми тележками. Крики смешиваются с эхом выстрелов.» не найден
=== ashProtocol ===
  ch7_opening_assault: combat → враг «Патруль сталкивается с ренегатами у аварийного шлюза. Разрушение оборудования может оказаться опаснее самого противника — здесь легко устроить новую аварию.» не найден
=== resonanceArchive ===
  ch8_opening_assault: combat → враг «Охрана архива открывает огонь после сбоя идентификации. До выяснения причин нельзя считать всех защитников предателями. Сначала — выжить, потом — разбираться.» не найден
=== witnessLedger ===
  ch9_opening_assault: combat → враг «Группа вооружённых налётчиков пытается добраться до реестра свидетелей. Сохранить записи и защитить людей одинаково важно — одно без другого теряет смысл.» не найден
=== silentRoute ===
  ch10_opening_assault: combat → враг «В транспортном тоннеле противник перекрывает путь огнём. Положение укрытий и ограниченный обзор важнее поспешного преследования. Здесь легко попасть в перекрёстный огонь.» не найден
=== priceOfEvidence ===
  ch11_opening_assault: combat → враг «Перед совещанием неизвестные пытаются похитить опечатанный пакет доказательств. Содержимое пакета ещё не раскрывает личность заказчика — только то, что за ним охотятся.» не найден
=== rightToMemory ===
  ch12_opening_assault: combat → враг «У хранилища данных срабатывает автономная оборона. Носители и журналы доступа должны пережить столкновение. Иначе расследование потеряет половину оснований.» не найден
=== lastTransport ===
  ch13_opening_assault: combat → враг «Погрузка превращается в бой у рампы. Приоритет — удержать проход и не повредить транспорт с эвакуируемыми. Люди важнее скорости.» не найден
=== beyondHive ===
  ch14_opening_assault: combat → враг «На внешнем перевалочном пункте начинается короткое столкновение. Следы противника следует зафиксировать, не приписывая им неизвестную фракцию без доказательств.» не найден
=== verdictNameless ===
  ch15_opening_assault: combat → враг «Последняя попытка сорвать передачу отчёта вынуждает группу занять оборону. После боя решение должно опираться на собранные факты — а не на страх или спешку.» не найден

30 !== 0

FAIL chapters IX and X are registered, audited, and have cinematic entries: Expected values to be strictly equal:

1 !== 0

FAIL all existing Chapter III scene references and campaign dialogue references pass audit: Expected values to be strictly deep-equal:
+ actual - expected

+ [
+   'ch3_opening_assault: combat → враг «Из аварийного коридора вырываются вооружённые фанатики. Их присутствие не доказывает природу аномалии — только непосредственную угрозу, которую нужно остановить сейчас.» не найден'
+ ]
- []

FAIL chapter IV oj_boot text adapts to chapter III ending flags: The expression evaluated to a falsy value:

  assert.ok(run(`GAME.story[GAME.story.length-1].text.includes('этот страх ещё не является доказательством')`))

FAIL chapter IV audit passes without structural errors: Expected values to be strictly deep-equal:
+ actual - expected

+ [
+   'ch4_opening_assault: combat → враг «Переговоры прерывает попытка вооружённого задержания. Сначала необходимо обезопасить зал. Потом — выяснять, кто отдал приказ и зачем.» не найден'
+ ]
- []

FAIL chapter II audit passes with new scenes: Expected values to be strictly deep-equal:
+ actual - expected

+ [
+   'ch2_opening_assault: combat → враг «За гермодверью просыпается охранный сервитор. Его приказ устарел, но оружейные контуры всё ещё активны. Металл скрипит, как будто просыпается от долгого сна.» не найден'
+ ]
- []

[Talents] Талант "inq-int-1" недоступен (уровень 10, нужен 2, или уже взят)
[Talents] Талант "inq-pur-1" недоступен (уровень 2, нужен 2, или уже взят)
FAIL chapter V audit passes: Expected values to be strictly deep-equal:
+ actual - expected

+ [
+   'ch5_opening_assault: combat → враг «На маршруте конвоя устроена засада. Нападавшие стремятся задержать доставку. Понятного знака принадлежности они не оставляют.» не найден'
+ ]
- []

FAIL lore pass separates anonymous accusations, temporal anomalies and Warp-voice claims from verified facts: The expression evaluated to a falsy value:

  assert.ok(ch1.includes('подлинность сообщения не подтверждена'))

FAIL chapter VI audit passes: Expected values to be strictly deep-equal:
+ actual - expected

+ [
+   'ch6_opening_assault: combat → враг «В узком переходе между жилыми ярусами начинается перестрелка. Гражданские укрываются за грузовыми тележками. Крики смешиваются с эхом выстрелов.» не найден'
+ ]
- []

FAIL chapter VI audit passes with new branches: Expected values to be strictly deep-equal:
+ actual - expected

+ [
+   'ch6_opening_assault: combat → враг «В узком переходе между жилыми ярусами начинается перестрелка. Гражданские укрываются за грузовыми тележками. Крики смешиваются с эхом выстрелов.» не найден'
+ ]
- []

FAIL chapter VI has four gated alternative endings and all routes are audited: Expected values to be strictly deep-equal:
+ actual - expected

+ [
+   'ch6_opening_assault: combat → враг «В узком переходе между жилыми ярусами начинается перестрелка. Гражданские укрываются за грузовыми тележками. Крики смешиваются с эхом выстрелов.» не найден'
+ ]
- []

FAIL — Chapter-specific opening encounters and class-sensitive narration
silentForge: no enemy profile
sealedSector: no enemy profile
warpHeart: no enemy profile
ordoJudgment: no enemy profile
afterJudgment: no enemy profile
newHive: no enemy profile
ashProtocol: no enemy profile
resonanceArchive: no enemy profile
witnessLedger: no enemy profile
silentRoute: no enemy profile
priceOfEvidence: no enemy profile
rightToMemory: no enemy profile
lastTransport: no enemy profile
beyondHive: no enemy profile
verdictNameless: no enemy profile

PASS — Scene engine regression: invalid chapters and skipIf order
Scene engine regression: invalid destinations preserve active chapter; skip conditions are evaluated once before side effects.

FAIL — Warhammer 40,000 lore consistency guardrails
node:assert:885
    throw err;
    ^

AssertionError [ERR_ASSERTION]: campaign-specific world is separated from published canon
    at Object.<anonymous> (.\tests\lore-consistency.cjs:23:8)
    at Module._compile (node:internal/modules/cjs/loader:1761:14)
    at Object..js (node:internal/modules/cjs/loader:1893:10)
    at Module.load (node:internal/modules/cjs/loader:1481:32)
    at Module._load (node:internal/modules/cjs/loader:1300:12)
    at TracingChannel.traceSync (node:diagnostics_channel:328:14)
    at wrapModuleLoad (node:internal/modules/cjs/loader:245:24)
    at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:154:5)
    at node:internal/main/run_main_module:33:47 {
  generatedMessage: false,
  code: 'ERR_ASSERTION',
  actual: '/* ============================================================\n' +
    '   CONTENT / CODEX-LORE.JS — раздел Кодекса: Легионы и Боги Хаоса\n' +
    '   ------------------------------------------------------------\n' +
    '   Сводки опираются на опубликованный лор Games Workshop.\n' +
    '   Часть имперских сведений намеренно неполна, противоречива или искажена пропагандой.\n' +
    '   События улья Хелдон-Прайм, Сектор IX, местные персонажи, организации и артефакты\n' +
    '   являются авторской кампанией и не относятся к официальной географии или канону.\n' +
    '   Любые намёки на потерянные Легионы, неподтверждённые гипотезы и местные аномалии\n' +
    '   остаются внутриигровыми предположениями и не претендуют на раскрытие канона.\n' +
    '   ============================================================ */\n' +
    '\n' +
    'const CODEX_LEGIONS = {\n' +
    '\n' +
    '  loyalist: [\n' +
    '    {\n' +
    '      id: "dark-angels",\n' +
    '      number: "I",\n' +
    '      name: "Тёмные Ангелы",\n' +
    `      primarch: "Лион Эль'Джонсон",\n` +
    '      status: "Лоялист",\n' +
    '      homeworld: "Калибан",\n' +
    `      desc: "Первый Легион. Древние традиции, скрытая иерархия и долгая тень прошлого. Во время Ереси сыны Льва оказались по разные стороны конфликта. Столетиями Орден преследовал тех, кого называл Падшими. После возвращения Лиона Эль'Джонсона часть прежних врагов была принята как Искуплённые. Не всякий, кто когда-то сражался против своих братьев, остаётся безнадёжным предателем.",\n` +
    '      secret: "Внутренний Круг хранит сведения о расколе, недоступные большинству братьев. Отношение к конкретным Падшим меняется со временем и зависит от обстоятельств. Сводить всех к одному статусу — ошибка."\n' +
    '    },\n' +
    '    {\n' +
    '      id: "white-scars",\n' +
    '      number: "V",\n' +
    '      name: "Белые Шрамы",\n' +
    '      primarch: "Джагатай Хан",\n' +
    '      status: "Лоялист",\n' +
    '      homeworld: "Чогорис",\n' +
    '      desc: "V Легион. Мастера молниеносной войны и степной доктрины. Они бьют быстро, уходят раньше, чем враг успевает перестроиться, и редко принимают бой на чужих условиях. Джагатай Хан считался одним из самых независимых примархов.",\n' +
    '      secret: "Во время Ереси Хан долго взвешивал стороны. Выбор Императора был сделан, но не мгновенно и не без внутренних сомнений."\n' +
    '    },\n' +
    '    {\n' +
    '      id: "space-wolves",\n' +
    '      number: "VI",\n' +
    '      name: "Космические Волки",\n' +
    '      primarch: "Леман Русс",\n' +
    '      status: "Лоялист",\n' +
    '      homeworld: "Фенрис",\n' +
    '      desc: "VI Легион, известный воинскими сагами, фенрисийскими традициями и яростной самостоятельностью. Леман Русс в отдельных источниках описан как оружие Императора против его врагов, но подобные титулы не заменяют контекста конкретных приказов.",\n' +
    '      secret: "Космические Волки возглавили поход на Просперо по приказу, который оказался затронут манипуляциями Хоруса. Это сложный эпизод Ереси, а не доказательство того, что любая версия о судьбе двух потерянных Легионов истинна."\n' +
    '    },\n' +
    '    {\n' +
    '      id: "imperial-fists",\n' +
    '      number: "VII",\n' +
    '      name: "Имперские Кулаки",\n' +
    '      primarch: "Рогал Дорн",\n' +
    '      status: "Лоялист",\n' +
    '      homeworld: "Инвит",\n' +
    '      desc: "VII Легион. Мастера фортификации, осадной войны и упорной обороны. Рогал Дорн руководил укреплением Терры и защитой Императорского Дворца во время Ереси Хоруса, хотя войска предателей в итоге прорвали оборону.",\n' +
    '      secret: "Судьба Дорна после Ереси описывается через противоречивые имперские сообщения: достоверная картина его последних дней неполна, а детали зависят от источника."\n' +
    '    },\n' +
    '    {\n' +
    '      id: "blood-angels",\n' +
    '      number: "IX",\n' +
    '      name: "Кровавые Ангелы",\n' +
    '      primarch: "Сангвиний",\n' +
    '      status: "Лоялист",\n' +
    '      homeworld: "Ваал",\n' +
    '      desc: "IX Легион. Славится благородными идеалами, художественными традициями и трагической борьбой с генетическим наследием. Их примарх Сангвиний почитался многими как один из самых прекрасных сынов Императора и погиб в решающем столкновении с Хорусом.",\n' +
    '      secret: "Сангвиний погиб на борту флагмана Хоруса, пытаясь убить предателя. Его смерть стала символом жертвы Императора."\n' +
    '    },\n' +
    '    {\n' +
    '      id: "iron-hands",\n' +
    '      number: "X",\n' +
    '      name: "Железные Руки",\n' +
    '      primarch: "Феррус Манус",\n' +
    '      status: "Лоялист",\n' +
    '      homeworld: "Медуза",\n' +
    '      desc: "X Легион. Заменяют плоть на металл. Верят, что плоть слаба, а машина — крепка. Их примарх погиб в бою с Фулгримом во время Ереси.",\n' +
    '      secret: "Предания Железных Рук о останках Ферруса Мануса и связанных с ними реликвиях различаются. Не следует утверждать, что конкретный артефакт находится у конкретного подразделения, если источник и период не заданы."\n' +
    '    },\n' +
    '    {\n' +
    '      id: "ultramarines",\n' +
    '      number: "XIII",\n' +
    '      name: "Ультрамарины",\n' +
    '      primarch: "Робаут Гиллиман",\n' +
    '      status: "Лоялист",\n' +
    '      homeworld: "Макрагге",\n' +
    `      desc: "XIII Легион. Один из наиболее организованных Легионов. Робаута Гиллимана считают автором 'Кодекса Астартес' — влиятельного свода военных и организационных принципов для Орденов Астартес после Ереси. Многие Ордены следуют ему, но отдельные сохраняют собственные традиции и отступления от его предписаний.",\n` +
    '      secret: "Гиллиман был тяжело ранен Фулгримом во время Ереси Хоруса и помещён в стазис. Спустя десять тысяч лет он был возвращён к жизни и сейчас является Лордом-командующим Империума — одной из самых влиятельных фигур в галактике."\n' +
    '    },\n' +
    '    {\n' +
    '      id: "salamanders",\n' +
    '      number: "XVIII",\n' +
    '      name: "Саламандры",\n' +
    '      primarch: "Вулкан",\n' +
    '      status: "Лоялист",\n' +
    '      homeworld: "Ноктюрн",\n' +
    '      desc: "XVIII Легион. Саламандры известны ремеслом, огневой мощью и заметным для Астартес вниманием к защите гражданских. Вулкан был могучим примархом; характерная внешность его сынов связана с наследием геносемени и условиями Ноктюрна, а не является мерилом их нравственности.",\n' +
    '      secret: "Вулкан известен как Перпетуал, и его судьба после Ереси связана с легендами о возвращении и поиском артефактов. Предсказания о том, когда именно он вернётся, следует трактовать как пророчество, а не как установленную дату."\n' +
    '    },\n' +
    '    {\n' +
    '      id: "raven-guard",\n' +
    '      number: "XIX",\n' +
    '      name: "Гвардия Ворона",\n' +
    '      primarch: "Корвус Коракс",\n' +
    '      status: "Лоялист",\n' +
    '      homeworld: "Деливеранс (спутник Киавара)",\n' +
    '      desc: "XIX Легион. Специалисты скрытности, разведки, диверсий и точечных ударов. Корвус Коракс вырос среди рабов на Лунае Ликея, позднее переименованной в Деливеранс, и возглавил восстание против правивших шахтами техно-гильдий.",\n' +
    '      secret: "После Ереси Коракс ушёл преследовать предателей в Око Ужаса и не вернулся. Рассказ о его последующих изменениях и встречах передаётся неполными свидетельствами и не должен использоваться как универсальное объяснение неизвестных варп-явлений."\n' +
    '    }\n' +
    '  ],\n' +
    '\n' +
    '  traitor: [\n' +
    '    {\n' +
    '      id: "emperors-children",\n' +
    '      number: "III",\n' +
    '      name: "Дети Императора",\n' +
    '      primarch: "Фулгрим",\n' +
    '      status: "Предатель",\n' +
    '      homeworld: "Хемос",\n' +
    '      desc: "III Легион. Изначально — образец совершенства, эстеты. Их примарх искал идеал во всём. Это привело его к Слаанеш, Богу Излишеств. Теперь они — извращённые существа, ищущие боли и удовольствия.",\n' +
    '      secret: "Клинок, захваченный на Лаэре, содержал сущность, связанную со Слаанеш, и сыграл ключевую роль в падении Фулгрима. Это происходило на фоне гордыни, стремления к совершенству и постепенных решений самого примарха; сводить падение к одной ране или одной просьбе о спасении было бы упрощением."\n' +
    '    },\n' +
    '    {\n' +
    '      id: "iron-warriors",\n' +
    '      number: "IV",\n' +
    '      name: "Железные Воины",\n' +
    '      primarch: "Пертурабо",\n' +
    '      status: "Предатель",\n' +
    '      homeworld: "Олимпия",\n' +
    '      desc: "IV Легион. Мастера осад, укреплений и разрушения. Пертурабо считал, что его достижения и жертвы недооценивали, особенно на фоне других командующих. Обида, жестокие кампании, конфликт с Империумом и влияние Хоруса вместе формировали его путь к предательству; единственной причины не было.",\n' +
    '      secret: "Пертурабо не служит одному конкретному Богу Хаоса, но его судьба связана с Варпом. После Ереси он вознёсся как Демон-Примарх и сейчас действует из Медренгарда, плетя собственные планы против Империума. Его обида на Императора и Дорна не угасла за десять тысяч лет."\n' +
    '    },\n' +
    '    {\n' +
    '      id: "night-lords",\n' +
    '      number: "VIII",\n' +
    '      name: "Повелители Ночи",\n' +
    '      primarch: "Конрад Керз",\n' +
    '      status: "Предатель",\n' +
    '      homeworld: "Нострамо",\n' +
    '      desc: "VIII Легион использовал террор как инструмент войны. Предвидения Конрада Керза усиливали его фатализм, но сами по себе не снимали с него ответственности за пытки и массовые расправы.",\n' +
    '      secret: "Керз позволил ассасину Империума исполнить вынесенный им самому себе приговор. Знание о его предвидениях и мотивах не означает, что нынешнее местонахождение его духа достоверно известно."\n' +
    '    },\n' +
    '    {\n' +
    '      id: "world-eaters",\n' +
    '      number: "XII",\n' +
    '      name: "Пожиратели Миров",\n' +
    '      primarch: "Ангрон",\n' +
    '      status: "Предатель",\n' +
    '      homeworld: "Нуцерия",\n' +
    '      desc: "XII Легион. Гвозди Мясника — импланты, усиливавшие агрессию и причинявшие постоянную боль. Ангрон считал поступок Императора на Нуцерии предательством: его забрали, не дав ему погибнуть рядом с товарищами-гладиаторами.",\n' +
    '      secret: "Ангрон вознёсся как Демон-Примарх Кхорна. Он вечно в ярости, но не может найти покоя."\n' +
    '    },\n' +
    '    {\n' +
    '      id: "death-guard",\n' +
    '      number: "XIV",\n' +
    '      name: "Гвардия Смерти",\n' +
    '      primarch: "Мортарион",\n' +
    '      status: "Предатель",\n' +
    '      homeworld: "Барбарус",\n' +
    '      desc: "XIV Легион. Выносливые воины, привыкшие к токсичным средам и войне на истощение. На Барбарусе Мортарион поднялся против горных тиранов; Император вмешался, когда примарх не смог одолеть последнего из них. Впоследствии Мортарион стал Демон-Примархом Нургла.",\n' +
    '      secret: "Во время гибельного перехода через Варп Мортарион и Гвардия Смерти оказались во власти Нургла. Подробности его выбора и предательства Тифуса делают эту историю сложнее, чем простое добровольное вступление или одно-единственное принуждение."\n' +
    '    },\n' +
    '    {\n' +
    '      id: "thousand-sons",\n' +
    '      number: "XV",\n' +
    '      name: "Тысяча Сынов",\n' +
    '      primarch: "Магнус Красный",\n' +
    '      status: "Предатель",\n' +
    '      homeworld: "Просперо (уничтожен)",\n' +
    '      desc: "XV Леги'... 19096 more characters,
  expected: /не официальная география/i,
  operator: 'match',
  diff: 'simple'
}

Node.js v24.12.0

PASS — Visible artwork, centered sigil, typography and beginner lore onboarding
PASS visuals/onboarding: visible local artwork, SVG-aligned cross, coherent typography, lore primer and first-run flow.

PASS — Imperial Gothic visual layer, responsive layouts and reduced-motion support
PASS visual stylesheet is linked once and after all legacy layers
PASS imperial palette tokens exist
PASS core game layout, panels, navigation and combat receive visual rules
PASS main menu and briefing receive gothic presentation
PASS mobile layouts are defined
PASS reduced-motion accessibility is respected
PASS CSS braces are balanced
PASS no external fonts or network resources are introduced
Visual regression: 8/8 passed

PASS — Field fatigue, stress, trauma, rest and save migration
Field condition: normalization, time-based fatigue, check penalties, injury recovery, combat restriction and save migration — PASS.

PASS — Release 3.2 menu, standalone settings and document-relative art paths
Release 3 UI: main menu, standalone help/settings, keyboard combat controls, local art URLs and accessibility — PASS.

FAIL — Release package structure and README/root cleanup
node:assert:152
  throw new AssertionError(obj);
  ^

AssertionError [ERR_ASSERTION]: Project root must stay tidy. Found: .gitattributes, .gitignore, IMPORT_ASSETS.bat, README.md, README.txt, index.html, launch_server.py, package.json, start_game.bat, vite.config.js
+ actual - expected

  [
    '.gitattributes',
    '.gitignore',
+   'IMPORT_ASSETS.bat',
    'README.md',
+   'README.txt',
    'index.html',
    'launch_server.py',
+   'package.json',
    'start_game.bat',
+   'vite.config.js'
  ]

    at Object.<anonymous> (.\tests\release-package-structure.cjs:9:8)
    at Module._compile (node:internal/modules/cjs/loader:1761:14)
    at Object..js (node:internal/modules/cjs/loader:1893:10)
    at Module.load (node:internal/modules/cjs/loader:1481:32)
    at Module._load (node:internal/modules/cjs/loader:1300:12)
    at TracingChannel.traceSync (node:diagnostics_channel:328:14)
    at wrapModuleLoad (node:internal/modules/cjs/loader:245:24)
    at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:154:5)
    at node:internal/main/run_main_module:33:47 {
  generatedMessage: false,
  code: 'ERR_ASSERTION',
  actual: [
    '.gitattributes',
    '.gitignore',
    'IMPORT_ASSETS.bat',
    'README.md',
    'README.txt',
    'index.html',
    'launch_server.py',
    'package.json',
    'start_game.bat',
    'vite.config.js'
  ],
  expected: [
    '.gitattributes',
    '.gitignore',
    'README.md',
    'index.html',
    'launch_server.py',
    'start_game.bat'
  ],
  operator: 'deepStrictEqual',
  diff: 'simple'
}

Node.js v24.12.0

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

PASS — Release 5.0 dynamic sector crises / migration / decisions / history
PASS Release 5.0 sector crises: migration, threshold scheduling, UI, effects, history, anti-farming and combat lock.

PASS — Dynamic campaign interludes / chapter memory / class perspective / persistent story threads
Campaign story director: chapter snapshot, class-specific interludes, persistent threads, idempotency, NG+ isolation and panel rendering — PASS.

PASS — Legacy Campaign 7.0: branching operations, NPC ledger, achievements, epilogues and NG+ archive
Release 7.0 legacy campaign: operations, consequences, NPC ledger, achievements, epilogue gating/idempotency, NG+ archive and panel — PASS

PASS — Imperial Frontier 8.0: field conditions, hit zones, armour penetration, companion orders, post-campaign operations and personal epilogue
Release 8.0 Imperial Frontier: condition cycle, hit zones, AP schema, tactical orders, one-use cover, operation gating/idempotency, companion epilogue and UI — PASS

PASS — Imperial Services 9.0: medicae, weapon calibration, squad training, economy, combat locks and migration
PASS: medical services, weapon calibration, squad training, combat locks, economy, migration and UI wiring

PASS — Campaign Chronicle 10.0: encounter ledger, bestiary, faction history, migration and archive UI
PASS — campaign chronicle events, bestiary, faction ledger, safe migration and UI wiring

PASS — Imperial War Council 16.0: strategic fronts, operational orders, squad readiness, doctrine and UI wiring
PASS: strategic fronts, credit costs, order lockout, doctrine progression, squad recovery and UI wiring

PASS — Repeatable field expeditions / daily lockout / bounded rewards
PASS expeditions: location gate, cost, rewards, time advance, daily lockout and rendering.

PASS — Tzeentch daemon lore / Pink Horror split and reward integrity
PASS lore combat: Pink Horror splits into two Blue Horrors once; no duplicate XP/loot; aliases use the correct Warp tactics profile.

PASS — Timekeeping / multi-day rollover
Time integrity: minute/hour rollover, multi-day advance and invalid deltas — PASS.

FAIL — Campaign graph / all story paths audit
Scenarios=15; scenes=365; choices=671; edges=744; classGates=49; auditErrors=30; unreachable=0; brokenTargets=0; dynamicTextErrors=0
Report: .\docs\reports\FULL_PATH_AND_BRANCH_AUDIT.md

[AUDIT] Найдены проблемы:
=== silentForge ===
  ch1_opening_assault: combat → враг «Среди остановленных прессов раздаётся огонь. Кто-то пытается уничтожить сменные ведомости прежде, чем их увидит следственная группа. Бумага горит быстро — времени мало.» не найден
=== sealedSector ===
  ch2_opening_assault: combat → враг «За гермодверью просыпается охранный сервитор. Его приказ устарел, но оружейные контуры всё ещё активны. Металл скрипит, как будто просыпается от долгого сна.» не найден
=== warpHeart ===
  ch3_opening_assault: combat → враг «Из аварийного коридора вырываются вооружённые фанатики. Их присутствие не доказывает природу аномалии — только непосредственную угрозу, которую нужно остановить сейчас.» не найден
=== ordoJudgment ===
  ch4_opening_assault: combat → враг «Переговоры прерывает попытка вооружённого задержания. Сначала необходимо обезопасить зал. Потом — выяснять, кто отдал приказ и зачем.» не найден
=== afterJudgment ===
  ch5_opening_assault: combat → враг «На маршруте конвоя устроена засада. Нападавшие стремятся задержать доставку. Понятного знака принадлежности они не оставляют.» не найден
=== newHive ===
  ch6_opening_assault: combat → враг «В узком переходе между жилыми ярусами начинается перестрелка. Гражданские укрываются за грузовыми тележками. Крики смешиваются с эхом выстрелов.» не найден
=== ashProtocol ===
  ch7_opening_assault: combat → враг «Патруль сталкивается с ренегатами у аварийного шлюза. Разрушение оборудования может оказаться опаснее самого противника — здесь легко устроить новую аварию.» не найден
=== resonanceArchive ===
  ch8_opening_assault: combat → враг «Охрана архива открывает огонь после сбоя идентификации. До выяснения причин нельзя считать всех защитников предателями. Сначала — выжить, потом — разбираться.» не найден
=== witnessLedger ===
  ch9_opening_assault: combat → враг «Группа вооружённых налётчиков пытается добраться до реестра свидетелей. Сохранить записи и защитить людей одинаково важно — одно без другого теряет смысл.» не найден
=== silentRoute ===
  ch10_opening_assault: combat → враг «В транспортном тоннеле противник перекрывает путь огнём. Положение укрытий и ограниченный обзор важнее поспешного преследования. Здесь легко попасть в перекрёстный огонь.» не найден
=== priceOfEvidence ===
  ch11_opening_assault: combat → враг «Перед совещанием неизвестные пытаются похитить опечатанный пакет доказательств. Содержимое пакета ещё не раскрывает личность заказчика — только то, что за ним охотятся.» не найден
=== rightToMemory ===
  ch12_opening_assault: combat → враг «У хранилища данных срабатывает автономная оборона. Носители и журналы доступа должны пережить столкновение. Иначе расследование потеряет половину оснований.» не найден
=== lastTransport ===
  ch13_opening_assault: combat → враг «Погрузка превращается в бой у рампы. Приоритет — удержать проход и не повредить транспорт с эвакуируемыми. Люди важнее скорости.» не найден
=== beyondHive ===
  ch14_opening_assault: combat → враг «На внешнем перевалочном пункте начинается короткое столкновение. Следы противника следует зафиксировать, не приписывая им неизвестную фракцию без доказательств.» не найден
=== verdictNameless ===
  ch15_opening_assault: combat → враг «Последняя попытка сорвать передачу отчёта вынуждает группу занять оборону. После боя решение должно опираться на собранные факты — а не на страх или спешку.» не найден
PATH AUDIT FAILED
{
  "auditErrors": [
    "=== silentForge ===",
    "  ch1_opening_assault: combat → враг «Среди остановленных прессов раздаётся огонь. Кто-то пытается уничтожить сменные ведомости прежде, чем их увидит следственная группа. Бумага горит быстро — времени мало.» не найден",
    "=== sealedSector ===",
    "  ch2_opening_assault: combat → враг «За гермодверью просыпается охранный сервитор. Его приказ устарел, но оружейные контуры всё ещё активны. Металл скрипит, как будто просыпается от долгого сна.» не найден",
    "=== warpHeart ===",
    "  ch3_opening_assault: combat → враг «Из аварийного коридора вырываются вооружённые фанатики. Их присутствие не доказывает природу аномалии — только непосредственную угрозу, которую нужно остановить сейчас.» не найден",
    "=== ordoJudgment ===",
    "  ch4_opening_assault: combat → враг «Переговоры прерывает попытка вооружённого задержания. Сначала необходимо обезопасить зал. Потом — выяснять, кто отдал приказ и зачем.» не найден",
    "=== afterJudgment ===",
    "  ch5_opening_assault: combat → враг «На маршруте конвоя устроена засада. Нападавшие стремятся задержать доставку. Понятного знака принадлежности они не оставляют.» не найден",
    "=== newHive ===",
    "  ch6_opening_assault: combat → враг «В узком переходе между жилыми ярусами начинается перестрелка. Гражданские укрываются за грузовыми тележками. Крики смешиваются с эхом выстрелов.» не найден",
    "=== ashProtocol ===",
    "  ch7_opening_assault: combat → враг «Патруль сталкивается с ренегатами у аварийного шлюза. Разрушение оборудования может оказаться опаснее самого противника — здесь легко устроить новую аварию.» не найден",
    "=== resonanceArchive ===",
    "  ch8_opening_assault: combat → враг «Охрана архива открывает огонь после сбоя идентификации. До выяснения причин нельзя считать всех защитников предателями. Сначала — выжить, потом — разбираться.» не найден",
    "=== witnessLedger ===",
    "  ch9_opening_assault: combat → враг «Группа вооружённых налётчиков пытается добраться до реестра свидетелей. Сохранить записи и защитить людей одинаково важно — одно без другого теряет смысл.» не найден",
    "=== silentRoute ===",
    "  ch10_opening_assault: combat → враг «В транспортном тоннеле противник перекрывает путь огнём. Положение укрытий и ограниченный обзор важнее поспешного преследования. Здесь легко попасть в перекрёстный огонь.» не найден",
    "=== priceOfEvidence ===",
    "  ch11_opening_assault: combat → враг «Перед совещанием неизвестные пытаются похитить опечатанный пакет доказательств. Содержимое пакета ещё не раскрывает личность заказчика — только то, что за ним охотятся.» не найден",
    "=== rightToMemory ===",
    "  ch12_opening_assault: combat → враг «У хранилища данных срабатывает автономная оборона. Носители и журналы доступа должны пережить столкновение. Иначе расследование потеряет половину оснований.» не найден",
    "=== lastTransport ===",
    "  ch13_opening_assault: combat → враг «Погрузка превращается в бой у рампы. Приоритет — удержать проход и не повредить транспорт с эвакуируемыми. Люди важнее скорости.» не найден",
    "=== beyondHive ===",
    "  ch14_opening_assault: combat → враг «На внешнем перевалочном пункте начинается короткое столкновение. Следы противника следует зафиксировать, не приписывая им неизвестную фракцию без доказательств.» не найден",
    "=== verdictNameless ===",
    "  ch15_opening_assault: combat → враг «Последняя попытка сорвать передачу отчёта вынуждает группу занять оборону. После боя решение должно опираться на собранные факты — а не на страх или спешку.» не найден"
  ],
  "unreachable": [],
  "brokenTargets": []
}

PASS — Cutscene coverage audit
Cutscene audit PASS: campaigns=15, roleVariants=45, authoredClassLines=45, threeShotPlans=45, classIntros=3, missing=0, errors=0
Report: .\docs\reports\CUTSCENE_AUDIT_RELEASE_4_1.md

PASS — Cinematic Overhaul 4.1: class-authored variants, decision branches, direction and accessibility
Cinematic Overhaul: 45 chapter/class variants, 3 class intros, branching, replay/skip controls and accessibility hooks passed; no speed-up control.

PASS — Cutscene stress / overlay and keyboard-listener leaks
Cutscene stress: 51 scenarios passed; 0 leaked overlays; 0 leaked keyboard listeners.

PASS — Local script and stylesheet references
HTML local resources checked: 98
Missing HTML local resources: 0
PASS: every local script and stylesheet referenced by index.html exists.

PASS — Complete 126-file asset inventory and catalog behavior
PASS asset inventory: 126 registered (121 images + 5 audio).
PASS registry coverage: 121 image paths + 5 audio paths connected.
INFO packaged asset binaries: 126/126 expected files currently in this working copy; Windows importer resolves the remainder from D:\game\wh40_testvers\assets.
INFO current runtime availability manifest: 126/126 expected files marked available.

PASS — Render all asset-gallery cards against real availability and simulated full import
PASS dynamic gallery rendering: all 126 records rendered; 126 local media files get real src elements, missing user-owned files avoid dead requests.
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
Optional files present: 117
Optional art files not supplied in this package: 0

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
- none

Policy: unavailable portrait/icon artwork is stored as optionalFile and not requested by the browser; scenes show fallback UI. User-provided five backgrounds and legacy location backgrounds remain active.

PASS — JavaScript syntax: 132 .js/.cjs files passed node --check.

FAIL — Local HTTP launcher smoke test
FAIL launcher smoke test: launcher did not announce a loopback URL; output=================================================================
WARHAMMER 40,000 \ufffd \ufffd\ufffd\ufffd\ufffd\ufffd\ufffd\ufffd\ufffd\ufffd \ufffd\ufffd\ufffd\ufffd\ufffd
\ufffd\ufffd\ufffd\ufffd\ufffd\ufffd\ufffd\ufffd\ufffd \ufffd\ufffd\ufffd\ufffd\ufffd\ufffd \ufffd\ufffd\ufffd\ufffd\ufffd\ufffd\ufffd. \ufffd\ufffd\ufffd\ufffd\ufffd\ufffd\ufffd \ufffd\ufffd\ufffd\ufffd\ufffd\ufffd\ufffd\ufffd\ufffd\ufffd\ufffd \ufffd\ufffd \ufffd\ufffd\ufffd\ufffd\ufffd\ufffd\ufffd\ufffd\ufffd\ufffd\ufffd\ufffd.
\ufffd\ufffd\ufffd\ufffd\ufffd: http://127.0.0.1:61055/
\ufffd\ufffd\ufffd \ufffd\ufffd\ufffd\ufffd\ufffd\ufffd\ufffd\ufffd\ufffd \ufffd\ufffd\ufffd\ufffd\ufffd\ufffd \ufffd\ufffd\ufffd \ufffd\ufffd\ufffd\ufffd \ufffd\ufffd\ufffd \ufffd\ufffd\ufffd\ufffd\ufffd Ctrl+C.
================================================================

ASSET DIAGNOSTIC — 10 active files present, 0 active files missing; 0 optional art files not supplied. Optional art uses fallbacks and is not requested by the browser.

SUMMARY
Passing test groups/checks: 34
Failures: 6
Skipped: 0
STATUS: FAILED — fix failed suites before release.
