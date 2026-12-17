// The app supplies Tracking's values and renders night-before prep from live meals.
export function summary({root,energy}){
  const card=root.querySelector('.tracking-jump');
  if(!card||card.querySelector('.energy-grid'))return;
  const {target,eaten,remaining,burn,pTarget,pEaten,pRemaining,actual}=energy;
  const ready=target!==null,pReady=pTarget!==null;
  card.insertAdjacentHTML('beforeend',`${ready?`<div class="energy-grid"><div><b>${target}</b><span>calorie target</span></div><div><b>${eaten}</b><span>calories logged</span></div><div><b>${remaining}</b><span>calories remaining</span></div><div><b>${burn}</b><span>workout burn${actual?' actual/logged':' est.'}</span></div>${pReady?`<div><b>${pTarget} g</b><span>protein target</span></div><div><b>${pEaten} g</b><span>protein logged</span></div><div><b>${pRemaining} g</b><span>protein remaining</span></div>`:''}</div>`:`<p class="small">To calculate targets, complete age, height, weight and the calorie-estimate fields in Profile.</p>`}`);
}
