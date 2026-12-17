const E=x=>String(x??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function list(v){return String(v||'').split(',').map(x=>x.trim().toLowerCase()).filter(Boolean)}
function bad(x,ds){const t=(x.n+' '+x.t).toLowerCase();return ds.some(d=>t.includes(d)||d.includes(t))}
const food=[
 {n:'Protein shake with unsweetened milk',c:180,p:24,t:'protein whey milk'},
 {n:'3 oz extra lean protein + vegetables',c:220,p:24,t:'protein chicken fish beef vegetables'},
 {n:'1 oz pistachios + 1 oz Swiss',c:270,p:13,t:'pistachios swiss cheese'},
 {n:'Berries + measured nuts',c:180,p:5,t:'berries nuts'}
];
const dessert={
 keto:[
  {n:'Chocolate protein mousse — whey + cocoa + unsweetened milk',c:180,p:24,t:'protein whey cocoa milk'},
  {n:'½ cup berries + 2 Tbsp whipped cream',c:120,p:2,t:'berries cream'},
  {n:'1 oz 85% dark chocolate + 1 oz pistachios',c:250,p:6,t:'chocolate pistachios'}
 ],
 lowcarb:[
  {n:'Chocolate protein mousse',c:180,p:24,t:'protein whey cocoa'},
  {n:'Berries + whipped cream',c:140,p:2,t:'berries cream'},
  {n:'Dark chocolate + pistachios',c:250,p:6,t:'chocolate pistachios'}
 ],
 balanced:[
  {n:'Greek yogurt + berries',c:180,p:18,t:'yogurt berries'},
  {n:'Small measured ice-cream serving',c:180,p:4,t:'ice cream'},
  {n:'Fruit + dark chocolate',c:200,p:3,t:'fruit chocolate'}
 ]
};
function choose(xs,rem){const want=rem>500?300:rem>300?200:150;return [...xs].sort((a,b)=>Math.abs(a.c-want)-Math.abs(b.c-want)).slice(0,3)}
function html(x){
 const ds=list(x.p.food_dislikes),diet=x.p.diet_style||'balanced',fd=choose(food.filter(v=>!bad(v,ds)),x.rem),dd=choose((dessert[diet]||dessert.balanced).filter(v=>!bad(v,ds)),x.rem);
 const msg=x.rem>500?'You are well below target. Consider eating more, especially on a training day.':x.rem>300?'You are moderately below target. A small add-on is reasonable if you are hungry or trained.':x.rem>0?'You are close to target. You do not need to force food.':'You are at or above today’s estimated target.';
 const row=v=>'<div class="gap-option"><div><b>'+E(v.n)+'</b><div class="small">~'+v.c+' kcal • ~'+v.p+' g protein</div></div><button class="ghost" data-gap-c="'+v.c+'" data-gap-p="'+v.p+'" data-gap-n="'+E(v.n)+'">Log this</button></div>';
 return '<div class="card calorie-gap-card"><div class="dayhead"><div><h3>Need more calories?</h3><div class="small">'+Math.max(0,Math.round(x.rem))+' kcal remaining</div></div><span class="badge '+(x.rem>500?'warn-badge':'ok-badge')+'">'+(x.rem>500?'EAT MORE':x.rem>300?'CONSIDER':'OPTIONAL')+'</span></div><p>'+E(msg)+'</p><h4>Food add-ons</h4>'+fd.map(row).join('')+'<h4>Desserts that fit</h4>'+dd.map(row).join('')+'<p class="small">Dessert is optional. These are portion estimates, not exact label values.</p><div id="gapStatus" class="small"></div></div>';
}
export function suggestions({root,remaining,profile,save}){
  const anchor=root.querySelector('.tracking-jump');
  if(!anchor||remaining===null||root.querySelector('.calorie-gap-card'))return;
  anchor.insertAdjacentHTML('afterend',html({rem:remaining,p:profile}));
  for(const button of root.querySelectorAll('[data-gap-c]')){
    button.onclick=()=>save(button.dataset.gapN,day=>{
      day.other_calories=(Number(day.other_calories)||0)+Number(button.dataset.gapC);
      day.other_protein_g=(Number(day.other_protein_g)||0)+Number(button.dataset.gapP);
    });
  }
}
