/* ============================================================
   UI / CUTSCENES.JS — катсцены перед главами v2
   ------------------------------------------------------------
   Typewriter посимвольно, кнопка «Пропустить», прогресс-бар,
   разные фоны/символы/звуки для глав.
   ============================================================ */

const CHAPTER_CUTSCENES = {
    priceOfEvidence: { title:"ГЛАВА XI", subtitle:"ЦЕНА ДОКАЗАТЕЛЬСТВ", symbol:"⚖", bg:"judgment", sound:"hum_judgment", lines:["Досье пережило первый кризис.","Теперь за него борются ведомства.","Доказательство не становится истиной только потому, что его передали сильному человеку.","Тебе предстоит решить, кто получит доступ к материалам."] },
  rightToMemory: { title:"ГЛАВА XII", subtitle:"ПРАВО НА ПАМЯТЬ", symbol:"⚙", bg:"archive", sound:"hum_catacombs", lines:["Журналы можно сохранить.","Их смысл ещё предстоит установить.","Стирание данных уничтожит возможность перепроверки.","Но раскрытие имён тоже имеет цену."] },
  lastTransport: { title:"ГЛАВА XIII", subtitle:"ПОСЛЕДНИЙ ТРАНСПОРТ", symbol:"✦", bg:"docks", sound:"hum_docks", lines:["Транспорт ждёт.","Мест не хватит на всё.","Каждая задержка несёт риск.","Выбери приоритет и не скрывай его цену."] },
  beyondHive: { title:"ГЛАВА XIV", subtitle:"СЛЕД ЗА ПРЕДЕЛАМИ УЛЬЯ", symbol:"☠", bg:"smog", sound:"hum_warp", lines:["След ведёт за пределы привычных районов.","Новая локация — часть авторской кампании.","Ни один знак сам по себе не доказывает ксеновмешательство.","Сначала — факты."] },
  verdictNameless: { title:"ГЛАВА XV", subtitle:"ВЕРДИКТ БЕЗ ИМЕНИ", symbol:"✠", bg:"judgment", sound:"hum_judgment", lines:["Досье собрано.","Вопросы остались.","Ты можешь вынести осторожный вердикт, но не можешь превратить неизвестное в доказанный факт.","Последнее решение определит, что останется после расследования."] },
  class_inquisitor: {
    title: "ИНКВИЗИЦИЯ",
    subtitle: "ОРДО ХЕРЕТИКУС",
    symbol: "⚖",
    bg: "inquisitor",
    sound: "hum_docks",
    lines: [
      "Ты — Инквизитор Ордо Херетикус.",
      "Твоя розетта даёт огромные полномочия, но ошибка Инквизитора тоже имеет цену.",
      "В этом улье есть тревожные признаки, но подозрение ещё не доказательство. ",
      "Твоя задача — сопоставить свидетельства и отделить факт от домысла.",
      "Начинай."
    ]
  },
  class_guardsman: {
    title: "АСТРА МИЛИТАРУМ",
    subtitle: "СОЛДАТ ИМПЕРИУМА",
    symbol: "✦",
    bg: "guardsman",
    sound: "hum_catacombs",
    lines: [
      "Ты — гвардеец Астра Милитарум.",
      "Один из бесчисленных солдат Империума. Твой полк и прошлое зависят от выбранной предыстории.",
      "Но это задание — не обычное.",
      "Приказ неполон, а сведения противоречивы.",
      "Теперь — твой черёд выяснить, что произошло."
    ]
  },
  class_spaceMarine: {
    title: "КАРАУЛ СМЕРТИ",
    subtitle: "СЕРАЯ КЛЯТВА",
    symbol: "☠",
    bg: "marine",
    sound: "hum_warp",
    lines: [
      "Ты — Адептус Астартес. Караул Смерти.",
      "Ты — генетически усиленный ветеран, но не неуязвим; подготовка и товарищи по-прежнему важны.",
      "Ордо Ксенос направило тебя как специалиста по ксеноугрозам.",
      "Но источник происходящего пока не установлен.",
      "Сначала отличи подтверждённую угрозу от подозрения."
    ]
  },
  silentForge: {
    title: "ГЛАВА I",
    subtitle: "ТИШИНА В IX СЕКТОРЕ",
    symbol: "✠",
    bg: "smog",
    sound: "hum_docks",
    lines: [
      "Улей Хелдон-Прайм.",
      "Сорок первый день после последнего корабля.",
      "Одиннадцать дней назад промышленный сектор IX перестал выходить на связь.",
      "Официальная версия — авария.",
      "Но журналы противоречат друг другу; причина пока не установлена."
    ]
  },
  sealedSector: {
    title: "ГЛАВА II",
    subtitle: "ЗАПЕЧАТАННЫЙ СЕКТОР",
    symbol: "☠",
    bg: "catacombs",
    sound: "hum_catacombs",
    lines: [
      "Под ульем — то, что не должно было открыться.",
      "В старом деле указано, что сектор закрыли сто двадцать лет назад.",
      "В записи числятся двадцать погибших инквизиторов; происхождение документа ещё предстоит проверить.",
      "Теперь появились новые несоответствия.",
      "Ты спускаешься, не зная всей картины."
    ]
  },
  warpHeart: {
    title: "ГЛАВА III",
    subtitle: "СЕРДЦЕ ВАРПА",
    symbol: "👁",
    bg: "warp",
    sound: "hum_warp",
    lines: [
      "Врата открыты.",
      "Голоса зовут, но их источник нельзя проверить по одному лишь восприятию.",
      "Последний след Кралла ведёт сюда.",
      "Некоторые записи называют Тзинча; это имя пока не подтверждает источник голосов.",
      "Решение остаётся за тобой: действовать, сдерживать угрозу или отступить."
    ]
  },
  ordoJudgment: {
    title: "ГЛАВА IV",
    subtitle: "СУД ОРДО",
    symbol: "⚖",
    bg: "judgment",
    sound: "hum_judgment",
    lines: [
      "Инквизиция хочет знать.",
      "Что ты видел.",
      "Что ты сделал.",
      "Что ты скрыл.",
      "Ответ будет дан. Но не тот, что ты ждёшь."
    ]
  },
  afterJudgment: {
    title: "ГЛАВА V",
    subtitle: "ПОСЛЕ СУДА",
    symbol: "⚜",
    bg: "gray",
    sound: "hum_gray",
    lines: [
      "Суд окончен.",
      "Решение принято на основании доступных материалов.",
      "Его цена станет ясна не сразу.",
      "Некоторые вопросы остаются без ответа.",
      "Это не конец. Это — пауза."
    ]
  },
  newHive: {
    title: "ГЛАВА VI",
    subtitle: "НОВЫЙ УЛЕЙ",
    symbol: "?",
    bg: "new_hive",
    sound: "hum_new_hive",
    lines: [
      "Улей Лорес-Секундус. Субсектор Гелдон.",
      "В отчётах числятся двести пропавших; полный список ещё требует сверки.",
      "На нескольких поверхностях повторяются одиннадцать отметок.",
      "Их сходство — зацепка для расследования, но не объяснение."
    ]
  },
  ashProtocol: {
    title: "ГЛАВА VII",
    subtitle: "ПРОТОКОЛ ПЕПЛА",
    symbol: "⌘",
    bg: "archive",
    sound: "hum_catacombs",
    lens: "archive",
    lines: [
      "Три источника говорят о разных сторонах одного события.",
      "Контрольная сумма подтверждает несоответствие, но не называет виновного.",
      "Свидетельства требуют независимой проверки.",
      "Сохрани происхождение каждого документа — и границы того, что он доказывает."
    ]
  },
  resonanceArchive: {
    title: "ГЛАВА VIII",
    subtitle: "АРХИВ БЕЗ ИМЕНИ",
    symbol: "§",
    bg: "archive",
    sound: "hum_judgment",
    lens: "archive",
    lines: [
      "Повреждённый пакет пережил передачу.",
      "Заголовок не совпадает с содержимым; источник сигнала не указан.",
      "Повторяющиеся маркеры — повод продолжить сверку, а не готовый ответ.",
      "Зафиксируй то, что известно. Не заполняй пробелы догадкой."
    ]
  },
  witnessLedger: {
    title: "ГЛАВА IX — РЕЕСТР СВИДЕТЕЛЕЙ",
    subtitle: "Факты отдельно от выводов",
    symbol: "§",
    bg: "archive",
    lines: ["Архив сохранён, но его происхождение ещё проверяется.", "Свидетельства и журналы расходятся в нескольких точках.", "Ни один отчёт пока не называет источник сигнала."]
  },
  silentRoute: {
    title: "ГЛАВА X — НЕМОЙ МАРШРУТ",
    subtitle: "Независимая проверка",
    symbol: "⌁",
    bg: "node",
    lines: ["Резервный пакет обнаружен на местном служебном ретрансляторе.", "Совпадение данных подтверждает копирование, а не личность отправителя.", "Следующий приказ определит, какие сведения будут сохранены."]
  }
};

/* ---------- Классовая перспектива катсцен ---------- */
const CUTSCENE_CLASS_PERSPECTIVES = {
  inquisitor: {
    label: "ВЗГЛЯД ИНКВИЗИЦИИ", symbol: "⚖", theme: "inquisitor",
    lenses: {
      archive: "Ты оцениваешь цепочку хранения документов: кто имел доступ, что подтверждено и где остаются пробелы.",
      judgment: "Полномочия позволяют требовать ответы, но не превращают предположение в доказательство.",
      combat: "Сначала установи угрозу и цену ошибки; приказ о зачистке не заменяет анализа обстановки.",
      warp: "Варп искажает восприятие. Ни голос, ни видение сами по себе не устанавливают источник.",
      transit: "Маршрут, полномочия и последствия для свидетелей должны быть зафиксированы раздельно.",
      general: "Ты ищешь проверяемую связь между фактами, а не удобную версию событий."
    }
  },
  guardsman: {
    label: "ВЗГЛЯД ГВАРДЕЙЦА", symbol: "✦", theme: "guardsman",
    lenses: {
      archive: "Ты думаешь о людях за сухими строками отчёта и о том, кто отвечал за смену и снабжение.",
      judgment: "Приказ может быть законным и всё же неполным. Ты помнишь, кто понесёт последствия на земле.",
      combat: "Укрытие, боеприпасы, сектор огня и путь отхода важнее красивого доклада.",
      warp: "Страх не доказывает природу угрозы. Ты держишься за наблюдаемое и проверяешь товарищей.",
      transit: "Места, время и возможность эвакуации ограничены. Любой приоритет должен иметь ясную цену.",
      general: "Ты сверяешь приказ с тем, что реально видел на месте, и помнишь цену ошибки для обычных людей."
    }
  },
  spaceMarine: {
    label: "ВЗГЛЯД КАРАУЛА СМЕРТИ", symbol: "☠", theme: "marine",
    lenses: {
      archive: "Ты ищешь несоответствия в последовательности событий, но техническая аномалия ещё не указывает на ксеносов.",
      judgment: "Отчёт должен разделять подтверждённую угрозу, вероятную угрозу и неизвестное.",
      combat: "Ты оцениваешь линии огня, угрозы группе и возможность удержать цель живой для допроса.",
      warp: "Не смешивай признаки Варпа с ксеноугрозой без подтверждения: это разные категории риска.",
      transit: "Ты рассчитываешь маршрут и защиту сопровождаемых, не теряя из виду задачу операции.",
      general: "Ты проверяешь тактическую картину и природу угрозы, не объявляя её ксеносской без оснований."
    }
  }
};

/* ---------- Cinematic direction / branching layer (Release 4.1) ---------- */
const CINEMATIC_DIRECTION = {
  inquisitor: { camera: "slow-push", accent: "seal", stage: "ДОСЬЕ ИНКВИЗИЦИИ", motion: "measured" },
  guardsman: { camera: "field-pan", accent: "vox", stage: "ПОЛЕВОЙ ЖУРНАЛ", motion: "handheld" },
  spaceMarine: { camera: "armour-dolly", accent: "auspex", stage: "ТАКТИЧЕСКАЯ ЗАПИСЬ", motion: "heavy" }
};
const CINEMATIC_CLASS_LINES = {
  inquisitor: {
    silentForge: "Розетта открывает двери; она не открывает истину.",
    sealedSector: "Сначала установи, кто санкционировал печать и на каком основании.",
    warpHeart: "Зафиксируй симптомы. Не принимай видение за показание свидетеля.",
    ordoJudgment: "Твой доклад будет оценивать не только вышестоящий чин, но и последствия решения.",
    afterJudgment: "Вердикт должен выдержать проверку теми же уликами, на которых основан.",
    newHive: "Сопоставь местные реестры с независимыми источниками.",
    ashProtocol: "Цепочка хранения важнее удобства обвинения.",
    resonanceArchive: "Неизвестный отправитель остаётся неизвестным, пока не найдено подтверждение.",
    witnessLedger: "Свидетель — не улика против самого себя.",
    silentRoute: "Установи маршрут передачи и полномочия каждого узла.",
    priceOfEvidence: "Передача досье меняет баланс власти. Зафиксируй, кому и зачем.",
    rightToMemory: "Сохрани первичные записи до вынесения окончательного заключения.",
    lastTransport: "Решение об эвакуации также является решением о доступе к свидетелям.",
    beyondHive: "За пределами улья привычные объяснения требуют новой проверки.",
    verdictNameless: "Не называй виновного там, где доказательства устанавливают лишь факт события."
  },
  guardsman: {
    silentForge: "На земле важны последние приказы, связь и люди, которые не вернулись.",
    sealedSector: "Проверь проходы, свет, боезапас и возможность вывести отделение.",
    warpHeart: "Держи строй и сверяй услышанное с тем, что видят остальные.",
    ordoJudgment: "В докладе должны остаться имена тех, кто выполнил приказ и тех, кто не смог.",
    afterJudgment: "Для гарнизона решение штаба станет следующим приказом, нравится это кому-то или нет.",
    newHive: "Проверь посты, снабжение и маршруты между жилыми уровнями.",
    ashProtocol: "Сверь сменные журналы с тем, что помнят люди на постах.",
    resonanceArchive: "Повреждённая запись не заменит рассказ тех, кто был рядом.",
    witnessLedger: "Не позволяй превратить погибших и пропавших в безымянную строку отчёта.",
    silentRoute: "Узнай, кто держал ретранслятор и кто мог услышать передачу.",
    priceOfEvidence: "Каждое решение отражается на тех, кому предстоит удерживать район.",
    rightToMemory: "Не стирай журнал, пока не проверены имена и смены.",
    lastTransport: "Мест мало. Назови приоритет и не скрывай, кого он оставляет позади.",
    beyondHive: "За периметром важны вода, укрытие, связь и путь назад.",
    verdictNameless: "Люди ждут ясного ответа, но честный доклад не должен выдумывать его."
  },
  spaceMarine: {
    silentForge: "Оцени характер угрозы, не подменяя отсутствие данных предположением о ксеносах.",
    sealedSector: "Проверь архитектуру сектора и возможные направления атаки.",
    warpHeart: "Отделяй признаки Варпа от ксенотехнологии; это разные угрозы.",
    ordoJudgment: "Доклад должен разделять подтверждённые контакты и вероятностную оценку.",
    afterJudgment: "Даже завершённая операция требует разбора ошибок и потерь.",
    newHive: "Сканируй периметр и оцени угрозу для гражданских и союзных сил.",
    ashProtocol: "Сверь временные метки и целостность данных перед тактическим выводом.",
    resonanceArchive: "Неизвестный сигнал не становится ксеносским только из-за аномалии.",
    witnessLedger: "Показания гражданских могут быть неполными, но заслуживают проверки.",
    silentRoute: "Определи дальность ретрансляции и уязвимость узлов связи.",
    priceOfEvidence: "Доступ к материалам должен соответствовать уровню угрозы и протоколу Ордо Ксенос.",
    rightToMemory: "Сохрани исходные данные для повторного анализа Адептус Астартес.",
    lastTransport: "Сопровождение эвакуации — задача защиты, а не только расчёта вместимости.",
    beyondHive: "Не классифицируй неизвестное до подтверждения контактными данными.",
    verdictNameless: "Угроза считается установленной по признакам и подтверждениям, а не по догадке."
  }
};
const CINEMATIC_DECISION_BRANCHES = [
  { flag: "patrolSurvivorSaved", line: "Патрульный выживший был спасён; его показания могут дополнить хронологию событий." },
  { flag: "patrolSurvivorAbandoned", line: "Патрульный выживший оставлен позади; последствия этого решения остаются частью отчёта." },
  { flag: "relicKeptAsEvidence", line: "Реликвия сохранена как улика; её происхождение и подлинность требуют проверки." },
  { flag: "destroyedServoSkull", line: "Повреждённый сервочереп уничтожен; повторная техническая экспертиза этого объекта невозможна." },
  { flag: "keptServoSkull", line: "Сервочереп сохранён; его состояние и возможное заражение должны учитываться отдельно." },
  { flag: "ojCooperated", line: "Собеседник сотрудничал с дознаванием; его показания всё равно требуют независимой проверки." },
  { flag: "ojRefused", line: "Собеседник отказался сотрудничать; отказ сам по себе не доказывает вину." },
  { flag: "lyraLeaves", line: "Лира покинула отряд; дальнейшие сцены не должны подразумевать её присутствие." },
  { flag: "lyraStaysFinal", line: "Лира осталась рядом; её участие может быть отражено в дальнейших сценах." }
];
let lastPlayedCutsceneId = null;
function getCinematicDecisionLines() {
  const flags = (typeof GAME !== "undefined" && GAME.world && GAME.world.flags) || {};
  return CINEMATIC_DECISION_BRANCHES.filter(entry => flags[entry.flag] === true).map(entry => entry.line).slice(0, 2);
}
function getCinematicDirection(classId) {
  return CINEMATIC_DIRECTION[classId] || CINEMATIC_DIRECTION.inquisitor;
}
function buildCinematicShotPlan(chapterId, classId) {
  const direction = getCinematicDirection(classId);
  const chapter = CHAPTER_CUTSCENES[chapterId];
  if (!chapter) return [];
  const isCombat = /combat|battle/i.test(chapterId);
  const isArchive = /archive|ledger|memory|evidence/i.test(chapterId);
  const isWarp = /warp|heart/i.test(chapterId);
  const opening = isCombat ? "ОЦЕНКА ПОЛЯ БОЯ" : isWarp ? "НЕСТАБИЛЬНЫЙ СИГНАЛ" : isArchive ? "АРХИВНЫЙ ОБЗОР" : "УСТАНОВОЧНЫЙ ПЛАН";
  const detail = isCombat ? "ЛИНИЯ УГРОЗЫ" : isWarp ? "ПРИЗНАКИ АНОМАЛИИ" : isArchive ? "ПРОВЕРКА ДАННЫХ" : "КЛЮЧЕВАЯ ДЕТАЛЬ";
  const closing = isCombat ? "ТАКТИЧЕСКОЕ РЕШЕНИЕ" : isArchive ? "ВЫВОД ПО МАТЕРИАЛАМ" : "ПЕРЕД СЛЕДУЮЩИМ ПРИКАЗОМ";
  return [
    { id:"establishing", label:opening, camera:"wide", movement:direction.camera, sound:chapter.sound || "chapter_hum" },
    { id:"detail", label:detail, camera:"close", movement:classId === "spaceMarine" ? "armour-dolly" : classId === "guardsman" ? "field-pan" : "slow-push", sound:"line_appear" },
    { id:"resolve", label:closing, camera:"hold", movement:"locked", sound:"terminal_beep" }
  ];
}
function replayLastCutscene() {
  if (!lastPlayedCutsceneId) return Promise.resolve("unavailable");
  return playChapterCutscene(lastPlayedCutsceneId);
}

function getCutsceneLensKey(chapterId, cutscene) {
  if (cutscene && cutscene.lens) return cutscene.lens;
  if (/archive|Ledger|Memory|witness/i.test(chapterId)) return "archive";
  if (/Judgment|verdict|Evidence|ordo/i.test(chapterId)) return "judgment";
  if (/warp|Heart|sealedSector|beyondHive/i.test(chapterId)) return "warp";
  if (/Transport|silentRoute|docks/i.test(chapterId)) return "transit";
  if (/combat|battle/i.test(chapterId)) return "combat";
  return "general";
}

/* Pure presentation builder: also used by automated tests. */
function buildCutscenePresentation(chapterId, classId) {
  const base = CHAPTER_CUTSCENES[chapterId];
  if (!base) return null;
  const result = {...base, lines: Array.isArray(base.lines) ? base.lines.slice() : []};
  const role = CUTSCENE_CLASS_PERSPECTIVES[classId];
  result.classId = CUTSCENE_CLASS_PERSPECTIVES[classId] ? classId : "inquisitor";
  result.roleLabel = role ? role.label : "ЗАПИСЬ ОПЕРАЦИИ";
  result.roleSymbol = role ? role.symbol : base.symbol;
  result.roleTheme = role ? role.theme : "inquisitor";
  result.lensText = "";
  result.direction = getCinematicDirection(result.classId);
  result.shotPlan = buildCinematicShotPlan(chapterId, result.classId);
  result.classLine = (!String(chapterId).startsWith("class_") && CINEMATIC_CLASS_LINES[result.classId])
    ? (CINEMATIC_CLASS_LINES[result.classId][chapterId] || "") : "";
  result.decisionLines = String(chapterId).startsWith("class_") ? [] : getCinematicDecisionLines();
  // Class-introduction scenes are authored for their role; chapter scenes gain
  // a distinct professional perspective without inventing new campaign facts.
  if (!String(chapterId).startsWith("class_") && role) {
    const lensKey = getCutsceneLensKey(chapterId, base);
    result.lensText = role.lenses[lensKey] || role.lenses.general;
  }
  return result;
}

/* ---------- Показать катсцену ---------- */
let activeCutsceneCleanup = null;
function playChapterCutscene(chapterId) {
  lastPlayedCutsceneId = chapterId;
  const staleReplay = document.getElementById("replayCutsceneButton");
  if (staleReplay && staleReplay.parentNode) staleReplay.parentNode.removeChild(staleReplay);
  return new Promise((resolve) => {
    const classId = typeof GAME !== "undefined" && GAME.character ? GAME.character.classId : "inquisitor";
    const cutscene = buildCutscenePresentation(chapterId, classId);
    if (!cutscene) {
      if (typeof setSoundContext === "function") setSoundContext("story");
      resolve();
      return;
    }

    // Replacing an active cutscene must settle its promise and release all timers/listeners.
    if (typeof activeCutsceneCleanup === "function") activeCutsceneCleanup("replaced");
    if (typeof setSoundContext === "function") setSoundContext("cutscene");
    if (typeof playSound === "function") {
      playSound("terminal_beep");
      playSound(cutscene.sound || "chapter_hum");
    }

    const existing = document.getElementById("chapterCutscene");
    if (existing && existing.parentNode) existing.parentNode.removeChild(existing);

    const overlay = document.createElement("div");
    overlay.id = "chapterCutscene";
    overlay.className = `chapter-cutscene cutscene-bg-${cutscene.bg} cutscene-role-${cutscene.roleTheme} cutscene-camera-${cutscene.direction.camera} cutscene-motion-${cutscene.direction.motion}`;
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", `${cutscene.title}: ${cutscene.subtitle}`);
    overlay.tabIndex = -1;

    const symbol = document.createElement("div");
    symbol.className = "cutscene-symbol";
    symbol.textContent = cutscene.symbol;
    symbol.setAttribute("aria-hidden", "true");

    const title = document.createElement("div");
    title.className = "cutscene-title";
    title.textContent = cutscene.title;

    const subtitle = document.createElement("div");
    subtitle.className = "cutscene-subtitle";
    subtitle.textContent = cutscene.subtitle;

    const roleStamp = document.createElement("div");
    roleStamp.className = "cutscene-role-stamp";
    roleStamp.textContent = `${cutscene.roleSymbol}  ${cutscene.roleLabel}`;

    const divider = document.createElement("div");
    divider.className = "cutscene-divider";

    const linesContainer = document.createElement("div");
    linesContainer.className = "cutscene-lines";
    if (cutscene.lensText) {
      const lens = document.createElement("div");
      lens.className = "cutscene-class-lens";
      const lensLabel = document.createElement("span");
      lensLabel.className = "cutscene-class-lens-label";
      lensLabel.textContent = "ТАКТИЧЕСКАЯ / СЛУЖЕБНАЯ ОЦЕНКА";
      const lensBody = document.createElement("p");
      lensBody.textContent = cutscene.lensText;
      lens.appendChild(lensLabel);
      lens.appendChild(lensBody);
      linesContainer.appendChild(lens);
    }

    if (cutscene.classLine || cutscene.decisionLines.length) {
      const perspective = document.createElement("div");
      perspective.className = "cutscene-perspective";
      if (cutscene.classLine) {
        const classLine = document.createElement("p");
        classLine.className = "cutscene-class-line";
        classLine.textContent = cutscene.classLine;
        perspective.appendChild(classLine);
      }
      cutscene.decisionLines.forEach((line) => {
        const decisionLine = document.createElement("p");
        decisionLine.className = "cutscene-decision-line";
        decisionLine.textContent = line;
        perspective.appendChild(decisionLine);
      });
      linesContainer.appendChild(perspective);
    }

    const stageLabel = document.createElement("div");
    stageLabel.className = "cutscene-stage-label";
    stageLabel.textContent = cutscene.direction.stage;
    stageLabel.setAttribute("aria-hidden", "true");

    const shotHud = document.createElement("div");
    shotHud.className = "cutscene-shot-hud";
    shotHud.setAttribute("aria-live", "polite");
    const shotIndex = document.createElement("span");
    shotIndex.className = "cutscene-shot-index";
    shotIndex.textContent = "01 / 03";
    const shotName = document.createElement("span");
    shotName.className = "cutscene-shot-name";
    shotName.textContent = cutscene.shotPlan[0] ? cutscene.shotPlan[0].label : "СЦЕНА";
    shotHud.appendChild(shotIndex);
    shotHud.appendChild(shotName);

    const skipBtn = document.createElement("button");
    skipBtn.className = "cutscene-skip";
    skipBtn.type = "button";
    skipBtn.textContent = "ПРОПУСТИТЬ ▸▸";
    skipBtn.setAttribute("aria-label", "Пропустить катсцену");

    const progressBar = document.createElement("div");
    progressBar.className = "cutscene-progress";
    progressBar.setAttribute("role", "progressbar");
    progressBar.setAttribute("aria-label", "Прогресс катсцены");
    progressBar.setAttribute("aria-valuemin", "0");
    progressBar.setAttribute("aria-valuemax", "100");
    progressBar.setAttribute("aria-valuenow", "0");
    const progressFill = document.createElement("div");
    progressFill.className = "cutscene-progress-fill";
    progressBar.appendChild(progressFill);

    overlay.appendChild(stageLabel);
    overlay.appendChild(symbol);
    overlay.appendChild(title);
    overlay.appendChild(subtitle);
    overlay.appendChild(roleStamp);
    overlay.appendChild(shotHud);
    overlay.appendChild(divider);
    overlay.appendChild(linesContainer);
    overlay.appendChild(skipBtn);
    overlay.appendChild(progressBar);
    document.body.appendChild(overlay);

    let settled = false;
    let cancelled = false;
    let keyHandler = null;
    const timers = [];
    const startTime = Date.now();
    let progressInterval = null;
    const reducedMotion = !!(typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const typeSpeed = reducedMotion ? 0 : 26;
    const lineGap = reducedMotion ? 80 : 350;
    const fadeDuration = reducedMotion ? 0 : 260;
    const lines = cutscene.lines;
    const lineDurations = lines.map(line => Math.max(0, Array.from(String(line)).length * typeSpeed) + lineGap);
    const totalDuration = Math.max(1500, (reducedMotion ? 0 : 350) + lineDurations.reduce((sum, n) => sum + n, 0) + 1000);

    function clearTimers() {
      for (const timer of timers) {
        if (timer.type === "interval") clearInterval(timer.id);
        else clearTimeout(timer.id);
      }
      timers.length = 0;
      if (progressInterval !== null) clearInterval(progressInterval);
      progressInterval = null;
    }
    function detach() {
      if (keyHandler) document.removeEventListener("keydown", keyHandler);
      skipBtn.onclick = null;
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      if (activeCutsceneCleanup === cleanup) activeCutsceneCleanup = null;
      if (typeof setSoundContext === "function") setSoundContext("story");
    }
    function cleanup(reason) {
      if (settled) return;
      settled = true;
      cancelled = true;
      clearTimers();
      detach();
      if (reason === "finished" || reason === "skipped") {
        const previousReplay = document.getElementById("replayCutsceneButton");
        if (previousReplay && previousReplay.parentNode) previousReplay.parentNode.removeChild(previousReplay);
        const replay = document.createElement("button");
        replay.id = "replayCutsceneButton";
        replay.className = "cutscene-replay";
        replay.type = "button";
        replay.textContent = "ПОВТОРИТЬ ПОСЛЕДНЮЮ СЦЕНУ";
        replay.setAttribute("aria-label", "Повторить последнюю катсцену");
        replay.onclick = () => { if (replay.parentNode) replay.parentNode.removeChild(replay); replayLastCutscene(); };
        document.body.appendChild(replay);
      }
      resolve(reason || "closed");
    }
    activeCutsceneCleanup = cleanup;

    function finish() {
      if (settled) return;
      cancelled = true;
      clearTimers();
      overlay.classList.add("fade-out");
      const timer = setTimeout(() => cleanup("finished"), fadeDuration);
      timers.push({type:"timeout", id:timer});
    }
    function skipCutscene() {
      if (settled) return;
      cancelled = true;
      clearTimers();
      if (typeof playSound === "function") playSound("ui_click");
      overlay.classList.add("fade-out");
      const timer = setTimeout(() => cleanup("skipped"), fadeDuration);
      timers.push({type:"timeout", id:timer});
    }
    function updateShot(index) {
      const totalLines = Math.max(1, lines.length);
      const shotNumber = Math.min(2, Math.floor((index / totalLines) * 3));
      const shot = cutscene.shotPlan[shotNumber] || cutscene.shotPlan[0];
      if (!shot) return;
      overlay.setAttribute("data-shot", shot.id);
      shotIndex.textContent = `${String(shotNumber + 1).padStart(2, "0")} / 03`;
      shotName.textContent = shot.label;
      overlay.classList.remove("cutscene-shot-wide", "cutscene-shot-close", "cutscene-shot-hold");
      overlay.classList.add(`cutscene-shot-${shot.camera}`);
    }

    function typewriter(el, text, callback) {
      if (typeSpeed === 0) {
        el.textContent = text;
        if (callback) callback();
        return;
      }
      const chars = Array.from(String(text));
      let i = 0;
      const interval = setInterval(() => {
        if (cancelled || settled) { clearInterval(interval); return; }
        if (i < chars.length) {
          el.textContent += chars[i++];
          if (i % 5 === 0 && typeof playSound === "function") playSound("typewriter");
        } else {
          clearInterval(interval);
          if (callback) callback();
        }
      }, typeSpeed);
      timers.push({type:"interval", id:interval});
    }

    let cursor = reducedMotion ? 0 : 350;
    updateShot(0);
    lines.forEach((line, index) => {
      const lineEl = document.createElement("div");
      lineEl.className = "cutscene-line";
      if (index === lines.length - 1) lineEl.classList.add("cutscene-line-final");
      linesContainer.appendChild(lineEl);
      const timer = setTimeout(() => {
        if (cancelled || settled) return;
        lineEl.classList.add("visible");
        updateShot(index);
        if (typeof playSound === "function") playSound("line_appear");
        typewriter(lineEl, line);
      }, cursor);
      timers.push({type:"timeout", id:timer});
      cursor += lineDurations[index];
    });

    progressInterval = setInterval(() => {
      if (cancelled || settled) return;
      const percent = Math.min(100, Math.round(((Date.now() - startTime) / totalDuration) * 100));
      progressFill.style.width = `${percent}%`;
      progressBar.setAttribute("aria-valuenow", String(percent));
      if (percent >= 100) { clearInterval(progressInterval); progressInterval = null; }
    }, 80);

    const closeTimer = setTimeout(finish, Math.max(totalDuration, cursor + 1000));
    timers.push({type:"timeout", id:closeTimer});
    skipBtn.onclick = skipCutscene;
    keyHandler = (event) => {
      if (event.key === "Enter" || event.key === "Escape") {
        event.preventDefault();
        skipCutscene();
      }
    };
    if (!settled) {
      document.addEventListener("keydown", keyHandler);
      if (typeof overlay.focus === "function") overlay.focus();
    } else {
      skipBtn.onclick = null;
    }
    const activateTimer = setTimeout(() => { if (!settled) overlay.classList.add("active"); }, reducedMotion ? 0 : 20);
    if (!settled) timers.push({type:"timeout", id:activateTimer});
  });
}

/* ---------- Динамические межглавные сцены кампании ---------- */
function playCampaignInterludeCutscene(scene){
  if(!scene || !scene.id) return Promise.resolve("missing");
  // Храним описание в реестре текущей сессии: кнопка повтора использует
  // тот же движок, тот же темп и те же правила пропуска без ускорения.
  CHAPTER_CUTSCENES[scene.id] = {
    title: "ХРОНИКА ПЕРЕХОДА",
    subtitle: String(scene.threadTitle || "ПОСЛЕДСТВИЯ ПРЕДЫДУЩЕЙ ОПЕРАЦИИ").toUpperCase(),
    symbol: "✠", bg: "archive", sound: "hum_judgment",
    lines: Array.isArray(scene.cinematicLines) ? scene.cinematicLines.slice(0,4) : [String(scene.text || "").slice(0,180)]
  };
  return playChapterCutscene(scene.id);
}

/* ---------- Проверка, показывать ли катсцену ---------- */
function shouldShowCutscene(chapterId) {
  const flags = GAME.world.flags || {};
  return !flags[`_cutsceneSeen_${chapterId}`];
}

/* ---------- Отметить катсцену как показанную ---------- */
function markCutsceneSeen(chapterId) {
  if (!GAME.world.flags) GAME.world.flags = {};
  GAME.world.flags[`_cutsceneSeen_${chapterId}`] = true;
}
