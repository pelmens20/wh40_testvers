/* CAMPAIGN MODES — opt-in challenge presets, fully save-compatible. */
const CAMPAIGN_MODE_DEFS={
 standard:{id:"standard",name:"Стандартная служба",desc:"Базовый баланс без дополнительных модификаторов."},
 veteran:{id:"veteran",name:"Ветеранская служба",desc:"Все проверки получают +1 к сложности. Награды не увеличиваются."},
 penitent:{id:"penitent",name:"Покаянный поход",desc:"Снабжение расходуется быстрее; проверки и сюжетные условия не меняются."}
};
function normalizeCampaignMode(value){return CAMPAIGN_MODE_DEFS[value]?value:"standard";}
function getCampaignMode(){return normalizeCampaignMode(GAME.meta?.ruleset);}
function getCampaignModeLabel(){return CAMPAIGN_MODE_DEFS[getCampaignMode()].name;}
const _campaignModeRollCore=typeof rollCheck==="function"?rollCheck:null;
if(_campaignModeRollCore){rollCheck=function(options={}){const adjusted={...options};if(getCampaignMode()==="veteran")adjusted.dc=Math.max(1,Number(adjusted.dc||10)+1);return _campaignModeRollCore(adjusted);};}
