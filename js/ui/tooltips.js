/* ============================================================
   UI / TOOLTIPS.JS — краткие пояснения терминов (16.4)
   ============================================================ */

const TERM_TOOLTIPS = {
  fate: "Судьба (Fate) — ограниченный ресурс. Тратится, чтобы пережить критический провал или изменить исход. Восстанавливается редко.",
  corruption: "Порча — накопленное влияние Варпа и запретных практик. Высокая Порча даёт штрафы и сюжетные риски. Молитва вне боя может снизить на 1 раз в день.",
  heat: "Тревога (Heat) — насколько сектор «засекает» вашу активность. Высокая тревога усложняет скрытность и провоцирует ответные меры.",
  sector: "Живой сектор — фон стабильности районов: снабжение, безопасность, мораль. Ваши приказы и кризисы меняют эти показатели.",
  warCouncil: "Верховное командование — стратегические приказы по фронтам. Тратит кредиты и меняет параметры сектора, не заменяя тактический бой.",
  chronicle: "Летопись сектора — автоматический архив боёв, улик, решений и дипломатии. Не является полным спойлером будущих событий.",
  analysis: "Анализ противника — проверка Интеллекта. Успех раскрывает имя, защиту, слабости. Без анализа цифры могут быть скрыты."
};

function bindTermTooltips(root){
  const scope = root || document;
  scope.querySelectorAll("[data-tip]").forEach(el => {
    if(el.dataset.tipBound === "1") return;
    el.dataset.tipBound = "1";
    const key = el.getAttribute("data-tip");
    const text = TERM_TOOLTIPS[key] || el.getAttribute("data-tip-text") || "";
    if(!text) return;
    el.setAttribute("title", text);
    el.classList.add("has-term-tip");
    el.addEventListener("mouseenter", () => showTermTip(el, text));
    el.addEventListener("mouseleave", hideTermTip);
    el.addEventListener("focus", () => showTermTip(el, text));
    el.addEventListener("blur", hideTermTip);
  });
}

let _termTipEl = null;
function showTermTip(anchor, text){
  hideTermTip();
  const tip = document.createElement("div");
  tip.className = "term-tooltip";
  tip.setAttribute("role", "tooltip");
  tip.textContent = text;
  document.body.appendChild(tip);
  const r = anchor.getBoundingClientRect();
  const tw = tip.offsetWidth;
  const th = tip.offsetHeight;
  let left = r.left + (r.width / 2) - (tw / 2);
  let top = r.top - th - 8;
  if(top < 4) top = r.bottom + 8;
  if(left < 4) left = 4;
  if(left + tw > window.innerWidth - 4) left = window.innerWidth - tw - 4;
  tip.style.left = `${left}px`;
  tip.style.top = `${top}px`;
  _termTipEl = tip;
}
function hideTermTip(){
  if(_termTipEl && _termTipEl.parentNode) _termTipEl.parentNode.removeChild(_termTipEl);
  _termTipEl = null;
}

// Re-bind after renders
document.addEventListener("DOMContentLoaded", () => {
  setTimeout(() => {
    if(typeof renderAllNow === "function"){
      const orig = renderAllNow;
      window.renderAllNow = function(){
        orig.apply(this, arguments);
        setTimeout(() => bindTermTooltips(document), 40);
      };
    }
    bindTermTooltips(document);
  }, 0);
});
