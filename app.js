const $=s=>document.querySelector(s),KEY='talcotime.v1';let LANG='fr-FR';
const CITIES=[["Paris","Europe/Paris"],["Londres","Europe/London"],["New York","America/New_York"],["Tokyo","Asia/Tokyo"],["Sydney","Australia/Sydney"],["Dubaï","Asia/Dubai"],["Los Angeles","America/Los_Angeles"],["Chicago","America/Chicago"],["Mexico","America/Mexico_City"],["São Paulo","America/Sao_Paulo"],["Buenos Aires","America/Argentina/Buenos_Aires"],["Montréal","America/Toronto"],["Vancouver","America/Vancouver"],["Reykjavik","Atlantic/Reykjavik"],["Lisbonne","Europe/Lisbon"],["Madrid","Europe/Madrid"],["Berlin","Europe/Berlin"],["Rome","Europe/Rome"],["Athènes","Europe/Athens"],["Istanbul","Europe/Istanbul"],["Moscou","Europe/Moscow"],["Le Caire","Africa/Cairo"],["Lagos","Africa/Lagos"],["Nairobi","Africa/Nairobi"],["Johannesburg","Africa/Johannesburg"],["Casablanca","Africa/Casablanca"],["Dakar","Africa/Dakar"],["Abidjan","Africa/Abidjan"],["Riyad","Asia/Riyadh"],["Téhéran","Asia/Tehran"],["Karachi","Asia/Karachi"],["Delhi","Asia/Kolkata"],["Dacca","Asia/Dhaka"],["Bangkok","Asia/Bangkok"],["Jakarta","Asia/Jakarta"],["Singapour","Asia/Singapore"],["Hong Kong","Asia/Hong_Kong"],["Shanghai","Asia/Shanghai"],["Séoul","Asia/Seoul"],["Manille","Asia/Manila"],["Perth","Australia/Perth"],["Auckland","Pacific/Auckland"],["Honolulu","Pacific/Honolulu"],["Anchorage","America/Anchorage"],["Denver","America/Denver"],["Lima","America/Lima"],["Bogota","America/Bogota"],["La Havane","America/Havana"],["Papeete","Pacific/Tahiti"],["Nouméa","Pacific/Noumea"],["La Réunion","Indian/Reunion"],["Fort-de-France","America/Martinique"],["Cayenne","America/Cayenne"]];
const COLORS=['#ff5a36','#d4a85a','#7aa2ff','#c6f24e','#ff8fa3','#22e5ff','#ffcc00','#4ade80'];
const LOCAL=Intl.DateTimeFormat().resolvedOptions().timeZone||'UTC';
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const label=tz=>{const c=CITIES.find(x=>x[1]===tz);return c?`${c[0]} (${tz})`:tz};
const uid=()=>Math.random().toString(36).slice(2,9);
const FONTS={sans:'"SF Pro Display","Helvetica Neue","Segoe UI Variable Display","Segoe UI",Inter,system-ui,sans-serif',mono:'ui-monospace,"SF Mono","JetBrains Mono",Menlo,Consolas,monospace',serif:'"Iowan Old Style","Palatino Linotype",Palatino,"Book Antiqua",Georgia,serif',round:'ui-rounded,"SF Pro Rounded","Varela Round",Nunito,system-ui,sans-serif',cond:'"Avenir Next Condensed","Arial Narrow","Roboto Condensed",Oswald,"Helvetica Neue",sans-serif',disp:'"Avenir Next",Futura,"Century Gothic","Trebuchet MS",system-ui,sans-serif'};
const FONTW={sans:300,mono:300,serif:400,round:300,cond:300,disp:700};
const DEF={style:'analog',color:'#ff5a36',color2:'#ffb199',font:'sans',glow:40,bg:'solid',border:'still',radius:22,h24:true,sec:true,date:true,sub:true,icon:true,ticks:'lines',nums:'none',hands:'thin',smooth:true,span:1,note:'',fav:false};
const LOOK=Object.keys(DEF).filter(k=>k!=='note'&&k!=='fav');
const STYLES=[['analog','Analogique'],['flip','Flip'],['ring','Arcs'],['neon','Néon'],['digital','Digital'],['bars','Barres'],['words','En lettres']];
const SEL={font:['Police des chiffres',[['sans','Moderne fine'],['mono','Mono'],['serif','Éditoriale'],['round','Arrondie'],['cond','Condensée'],['disp','Géométrique gras']]],bg:['Surface',[['solid','Pleine'],['glass','Voile'],['grad','Teintée'],['clear','Ligne']]],border:['Bordure',[['still','Fine'],['spin','Pulsée'],['none','Aucune']]],ticks:['Graduations',[['lines','Traits'],['dots','Points'],['none','Aucune']]],nums:['Chiffres (analog.)',[['none','Aucun'],['arabic','1 2 3'],['roman','I II III']]],hands:['Aiguilles',[['thin','Fines'],['classic','Classiques'],['bold','Épaisses']]],span:['Taille de carte',[[1,'Normale'],[2,'Large (×2)']]]};
const RNG={glow:['Lueur',0,100],radius:['Arrondi',0,50]};
const CHK={h24:'24 h',sec:'Secondes',date:'Date',sub:'Décalage',icon:'Bande jour/nuit',smooth:'Trotteuse fluide'};
const THEMES={encre:['#0c0c10','#f3efe8','#15151b','#ff5a36','#16100e','dark'],papier:['#ece7dd','#17140f','#f7f3ea','#e4431f','#ffffff','light'],minuit:['#070b1a','#e8ecff','#0d1330','#7aa2ff','#071030','dark'],olive:['#0a100b','#e9efdd','#121a13','#c6f24e','#10160a','dark'],dusk:['#1a0d12','#fbe9e4','#24131a','#ff8fa3','#2a0a12','dark'],sable:['#e3d8c3','#1d1810','#efe6d4','#2a5bd7','#ffffff','light'],graphite:['#111214','#ececec','#1a1b1e','#d4a85a','#1a1306','dark']};
const PRESETS=[
['atelier','Atelier','analogique classique sobre vermillon',{}],
['gare','Horloge de gare','gare sncf trotteuse rouge chiffres',{style:'analog',nums:'arabic',hands:'bold',color:'#f3efe8',color2:'#e30613',smooth:false,glow:15}],
['romaine','Romaine','chiffres romains laiton élégant',{style:'analog',nums:'roman',font:'serif',color:'#d4a85a',color2:'#d4a85a',ticks:'dots',hands:'classic'}],
['bauhaus','Bauhaus','géométrique jaune rouge gras',{style:'analog',color:'#ffcc00',color2:'#e63946',ticks:'dots',hands:'bold',radius:6,border:'none',font:'disp'}],
['epure','Épure','minimal fin transparent digital',{style:'digital',color:'#f3efe8',color2:'#8a8780',sec:false,bg:'clear',border:'none',glow:0}],
['flipper','Flip classique','flip tuiles mécanique rétro',{style:'flip',color:'#ff5a36',font:'disp'}],
['flipjaune','Flip Jaune','flip tuiles jaune',{style:'flip',color:'#ffcc00',font:'disp',bg:'grad'}],
['arcs','Arcs','anneaux arcs vermillon',{style:'ring',color:'#ff5a36',color2:'#ffb199'}],
['arcsolive','Arcs Olive','anneaux vert citron',{style:'ring',color:'#c6f24e',color2:'#7fb069',bg:'grad'}],
['neon','Néon Tokyo','néon cyan rose nuit',{style:'neon',color:'#22e5ff',color2:'#ff3cac',font:'mono',glow:100,border:'spin'}],
['braise','Braise','néon orange feu',{style:'neon',color:'#ff7a1a',color2:'#ff2d2d',font:'disp',glow:100}],
['terminal','Terminal','console vert hacker mono',{style:'digital',color:'#4ade80',color2:'#4ade80',font:'mono',radius:4,date:false}],
['editorial','Éditorial','mots lettres phrase serif',{style:'words',font:'serif',color:'#ff5a36',bg:'clear'}],
['douces','Lettres douces','mots lettres arrondi doux',{style:'words',font:'round',color:'#ff8fa3',bg:'grad',radius:36}],
['barres','Barres fines','barres progression bleu',{style:'bars',color:'#7aa2ff',color2:'#b7c7ff'}],
['bureau','Bureau','barres laiton mono travail',{style:'bars',color:'#d4a85a',font:'mono',radius:12}],
['xxl','XXL','grand large géant digital',{style:'digital',span:2,font:'disp',color:'#ff5a36',sub:false,glow:60}],
['ligne','Ligne claire','digital serif trait sobre',{style:'digital',font:'serif',color:'#f3efe8',bg:'clear',radius:0}],
['laiton','Laiton','digital serif doré luxe',{style:'digital',font:'serif',color:'#d4a85a',color2:'#f3d28a',glow:60}],
['givre','Givre','analogique bleu glace voile',{style:'analog',color:'#7aa2ff',color2:'#b7c7ff',bg:'glass'}],
['sakura','Sakura','digital rose pastel arrondi',{style:'digital',font:'round',color:'#ff8fa3',color2:'#ffd0d9',bg:'grad',radius:40}],
['chrono','Chrono','sport jaune rouge condensé',{style:'analog',nums:'arabic',hands:'bold',font:'cond',color:'#ffcc00',color2:'#ff5a36',border:'spin'}],
['crepuscule','Crépuscule','anneaux orange rose coucher',{style:'ring',color:'#ff8a3d',color2:'#ff3d81',bg:'grad'}],
['fantome','Fantôme','discret transparent gris',{style:'digital',color:'#cfcfcf',color2:'#888888',bg:'clear',border:'none',glow:0,sec:false}]
];
Object.assign(DEF,{wt:0,scale:100,track:0,tcol:'auto',txc:'#ffffff',surf:'#15151b',an:'none',sep:':',zero:true,blink:true,dfmt:'long',nm:true,nmcase:'up',nmpos:'top',dial:'TALCOTIME',fill:true,bw:1,pd:100});
LOOK.length=0;LOOK.push(...Object.keys(DEF).filter(k=>k!=='note'&&k!=='fav'));
SEL.bg[1].push(['custom','Couleur perso']);
Object.assign(SEL,{tcol:['Couleur du texte',[['auto','Selon l’ambiance'],['c','Couleur 1'],['c2','Couleur 2'],['grad','Dégradé 1→2'],['custom','Couleur perso']]],sep:['Séparateur',[[':',': deux-points'],['·','· point'],['-','- tiret'],['/','/ barre'],[' ','espace fin']]],dfmt:['Format de date',[['long','lundi 5 novembre'],['short','lun. 5 nov.'],['full','avec l’année'],['num','05/11/2026'],['day','Jour seul']]],nmcase:['Style du nom',[['up','MAJUSCULES'],['norm','Normal'],['serif','Italique serif']]],nmpos:['Position du nom',[['top','En haut'],['bot','En bas']]],an:['Animation',[['none','Aucune'],['float','Flottement'],['breathe','Respiration'],['sway','Balancier'],['shimmer','Reflet qui passe']]]});
Object.assign(RNG,{wt:['Épaisseur (0 = auto)',0,900,50],scale:['Taille des chiffres',60,150],track:['Espacement des chiffres',-6,10],bw:['Épaisseur bordure',0,4],pd:['Marges intérieures',60,150]});
Object.assign(CHK,{zero:'Zéro devant l’heure',blink:'Séparateurs clignotants',nm:'Afficher le nom',fill:'Cadran rempli'});
const TXT={dial:'Texte du cadran'},COLS={color:'Couleur 1',color2:'Couleur 2',surf:'Surface perso',txc:'Texte perso'};
PRESETS.push(
['flottant','Flottant','animation flottement digital doux',{style:'digital',an:'float',font:'round',color:'#7aa2ff',color2:'#ff8fa3',tcol:'grad',bg:'glass'}],
['brillance','Brillance','reflet luxe doré shimmer',{style:'digital',font:'serif',color:'#d4a85a',color2:'#fff1c1',tcol:'grad',an:'shimmer',wt:500}],
['zen','Zen','respiration minimal calme',{style:'analog',an:'breathe',ticks:'dots',color:'#c6f24e',color2:'#c6f24e',bg:'clear',border:'none',dial:'ZEN',fill:false}],
['pixel','Pixel','mono tiret séparateur espacé',{style:'digital',font:'mono',sep:'-',track:4,wt:700,color:'#22e5ff',tcol:'c',radius:0}],
['pendule','Pendule','balancier classique romain',{style:'analog',an:'sway',nums:'roman',font:'serif',color:'#ff8fa3',color2:'#ff8fa3',hands:'classic',dial:'PENDULE'}]
);
const PM=PRESETS.map(([id,n,t,o])=>({id,n,t,o}));
const pm=id=>PM.find(m=>m.id===id).o;
const mk=(name,tz,i=0,o={})=>({...DEF,id:uid(),name,tz,color:COLORS[i%8],color2:COLORS[(i+3)%8],style:STYLES[i%4][0],...o});
const mp=(name,tz,id)=>({...DEF,id:uid(),name,tz,...pm(id)});
const base=()=>({v:3,zoom:1,theme:'encre',models:[],fm:[],set:{bg:true,head:true,favicon:true,title:true,dens:'normal',sort:'manual',defStyle:'analog',def24:true,lang:'fr-FR',fsSwipe:true,fsHud:true,fsWake:true,fsMode:'models',fsAuto:0,ruler:true,grain:true,round:-1},clocks:[mp('Chez moi',LOCAL,'atelier'),mp('Tokyo','Asia/Tokyo','neon'),mp('New York','America/New_York','flipper'),mp('Londres','Europe/London','romaine'),mp('Sydney','Australia/Sydney','arcs')]});
const CYC=['atelier','flipper','arcs','neon','romaine','laiton'];
function fix(x){const b=base();x=x&&Array.isArray(x.clocks)?x:b;x.set={...b.set,...x.set};x.models=x.models||[];x.fm=x.fm||[];
 if((x.v||0)<3){x.clocks=x.clocks.map((c,i)=>({...DEF,...pm(CYC[i%CYC.length]),id:c.id||uid(),name:c.name,tz:c.tz,note:c.note||'',fav:!!c.fav}));x.models=[];x.fm=x.fm.filter(id=>PM.some(m=>m.id===id));x.theme='encre';x.v=3}
 x.clocks=x.clocks.map(c=>({...DEF,...c}));x.zoom=x.zoom||1;if(!THEMES[x.theme])x.theme='encre';return x}
let raw=null;try{raw=JSON.parse(localStorage.getItem(KEY))}catch(e){}
let S=fix(raw);
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S,(k,v)=>k[0]==='_'?undefined:v))}catch(e){}};
function toast(t){const e=$('#toast');e.textContent=t;try{if(!e.matches(':popover-open'))e.showPopover()}catch(x){}clearTimeout(toast.t);toast.t=setTimeout(()=>{try{e.hidePopover()}catch(x){}},2200)}

/* liste des villes */
{let h=CITIES.map(c=>`<option value="${c[0]} (${c[1]})">`).join('');
 try{h+=Intl.supportedValuesOf('timeZone').filter(t=>!CITIES.some(c=>c[1]===t)).map(t=>`<option value="${t}">`).join('')}catch(e){}
 $('#cl').innerHTML=h}
function resolve(v){v=String(v||'').trim();if(!v)return null;const n=norm(v);
 let c=CITIES.find(x=>norm(x[0])===n||n===norm(`${x[0]} (${x[1]})`)||norm(x[1])===n)||CITIES.find(x=>norm(x[0]).startsWith(n))||CITIES.find(x=>norm(x[0]).includes(n));
 if(c)return{name:c[0],tz:c[1]};
 try{new Intl.DateTimeFormat('en',{timeZone:v});return{name:v.split('/').pop().replace(/_/g,' '),tz:v}}catch(e){return null}}

/* temps */
const FM={},DF={};
function parts(tz,n){
 const f=FM[tz]||(FM[tz]=new Intl.DateTimeFormat('en-US',{timeZone:tz,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',second:'numeric'}));
 const o={};for(const x of f.formatToParts(n))o[x.type]=+x.value;
 const off=Math.round((Date.UTC(o.year,o.month-1,o.day,o.hour%24,o.minute,o.second)-Math.floor(n/1000)*1000)/60000);
 const d=DF[tz]||(DF[tz]=new Intl.DateTimeFormat(LANG,{timeZone:tz,weekday:'long',day:'numeric',month:'long'}));
 return{h:o.hour%24,m:o.minute,s:o.second,off,date:d.format(n)}}
const p2=n=>String(n).padStart(2,'0');
function diff(off){const d=off-(-new Date().getTimezoneOffset());if(!d)return'Même heure que chez moi';const a=Math.abs(d),h=Math.floor(a/60),m=a%60;return`${d>0?'+':'−'}${h} h${m?' '+p2(m):''} de chez moi`}
function txt(c,p){const sp=sepc(c),H=c.h24?p.h:(p.h%12||12),h=c.zero?p2(H):H;
 return`${h}<b>${sp}</b>${p2(p.m)}${c.sec?`<small>${sp}${p2(p.s)}</small>`:''}${c.h24?'':`<small>${p.h<12?'AM':'PM'}</small>`}`}
const LBL={5:'cinq',10:'dix',20:'vingt',25:'vingt-cinq'};
function words(h,m){let r=Math.round(m/5)*5;if(r===60){h++;r=0}h%=24;
 const H=x=>{x%=24;return x===0?'minuit':x===12?'midi':(x%12===1?'une heure':['','','deux','trois','quatre','cinq','six','sept','huit','neuf','dix','onze'][x%12]+' heures')};
 let t;if(r===0)t=H(h);else if(r===15)t=H(h)+' et quart';else if(r===30)t=H(h)+(h%12===0?' et demi':' et demie');else if(r<30)t=H(h)+' '+LBL[r];else if(r===45)t=H(h+1)+' moins le quart';else t=H(h+1)+' moins '+LBL[60-r];
 const per=h<6?'de la nuit':h<12?'du matin':h<18?'de l’après-midi':'du soir';
 return'Il est '+t+((r>30?h+1:h)%12===0?'':' '+per)}

const esc=s=>String(s||'').replace(/[&<>]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[m]));
const sepc=c=>c.sep===' '?'\u2009':(c.sep||':');
const DFM={long:{weekday:'long',day:'numeric',month:'long'},short:{weekday:'short',day:'numeric',month:'short'},full:{weekday:'long',day:'numeric',month:'long',year:'numeric'},num:{day:'2-digit',month:'2-digit',year:'numeric'},day:{weekday:'long'}},DS={};
function dstr(tz,f,n){const k=tz+'|'+f+'|'+LANG;const x=DS[k]||(DS[k]=new Intl.DateTimeFormat(LANG,{timeZone:tz,...(DFM[f]||DFM.long)}));return x.format(n)}
/* visages */
function face(c){const id='g'+uid();
 if(c.style==='analog'){let t='';
  for(let i=0;i<60&&c.ticks!=='none';i++){const b=i%5===0,a=i*6;
   t+=c.ticks==='dots'?`<circle cx="100" cy="${b?10:9}" r="${b?3:1}" style="fill:${b?c.color:'var(--mut)'}" transform="rotate(${a} 100 100)"/>`
   :`<line x1="100" y1="${b?5:7}" x2="100" y2="${b?19:12}" style="stroke:${b?c.color:'var(--mut)'}" stroke-width="${b?2.6:1}" stroke-linecap="round" transform="rotate(${a} 100 100)"/>`}
  const R=['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'];
  if(c.nums!=='none')for(let i=1;i<=12;i++){const a=i*Math.PI/6;
   t+=`<text x="${(100+68*Math.sin(a)).toFixed(1)}" y="${(100-68*Math.cos(a)).toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-size="${c.nums==='roman'?14:18}" font-weight="500" style="fill:var(--fg)">${c.nums==='roman'?R[i%12]:i}</text>`}
  const W={thin:[3.4,2.2,1.2],classic:[5,3.4,1.6],bold:[8,5,2.4]}[c.hands]||[3.4,2.2,1.2],nn=c.nums==='none';
  return`<svg class="an" viewBox="0 0 200 200"><circle cx="100" cy="100" r="97" fill="none" style="stroke:var(--line)" stroke-width="1.4"/>${c.fill?'<circle cx="100" cy="100" r="94" style="fill:color-mix(in srgb,var(--fg) 3.5%,transparent)"/>':''}${t}${c.dial?`<text x="100" y="${nn?140:152}" text-anchor="middle" font-size="7" letter-spacing="3" style="fill:var(--mut);font-family:var(--mono)">${esc(c.dial)}</text>`:''}<g class="hh"><line x1="100" y1="108" x2="100" y2="${nn?52:56}" style="stroke:var(--fg)" stroke-width="${W[0]}" stroke-linecap="round"/></g><g class="mh"><line x1="100" y1="110" x2="100" y2="${nn?24:38}" style="stroke:var(--fg)" stroke-width="${W[1]}" stroke-linecap="round"/></g><g class="sh"><line x1="100" y1="118" x2="100" y2="${nn?16:22}" style="stroke:${c.color2}" stroke-width="${W[2]}" stroke-linecap="round"/></g><circle cx="100" cy="100" r="${3+W[0]*.7}" style="fill:var(--fg)"/><circle cx="100" cy="100" r="2.4" style="fill:${c.color}"/></svg>`}
 if(c.style==='ring')return`<div class="rg"><svg viewBox="0 0 200 200"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c.color}"/><stop offset="1" stop-color="${c.color2}"/></linearGradient></defs>${[[92,3.4],[80,3.4],[68,3.4]].map(([r,w],i)=>`<circle class="tr" r="${r}" cx="100" cy="100" style="stroke-width:${w}"/><circle class="pr" r="${r}" cx="100" cy="100" stroke-dasharray="${(2*Math.PI*r).toFixed(1)}" transform="rotate(-90 100 100)" style="stroke-width:${w};stroke:${i===0?`url(#${id})`:i===1?c.color2:'var(--fg)'}"/>`).join('')}</svg><div class="time"></div></div>`;
 if(c.style==='flip'){const g=(s='')=>`<div class="g${s}"><i class="t"></i><i class="t"></i></div>`;
  return`<div class="fl">${g()}<b>${sepc(c)}</b>${g()}${c.sec?`<b>${sepc(c)}</b>${g(' s')}`:''}${c.h24?'':'<small class="ap"></small>'}</div>`}
 if(c.style==='bars')return`<div class="time"></div><div class="bars">${['Heures','Minutes','Secondes'].map(t=>`<div class="brow"><span>${t}</span><u><s></s></u></div>`).join('')}</div>`;
 if(c.style==='words')return`<div class="wd"></div><div class="time sm"></div>`;
 return`<div class="time"></div>`}
function buildCard(c,mode){
 const e=document.createElement('article');
 e.className='card st-'+c.style+({digital:' dg',neon:' neon'}[c.style]||'');
 Object.assign(e.dataset,{bg:c.bg,bd:c.border,id:c.id,sp:mode==='grid'?c.span:1,tc:c.tcol,an:c.an,nc:c.nmcase,np:c.nmpos,bl:c.blink?'on':'off'});
 const R=S.set.round>=0?S.set.round:c.radius;
 e.style.cssText=`--c:${c.color};--c2:${c.color2};--f:${FONTS[c.font]||FONTS.sans};--fw:${c.wt||FONTW[c.font]||300};--g:${c.glow};--r:${R};--sc:${c.scale/100};--ls:${(-.045+c.track*.01).toFixed(3)}em;--bw:${c.bw};--pd:${c.pd/100};--sf:${c.surf};--tx:${c.txc}`;
 const acts=mode==='grid'?`<button class="star${c.fav?' on':''}" data-a="f" title="Favori" aria-label="Favori">★</button><div class="acts"><button data-a="z" title="Plein écran" aria-label="Plein écran">⛶</button><button data-a="e" title="Modifier" aria-label="Modifier">✎</button><button data-a="d" title="Dupliquer" aria-label="Dupliquer">⧉</button><button data-a="x" title="Supprimer" aria-label="Supprimer">✕</button></div>`
  :mode==='gal'?`<button class="star${c.fav?' on':''}" data-a="mf" title="Favori" aria-label="Favori">★</button><div class="acts">${c._u?'<button data-a="md" title="Supprimer" aria-label="Supprimer">✕</button>':''}</div>`:'';
 e.innerHTML=`${acts}<div class="in"><div class="name"></div><div class="note"></div><div class="face">${face(c)}</div><div class="date"></div>${c.icon?'<div class="dn"><i></i></div><div class="dl"><span>0 h</span><span>6 h</span><span>12 h</span><span>18 h</span><span>24 h</span></div>':''}<div class="sub"></div></div>`;
 const nm=e.querySelector('.name');nm.textContent=c.name||'Horloge';nm.hidden=c.nm===false;
 e.querySelector('.note').textContent=mode==='gal'?'':(c.note||'');
 return e}

/* boucle d'animation */
const live=new Map(),fav=document.createElement('link'),fvc=document.createElement('canvas');
fav.id='fav';fav.rel='icon';fav.type='image/png';fvc.width=fvc.height=64;
function drawFav(p){const g=fvc.getContext('2d'),W=64;g.clearRect(0,0,W,W);
 g.fillStyle='#0c0c10';g.beginPath();g.roundRect?g.roundRect(0,0,W,W,14):g.rect(0,0,W,W);g.fill();
 g.strokeStyle='#f3efe8';g.lineWidth=2;g.beginPath();g.arc(32,32,25,0,7);g.stroke();
 for(let i=0;i<12;i++){const a=i*Math.PI/6,l=i%3?2.5:5;g.strokeStyle=i?'#f3efe8':'#ff5a36';g.lineWidth=i%3?1:2.4;g.beginPath();g.moveTo(32+(22-l)*Math.sin(a),32-(22-l)*Math.cos(a));g.lineTo(32+21*Math.sin(a),32-21*Math.cos(a));g.stroke()}
 const hd=(a,l,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(32,32);g.lineTo(32+l*Math.sin(a),32-l*Math.cos(a));g.stroke()};
 hd((p.h%12+p.m/60)*Math.PI/6,11,3.2,'#f3efe8');hd(p.m*Math.PI/30,17,2.2,'#f3efe8');hd(p.s*Math.PI/30,18,1.2,'#ff5a36');
 g.fillStyle='#ff5a36';g.beginPath();g.arc(32,32,2.4,0,7);g.fill();
 fav.href=fvc.toDataURL('image/png');if(!fav.isConnected)document.head.appendChild(fav)}
function tick(){const n=Date.now(),s=Math.floor(n/1000),fr=(n%1000)/1000;
 for(const[,{c,e}]of live){
  if(c._s!==s){c._s=s;c._p=parts(c.tz,n);const p=c._p;
   const sb=e.querySelector('.sub'),d=e.querySelector('.date');
   if(c._gal){sb.textContent=c.tags;d.hidden=true}
   else{const o=p.off,a=Math.abs(o);sb.hidden=!c.sub;sb.textContent=`UTC${o<0?'−':'+'}${Math.floor(a/60)}${a%60?':'+p2(a%60):''} · ${diff(o)}`;d.textContent=c.date?dstr(c.tz,c.dfmt,n):'';d.hidden=!c.date}
   e.querySelectorAll('.time').forEach(t=>t.innerHTML=txt(c,p));
   const w=e.querySelector('.wd');if(w)w.textContent=words(p.h,p.m);
   if(c.style==='flip'){const H=c.h24?p.h:(p.h%12||12),dg=(c.zero?p2(H):String(H).padStart(2,' '))+p2(p.m)+p2(p.s);
    e.querySelectorAll('.t').forEach((t,i)=>{if(t.textContent!==dg[i]){t.textContent=dg[i];t.classList.remove('f');void t.offsetWidth;t.classList.add('f')}});
    const ap=e.querySelector('.ap');if(ap)ap.textContent=p.h<12?'AM':'PM'}}
  const p=c._p,sc=c.smooth?p.s+fr:p.s;
  const dn=e.querySelector('.dn i');if(dn)dn.style.left=((p.h+(p.m+sc/60)/60)/24*100)+'%';
  if(c.style==='analog'){
   e.querySelector('.hh').setAttribute('transform',`rotate(${(p.h%12+p.m/60)*30} 100 100)`);
   e.querySelector('.mh').setAttribute('transform',`rotate(${(p.m+sc/60)*6} 100 100)`);
   const sh=e.querySelector('.sh');sh.style.display=c.sec?'':'none';sh.setAttribute('transform',`rotate(${sc*6} 100 100)`)}
  else if(c.style==='ring'){const L=[578,502.7,427.3],f=[c.sec?sc/60:0,(p.m+sc/60)/60,((p.h%12)+p.m/60)/12];
   e.querySelectorAll('.pr').forEach((x,i)=>x.style.strokeDashoffset=L[i]*(1-f[i]))}
  else if(c.style==='bars'){const f=[(p.h+p.m/60)/24,(p.m+sc/60)/60,c.sec?sc/60:0];
   e.querySelectorAll('.brow s').forEach((x,i)=>x.style.width=f[i]*100+'%')}}
 if(s!==tick.l){tick.l=s;const p=parts(LOCAL,n);
  $('#loc .lt').innerHTML=`${p2(p.h)}:${p2(p.m)}<small>:${p2(p.s)}</small>`;$('#loc .d').textContent=p.date;
  if(S.set.title)document.title=`TalcoTime · ${p2(p.h)}:${p2(p.m)}`;
  if(S.set.favicon&&(p.s===0||!fav.isConnected))drawFav(p)}
 $('#rl').style.left=((n%60000)/600)+'%';
 requestAnimationFrame(tick)}

/* liste affichée */
let favOnly=false;
const grid=$('#grid'),off=tz=>parts(tz,Date.now()).off;
function view(){let l=[...S.clocks];const q=norm($('#f').value);
 if(q)l=l.filter(c=>norm(`${c.name} ${c.tz} ${c.note}`).includes(q));
 if(favOnly)l=l.filter(c=>c.fav);
 const so=S.set.sort;if(so==='name')l.sort((a,b)=>a.name.localeCompare(b.name,'fr'));else if(so==='time')l.sort((a,b)=>off(a.tz)-off(b.tz));else if(so==='fav')l.sort((a,b)=>b.fav-a.fav);
 return l}
function render(){
 const seen=new Set(live.keys());
 for(const k of[...live.keys()])if(!k.startsWith('m:')&&k!=='pv')live.delete(k);
 const L=view(),man=S.set.sort==='manual'&&!$('#f').value&&!favOnly;
 grid.innerHTML='';$('#cnt').textContent=`${L.length}/${S.clocks.length}`;
 if(!L.length){grid.innerHTML=`<div class="empty">${S.clocks.length?'Aucune horloge ne correspond.':'Aucune horloge pour l’instant.<br>Ajoute une ville ou choisis un modèle.'}</div>`;return}
 L.forEach((c,i)=>{const e=buildCard(c,'grid');e.style.setProperty('--i',i);if(!seen.has(c.id))e.classList.add('pop');e.draggable=man;grid.appendChild(e);live.set(c.id,{c,e});c._s=null})}

/* barre */
function setZoom(z){z=Math.min(2.2,Math.max(.6,+z||1));S.zoom=z;document.documentElement.style.setProperty('--z',z);$('#zoom').value=z;save()}
function setTheme(t){S.theme=t;const v=THEMES[t],s=document.body.style;['--bg','--fg','--card','--acc','--on'].forEach((k,i)=>s.setProperty(k,v[i]));document.documentElement.style.colorScheme=v[5];const m=document.querySelector('meta[name=theme-color]');if(m)m.content=v[0];document.querySelectorAll('#ths button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));save()}
function applySet(){const s=S.set,D={compact:[.6,.8],normal:[1,1],airy:[1.6,1.15]}[s.dens]||[1,1],r=document.documentElement.style;
 document.body.classList.toggle('nobg',!s.bg);document.body.classList.toggle('nograin',!s.grain);
 $('#loc').hidden=!s.head;$('.ruler').hidden=!s.ruler;r.setProperty('--d',D[0]);r.setProperty('--w',D[1]);
 if(s.lang&&LANG!==s.lang){LANG=s.lang;for(const k in DS)delete DS[k];for(const k in DF)delete DF[k]}
 if(!s.favicon)fav.remove();if(!s.title)document.title='TalcoTime'}
$('#zoom').oninput=e=>setZoom(e.target.value);
addEventListener('keydown',e=>{if(e.target.matches('input,textarea,select')||e.ctrlKey||e.metaKey||!fsv.hidden)return;
 if(e.key==='+'||e.key==='=')setZoom(S.zoom+.1);if(e.key==='-')setZoom(S.zoom-.1);if(e.key==='/'){e.preventDefault();$('#f').focus()}});
$('#f').oninput=render;
$('#favf').onclick=()=>{favOnly=!favOnly;$('#favf').setAttribute('aria-pressed',favOnly);render()};
function addQuick(){const q=$('#q'),r=resolve(q.value);
 if(!r){q.value='';q.placeholder='❌ Introuvable, essaie « Dakar » ou « Asia/Tokyo »';q.animate([{transform:'translateX(-8px)'},{transform:'translateX(8px)'},{transform:'none'}],{duration:300});return}
 S.clocks.push(mk(r.name,r.tz,S.clocks.length,{h24:S.set.def24,style:S.set.defStyle}));save();render();q.value='';q.placeholder='＋ Ajouter une ville (Tokyo, Dakar…)';toast(`✔ ${r.name} ajoutée`)}
$('#q').onchange=addQuick;
$('#q').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();addQuick();e.target.blur()}};

/* grille */
grid.ondblclick=e=>{const k=e.target.closest('.card');if(k&&!e.target.closest('button'))openFs(k.dataset.id)};
grid.onclick=e=>{const b=e.target.closest('button[data-a]');if(!b)return;const k=b.closest('.card'),id=k.dataset.id,c=S.clocks.find(x=>x.id===id),a=b.dataset.a;
 if(a==='z')openFs(id);else if(a==='e')openEd(id);
 else if(a==='f'){c.fav=!c.fav;b.classList.toggle('on',c.fav);save();if(favOnly||S.set.sort==='fav')render()}
 else if(a==='d'){S.clocks.splice(S.clocks.indexOf(c)+1,0,{...c,id:uid(),name:c.name+' (copie)',fav:false});save();render()}
 else{k.classList.add('out');setTimeout(()=>{S.clocks=S.clocks.filter(x=>x.id!==id);save();render()},300)}};
let dragId=null;
grid.ondragstart=e=>{const k=e.target.closest('.card');if(!k)return;dragId=k.dataset.id;k.classList.add('drag');e.dataTransfer.effectAllowed='move'};
grid.ondragover=e=>e.preventDefault();
grid.ondrop=e=>{e.preventDefault();const k=e.target.closest('.card');if(!k||!dragId||k.dataset.id===dragId)return;
 const a=S.clocks.findIndex(c=>c.id===dragId),b=S.clocks.findIndex(c=>c.id===k.dataset.id);
 const[m]=S.clocks.splice(a,1);S.clocks.splice(b,0,m);save();render()};
grid.ondragend=()=>{dragId=null;grid.querySelectorAll('.drag').forEach(k=>k.classList.remove('drag'))};
grid.onpointermove=e=>{if(e.pointerType!=='mouse')return;const k=e.target.closest('.card');if(!k)return;const r=k.getBoundingClientRect();
 k.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*12+'deg');k.style.setProperty('--rx',-((e.clientY-r.top)/r.height-.5)*12+'deg')};
grid.onmouseout=e=>{const k=e.target.closest('.card');if(k&&!k.contains(e.relatedTarget)){k.style.setProperty('--rx','0deg');k.style.setProperty('--ry','0deg')}};

/* éditeur */
const dlg=$('#dlg');let ed=null,sty='analog',gmode='add',tab='all';
const GROUPS=[['Texte & chiffres',['font','wt','scale','track','tcol','sep','zero','blink','dfmt','nm','nmcase','nmpos'],1],['Cadran analogique',['ticks','nums','hands','fill','dial','smooth']],['Surface & bordure',['bg','border','bw','radius','pd','glow','span']],['Animation',['an']],['Affichage',['h24','sec','date','sub','icon']]];
const ctl=k=>SEL[k]?`<div><label for="f_${k}">${SEL[k][0]}</label><select id="f_${k}">${SEL[k][1].map(([v,t])=>`<option value="${v}">${t}</option>`).join('')}</select></div>`
 :RNG[k]?`<div><label for="f_${k}">${RNG[k][0]}</label><input type="range" id="f_${k}" min="${RNG[k][1]}" max="${RNG[k][2]}" step="${RNG[k][3]||1}" style="width:100%"></div>`
 :CHK[k]?`<div class="cc"><label class="ck"><input type="checkbox" id="f_${k}"> ${CHK[k]}</label></div>`
 :TXT[k]?`<div><label for="f_${k}">${TXT[k]}</label><input type="text" id="f_${k}" maxlength="18"></div>`:'';
dlg.innerHTML=`<h2 id="dh"></h2><div class="pv" id="pv"></div>
<div class="row"><button class="b" id="dmod">Modèles</button><button class="b" id="drnd">Surprends-moi</button></div>
<label for="dc">Ville ou fuseau horaire</label><input id="dc" type="text" list="cl" autocomplete="off" placeholder="Tokyo, Asia/Tokyo…">
<div class="fg"><div><label for="dn">Nom affiché</label><input id="dn" type="text" maxlength="28" placeholder="Ex. Chez mamie"></div><div><label for="dno">Note</label><input id="dno" type="text" maxlength="40" placeholder="Ex. Papy 👴"></div></div>
<label>Style</label><div class="row" id="styles">${STYLES.map(([v,t])=>`<button class="b chip" data-s="${v}">${t}</button>`).join('')}</div>
<label>Couleurs</label><div class="row" id="cols">${COLORS.map(c=>`<button class="sw" data-c="${c}" style="background:${c}" aria-label="${c}"></button>`).join('')}</div>
<div class="row cpick">${Object.entries(COLS).map(([k,t])=>`<label class="cp"><input type="color" id="f_${k}"><span>${t}</span></label>`).join('')}</div>
${GROUPS.map(([t,ks,o])=>`<details class="gp"${o?' open':''}><summary>${t}</summary><div class="fg">${ks.map(ctl).join('')}</div></details>`).join('')}
<div class="foot"><button class="b del" id="del">Supprimer</button><button class="b" id="dsave">En modèle</button><button class="b" id="no">Annuler</button><button class="b main" id="ok">Enregistrer</button></div>`;
const hi=()=>document.querySelectorAll('.sw').forEach(s=>s.classList.toggle('on',s.dataset.c===$('#f_color').value));
function pickSty(s){sty=s;document.querySelectorAll('#styles .chip').forEach(b=>b.classList.toggle('on',b.dataset.s===s))}
function setForm(c){$('#dn').value=c.name||'';$('#dno').value=c.note||'';pickSty(c.style);
 for(const k in COLS)$('#f_'+k).value=c[k];for(const k in SEL)$('#f_'+k).value=c[k];for(const k in RNG)$('#f_'+k).value=c[k];
 for(const k in CHK)$('#f_'+k).checked=!!c[k];for(const k in TXT)$('#f_'+k).value=c[k]||'';hi()}
function getForm(){const o={name:$('#dn').value.trim(),note:$('#dno').value.trim(),style:sty};
 for(const k in COLS)o[k]=$('#f_'+k).value;for(const k in SEL)o[k]=k==='span'?+$('#f_'+k).value:$('#f_'+k).value;
 for(const k in RNG)o[k]=+$('#f_'+k).value;for(const k in CHK)o[k]=$('#f_'+k).checked;for(const k in TXT)o[k]=$('#f_'+k).value;return o}
function pvR(){const f=getForm(),r=resolve($('#dc').value),c={...DEF,...f,id:'pv',tz:r?r.tz:LOCAL,name:f.name||(r?r.name:'Aperçu')};
 const e=buildCard(c,'pv');e.dataset.sp=1;$('#pv').replaceChildren(e);live.set('pv',{c,e})}
dlg.addEventListener('input',pvR);dlg.addEventListener('change',pvR);
dlg.onclose=()=>live.delete('pv');
$('#cols').onclick=e=>{const b=e.target.closest('.sw');if(b){$('#f_color').value=b.dataset.c;hi();pvR()}};
$('#styles').onclick=e=>{const b=e.target.closest('.chip');if(b){pickSty(b.dataset.s);pvR()}};
$('#dn').oninput=()=>$('#dn').dataset.auto='0';
$('#dc').onchange=()=>{const r=resolve($('#dc').value);if(r){$('#dc').value=label(r.tz);if($('#dn').dataset.auto!=='0')$('#dn').value=r.name;pvR()}};
function openEd(id){ed=id?S.clocks.find(c=>c.id===id):null;
 const c=ed||mk('','',S.clocks.length,{h24:S.set.def24,style:S.set.defStyle});
 $('#dh').textContent=ed?'Modifier l’horloge':'Nouvelle horloge';
 $('#dc').value=ed?label(ed.tz):'';$('#dn').dataset.auto=ed?'0':'1';setForm(c);$('#del').hidden=!ed;pvR();dlg.showModal()}
$('#add').onclick=()=>openEd(null);
$('#no').onclick=()=>dlg.close();
$('#del').onclick=()=>{S.clocks=S.clocks.filter(c=>c.id!==ed.id);save();render();dlg.close()};
$('#ok').onclick=()=>{const r=resolve($('#dc').value);
 if(!r){dlg.classList.remove('shake');void dlg.offsetWidth;dlg.classList.add('shake');$('#dc').focus();return}
 const f=getForm();f.name=f.name||r.name;f.tz=r.tz;
 if(ed)Object.assign(ed,f);else S.clocks.push({...DEF,id:uid(),...f});
 save();render();dlg.close()};
$('#dsave').onclick=()=>{const f=getForm(),n=prompt('Nom du modèle ?',f.name||'Mon modèle');if(!n)return;
 const o={};LOOK.forEach(k=>o[k]=f[k]);S.models.push({id:'u'+uid(),n:n.slice(0,24),t:'mes modèles perso',o});save();toast(`Modèle « ${n} » enregistré`)};
const pick=a=>a[Math.floor(Math.random()*a.length)],rn=(a,b)=>Math.round(a+Math.random()*(b-a));
const hx=(h,s=80,l=62)=>{l/=100;const a=s*Math.min(l,1-l)/100,f=n=>{const k=(n+h/30)%12;return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,'0')};return'#'+f(0)+f(8)+f(4)};
$('#drnd').onclick=()=>{const h=rn(0,359);
 setForm({...DEF,...getForm(),style:pick(STYLES)[0],font:pick(Object.keys(FONTS)),bg:pick(['solid','glass','grad','clear']),border:pick(['still','spin','none']),ticks:pick(['lines','dots','none']),nums:pick(['none','arabic','roman']),hands:pick(['thin','classic','bold']),glow:rn(20,100),radius:rn(6,46),color:hx(h),color2:hx((h+rn(40,160))%360),tcol:pick(['auto','auto','c','grad']),an:pick(['none','float','breathe','sway','shimmer']),sep:pick([':',':','·','-']),wt:pick([0,0,200,500,800]),track:rn(-2,5),scale:rn(85,120)});pvR()};

/* galerie de modèles */
const gal=$('#gal'),gg=$('#gg');
const allM=()=>[...PM.map(m=>({...m,u:0})),...S.models.map(m=>({...m,u:1}))];
function buildGal(){for(const k of[...live.keys()])if(k.startsWith('m:'))live.delete(k);
 const q=norm($('#gs').value);let L=allM();
 if(tab==='fav')L=L.filter(m=>S.fm.includes(m.id));if(tab==='mine')L=L.filter(m=>m.u);
 if(q)L=L.filter(m=>norm(m.n+' '+m.t).includes(q));
 gg.innerHTML='';
 if(!L.length){gg.innerHTML='<div class="empty" style="grid-column:1/-1">Rien ici pour l’instant.</div>';return}
 L.forEach(m=>{const c={...DEF,...m.o,id:'m:'+m.id,name:m.n,tz:LOCAL,_gal:1,_u:m.u,tags:m.t,fav:S.fm.includes(m.id)};
  const e=buildCard(c,'gal');e.dataset.mid=m.id;gg.appendChild(e);live.set(c.id,{c,e})})}
function openGal(mode){gmode=mode;$('#gc').hidden=mode==='apply';buildGal();gal.showModal()}
$('#mod').onclick=()=>openGal('add');$('#dmod').onclick=()=>openGal('apply');
$('#gx').onclick=()=>gal.close();
gal.onclose=()=>{for(const k of[...live.keys()])if(k.startsWith('m:'))live.delete(k)};
$('#gs').oninput=buildGal;
$('#gt').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;tab=b.dataset.t;document.querySelectorAll('#gt .chip').forEach(x=>x.classList.toggle('on',x===b));buildGal()};
function useModel(id){const m=allM().find(x=>x.id===id);if(!m)return;
 if(gmode==='apply'){setForm({...DEF,...getForm(),...m.o});pvR();gal.close();toast(`Modèle « ${m.n} » appliqué`)}
 else{const r=resolve($('#gc').value)||{name:'Chez moi',tz:LOCAL};S.clocks.push({...DEF,id:uid(),name:r.name,tz:r.tz,...m.o});save();render();gal.close();toast(`✔ « ${m.n} » ajouté`)}}
gg.onclick=e=>{const k=e.target.closest('.card');if(!k)return;const id=k.dataset.mid,b=e.target.closest('button[data-a]');
 if(b&&b.dataset.a==='mf'){const i=S.fm.indexOf(id);i<0?S.fm.push(id):S.fm.splice(i,1);save();if(tab==='fav')buildGal();else b.classList.toggle('on',i<0);return}
 if(b&&b.dataset.a==='md'){S.models=S.models.filter(m=>m.id!==id);S.fm=S.fm.filter(x=>x!==id);save();buildGal();return}
 useModel(id)};

/* réglages */
const st=$('#set');
$('#ths').innerHTML=Object.entries(THEMES).map(([k,v])=>`<button data-t="${k}" style="background:linear-gradient(135deg,${v[0]} 50%,${v[3]} 50%)" aria-label="${k}" title="${k}"></button>`).join('');
$('#ths').onclick=e=>{const b=e.target.closest('button');if(b)setTheme(b.dataset.t)};
$('#s_defStyle').innerHTML=STYLES.map(([v,t])=>`<option value="${v}">${t}</option>`).join('');
$('#b_style').innerHTML='<option value="">Style pour toutes…</option>'+STYLES.map(([v,t])=>`<option value="${v}">${t}</option>`).join('');
$('#s_lang').innerHTML=[['fr-FR','Français'],['en-GB','English (UK)'],['en-US','English (US)'],['es-ES','Español'],['de-DE','Deutsch'],['it-IT','Italiano'],['pt-BR','Português'],['nl-NL','Nederlands'],['ja-JP','日本語'],['zh-CN','中文'],['ko-KR','한국어'],['ar-EG','العربية'],['ru-RU','Русский']].map(([v,t])=>`<option value="${v}">${t}</option>`).join('');
const SS=['dens','sort','defStyle','lang','fsMode'],SN=['round','fsAuto'],SC=['bg','head','favicon','title','fsSwipe','fsHud','fsWake','ruler','grain'];
function fillSet(){const s=S.set;SS.forEach(k=>$('#s_'+k).value=s[k]);SN.forEach(k=>$('#s_'+k).value=s[k]);$('#s_def24').value=s.def24?'1':'0';SC.forEach(k=>$('#s_'+k).checked=!!s[k])}
st.onchange=e=>{if(!e.target.id.startsWith('s_'))return;const s=S.set;
 SS.forEach(k=>s[k]=$('#s_'+k).value);SN.forEach(k=>s[k]=+$('#s_'+k).value);s.def24=$('#s_def24').value==='1';SC.forEach(k=>s[k]=$('#s_'+k).checked);
 applySet();save();render()};
const bulk=f=>{S.clocks.forEach(f);save();render();toast('✔ Appliqué à toutes les horloges')};
$('#b24').onclick=()=>bulk(c=>c.h24=true);$('#b12').onclick=()=>bulk(c=>c.h24=false);
$('#bsec').onclick=()=>{const v=!S.clocks.every(c=>c.sec);bulk(c=>c.sec=v)};
$('#bdate').onclick=()=>{const v=!S.clocks.every(c=>c.date);bulk(c=>c.date=v)};
$('#b_style').onchange=e=>{const v=e.target.value;if(v)bulk(c=>c.style=v);e.target.value=''};
$('#bexp').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S,(k,v)=>k[0]==='_'?undefined:v,1)],{type:'application/json'}));a.download='talcotime-sauvegarde.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)};
$('#bimp').onclick=()=>$('#file').click();
$('#file').onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(t=>{try{S=fix(JSON.parse(t));save();boot();toast('✔ Sauvegarde importée')}catch(x){toast('❌ Fichier invalide')}});e.target.value=''};
$('#breset').onclick=()=>{if(confirm('Tout réinitialiser (horloges, favoris, modèles) ?')){S=fix(null);save();boot()}};
$('#cfg').onclick=()=>{fillSet();st.showModal()};$('#sx').onclick=()=>st.close();
[gal,st].forEach(d=>d.addEventListener('click',e=>{const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}));

/* plein écran immersif */
const fsv=$('#fsv'),stage=$('#stage');let fi=0,fs0=null,fl=0,fTimer=null,fHide=null,wl=null;
const fsList=()=>S.set.fsMode==='styles'?STYLES.map(([v,t])=>({n:t,o:{style:v}})):allM().map(m=>({n:m.n,o:m.o}));
function fsCard(){const L=fsList(),m=fl?L[fl-1]:null;
 const k={id:'fs',name:fs0.name,tz:fs0.tz,note:fs0.note,h24:fs0.h24,sec:fs0.sec,date:fs0.date,sub:fs0.sub,fav:false};
 const c=!m?{...fs0,id:'fs'}:S.set.fsMode==='styles'?{...fs0,id:'fs',...m.o}:{...DEF,...m.o,...k};
 c.span=1;c._s=null;return c}
let fFit=null;
function fitFs(e){e=e&&e.style?e:stage.querySelector('.card:not(.gone)');if(!e)return;const w=e.offsetWidth,hh=e.offsetHeight;if(!w||!hh)return;
 e.style.setProperty('--fit',Math.min(stage.clientWidth*.94/w,(stage.clientHeight-(stage.clientHeight<500?24:140))/hh,8).toFixed(3))}
if(typeof ResizeObserver!=='undefined')new ResizeObserver(()=>fitFs()).observe(stage);
addEventListener('orientationchange',()=>setTimeout(fitFs,250));
function showFs(dir){const c=fsCard(),e=buildCard(c,'fs'),old=stage.querySelector('.card:not(.gone)'),L=fsList();
 e.style.setProperty('--w0',['digital','neon','flip','words','bars'].includes(c.style)?'780px':'560px');
 if(old){live.delete('fs');old.classList.remove('enter-l','enter-r');old.classList.add('gone',dir<0?'exit-r':'exit-l');setTimeout(()=>old.remove(),420)}
 if(dir){e.classList.add(dir<0?'enter-l':'enter-r');e.addEventListener('animationend',()=>e.classList.remove('enter-l','enter-r'),{once:true})}
 stage.appendChild(e);fitFs(e);requestAnimationFrame(()=>fitFs(e));setTimeout(()=>fitFs(e),350);live.set('fs',{c,e});
 $('#fname').textContent=fs0.name;const lb=`${fl?L[fl-1].n:'Style actuel'} · ${fl}/${L.length}`;$('#fstyle').textContent=lb;if(innerHeight<500&&dir)toast(`${fs0.name} · ${lb}`)}
function hud(on){const h=$('#hud');h.classList.toggle('off',!on);clearTimeout(fHide);if(on&&S.set.fsHud)fHide=setTimeout(()=>h.classList.add('off'),3200)}
function auto(){clearInterval(fTimer);const n=+S.set.fsAuto;if(n>0)fTimer=setInterval(()=>fsStep(1),n*1000)}
async function wake(on){try{if(on&&S.set.fsWake&&navigator.wakeLock)wl=await navigator.wakeLock.request('screen');else if(wl){await wl.release();wl=null}}catch(e){}}
function openFs(id){fs0=(id&&S.clocks.find(c=>c.id===id))||S.clocks.find(c=>c.fav)||S.clocks[0];
 if(!fs0){toast('Ajoute d’abord une horloge');return}
 fl=0;stage.innerHTML='';fsv.hidden=false;document.body.style.overflow='hidden';showFs(0);
 try{const rf=fsv.requestFullscreen||fsv.webkitRequestFullscreen,pr=rf&&rf.call(fsv);pr&&pr.catch&&pr.catch(()=>{})}catch(e){}
 hud(S.set.fsHud);auto();wake(true);clearInterval(fFit);fFit=setInterval(()=>fitFs(),1500);toast('Glisse ← → pour changer de style')}
function closeFs(){if(fsv.hidden)return;fsv.hidden=true;document.body.style.overflow='';live.delete('fs');stage.innerHTML='';clearInterval(fTimer);clearTimeout(fHide);wake(false);
 clearInterval(fFit);try{if(document.fullscreenElement||document.webkitFullscreenElement)(document.exitFullscreen||document.webkitExitFullscreen).call(document)}catch(e){}}
function fsStep(d){const n=fsList().length+1;fl=(fl+d+n)%n;showFs(d);auto();hud(true)}
function fsClock(d){const n=S.clocks.length,i=S.clocks.indexOf(fs0);fs0=S.clocks[(i+d+n)%n];fl=0;showFs(d);auto();hud(true)}
$('#fs').onclick=()=>openFs();
$('#fclose').onclick=closeFs;$('#fprev').onclick=()=>fsStep(-1);$('#fnext').onclick=()=>fsStep(1);
$('#frnd').onclick=()=>{const n=fsList().length;fl=1+Math.floor(Math.random()*n);showFs(1);auto();hud(true)};
$('#fkeep').onclick=()=>{if(!fl){toast('C’est déjà le style enregistré');return}
 const c=live.get('fs').c;LOOK.forEach(k=>fs0[k]=c[k]);save();render();fl=0;showFs(0);toast(`Style enregistré pour ${fs0.name}`)};
let sx=0,sy=0,sd=0;
fsv.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;sx=e.clientX;sy=e.clientY;sd=1});
fsv.addEventListener('pointerup',e=>{if(!sd)return;sd=0;const dx=e.clientX-sx,dy=e.clientY-sy,ax=Math.abs(dx),ay=Math.abs(dy);
 if(ax>50&&ax>1.3*ay){if(S.set.fsSwipe)fsStep(dx<0?1:-1)}
 else if(ay>60&&ay>1.3*ax)fsClock(dy<0?1:-1)
 else if(ax<10&&ay<10)hud($('#hud').classList.contains('off'))});
fsv.addEventListener('pointercancel',()=>sd=0);
const fsc=()=>{if(!document.fullscreenElement&&!document.webkitFullscreenElement&&!fsv.hidden)closeFs()};document.addEventListener('fullscreenchange',fsc);document.addEventListener('webkitfullscreenchange',fsc);
addEventListener('keydown',e=>{if(e.target.matches&&e.target.matches('input,textarea,select'))return;
 if(!fsv.hidden){const k=e.key;if(k==='ArrowRight')fsStep(1);else if(k==='ArrowLeft')fsStep(-1);else if(k==='ArrowDown')fsClock(1);else if(k==='ArrowUp')fsClock(-1);else if(k==='Escape')closeFs();else if(k==='k')$('#fkeep').click();else if(k==='r')$('#frnd').click();return}
 if(e.key==='f'&&!e.ctrlKey&&!e.metaKey)openFs()});

/* PWA */
let dp;addEventListener('beforeinstallprompt',e=>{e.preventDefault();dp=e;$('#inst').hidden=false});
$('#inst').onclick=async()=>{if(!dp)return;dp.prompt();await dp.userChoice;dp=null;$('#inst').hidden=true};
addEventListener('appinstalled',()=>$('#inst').hidden=true);
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));

function boot(){setZoom(S.zoom);setTheme(S.theme);applySet();fillSet();render()}
boot();requestAnimationFrame(tick);
