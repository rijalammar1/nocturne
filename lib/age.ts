export const MIN_AGE = 18;
export const AGE_STORAGE_KEY = "nocturne-age";
export const AGE_DENIED_KEY = "nocturne-age-denied";
export const AGE_REMEMBER_DAYS = 30;
export const AGE_EVENT = "nocturne-age-ok";

/**
 * Runs before first paint and sets html[data-age] to "ok", "denied" or "ask",
 * so the gate is never missed and the page never flashes behind it.
 */
export const AGE_FLAG_SCRIPT = `(function(){var r=document.documentElement,s='ask';try{var t=Number(localStorage.getItem('${AGE_STORAGE_KEY}'));if(t&&Date.now()-t<${AGE_REMEMBER_DAYS}*864e5)s='ok';else if(sessionStorage.getItem('${AGE_DENIED_KEY}'))s='denied'}catch(e){}r.dataset.age=s})()`;
