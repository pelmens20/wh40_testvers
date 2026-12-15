/* UI / TUTORIAL.JS — вводный брифинг + пропуск для ветеранов (Release 16.4) */
const TUTORIAL_SEEN_KEY = "wh40k_tutorial_seen_v3";
const ONBOARDING_SKIP_KEY = "wh40k_onboarding_skipped_v1";

function tutorialWasSeen(){
  try {
    if(localStorage.getItem(ONBOARDING_SKIP_KEY) === "1") return true;
    return localStorage.getItem(TUTORIAL_SEEN_KEY) === "1";
  } catch (_) { return false; }
}

function markOnboardingComplete(){
  try {
    localStorage.setItem(TUTORIAL_SEEN_KEY, "1");
    localStorage.setItem(ONBOARDING_SKIP_KEY, "1");
    if(typeof LORE_PRIMER_SEEN_KEY !== "undefined") localStorage.setItem(LORE_PRIMER_SEEN_KEY, "1");
    else localStorage.setItem("wh40k_lore_primer_seen_v1", "1");
  } catch (_) {}
  if(typeof _lorePrimerSeenInSession !== "undefined") {
    try { _lorePrimerSeenInSession = true; } catch(_){}
  }
}

/** Полный пропуск лора и туториала для тех, кто уже знает протокол */
function skipAllOnboarding(thenFn){
  markOnboardingComplete();
  const root = document.getElementById("modalRoot");
  if(root) root.innerHTML = "";
  if(typeof thenFn === "function") thenFn();
  else if(typeof openNewCampaign === "function") openNewCampaign();
}

function closeTutorial(markSeen = true){
  if(markSeen){
    try { localStorage.setItem(TUTORIAL_SEEN_KEY, "1"); } catch(_){}
  }
  const root = document.getElementById("modalRoot");
  if(root) root.innerHTML = "";
}

function maybeShowTutorial(){
  if(typeof GAME === "undefined" || !GAME || !GAME.started) return;
  if(tutorialWasSeen()) return;
  if(typeof lorePrimerWasSeen === "function" && !lorePrimerWasSeen() && typeof showLorePrimer === "function"){
    showLorePrimer(false, { onClose: () => { if(!tutorialWasSeen()) showTutorial(false); } });
    return;
  }
  if(!tutorialWasSeen()) showTutorial(false);
}

function showTutorial(force = true){
  if(!force && tutorialWasSeen()) return;
  let root = document.getElementById("modalRoot");
  if(!root){
    root = document.createElement("div");
    root.id = "modalRoot";
    (document.getElementById("app") || document.body).appendChild(root);
  }
  const steps = [
    {eyebrow:"ПРОЛОГ · СЛУЖЕБНОЕ СООБЩЕНИЕ",title:"Тишина в IX секторе",body:"В промышленном секторе перестали отвечать рабочие смены. Первые донесения противоречат друг другу. Ваш приказ: установить, что произошло, сохранить доказательства и доложить только подтверждённое.",tip:"Не принимайте слух или обвинение за установленный факт."},
    {eyebrow:"ШАГ 1 ИЗ 4 · ХРОНИКА",title:"Читайте донесения",body:"Хроника — журнал кампании: повествование, проверки, улики и последствия. Поздние записи не отменяют ранние автоматически.",tip:"Горячие клавиши: H — хроника, I — имущество, C — досье."},
    {eyebrow:"ШАГ 2 ИЗ 4 · ДЕЙСТВИЯ",title:"Выбирайте способ",body:"Кнопки сцены — известные варианты. Проверки зависят от характеристик и обстоятельств. Провал не всегда тупик: он может стоить времени или открыть другой путь.",tip:"После важного выбора смотрите хронику и задания (Q)."},
    {eyebrow:"ШАГ 3 ИЗ 4 · БОЙ И УЛИКИ",title:"Тактика и досье",body:"В бою: 1–7 — действия, Tab — цель, Q/E/G — оружие. В расследовании разделяйте факт, показание и гипотезу.",tip:"F1 — полная памятка. F3 — инспектор состояния (для отладки)."},
    {eyebrow:"ШАГ 4 ИЗ 4 · СОХРАНЕНИЯ",title:"Фиксируйте ход операции",body:"Ctrl+S — быстрое сохранение. Архивные слоты (F2) — отдельные точки. Экспортируйте JSON для резервной копии вне браузера.",tip:"Перед рискованным решением сохраняйтесь."}
  ];
  let index = 0;

  function render(){
    const st = steps[index];
    root.innerHTML = `<div class="modal-backdrop open tutorial-backdrop" role="dialog" aria-modal="true" aria-labelledby="tutorialTitle">
      <section class="modal modal-wide tutorial-modal tutorial-story-mode">
        <header class="modal-head">
          <div>
            <div class="modal-title" id="tutorialTitle">${st.title}</div>
            <div class="modal-subtitle">${st.eyebrow}</div>
          </div>
          <button class="secondary-btn" type="button" data-tutorial-skip aria-label="Пропустить обучение">×</button>
        </header>
        <div class="modal-body tutorial-step-body">
          <div class="tutorial-progress" aria-label="Шаг ${index+1} из ${steps.length}">
            <div class="tutorial-progress-track"><span style="width:${((index+1)/steps.length)*100}%"></span></div>
            <div class="tutorial-progress-label">ДОПУСК ОПЕРАТИВА · ${String(index+1).padStart(2,"0")} / ${steps.length}</div>
          </div>
          <p class="tutorial-narrative">${st.body}</p>
          <aside class="tutorial-field-note"><strong>ПАМЯТКА ОПЕРАТИВНИКУ</strong><p>${st.tip}</p></aside>
          <div class="tutorial-veteran-skip">
            <button class="secondary-btn" type="button" data-skip-all-onboarding>Я ЗНАЮ ПРОТОКОЛ — ПРОПУСТИТЬ ОБУЧЕНИЕ</button>
            <p class="footer-note">Для тех, кто уже играл: закрывает брифинг и вводный кодекс сразу.</p>
          </div>
        </div>
        <footer class="tutorial-footer">
          <span class="footer-note">Обучение можно открыть снова из раздела помощи (F1).</span>
          <div class="tutorial-actions">
            <button class="secondary-btn" type="button" data-tutorial-skip>ПРОПУСТИТЬ БРИФИНГ</button>
            ${index > 0 ? '<button class="secondary-btn" type="button" data-tutorial-prev>НАЗАД</button>' : ""}
            <button class="danger-btn" type="button" data-tutorial-next>${index === steps.length - 1 ? "ПРИНЯТО К ИСПОЛНЕНИЮ" : "ДАЛЕЕ →"}</button>
          </div>
        </footer>
      </section>
    </div>`;

    root.querySelectorAll("[data-tutorial-skip]").forEach(b => b.onclick = () => closeTutorial(true));
    root.querySelectorAll("[data-skip-all-onboarding]").forEach(b => b.onclick = () => skipAllOnboarding(() => {}));
    const prev = root.querySelector("[data-tutorial-prev]");
    if(prev) prev.onclick = () => { index = Math.max(0, index - 1); render(); };
    root.querySelector("[data-tutorial-next]").onclick = () => {
      if(index < steps.length - 1){ index++; render(); }
      else closeTutorial(true);
    };
  }
  render();
}
