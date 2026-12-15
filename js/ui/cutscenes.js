/* ============================================================
   UI / CUTSCENES.JS — катсцены перед главами v2
   ------------------------------------------------------------
   Typewriter посимвольно, кнопка «Пропустить», прогресс-бар,
   разные фоны/символы/звуки для глав.
   ============================================================ */

const CHAPTER_CUTSCENES = {
    priceOfEvidence: { title:"ГЛАВА XI", subtitle:"ЦЕНА ДОКАЗАТЕЛЬСТВ", symbol:"⚖", bg:"judgment", sound:"hum_judgment", lines:["Досье пережило первый кризис.","Теперь за него борются ведомства.","Доказательство не становится истиной только потому, что его передали сильному человеку.","Доступ к материалам — уже политика.","Тебе предстоит решить, кто получит доступ — и какую цену это будет стоить расследованию."] },
  rightToMemory: { title:"ГЛАВА XII", subtitle:"ПРАВО НА ПАМЯТЬ", symbol:"⚙", bg:"archive", sound:"hum_catacombs", lines:["Журналы можно сохранить.","Их смысл ещё предстоит установить.","Стирание данных уничтожит возможность перепроверки.","Раскрытие имён тоже имеет цену — для живых и для мёртвых.","Память в Империуме редко бывает нейтральной.","Реши, что важнее: чистота архива или безопасность людей."] },
  lastTransport: { title:"ГЛАВА XIII", subtitle:"ПОСЛЕДНИЙ ТРАНСПОРТ", symbol:"✦", bg:"docks", sound:"hum_docks", lines:["Транспорт ждёт.","Мест не хватит на всё — ни на людей, ни на носители.","Каждая задержка несёт риск. Каждая спешка — тоже.","Выбери приоритет.","И не скрывай, кого и что этот приоритет оставляет позади."] },
  beyondHive: { title:"ГЛАВА XIV", subtitle:"СЛЕД ЗА ПРЕДЕЛАМИ УЛЬЯ", symbol:"☠", bg:"smog", sound:"hum_warp", lines:["След ведёт за пределы привычных районов.","Новая локация — часть авторской кампании, не каноническая карта Империума.","Ни один знак сам по себе не доказывает ксеновмешательство.","Варп, халатность, диверсия — всё ещё в списке версий.","Сначала — факты. Потом — классификация."] },
  verdictNameless: { title:"ГЛАВА XV", subtitle:"ВЕРДИКТ БЕЗ ИМЕНИ", symbol:"✠", bg:"judgment", sound:"hum_judgment", lines:["Досье собрано.","Вопросы остались.","Ты можешь вынести осторожный вердикт, но не можешь превратить неизвестное в доказанный факт.","Империум любит законченные истории. Правда часто короче и хуже.","Последнее решение определит, что останется после расследования — в архиве и в людях."] },
  class_inquisitor: {
    title: "ИНКВИЗИЦИЯ",
    subtitle: "ОРДО ХЕРЕТИКУС",
    symbol: "⚖",
    bg: "inquisitor",
    sound: "hum_docks",
    lines: [
      "Ты — Инквизитор Ордо Херетикус.",
      "Твоя розетта открывает двери и разговоры, которые иначе остались бы закрытыми.",
      "Но ошибка Инквизитора тоже имеет цену — и её платят не только виновные.",
      "В этом улье есть тревожные признаки. Подозрение ещё не доказательство.",
      "Твоя задача — сопоставить свидетельства, отделить факт от домысла и не подменить расследование приговором.",
      "Улей уже лжёт бумагами. Не добавляй к этой лжи свою.",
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
      "Обычный приказ звучит просто. Этот — нет.",
      "Сведения противоречивы. Смены не сходятся. Люди пропадают без рапортов.",
      "Ты привык выполнять приказы. Теперь придётся ещё и проверять, откуда они берутся.",
      "В улье выживают те, кто замечает дыры в бумагах раньше, чем дыры в стенах.",
      "Твой черёд выяснить, что произошло."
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
      "Генетически усиленный ветеран — но не неуязвимый. Подготовка и дисциплина важны даже здесь.",
      "Ордо Ксенос направило тебя как специалиста по ксеноугрозам.",
      "Источник происходящего пока не установлен. Нет ни подтверждённого ксеноса, ни чистого демонического следа.",
      "Поспешная классификация угрозы опаснее осторожной паузы.",
      "Сначала отличи подтверждённую угрозу от подозрения.",
      "Потом действуй."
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
      "Под жёлтым смогом доки живут своей жизнью: гудки, краны, смены.",
      "Одиннадцать дней назад промышленный сектор IX перестал выходить на связь.",
      "Официальная версия — авария. Конвейер встал, рабочих развезли, всё по регламенту.",
      "Но журналы противоречат друг другу. Времена не сходятся. Люди исчезают из списков без пояснений.",
      "Причина пока не установлена. Расследование только начинается."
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
      "В старом деле указано: сектор закрыли сто двадцать лет назад.",
      "В записи числятся двадцать погибших инквизиторов. Происхождение документа ещё предстоит проверить.",
      "Печати старше местной администрации. Дверь без номера.",
      "Теперь появились новые несоответствия — свежие следы на старой пыли.",
      "Ты спускаешься, не зная всей картины.",
      "Внизу ответы редко бывают бесплатными."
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
      "Голоса зовут. Их источник нельзя проверить по одному лишь восприятию.",
      "Последний след Кралла ведёт сюда — к шву, который не должен существовать.",
      "Некоторые записи называют Тзинча. Имя само по себе не подтверждает источник голосов.",
      "Здесь легко принять видение за доказательство.",
      "Решение остаётся за тобой: действовать, сдерживать угрозу или отступить.",
      "Цена будет разной."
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
      "Что ты видел. Что ты сделал. Что ты скрыл.",
      "Допрос — не разговор. Это взвешивание твоих слов против интересов Ордо.",
      "Каждая формулировка может стать уликой. Каждое молчание — тоже.",
      "Ответ будет дан.",
      "Но не обязательно тот, что ты ждёшь.",
      "И не обязательно справедливый."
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
      "Решение принято на основании доступных материалов — не на основании полной истины.",
      "Его цена станет ясна не сразу: в приказах, взглядах и закрытых дверях.",
      "Некоторые вопросы остаются без ответа. Некоторые ответы лучше не произносить вслух.",
      "Это не конец расследования.",
      "Это — пауза, в которой Империум решает, что с тобой делать дальше."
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
      "Другой улей. Тот же запах смога и той же имперской усталости.",
      "В отчётах числятся двести пропавших; полный список ещё требует сверки.",
      "На нескольких поверхностях повторяются одиннадцать отметок.",
      "Их сходство — зацепка для расследования, но не объяснение.",
      "Здесь снова придётся отделять удобную версию от проверяемой.",
      "Новый улей не означает новый шанс на простую правду."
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
      "Журнал, свидетель, пломба — каждый сам по себе неполон.",
      "Контрольная сумма подтверждает несоответствие, но не называет виновного.",
      "Свидетельства требуют независимой проверки и спокойных рук.",
      "Сохрани происхождение каждого документа — и границы того, что он доказывает.",
      "В Империуме пропажа бумаги часто удобнее признания ошибки."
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
      "Архив может сохранить улику. Он также может сохранить ложь.",
      "Зафиксируй то, что известно. Не заполняй пробелы догадкой.",
      "Потом решай, кому это показывать."
    ]
  },
  witnessLedger: {
    title: "ГЛАВА IX — РЕЕСТР СВИДЕТЕЛЕЙ",
    subtitle: "Факты отдельно от выводов",
    symbol: "§",
    bg: "archive",
    lines: [
      "Архив сохранён, но его происхождение ещё проверяется.",
      "Свидетельства и журналы расходятся в нескольких точках.",
      "Ни один отчёт пока не называет источник сигнала.",
      "Свидетели устают. Бумага — нет.",
      "Запиши показания, пока они не начали расходиться ещё сильнее.",
      "Факты отдельно. Выводы — отдельно."
    ]
  },
  silentRoute: {
    title: "ГЛАВА X — НЕМОЙ МАРШРУТ",
    subtitle: "Независимая проверка",
    symbol: "⌁",
    bg: "node",
    lines: [
      "Резервный пакет обнаружен на местном служебном ретрансляторе.",
      "Совпадение данных подтверждает копирование, а не личность отправителя.",
      "Кто-то или что-то оставило след в системе.",
      "Следующий приказ определит, какие сведения будут сохранены.",
      "И какие — удобнее забыть."
    ]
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
  { flag: "patrolSurvivorSaved", line: "Патрульный выживший был спасён. Его показания могут дополнить хронологию — если он ещё способен говорить связно." },
  { flag: "patrolSurvivorAbandoned", line: "Патрульный выживший оставлен позади. Решение зафиксировано. Последствия остаются частью отчёта и совести." },
  { flag: "relicKeptAsEvidence", line: "Реликвия сохранена как улика. Её происхождение и подлинность требуют отдельной проверки, а не веры." },
  { flag: "destroyedServoSkull", line: "Повреждённый сервочереп уничтожен. Повторная техническая экспертиза этого объекта теперь невозможна." },
  { flag: "keptServoSkull", line: "Сервочереп сохранён. Его состояние и возможное заражение должны учитываться отдельно от остального досье." },
  { flag: "ojCooperated", line: "Собеседник сотрудничал с дознаванием. Показания полезны, но всё равно требуют независимой проверки." },
  { flag: "ojRefused", line: "Собеседник отказался сотрудничать. Отказ сам по себе не доказывает вину — только затрудняет расследование." },
  { flag: "lyraLeaves", line: "Лира покинула отряд. Дальнейшие сцены не должны подразумевать её присутствие." },
  { flag: "lyraStaysFinal", line: "Лира осталась рядом. Её участие и риски теперь — часть твоей ответственности." }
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
    linesContainer.className = "cutscene-lines cutscene-lines-step";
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

    // Отдельный слот только для текущей реплики — без наложения строк
    const dialogueSlot = document.createElement("div");
    dialogueSlot.className = "cutscene-dialogue-slot";
    dialogueSlot.setAttribute("aria-live", "polite");
    linesContainer.appendChild(dialogueSlot);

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

    const controls = document.createElement("div");
    controls.className = "cutscene-controls";

    const advanceBtn = document.createElement("button");
    advanceBtn.className = "cutscene-advance";
    advanceBtn.type = "button";
    advanceBtn.textContent = "ДАЛЕЕ ▸";
    advanceBtn.setAttribute("aria-label", "Следующая реплика");

    const speedBtn = document.createElement("button");
    speedBtn.className = "cutscene-speed";
    speedBtn.type = "button";
    speedBtn.textContent = "УСКОРИТЬ";
    speedBtn.setAttribute("aria-label", "Ускорить печать текста");

    const skipBtn = document.createElement("button");
    skipBtn.className = "cutscene-skip";
    skipBtn.type = "button";
    skipBtn.textContent = "ПРОПУСТИТЬ ВСЁ ▸▸";
    skipBtn.setAttribute("aria-label", "Пропустить катсцену");

    controls.appendChild(advanceBtn);
    controls.appendChild(speedBtn);
    controls.appendChild(skipBtn);

    const hint = document.createElement("div");
    hint.className = "cutscene-advance-hint";
    hint.textContent = "Пробел / клик — далее · Esc — пропустить всё";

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
    overlay.appendChild(hint);
    overlay.appendChild(controls);
    overlay.appendChild(progressBar);
    document.body.appendChild(overlay);

    let settled = false;
    let cancelled = false;
    let keyHandler = null;
    const timers = [];
    const reducedMotion = !!(typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    let typeSpeed = reducedMotion ? 0 : 28;
    let fastMode = reducedMotion;
    const fadeDuration = reducedMotion ? 0 : 280;
    const lines = cutscene.lines;
    let lineIndex = -1;
    let typing = false;
    let completeCurrentLine = null;
    let typeIntervalId = null;

    function clearTimers() {
      for (const timer of timers) {
        if (timer.type === "interval") clearInterval(timer.id);
        else clearTimeout(timer.id);
      }
      timers.length = 0;
      if (typeIntervalId !== null) {
        clearInterval(typeIntervalId);
        typeIntervalId = null;
      }
    }
    function detach() {
      if (keyHandler) document.removeEventListener("keydown", keyHandler);
      skipBtn.onclick = null;
      advanceBtn.onclick = null;
      speedBtn.onclick = null;
      overlay.onclick = null;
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
    function updateProgress() {
      const percent = Math.min(100, Math.round(((lineIndex + 1) / Math.max(1, lines.length)) * 100));
      progressFill.style.width = `${percent}%`;
      progressBar.setAttribute("aria-valuenow", String(percent));
    }
    function typewriter(el, text, callback) {
      if (typeIntervalId !== null) {
        clearInterval(typeIntervalId);
        typeIntervalId = null;
      }
      typing = true;
      completeCurrentLine = () => {
        if (typeIntervalId !== null) {
          clearInterval(typeIntervalId);
          typeIntervalId = null;
        }
        el.textContent = text;
        typing = false;
        completeCurrentLine = null;
        if (callback) callback();
      };
      if (typeSpeed === 0 || fastMode) {
        completeCurrentLine();
        return;
      }
      const chars = Array.from(String(text));
      let i = 0;
      el.textContent = "";
      typeIntervalId = setInterval(() => {
        if (cancelled || settled) {
          clearInterval(typeIntervalId);
          typeIntervalId = null;
          return;
        }
        if (!typing) {
          clearInterval(typeIntervalId);
          typeIntervalId = null;
          return;
        }
        if (i < chars.length) {
          el.textContent += chars[i++];
          if (i % 5 === 0 && typeof playSound === "function") playSound("typewriter");
        } else {
          clearInterval(typeIntervalId);
          typeIntervalId = null;
          typing = false;
          completeCurrentLine = null;
          if (callback) callback();
        }
      }, typeSpeed);
    }
    function showLine(index) {
      if (settled || cancelled) return;
      if (index >= lines.length) {
        advanceBtn.textContent = "ЗАВЕРШИТЬ";
        finish();
        return;
      }
      // Останавливаем предыдущую печать и очищаем слот — одна реплика за раз
      if (typeIntervalId !== null) {
        clearInterval(typeIntervalId);
        typeIntervalId = null;
      }
      typing = false;
      completeCurrentLine = null;
      dialogueSlot.innerHTML = "";

      lineIndex = index;
      updateShot(index);
      updateProgress();
      const lineEl = document.createElement("div");
      lineEl.className = "cutscene-line visible";
      if (index === lines.length - 1) lineEl.classList.add("cutscene-line-final");
      dialogueSlot.appendChild(lineEl);
      if (typeof playSound === "function") playSound("line_appear");
      advanceBtn.textContent = index >= lines.length - 1 ? "ЗАВЕРШИТЬ" : "ДАЛЕЕ ▸";
      typewriter(lineEl, lines[index], () => {});
    }
    function advance() {
      if (settled || cancelled) return;
      if (typing && completeCurrentLine) {
        // Допечатать текущую реплику, не переходя дальше
        completeCurrentLine();
        return;
      }
      if (lineIndex >= lines.length - 1) {
        finish();
        return;
      }
      showLine(lineIndex + 1);
    }
    function enableFastMode() {
      fastMode = true;
      typeSpeed = 0;
      speedBtn.textContent = "МГНОВЕННО";
      speedBtn.disabled = true;
      if (typing && completeCurrentLine) {
        completeCurrentLine();
      }
    }

    updateShot(0);
    updateProgress();
    skipBtn.onclick = (e) => { e.stopPropagation(); skipCutscene(); };
    advanceBtn.onclick = (e) => { e.stopPropagation(); advance(); };
    speedBtn.onclick = (e) => { e.stopPropagation(); enableFastMode(); };
    overlay.onclick = (e) => {
      if (e.target.closest("button")) return;
      advance();
    };
    keyHandler = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        skipCutscene();
        return;
      }
      if (event.key === " " || event.key === "Enter") {
        event.preventDefault();
        advance();
        return;
      }
      if (event.key === "f" || event.key === "F") {
        event.preventDefault();
        enableFastMode();
      }
    };
    document.addEventListener("keydown", keyHandler);
    if (typeof overlay.focus === "function") overlay.focus();
    const activateTimer = setTimeout(() => {
      if (!settled) {
        overlay.classList.add("active");
        showLine(0);
      }
    }, reducedMotion ? 0 : 30);
    timers.push({type:"timeout", id:activateTimer});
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
