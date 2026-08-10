const T=[
['tree','🌳','Árbol',1,8],['water','💧','Agua',1,8],['house','🏠','Casa',1,12],['road','🛣️','Carretera',1,10],
['plant','🌱','Cultivo',1,7],['animal','🐾','Animales',2,15],['city','🏙️','Ciudad',3,25],['solar','☀️','Solar',4,18],
['factory','🏭','Fábrica',5,22],['mountain','🏔️','Montaña',2,12],['volcano','🌋','Volcán',6,30],['rocket','🚀','Cohete',7,50]];
let s=JSON.parse(localStorage.getItem('ctm')||'null')||{name:'Mi Mundo',level:1,xp:0,cells:Array(120).fill(null),selected:null,erase:false};
const $=id=>document.getElementById(id), need=()=>s.level*100;
function save(){localStorage.setItem('ctm',JSON.stringify(s))}
function xp(n){s.xp+=n;while(s.xp>=need()){s.xp-=need();s.level++;flash('🎉 ¡Subiste al nivel '+s.level+'!')}}
function flash(x){$('msg').textContent=x;setTimeout(()=>{$('msg').textContent='Selecciona un elemento.'},2500)}
function stats(){let c=id=>s.cells.filter(x=>x===id).length, tr=c('tree'),wa=c('water'),ho=c('house'),ci=c('city'),fa=c('factory'),so=c('solar'),pl=c('plant'),an=c('animal'),ro=c('road');
let nature=Math.min(100,tr*5+pl*4+an*2), water=Math.min(100,wa*7), pollution=Math.min(100,fa*12+ci*2), pop=ho*12+ci*120+an*3;
let happy=Math.max(0,Math.min(100,50+nature*.25+water*.2+so*3-pollution*.35+Math.min(20,ro*2))), energy=Math.max(0,Math.min(100,100-pollution+so*10));
return {tr,wa,ho,ci,fa,nature,water,pollution,pop,happy,energy}}
function render(){
$('name').textContent=s.name.toUpperCase();$('level').textContent=s.level;$('xptext').textContent=`${s.xp} / ${need()} XP`;$('xp').style.width=Math.min(100,s.xp/need()*100)+'%';
$('tools').innerHTML=T.map(t=>`<button class="tool ${t[3]>s.level?'lock':''} ${s.selected===t[0]?'sel':''}" data-id="${t[0]}">${t[1]}<br><small>${t[2]} · Nv.${t[3]}</small></button>`).join('');
document.querySelectorAll('.tool').forEach(b=>b.onclick=()=>{let t=T.find(x=>x[0]===b.dataset.id);if(t[3]>s.level)return flash('🔒 Necesitas nivel '+t[3]);s.selected=t[0];s.erase=false;render()});
$('world').innerHTML=s.cells.map((x,i)=>`<div class="cell">${x?(T.find(t=>t[0]===x)||['','',''])[1]:''}</div>`).join('');
document.querySelectorAll('.cell').forEach((c,i)=>c.onclick=()=>place(i));
let q=stats();$('stats').innerHTML=[['👥 Población',q.pop],['🌿 Naturaleza',Math.round(q.nature)+'%'],['💧 Agua',Math.round(q.water)+'%'],['😊 Felicidad',Math.round(q.happy)+'%'],['⚡ Energía',Math.round(q.energy)+'%'],['🏭 Contaminación',Math.round(q.pollution)+'%']].map(x=>`<div class="stat"><span>${x[0]}</span><b>${x[1]}</b></div>`).join('');
let us=['🌱 Base','🐾 Nivel 2: Animales','🏙️ Nivel 3: Ciudades','☀️ Nivel 4: Energía','🏭 Nivel 5: Industria','🌋 Nivel 6: Volcanes','🚀 Nivel 7: Espacio'];
$('unlocks').innerHTML=us.map((x,i)=>`<div class="unlock ${s.level>=i+1?'on':''}">${s.level>=i+1?'✓':'🔒'} ${x}</div>`).join('');
let ach=[['🌳 Primer árbol',q.tr>=1],['💧 Tres aguas',q.wa>=3],['🌿 Mundo verde',q.nature>=50],['👥 100 habitantes',q.pop>=100],['🏙️ Primera ciudad',q.ci>=1],['🚀 Era espacial',s.level>=7]];
$('achievements').innerHTML=ach.map(a=>`<div class="achievement ${a[1]?'done':''}">${a[1]?'🏆':'🔒'} ${a[0]}</div>`).join('')}
function place(i){if(s.erase){s.cells[i]=null;save();render();return}if(!s.selected)return flash('Primero selecciona un elemento.');let t=T.find(x=>x[0]===s.selected);s.cells[i]=t[0];xp(t[4]);save();render()}
$('erase').onclick=()=>{s.erase=!s.erase;s.selected=null;flash(s.erase?'🗑️ Borrar activado.':'Modo construir.');render()}
$('clear').onclick=()=>{if(confirm('¿Limpiar el mundo?')){s.cells=Array(120).fill(null);s.xp=0;s.level=1;save();render()}}
$('save').onclick=()=>{save();flash('💾 Mundo guardado en este dispositivo.')}
$('new').onclick=()=>{let n=prompt('Nombre de tu nuevo mundo:','Mi Mundo');if(n!==null){s={name:n||'Mi Mundo',level:1,xp:0,cells:Array(120).fill(null),selected:null,erase:false};save();render();flash('🌎 Nuevo mundo creado.')}}
render();
