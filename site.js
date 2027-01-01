// Taal: index.html is Engels, nl.html Nederlands. L('Engels','Nederlands') kiest.
const nl=document.documentElement.lang=='nl',L=(e,n)=>nl?n:e,LT=nl?'nl':'en-GB'
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t
const glad=(x,a,b)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)},veer=x=>{x=clamp(x);return x>=1?1:1-Math.exp(-6*x)*Math.cos(9*x)}
const rust=matchMedia('(prefers-reduced-motion:reduce)').matches,test=new URLSearchParams(location.search).get('t'),BW=3200,BH=2000
const apps=['Velieko','Curviko','Widiko','Ikooniko','Dockiko']
// ---------- vullen ----------
$('#spring').innerHTML=apps.map((a,i)=>`<button data-naar="${i+1}" aria-label="${L('Go to','Naar')} ${a}"><img src="b/i-${a}.webp" alt=""><span>${a}</span></button>`).join('')
const namen=[L('Design','Ontwerp'),L('Favourites','Favorieten'),L('Music','Muziek'),'Games',L('DO NOT OPEN','NIET OPENEN')],eigen=[1,2,3,5,11]
$('#mappen').innerHTML=namen.map((n,i)=>`<button class="map" aria-label="${L('Folder','Map')} ${n}"><img src="b/f${eigen[i]}.webp" alt=""><img class="blauw" src="b/f0.webp" alt=""><span>${n}</span></button>`).join('')
$('#saai .mappen').innerHTML=namen.map(n=>`<div class="map"><img src="b/f0.webp" alt=""><span>${n}</span></div>`).join('')
$$('.dock').forEach(d=>d.innerHTML=[...Array(8).keys()].map(i=>`<img data-i="${i}" src="b/d${i}.webp" alt="">`).join(''))
const cursors=[['galaxy','Galaxy',['#ff7ae0','#9d8cff'],'ster'],['curviko','Curviko',['#21d4fd','#7c5cff'],'lint',19],['neon','Neon',['#00b3ff','#00ffc6'],'lint',12],['zonsondergang',L('Sunset','Zon'),['#ff3d77','#ffb347'],'stip'],['snoep',L('Candy','Snoep'),['#ff3d8b','#ff8ac6'],'glans'],['regenboog',L('Rainbow','Bont'),null,'lint',24]]
$('#k-muis').innerHTML=cursors.map((c,i)=>`<button data-i="${i}" aria-pressed="${!i}"><img src="b/muis-${c[0]}.webp" alt="">${c[1]}</button>`).join('')
// zelfde vriendjes, beeldjes en snelheden als in de app: [vak, beeldjes per stemming, per seconde, maat, vliegt]
const groot=[160,[8,16,12],[14.3,5,4.5]],klein=[[4,4,1],[8,5,4]]
const buds=[['ghost',L('Ghost','Spookje'),...groot,104,.3,L('Boo. Sorry.','Boe. Sorry.')],['cat',L('Cat','Kat'),...groot,104,0,L('Meow. What?','Miauw. Wat?')],['dog',L('Dog','Hond'),...groot,104,0,L('Ball?','Bal?')],['robot','Robot',...groot,104,0,L('Beep. All fine.','Piep. Alles oké.')],['ship',L('Rocket','Raket'),...groot,108,.9,L('Three, two, one.','Drie, twee, een.')],['duck',L('Duckling','Eendje'),24,[10,24,1],[14,9,4],96,0,L('Quack.','Kwak.')],['axolotl','Axolotl',50,...klein,125,0,L('Blub.','Blub.')],['penguin',L('Penguin','Pinguïn'),34,...klein,102,0,L('Nice and chilly.','Lekker fris hier.')],['dragon',L('Little dragon','Draakje'),62,...klein,124,0,L('I am harmless. Mostly.','Ik doe niks. Meestal.')],['starbear',L('Star bear','Sterrenbeer'),38,...klein,114,0,L('A star for you.','Ster voor jou.')]]
$('#k-bud').innerHTML=buds.map((b,i)=>`<button data-i="${i}" aria-pressed="${!i}" aria-label="${b[1]}" title="${b[1]}"><canvas width="96" height="96"></canvas></button>`).join('')
const platen=buds.map((b,i)=>{const m=new Image;m.src=`b/buddy-${b[0]}.png`;m.decode().then(()=>{const x=$$('#k-bud canvas')[i].getContext('2d'),v=b[2];x.imageSmoothingEnabled=v==160;x.drawImage(m,0,v,v,v,0,0,96,96)}).catch(()=>{});return m})
const cursorNu=n=>$('#podium').style.setProperty('--muis',`-webkit-image-set(url(b/muis-${n}.png) 2x) 11 6, auto`);cursorNu('galaxy')
const docks=[[L('Summer','Zomer'),'#f3dc97','#e4664a'],[L('Candy','Snoep'),'#ffb7e0','#b08bff'],[L('Night','Nacht'),'#2a2466','#12123a'],[L('Forest','Bos'),'#8fe0b0','#1d7f6b']]
$('#k-dock').innerHTML=docks.map((d,i)=>`<button data-i="${i}" aria-pressed="${!i}"><i style="background:linear-gradient(100deg,${d[1]},${d[2]})"></i>${d[0]}</button>`).join('')
$('#lijst').innerHTML=[['Velieko',L('Moving wallpapers','Bewegende achtergronden'),'161 MB','#2c2168','#fff'],['Curviko',L('A mouse with effects','Een muis met effecten'),'5 MB','#4a35d6','#fff'],['Widiko',L('Widgets on your desktop','Widgets op je bureaublad'),'8 MB','#a84a68','#fff'],['Ikooniko',L('Icons in your style','Iconen in jouw stijl'),'5 MB','#7cc4ff','#10204a'],['Dockiko',L('A Dock in your colours','Een Dock in jouw kleuren'),'4 MB','#f7a23b','#351a00']].map((a,i)=>`<li style="--k:${a[3]};--i:${a[4]}"><button class="rij" data-u="${i}"><img src="b/i-${a[0]}.webp" alt=""><span><b>${a[0]}</b><span>${a[1]}</span></span></button><small>${a[2]}</small><a href="https://github.com/Catelixs/${a[0]}/releases/latest/download/${a[0]}.dmg" data-dl aria-label="Download ${a[0]}">Download</a></li>`).join('')
// ---------- widgets, nagetekend naar de echte ----------
const eten=['Pizza','Pasta',L('Soup','Soep'),L('Salad','Salade'),L('Rice','Rijst'),L('Fries','Friet')],pt=(r,g)=>[100+r*Math.sin(g*Math.PI/180),100-r*Math.cos(g*Math.PI/180)].map(v=>v.toFixed(2)).join(' ')
$('#rad').innerHTML=`<svg viewBox="0 0 200 200" role="img" aria-label="${L('Food wheel','Rad met eten')}"><circle cx="100" cy="100" r="98.5" fill="#000" stroke="#fff" stroke-width="1.6"/><g class="draai">${eten.map((e,k)=>`<path d="M100 100L${pt(83,k*60)}A83 83 0 0 1 ${pt(83,k*60+60)}Z" fill="${k%2?'#4a3b00':'#e6c109'}"/><text x="176" y="105" text-anchor="end" fill="${k%2?'#fff':'#1b1500'}" transform="rotate(${k*60-60} 100 100)">${e}</text>`).join('')}</g><circle cx="100" cy="100" r="8" fill="#fff"/><path d="M92.5 11h15L100 27z" fill="#fff"/></svg>`
$('#focus').innerHTML=`<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="78" fill="none" stroke="#26364f" stroke-width="10"/><circle id="ring" cx="100" cy="100" r="78" fill="none" stroke="#78b4ff" stroke-width="10" pathLength="100" stroke-dasharray="70 100" transform="rotate(-90 100 100)"/><text x="100" y="71" text-anchor="middle" fill="#a7adb8" font-size="17">Focus</text><text id="rest" x="100" y="117" text-anchor="middle" fill="#fff" font-size="38" font-weight="800">17:30</text><path id="speel" d="M94 128l13 8-13 8z" fill="#78b4ff"/><path data-terug d="M165 163a7 7 0 1 0 6-3.500h-8m4-4-4 4 4 4" fill="none" stroke="#c9ced8" stroke-width="2" stroke-linecap="round"/><circle data-terug cx="170" cy="166" r="18" fill="transparent"/></svg>`
const zon='<g stroke="#ffb02e" stroke-width="3.500" stroke-linecap="round"><circle cx="32" cy="20" r="9" fill="#ffb02e" stroke="none"/><path d="M32 3v3M32 34v3M15 20h3M46 20h3M20 8l2 2M44 8l-2 2M44 32l-2-2"/></g>',wolk='<path d="M13 40a9 9 0 0 1 1-18 13 13 0 0 1 24 3 8 8 0 0 1 1 15z" fill="#fff"/>'
const weer=[['17°',L('Partly cloudy','Half bewolkt'),'↑18° ↓11°',zon+wolk],['24°',L('Sunny','Zonnig'),'↑26° ↓15°',`<g transform="translate(-6 4) scale(1.15)">${zon}</g>`],['11°',L('Rain','Regen'),'↑12° ↓8°',wolk+'<path d="M17 45l-2 6M26 45l-2 6M35 45l-2 6" stroke="#78b4ff" stroke-width="3" stroke-linecap="round"/>'],['-2°',L('Snow','Sneeuw'),'↑0° ↓-5°',wolk+'<g fill="#fff"><circle cx="16" cy="48" r="2.200"/><circle cx="26" cy="51" r="2.200"/><circle cx="36" cy="48" r="2.200"/></g>']];let weerNu=0
const toonWeer=()=>{const a=weer[weerNu];$('#weer').innerHTML=`<b>Amsterdam</b><div><strong>${a[0]}</strong><svg viewBox="0 0 52 54">${a[3]}</svg></div><b>${a[1]}</b><span>${a[2]}</span>`};toonWeer()
const gew=[[L('Drink water','Water drinken'),5,'1011111'],[L('Go for a walk','Wandelen'),5,'1011111'],[L('Read','Lezen'),3,'1110111']].map(a=>({n:a[0],t:a[1],d:a[2],aan:1}))
let tab3=-1,tabVan='';const toonGew=()=>$('#gewoontes').innerHTML=`<b>${L('Every day','Elke dag')}</b>`+gew.map((g,i)=>`<button tabindex="${tab3}" data-g="${i}" aria-pressed="${!!g.aan}"><i>${g.aan?'<svg viewBox="0 0 20 20"><path d="M5.500 10.500l3 3 6-7" fill="none" stroke="#14161f" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg>':''}</i><span>${g.n}</span><u>${[...g.d].map((x,k)=>`<s class="${(k==6?g.aan:+x)?'':'uit'}"></s>`).join('')}</u><em>${g.t-!g.aan}</em></button>`).join('');toonGew()
let focusRest=1050,focusAan=0;setInterval(()=>{if(focusAan&&focusRest){focusRest--;toonFocus()}},1000)
const toonFocus=()=>{$('#rest').textContent=`${Math.floor(focusRest/60)}:${String(focusRest%60).padStart(2,'0')}`;$('#ring').setAttribute('stroke-dasharray',focusRest/15+' 100');$('#speel').setAttribute('d',focusAan?'M94 128h4.500v16H94zM102 128h4.500v16H102z':'M94 128l13 8-13 8z')}
// ---------- hulpjes ----------
const wissel=(el,f)=>{if(!el||rust)return f();el.animate([{opacity:1,translate:'0 0'},{opacity:0,translate:'0 -.35em'}],{duration:110,easing:'ease-in'}).onfinish=()=>{f();el.animate([{opacity:0,translate:'0 .45em'},{opacity:1,translate:'0 0'}],{duration:300,easing:'cubic-bezier(.2,1.2,.3,1)'})}}
const plop=(el,v=.7)=>rust||el.animate([{scale:v},{scale:1.12},{scale:1}],{duration:340,easing:'ease-out'})
// koppen: woord voor woord
$$('.t h1,.t h2').forEach(h=>{let n=0;[...h.childNodes].forEach(c=>{if(c.nodeType==3&&c.data.trim()){const f=document.createDocumentFragment();c.data.split(/(\s+)/).forEach(w=>{if(!w.trim())return f.append(w);const q=document.createElement('span');q.className='wd';q.style.setProperty('--n',n++);q.textContent=w;f.append(q)});c.replaceWith(f)}else if(c.tagName=='EM'){c.style.setProperty('--n',n++);c.innerHTML=`<span>${c.innerHTML}</span>`}})})
$$('.t .kies').forEach(k=>[...k.children].forEach((b,n)=>b.style.setProperty('--n',n)))
let zegT
const zeg=(tekst,x,y,bron)=>{
 const m=$('#zeg'), zichtbaar=m.classList.contains('aan')
 const vast=bron==='dock'&&m.dataset.bron===bron&&zichtbaar
 if(m.textContent!==tekst)m.textContent=tekst
 const marge=m.offsetWidth/2+14
 m.style.left=clamp(x,marge,innerWidth-marge)+'px'
 if(!vast)m.style.top=Math.max(150,y)+'px'
 m.dataset.bron=bron||''
 m.classList.add('aan')
 clearTimeout(zegT)
 zegT=setTimeout(()=>m.classList.remove('aan'),2100)
}
const boven=(el,tekst)=>{const r=el.getBoundingClientRect();zeg(tekst,r.left+r.width/2,r.top-14)}
// camera: breedte, punt op het bureaublad (fx,fy), plek op je scherm (sx,sy), draaiing
let vw,vh,cams;
const telQ=matchMedia('(max-aspect-ratio:9/10),(max-width:760px) and (min-height:521px)'),ligQ=matchMedia('(max-height:520px) and (min-aspect-ratio:9/10)');let tel=0,lig=0,speelY=[0,1],tekstR=0,wakker=performance.now(),vuil=1
const maat=()=>{wakker=performance.now();tel=telQ.matches;lig=!tel&&ligQ.matches;document.documentElement.classList.toggle('tel',tel);document.documentElement.classList.toggle('lig',lig);vw=document.documentElement.clientWidth;vh=$('#podium').clientHeight;const c=Math.max(vw,vh*1.6),w0=Math.min(vw*.57,vh*1.25)
 // op een telefoon: hoeveel ruimte blijft er onder de tekst over? Daar past het bureaublad zich op aan
 {const e=$('.t[data-s="2"]');tekstR=e.offsetLeft+e.offsetWidth}
 const vak=n=>{const e=$(`.t[data-s="${n}"]`),y=e.offsetTop+e.offsetHeight+14;return [vh-y-14,(y+(vh-y-14)/2)/vh]}
 if(tel){const [h0,y0]=vak(0),[h3,y3]=vak(3),[,y4]=vak(4),[,y5]=vak(5),[h6,y6]=vak(6),b0=Math.min(vw*1.25,h0*1.55)
  speelY=[vak(2)[1]*vh-vak(2)[0]/2,vh]
  cams=[[b0,.5,.5,b0>vw?.62:.5,y0,2],[c*1.3,.72,.5,.5,.6,0],[c*1.3,.45,.5,.5,.5,-5],[Math.min(vw*2.1,h3/.33),.26,.36,.5,y3,0],[vw*1.98,.275,.71,.5,y4,0],[vw*1.95,.5,.93,.5,y5,0],[Math.min(vw*.93,h6*1.6),.5,.5,.5,y6,0]]}
 else if(lig){const h=vh-78,m=(68+h/2)/vh,h6=vak(6)[0];cams=[[Math.min(vw*.52,h*1.5),.5,.5,.7,m,2],[c*1.25,.44,.5,.5,.5,0],[c*1.4,.42,.5,.5,.5,-5],[Math.min(h/.33,vw*1.16),.26,.36,.29,m,0],[vw*1.12,.275,.71,.71,m,0],[vw*1.02,.5,.93,.71,m,0],[Math.min(vw*.7,h6*1.6),.5,.5,.5,vak(6)[1],0]]}
 else cams=[[w0,.5,.5,.685,.54,2],[c*1.1,.5,.468,.5,.5,0],[c*1.5,.42,.5,.5,.5,-6],[c*1.27,.25,.106,.3,Math.min(104,.106*c*.79375)/vh,0],[c*1.66,.27,.715,.45,.78,0],[c*1.62,.5,.93,.5,.885,0],[Math.min(vw*.78,vh*1.1),.5,.5,.5,.62,0]]
 const l=$('#lint'),d=Math.min(tel||lig?1.5:2,devicePixelRatio);l.width=vw*d;l.height=vh*d;l.getContext('2d').setTransform(d,0,0,d,0,0)}
$$('#bureau img[src]').forEach(i=>{i.decoding='sync';i.decode?.().catch(()=>{})});maat();addEventListener('resize',maat);document.fonts?.ready.then(maat);for(const s of ['pointerdown','pointerup','click','keydown','scroll','focusin'])addEventListener(s,()=>wakker=performance.now(),{passive:true,capture:true})
const lang=()=>$('#verhaal').offsetHeight-vh,rustT=[0,1.12,2.12,3.12,4.12,5.12,6.4],scene=()=>Math.round(clamp(scrollY/lang())*6),plek=n=>n/6*lang()
let doelS=0,vanT=0,startT=0,duurT=1;const kiesScene=(n,nu)=>{if(n==doelS)return;if(n!==2){document.body.classList.remove('cursor-test');const b=$('#cursor-test');if(b){b.setAttribute('aria-pressed','false');b.textContent=L('Try your cursor','Test je cursor')}}dansGeluid?.pause();dans=0;if(n==6&&weerNu!=1){weerNu=1;vlok=[];toonWeer()}doelS=n;vanT=T;startT=nu;duurT=1650+300*(Math.min(4,Math.abs(rustT[n]-T))-1)}
const tint=['#ffd9c9','#2b3a10','#7a55ee','#ff6a45','#ffe3d0','#2f6cf0','#ffe9a6']
// dichtbij: gewoon scrollen. Ver weg: een kleur groeit uit de knop, zodat je niet door alles heen raast
let gaNr=0
function ga(y,kl,van,n){const mijn=++gaNr,g0=$('#gordijn');g0.getAnimations().forEach(a=>{a.onfinish=null;a.cancel()});g0.style.visibility='hidden';const uit=scrollY>lang()+9,dicht=n!=null&&!uit&&Math.abs(n-doelS)<2;if(rust||dicht)return scrollTo(0,y);if(n==null&&Math.abs(y-scrollY)<vh*1.7)return scrollTo({top:y,behavior:'smooth'});const g=$('#gordijn'),b=van?.getBoundingClientRect(),x=b?b.left+b.width/2:vw/2,z=b?b.top+b.height/2:40;g.style.background=kl;g.style.visibility='visible'
 g.animate([{clipPath:`circle(0px at ${x}px ${z}px)`},{clipPath:`circle(${Math.hypot(Math.max(x,vw-x),Math.max(z,vh-z))+20}px at ${x}px ${z}px)`}],{duration:700,easing:'cubic-bezier(.6,0,.3,1)',fill:'forwards'}).onfinish=a=>{if(mijn!==gaNr)return;scrollTo(0,y);doelS=scene();T=vanT=doelS?rustT[doelS]-.3:0;startT=performance.now();duurT=1000;setTimeout(()=>{if(mijn!==gaNr)return;g.animate([{opacity:1},{opacity:0}],{duration:450}).onfinish=()=>{if(mijn!==gaNr)return;g.style.visibility='hidden';a.target.cancel()}},90)}}
window.naar=(t,van)=>ga(plek(Math.floor(t)),tint[Math.floor(t)],van,Math.floor(t))
// een veeg of tik op het wiel is een stap; het nawieken van het trackpad telt niet mee
let wielT=0,wielD=0,klaarT=0;addEventListener('wheel',e=>{if(rust||e.ctrlKey||!e.cancelable||Math.abs(e.deltaX)>Math.abs(e.deltaY)||scrollY>lang()+2)return;const nu=performance.now(),d=Math.abs(e.deltaY)*(e.deltaMode?30:1),r=Math.sign(e.deltaY),nieuw=nu-wielT>140||d>wielD*1.7&&d>18;wielT=nu;wielD=wielD*.6+d*.4;if(!r)return
 if(nu<klaarT){e.preventDefault();return}const n=doelS+r;if(!nieuw){e.preventDefault();return}if(n<0||n>6)return;e.preventDefault();klaarT=nu+1200;wielD=Math.max(wielD,d);scrollTo(0,plek(n))},{passive:false})
addEventListener('keydown',e=>{if(e.target.closest?.('[contenteditable],button,a')&&e.key==' '||e.target.isContentEditable||scrollY>lang()+2)return;const r={ArrowDown:1,PageDown:1,' ':e.shiftKey?-1:1,ArrowUp:-1,PageUp:-1}[e.key],n=doelS+r;if(!r||n<0||n>6)return;e.preventDefault();if(performance.now()>klaarT){klaarT=performance.now()+1000;scrollTo(0,plek(n))}})
const fijn=matchMedia('(pointer:fine)').matches;let dtNu=.016,kx=0,ky=0,T=0,t0=performance.now(),oud=t0,px=-1,py=0,laatst=0,mx=0,my=0,vx=-200,pad=[],kleur=cursors[0][2],gekozen=null,greep=null,S=1,stap=0,film='',duik=0,dans=0,sprong=0,ringen=[],vlok=[],klokNr=0,muurNr=0
// ---------- klikken ----------
addEventListener('dragstart',e=>e.target.tagName=='IMG'&&e.preventDefault())
document.addEventListener('click',e=>{const n=e.target.closest('[data-naar]');if(n){e.preventDefault();return naar(+n.dataset.naar,n)}
 const h=e.target.closest('a[href^="#"]');if(h&&!h.dataset.dl&&h.hash!==''&&!('dl' in h.dataset)){e.preventDefault();const d=$(h.hash),y=h.hash=='#top'?0:d.getBoundingClientRect().top+scrollY-$('#kop').getBoundingClientRect().bottom-12;ga(y,h.hash=='#top'?tint[0]:getComputedStyle(d).backgroundColor,h)}
 const dl=e.target.closest('[data-dl]');if(dl){const m=$('#melding'),mac=/Mac/.test(navigator.platform)&&navigator.maxTouchPoints<2;if(mac){m.textContent=L('Your download is starting. Here is how to install it.','De download start. Zo zet je hem erop.');ga($('#veilig').getBoundingClientRect().top+scrollY,'#d9ecff',dl)}else{e.preventDefault();m.textContent=L('The apps are for the Mac. Open this page there.','De apps zijn voor de Mac. Open deze pagina daar.')}m.classList.add('aan');setTimeout(()=>m.classList.remove('aan'),4200)}})
addEventListener('pointermove',e=>{px=e.clientX;py=e.clientY;laatst=performance.now();if(greep===e.pointerId)schuif(e)})
const geluidKnop=$('#geluid')
let geluidAan=true, actiefGeluid, dansGeluid
try{geluidAan=localStorage.getItem('nuviko-geluid')!=='uit'}catch{}
geluidKnop.setAttribute('aria-pressed',geluidAan)
geluidKnop.onclick=()=>{
 geluidAan=!geluidAan
 geluidKnop.setAttribute('aria-pressed',geluidAan)
 if(!geluidAan){actiefGeluid?.pause();dansGeluid?.pause()}
 try{localStorage.setItem('nuviko-geluid',geluidAan?'aan':'uit')}catch{}
}
const laatsteVariant={}
function variant(groep){
 const opties=[1,2].filter(n=>n!==laatsteVariant[groep])
 const keuze=opties[Math.floor(Math.random()*opties.length)]
 laatsteVariant[groep]=keuze
 return groep+'-'+keuze
}
function speelGeluid(naam){
 if(!geluidAan||document.hidden)return
 actiefGeluid?.pause()
 actiefGeluid=new Audio('b/geluid/'+naam+'.mp3?2')
 actiefGeluid.play().catch(()=>{})
}
// regen: een naadloze lus die zacht meeklinkt zolang er ergens regen te zien is
let ctx,regenBuf,regenBron,regenGain,regenStil=0,regenLaadt
function audioCtx(){
 if(!ctx){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;ctx=new C()}
 if(ctx.state==='suspended')ctx.resume().catch(()=>{})
 return ctx
}
async function laadRegen(){
 if(regenBuf||regenLaadt||!audioCtx())return
 regenLaadt=1
 try{const ab=await (await fetch('b/geluid/regen-lus.mp3')).arrayBuffer();regenBuf=await new Promise((ok,nee)=>ctx.decodeAudioData(ab,ok,nee))}catch{regenLaadt=0}
}
function regenStand(){
 if(!ctx||!regenBuf)return
 const sterk=weerNu===2&&geluidAan&&!document.hidden&&scrollY<$('#verhaal').offsetHeight-vh*.4?kracht():0
 if(sterk>0&&!regenBron){
  regenGain=ctx.createGain();regenGain.gain.value=0;regenGain.connect(ctx.destination)
  regenBron=ctx.createBufferSource();regenBron.buffer=regenBuf;regenBron.loop=true;regenBron.loopStart=.2;regenBron.loopEnd=7.2
  regenBron.connect(regenGain);regenBron.start(0,.2+Math.random()*6.9)
 }
 if(!regenBron)return
 regenGain.gain.setTargetAtTime(sterk*.75,ctx.currentTime,sterk?.45:.2)
 if(sterk)regenStil=0;else if(++regenStil>16){regenBron.stop();regenBron.disconnect();regenGain.disconnect();regenBron=null}
}
setInterval(regenStand,150)
document.addEventListener('click',e=>{
 if(!e.isTrusted)return
 if(ctx?.state==='suspended')ctx.resume().catch(()=>{})
 const knop=e.target.closest('button:not([disabled]), a.knop')
 if(knop&&!knop.closest('#geluid,#zet,#widgets,#dock,#beker'))speelGeluid(variant('knop'))
})
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){actiefGeluid?.pause();dansGeluid?.pause();ctx?.suspend().catch(()=>{})}else if(ctx)ctx.resume().catch(()=>{})
})
let kNu=0, greepX=0, klikAnimatie
const schuif=e=>{
 const r=$('#scherm').getBoundingClientRect()
 gekozen=clamp((e.clientX-greepX-r.left)/r.width)
}
const schuifknop=$('#greep')
schuifknop.addEventListener('pointerdown',e=>{
 if(e.button!==0||greep!==null)return
 e.preventDefault()
 cancelAnimationFrame(klikAnimatie)
 const r=$('#scherm').getBoundingClientRect()
 greepX=e.clientX-r.left-kNu*r.width
 greep=e.pointerId
 schuifknop.setPointerCapture(e.pointerId)
 schuif(e)
})
schuifknop.addEventListener('pointerup',e=>{
 if(greep!==e.pointerId)return
 schuif(e)
 const van=gekozen, grens=Math.min(.04,12/$('#scherm').getBoundingClientRect().width)
 const doel=van<=grens?0:van>=1-grens?1:van
 if(doel===van||rust){gekozen=doel;return}
 const start=performance.now()
 const vastklik=nu=>{
  const voortgang=clamp((nu-start)/140)
  gekozen=mix(van,doel,1-(1-voortgang)**3)
  wakker=nu
  if(voortgang<1)klikAnimatie=requestAnimationFrame(vastklik)
 }
 klikAnimatie=requestAnimationFrame(vastklik)
})
schuifknop.addEventListener('keydown',e=>{
 const stap={ArrowLeft:-.05,ArrowRight:.05}[e.key]
 if(!stap&&e.key!=='Home'&&e.key!=='End')return
 e.preventDefault()
 cancelAnimationFrame(klikAnimatie)
 gekozen=e.key==='Home'?0:e.key==='End'?1:clamp((gekozen??kNu)+stap)
})
$('#podium').addEventListener('pointerdown',e=>{if(e.target.closest('a,button,.w,.dock,#greep'))return;const r=$('#podium').getBoundingClientRect();px=e.clientX;py=e.clientY;laatst=performance.now();if(doelS==2&&Math.abs(T-2.12)<.4)knal(px,py-r.top);else ringen.push([e.clientX,e.clientY-r.top,performance.now()]);});for(const s of ['pointerup','pointercancel'])addEventListener(s,e=>{if(greep===e.pointerId)greep=null});document.documentElement.addEventListener('pointerleave',()=>px=-1)
const kies=(id,f)=>$(id).addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$(id+' button').forEach(x=>x.setAttribute('aria-pressed',x===b));f(b.dataset,e)})
kies('#k-muur',d=>{film=d.v;const f=$('#film');if(film){f.poster=`b/${film}.jpg`;f.src=`b/${film}${tel||lig?'-tel':''}.mp4`;f.style.opacity=1;if(!rust)f.play().catch(()=>{})}else{f.style.opacity=0;f.pause()}$('#uilvoor').style.opacity=film?0:1})
let soort='ster',dik=19;kies('#k-muis',d=>{const c=cursors[d.i];$('#muis').src=`b/muis-${c[0]}.webp`;cursorNu(c[0]);kleur=c[2];soort=c[3];dik=c[4]||19;pad=[];vonken=[]})
// het vriendje staat op bij echte afstand, remt af bij aankomst en valt na een tijdje in slaap
let vonken=[],rest=0;const d2={x:-90,y:0,vx:0,vy:0,loopt:0,links:0,stem:1,beeld:0,stil:0,sprong:0,i:0}
kies('#k-bud',d=>{d2.i=+d.i;d2.beeld=0;d2.sprong=1;d2.stil=performance.now()})
$('#verras').onclick=()=>['#k-bud','#k-muis'].forEach(k=>{const o=$$(k+' button').filter(b=>b.ariaPressed!='true');o[Math.random()*o.length|0].click()})
const strooi=(x,y,vx,vy,leef,r)=>vonken.push({x,y,vx,vy,leef,oud:0,r,draai:Math.random()*6,h:performance.now()*.14%360})
const knal=(x,y)=>{for(let i=0;i<16;i++){const h=i/16*Math.PI*2,v=90+Math.random()*90;strooi(x,y,Math.cos(h)*v,Math.sin(h)*v,.8,7+Math.random()*6)}d2.sprong=1;const m=maatB();if(Math.hypot(x-d2.x,y-d2.y)<m*.5)zeg(buds[d2.i][7],d2.x,d2.y-m*.5)}
const maatB=()=>buds[d2.i][5]*(tel?1.1:lig?.8:1.6)
const mengsel=(u,a,h)=>kleur?`color-mix(in srgb,color-mix(in srgb,${kleur[1]} ${u*100}%,${kleur[0]}) ${a*100}%,transparent)`:`hsl(${h} 95% 62% / ${a})`
const sterpad=(x,X,Y,r,p,draai)=>{x.beginPath();for(let i=0;i<p*2;i++){const h=draai+i*Math.PI/p,s=i%2?r*(p==4?.3:.48):r;x.lineTo(X+Math.cos(h)*s,Y+Math.sin(h)*s)}x.closePath();x.fill()}
function buddy(x,nu,dt,aan){const b=buds[d2.i],m=maatB(),dx=(tel?mx:Math.max(mx,Math.min(tekstR+m*.4,vw-m)))-d2.x,dy=my-d2.y,ver=Math.hypot(dx,dy),stop=30+m*.5
 if(!d2.loopt&&ver>stop+14)d2.loopt=1;if(d2.loopt&&ver<=stop+1){d2.loopt=0;d2.stil=nu}
 const tempo=d2.loopt?clamp((ver-stop)*4,40,1100):0,g=1-Math.exp(-dt*10);d2.vx+=((ver?dx/ver*tempo:0)-d2.vx)*g;d2.vy+=((ver?dy/ver*tempo:0)-d2.vy)*g
 d2.x=clamp(d2.x+d2.vx*dt,-m,vw-m*.45);d2.y=clamp(d2.y+d2.vy*dt,m*.5+(tel?speelY[0]-14:70),vh-m*.5);if(Math.abs(d2.vx)>25)d2.links=d2.vx<0;d2.sprong=Math.max(0,d2.sprong-dt*2.4)
 const stem=d2.loopt?0:nu-d2.stil>6000?2:1;if(stem!=d2.stem){d2.stem=stem;d2.beeld=0}d2.beeld=(d2.beeld+dt*b[4][stem])%b[3][stem]
 const p=platen[d2.i];if(!p.complete||!p.naturalWidth)return;x.save();x.globalAlpha=aan;x.translate(d2.x,d2.y-Math.sin(d2.sprong*Math.PI)*32)
 if(b[6]&&d2.loopt)x.rotate((d2.links?-1:1)*Math.atan2(d2.vy,Math.max(Math.abs(d2.vx),1))*b[6]*Math.min(Math.hypot(d2.vx,d2.vy)/200,1));if(d2.links)x.scale(-1,1)
 x.imageSmoothingEnabled=b[2]==160;x.drawImage(p,Math.floor(d2.beeld)*b[2],stem*b[2],b[2],b[2],-m/2,-m/2,m,m);x.restore()}
kies('#k-dock',d=>{$('#dock').style.setProperty('--d1',docks[d.i][1]);$('#dock').style.setProperty('--d2',docks[d.i][2])})
let klokBreedte=0;
new ResizeObserver(([entry])=>{klokBreedte=entry.contentRect.width;wakker=performance.now()}).observe($('#klok'));
const letters=['','dun','rond','type'];let klokZelf=0;const letterWissel=()=>{klokNr=(klokNr+1)%4;wissel($('#klok'),()=>$('#klok').className=letters[klokNr])};$('#klok').onclick=()=>{klokZelf=1;letterWissel()};if(!rust)setInterval(()=>{if(!klokZelf&&!document.hidden&&doelS<2&&Math.abs(T-rustT[doelS])<.02&&scrollY<vh*3)letterWissel()},5500)
$('#uil').onclick=e=>{if(T>5.5||film)return;zeg(L('Hoo.','Oehoe.'),e.clientX,e.clientY-20)}
const muren=['paars','warm','zand','blauw','groen'];$$('.muur').forEach(m=>m.onclick=e=>{if(m.bezig)return;muurNr=muren.indexOf((m.src||m.dataset.src).match(/w-(\w+)/)[1]);const nw=`b/w-${muren[(muurNr+1)%5]}.webp`;if(rust){m.src=nw;return}
 const q=new DOMPoint(e.clientX||vw/2,(e.clientY||vh*.8)-$('#podium').getBoundingClientRect().top).matrixTransform(new DOMMatrix($('#bureau').style.transform).inverse()),g=tel||lig?(q.x+=BW,q.y+=BH,7000):3800,d=document.createElement('img');d.className='muur over';d.decoding='sync';d.src=nw;m.bezig=1;m.after(d);d.decode().catch(()=>{}).then(()=>d.animate([{clipPath:`circle(0px at ${q.x}px ${q.y}px)`},{clipPath:`circle(${g}px at ${q.x}px ${q.y}px)`}],{duration:900,easing:'cubic-bezier(.5,0,.3,1)',fill:'forwards'}).onfinish=()=>{m.src=nw;m.decode().catch(()=>{}).then(()=>{d.remove();m.bezig=0})})})
let hoek=0
const draai=(t,handeling=false)=>{
 const zelfDraai=t?.isTrusted||handeling
 if(zelfDraai)speelGeluid(rust?variant('knop'):'rad')
 hoek+=1080+Math.random()*720
 $('#rad .draai').style.transform=`rotate(${hoek}deg)`
 const h=hoek, beginScene=doelS
 setTimeout(()=>{
  if(h!==hoek||doelS!==beginScene)return
  boven($('#rad'),eten[Math.floor(((360-h%360)%360)/60)]+'!')
  if(zelfDraai)speelGeluid('winst')
 },rust?100:3250)
}
$('#zet').onclick=draai
const klik={rad:draai,focus:t=>{if(t.closest('[data-terug]')){focusRest=1500;focusAan=0}else{focusAan^=1;if(focusAan)focusRest--}toonFocus()},weer:(_t,handeling)=>{weerNu=(weerNu+1)%4;if(weerNu===2&&handeling){audioCtx();laadRegen()}weerAan=1;vlok=[];wissel($('#weer>div'),toonWeer)},gewoontes:t=>{const b=t.closest('[data-g]');if(b){gew[b.dataset.g].aan^=1;toonGew();plop($(`[data-g="${b.dataset.g}"] i`));plop($(`[data-g="${b.dataset.g}"] em`),1.5)}},briefje:()=>{const b=$('#briefje div');b.focus();getSelection().selectAllChildren(b);getSelection().collapseToEnd()}}
$$('.w').forEach(w=>{w.dx=w.dy=0;w.onclick=e=>{if(e.detail==0&&w.id!='briefje')klik[w.id]?.(e.target,e.isTrusted)}
 w.onpointerdown=e=>{if(e.button||document.activeElement==e.target&&e.target.isContentEditable)return;e.preventDefault();e.stopPropagation();const doelwit=e.target,x=e.clientX-w.dx*S,y=e.clientY-w.dy*S,x0=e.clientX,y0=e.clientY;let ver=0;w.classList.add('pak');w.setPointerCapture(e.pointerId);w.onpointermove=m=>{ver=Math.max(ver,Math.hypot(m.clientX-x0,m.clientY-y0));if(ver>4){w.dx=(m.clientX-x)/S;w.dy=(m.clientY-y)/S}};w.onpointercancel=w.onpointerup=u=>{w.classList.remove('pak');w.onpointermove=w.onpointerup=null;if(u.type=='pointerup'&&ver<=4)klik[w.id]?.(doelwit,u.isTrusted)}}})
let eigenOpen=0,open=0;const nietOpen=[L('It said: do not open.','Er stond: niet openen.'),L('Really. Do not.','Echt niet doen.'),L('Fine. It was empty.','Goed dan. Er zat niks in.')];$$('#mappen .map').forEach((m,i)=>m.onclick=e=>{if(i==4&&T>3.5&&T<5&&!eigenOpen){eigenOpen=1;return}eigen[i]=eigen[i]%12+1;if(eigen[i]==7)eigen[i]=8;if(i==4)boven(m,nietOpen[Math.min(2,open++)]);const p=m.firstChild;p.src=`b/f${eigen[i]}.webp`;p.animate([{scale:.8},{scale:1.12},{scale:1}],{duration:380,easing:'ease-out'})})
const praat=[L('I was always here.','Ik was er altijd al.'),L('No trackers spotted.','Geen trackers gezien.'),L('Zero unread. Dream on.','Nul ongelezen. Droom maar.'),()=>new Date().toLocaleDateString(LT,{weekday:'long',day:'numeric',month:'long'}),L('Another photo, then?','Andere foto dan maar?'),L('And dance!','En dansen!'),L('Milk. Bread. One more app.','Melk. Brood. Nog een app.'),L('You are here.','Je bent hier.')]
const dockElement=$('#dock')
const dansDuur=5000
dockElement.onclick=e=>{
 if(performance.now()-sleepKlaar<350)return
 const icoon=e.target.closest('img')
 if(!icoon)return
 const i=+icoon.dataset.i, nu=performance.now()
 if(i===5){
  if(nu<dans)return
  dans=nu+dansDuur
  if(e.isTrusted&&geluidAan&&!document.hidden){
   dansGeluid=new Audio('b/geluid/dans.mp3?2')
   dansGeluid.play().catch(()=>{})
  }
 }else if(e.isTrusted)speelGeluid(variant('dock'))
 icoon.hop=nu
 const r=dockElement.getBoundingClientRect(), tekst=praat[i]
 zeg(typeof tekst==='function'?tekst():tekst,r.left+r.width/2,r.top-16,'dock')
 if(i===4)$$('.muur:not(.over)').filter(m=>m.style.visibility==='visible').pop()?.onclick(e)
}
const balk=[()=>L('That is me.','Dat ben ik.'),()=>{klik.briefje();return L('Type away on your note.','Typ maar op je briefje.')},()=>{$$('.w').forEach(w=>w.dx=w.dy=0);return L('All tidy again.','Alles weer netjes.')},()=>{const k=$$('#k-muur button');k[(k.findIndex(x=>x.ariaPressed=='true')+1)%k.length].click();return L('Another wallpaper.','Andere achtergrond.')},()=>L('The sun must be out there.','Buiten schijnt vast de zon.')]
$$('#echt>*').forEach((b,i)=>b.onclick=e=>zeg(balk[i]?balk[i]():L('Time for coffee?','Tijd voor koffie?'),e.clientX,e.clientY+70))
const tijd=()=>{const d=new Date;$('#klok').textContent=$('.uur').textContent=d.toLocaleTimeString(LT,{hour:'2-digit',minute:'2-digit'});$$('.tijd').forEach(x=>x.textContent=d.toLocaleDateString(LT,{weekday:'short',day:'numeric',month:'short'})+'  '+$('#klok').textContent)};tijd();setInterval(tijd,5000)
// de eerste overgang moet vloeiend zijn: alles van later komt een voor een, alleen als het beeld stilstaat (of als je er bijna bent)
{const rij=[...$$('.muur').map(i=>[i,i.dataset.src,+i.dataset.m]),...$$('#anime img').map(i=>[i,()=>`b/z-${i.dataset.z}${tel||lig?'-tel':''}.webp`,6])],even=ms=>new Promise(r=>setTimeout(r,ms))
addEventListener('load',async()=>{await even(1400);for(const [i,b,n] of rij){while(Math.abs(T-rustT[doelS])>.01&&doelS<n-1)await even(120);const u=typeof b=='string'?b:b(),v=new Image;v.src=u;await v.decode().catch(()=>{});i.decoding='async';i.src=u;await i.decode().catch(()=>{});await even(160)}})}
// ---------- beeld ----------
const los=[1,1,1,1,1],knoppen=$$('#spring button')
let wasVoorbij=null
function beeld(nu){requestAnimationFrame(beeld);const dt=Math.min(.05,(nu-oud)/1000);oud=nu;dtNu=dt;if(document.hidden)return
 if(!test)kiesScene(scene(),nu);const binnen=scrollY<$('#verhaal').offsetHeight-vh*.4;if(test){T=+test;doelS=Math.round(T-.1)}else{const q=clamp((nu-startT)/duurT);T=rust?rustT[doelS]:mix(vanT,rustT[doelS],q<.5?2*q*q:1-Math.pow(2-2*q,2)/2)}const sinds=nu-startT,af=Math.abs(T-rustT[doelS]);knoppen.forEach((b,n)=>b.classList.toggle('hier',binnen&&doelS==n+1));if(stipNu!==doelS){stipNu=doelS;stippen.forEach((q,n)=>q.classList.toggle('hier',n==doelS))}
 const voorbij=scrollY>$('#verhaal').offsetHeight+50;if(voorbij!==wasVoorbij){wasVoorbij=voorbij;document.documentElement.classList.toggle('voorbij',voorbij)}
 if(voorbij){$('#anime').classList.remove('leeft');if(!$('#film').paused)$('#film').pause();return}
 // staat alles stil, dan hoeft er niets getekend te worden (scheelt accu)
 if(!test&&doelS!=2&&doelS!=5&&!greep&&nu-Math.max(laatst,wakker,startT+duurT,t0+2800)>6000){lint(nu);return}
 const i=Math.min(6,Math.floor(T)),f=T-i,intro=rust||test?1:clamp((nu-t0-500)/2300),j=Math.min(6,i+1),k=i<6?glad(f,i?.12:0,1):0
 const A=cams[i],B=cams[j],c=A.map((a,n)=>n?mix(a,B[n],k):a*Math.pow(B[0]/a,k));S=c[0]/BW;kx+=((px<0||i>5||greep?0:px/vw-.5)-kx)*.09;ky+=((px<0||i>5||greep?0:py/vh-.5)-ky)*.09
 $('#bureau').style.transform=`translate(${c[3]*vw-kx*(i?9:16)}px,${c[4]*vh-(i?Math.max(0,ky*7):ky*12)}px) rotate(${c[5]}deg) scale(${S}) translate(${-c[1]*BW}px,${-c[2]*BH}px)`
 if(tel||lig)$('#scherm').style.setProperty('--uit',T>1.2?1-glad(T,5.05,5.5):0)
 $('#scherm').style.setProperty('--rond',(i==0?1-k:i>=5?(i==6?1:k):0)*2.6+'em')
 $$('#kleuren i').forEach((e,n)=>e.style.opacity=n==0||n<=i&&n>1||n==1&&k>.97||n==6&&T>5.4?1:0)
 const inv=new DOMMatrix($('#bureau').style.transform).inverse(),R0=(n,p)=>{const b=(knoppen[n-1]||$('.merk img')).getBoundingClientRect(),x=b.width?b.left+b.width/2:vw/2,y=b.width?b.top+b.height/2:50,q=new DOMPoint(x,y).matrixTransform(inv);return `circle(${p*(Math.hypot(Math.max(x,vw-x),Math.max(y,vh-y))+40)/S}px at ${q.x+(n<6&&(tel||lig)?BW:0)}px ${q.y+(n<6&&(tel||lig)?BH:0)}px)`}
 $$('.muur').forEach(m=>{const n=+m.dataset.m,p=glad(T,n-.46,n-.06);m.style.visibility=p?'visible':'hidden';if(p)m.style.clipPath=p>=1?'none':R0(n,p)})
 const eind=glad(T,5.5,5.88),L=$('#levend');L.style.visibility=T>2.02?'hidden':'';const Z=$('#anime');Z.style.visibility=T>5.4?'visible':'hidden';Z.style.clipPath=T>5.4&&eind<1?R0(6,eind):'none';Z.classList.toggle('leeft',T>5.4&&!rust)
 // de klok hangt stil; alleen op een telefoon schuift hij mee zodat hij in beeld past
 const her=T>5?0:glad(T,.25,.95)*(1-glad(T,1.25,1.7)),kl=$('#klok').style;if(tel){const left=mix(58,72,her)/100,zoom=mix(1,.62,her);
 const breed=klokBreedte*S, marge=16;
 const schaal=Math.min(zoom,(vw-2*marge)/Math.max(1,breed));
 const halveBreedte=breed*schaal/2, geschatMidden=c[3]*vw-kx*(i?9:16)+(left-c[1])*BW*S;
 const midden=clamp(geschatMidden,marge+halveBreedte,vw-marge-halveBreedte);
 kl.top=mix(17.5,11,her)+'%';kl.left=(left+(midden-geschatMidden)/(BW*S))*100+'%';kl.transform=`translateX(-50%) scale(${schaal})`}else{kl.top='12.5%';kl.left=kl.transform=''}
 const veert=(o,aan,van,naarY)=>{if(o.p==null){o.p=aan&&(rust||test)?0:van;o.v=0}if(aan&&!o.aan&&Math.abs(o.p)>=.99){o.p=van;o.v=0}o.aan=aan;if(rust){o.p=aan?0:van;return}const doelp=aan?0:naarY;for(let z=0;z<2;z++){o.v+=((doelp-o.p)*(aan?150:70)-o.v*(aan?17:13))*dt/2;o.p+=o.v*dt/2}if(!aan&&Math.abs(o.p)>1){o.p=naarY;o.v=0}}
 $$('.w').forEach((w,n)=>{veert(w,doelS==0?intro>.3+n*.07&&af<.5:doelS==3?af<.5-n*.045:doelS==6?af<.6-n*.03:!!w.aan&&sinds<n*45,-1,1);w.style.transform=`translate(${w.dx}px,${w.dy+w.p*BH}px) rotate(${(w.id=='briefje'?-3:0)+w.p*(n%2?14:-14)}deg)`;w.style.visibility=Math.abs(w.p)>=.99?'hidden':''})
 const M=$('#mappen');M.classList.toggle('donker',T>3.4&&T<4.9);[...M.children].forEach((m,n)=>{veert(m,doelS==0?af<.5:doelS==4?af<.55-n*.04:doelS==6?af<.6-n*.03:!!m.aan&&sinds<n*45,1,1);m.style.transform=`translateY(${m.p*900}px)`;m.style.visibility=Math.abs(m.p)>=.99?'hidden':''})
 $$('#mappen .blauw').forEach((b,n)=>{const g=T<1||T>5?1:n<4?+(af<.02&&sinds>duurT+n*150):eigenOpen;los[n]+=(g-los[n])*(rust?1:1-Math.exp(-dt*7));const p=los[n]>.985?1:los[n];b.style.transform=`translate(${p*94}px,${-p*230}px) rotate(${p*34}deg) scale(${1+p*.12})`;b.style.opacity=1-glad(p,.55,1);b.style.visibility=p>.99?'hidden':''})
 const D=$('#dock');D.style.opacity=T<3?1-glad(T,.45,.85):glad(T,4.3,4.8);const r=D.getBoundingClientRect(),dicht=T<5.6&&px>=0&&nu-laatst<2500&&py>r.top-60&&py<r.bottom+40,ronde=(sinds-duurT-300)%8500/3400
 const golf=doelS==5&&af<.05&&!rust&&ronde>0&&ronde<1,muisx=dicht?px:r.left+r.width*mix(-.15,1.15,golf?glad(ronde,0,1):0);let som=0
 const iconen=[...D.children];iconen.forEach(q=>{const cx=r.left+(q.offsetLeft+q.offsetWidth/2)*S,a=dicht||golf?Math.exp(-Math.pow((muisx-cx)/(190*S),2)):0;q.z=(q.z||0)+(a-(q.z||0))*(1-Math.exp(-dt*11));if(q.z<.002)q.z=0;q.br=q.z*60;som+=q.br})
 let voor=0;iconen.forEach((q,n)=>{const x=voor+q.br/2-som/2;voor+=q.br;const h=(nu-(q.hop||-9e3))/900,hop=h<1?Math.abs(Math.sin(h*Math.PI*2))*(1-h)*52:0,dn=nu<dans?Math.max(0,Math.sin((nu-(dans-dansDuur))/170-n*.75))*18*Math.min(1,(dans-nu)/500):0,tr=nu<dans&&!rust?Math.sin(nu/38+n*1.9)*7*Math.min(1,(dans-nu)/500,(nu-dans+dansDuur)/200):0;if(!q.sl&&q.sx){q.sx*=Math.exp(-dt*14);if(Math.abs(q.sx)<.3)q.sx=0}q.style.transform=`translate(${x+(q.sx||0)}px,${-hop-dn-(q.sl?14:0)}px) rotate(${tr}deg) scale(${1+q.z*.39+(q.sl?.08:0)})`;const z=saaiDock[+q.dataset.i];if(z)z.style.transform=hop||dn||tr?`translateY(${-hop-dn}px) rotate(${tr}deg)`:''});D.style.setProperty('--m',som/2+'px')
 const K=gekozen!=null&&T>5.9?gekozen:T<1?mix(1,0,glad(intro,.05,.75)):T>5.86?mix(0,.45,glad(T,5.98,6.35)):0;kNu=K;$('#bureau').style.setProperty('--k',K*100+'%');{const g=$('#greep'),o=T>5.95;if(g.o!==o){g.o=o;g.style.pointerEvents=o?'auto':'none';g.tabIndex=o?0:-1}if(o){
 const x=K*BW, midden=clamp(x,5,BW-5), knop=clamp(x,90,BW-90);
 g.style.setProperty('--knop-offset',(knop-midden)+'px');
 const afstand=Math.min(x,BW-x);
 g.style.setProperty('--rand',clamp(1-afstand/60));
 g.style.setProperty('--lijn',clamp((afstand-90)/100));
 g.classList.toggle('uiteinde',K===0||K===1);
 g.setAttribute('aria-valuenow',Math.round(clamp(K)*100));
 }}$('#saai').style.visibility=K>.001?'visible':'hidden';$('#greep').style.opacity=T>5.98?glad(T,5.98,6.1):0
 $$('.t').forEach((s,n)=>{const o=n==doelS&&af<(n==6?.56:.34);s.classList.toggle('op',o);s.classList.toggle('na',doelS>n)})
 $('#echt').style.opacity=T<1?1-k:T>5.7?1:0;$('#echt').style.visibility=T>.98&&T<5.7?'hidden':'';$('#hint').style.opacity=1-glad(T,.03,.2);if(film)T<2.2?!rust&&$('#film').paused&&$('#film').play().catch(()=>{}):$('#film').pause()
 const tv=T>2.7&&T<3.6?'w':T>3.6&&T<4.6?'m':'-';if(tv!=tabVan){tabVan=tv;tab3=tv=='w'?0:-1;$$('#widgets button,#briefje div').forEach(b=>b.tabIndex=tab3);$$('#mappen button').forEach(b=>b.tabIndex=tv=='m'?0:-1)}
 lint(nu)
}
// ---------- weer: wolken, zon, regen en sneeuw komen uit de widget ----------
let weerAan=0,spat=[];const wolkjes=[7,19,31,43,57,71].map(zaad=>{let z=zaad;const r=()=>(z=(z*16807)%2147483647)/2147483647
 // elke wolk anders: een rij kleine bollen onderaan, een paar grote erbovenop op een willekeurige plek, platte onderkant, van onder een tikje blauwgrijs
 const c=document.createElement('canvas');c.width=520;c.height=340;const x=c.getContext('2d'),bodem=272+r()*14,W=250+r()*200,x0=260-W/2,top=.2+r()*.6,bol=(px,py,rad)=>{const g=x.createRadialGradient(px-rad*.2,py-rad*.3,rad*.05,px,py,rad);g.addColorStop(0,'#fff');g.addColorStop(.66,'#fffffff0');g.addColorStop(1,'#ffffff00');x.fillStyle=g;x.beginPath();x.arc(px,py,rad,0,7);x.fill()}
 for(let px=x0;px<x0+W;){const rad=34+r()*22;bol(px+rad*.6,bodem-rad*.62,rad);px+=rad*(.9+r()*.35)}
 const k=2+(r()*3|0);for(let i=0;i<k;i++){const rad=(56+r()*50)*(i?.8:1),px=x0+W*(top+(r()-.5)*.55),py=bodem-rad*.62-(i?18+r()*30:34+r()*26);const qx=clamp(px,x0+rad*.6,x0+W-rad*.6);bol(qx,py,rad*.86);for(let j=0;j<3;j++){const h=-Math.PI*(.18+.64*(j+r()*.6)/3),kr=rad*(.42+r()*.2);bol(qx+Math.cos(h)*rad*.5,py+Math.sin(h)*rad*.42,kr)}}
 x.globalCompositeOperation='source-atop';const sh=x.createLinearGradient(0,130,0,bodem+20);sh.addColorStop(0,'#ffffff00');sh.addColorStop(.55,'#e9eefc55');sh.addColorStop(1,'#b9c6e6b0');x.fillStyle=sh;x.fillRect(0,0,520,340)
 x.globalCompositeOperation='destination-out';const v=x.createLinearGradient(0,bodem-14,0,bodem+22);v.addColorStop(0,'#0000');v.addColorStop(1,'#000f');x.fillStyle=v;x.fillRect(0,bodem-14,520,340)
 return c})
const kracht=()=>doelS==0||T<1?(weerAan?1-glad(T,.15,.5):0):T>5?glad(T,6.1,6.38):glad(T,2.75,2.95)*(1-glad(T,3.35,3.6))
function weerbeeld(x,nu,a){const M=new DOMMatrix($('#bureau').style.transform),vol=T>2&&T<5,dt=dtNu;x.save()
 // op het bureaublad zelf valt het weer alleen binnen het scherm, en niet op het saaie deel
 if(!vol){x.save();x.transform(M.a,M.b,M.c,M.d,M.e,M.f);x.beginPath();x.roundRect(0,0,BW,BH,52);x.restore();x.clip();x.save();x.transform(M.a,M.b,M.c,M.d,M.e,M.f);x.beginPath();x.moveTo(kNu*BW,0);x.lineTo(BW,0);x.lineTo(BW,BH);x.lineTo(kNu*BW,BH);x.closePath();x.restore();x.clip()}
 const P=M.transformPoint(new DOMPoint(0,0)),bx=vol?0:P.x-20,by=vol?0:P.y-10,bw=vol?vw:BW*S+40,bh=vol?vh:BH*S+30,sch=vol?clamp(vh/815,.45,1.15):clamp(S*2.6,.3,1),n=[tel?4:5,14,tel?150:210,110][weerNu]*(vol||weerNu<2?1:.55)|0
 while(vlok.length<n)vlok.push(weerNu?[Math.random(),Math.random(),.5+Math.random(),weerNu==2?.55+Math.random()*.5:0,0]:[(vlok.length+Math.random()*.4)/n*1.3-.15,vlok.length*.37%1,.7+Math.random()*.5,0,0])
 if(weerNu==0)vlok.forEach((v,i)=>{v[0]+=dt*.013*v[2];if(v[0]>1.2)v[0]=-.25;const b=(tel?150:270)*v[2]*sch,h=b*.654,X=bx+v[0]*bw+v[3],Y=by+(vol?.8+v[1]*.16:.1+v[1]*.24)*bh+v[4],dx=X-px,dy=Y-py,ver=Math.hypot(dx,dy),duw=px>=0&&ver<b*.8?(1-ver/(b*.8))*900*dt:0;v[3]+=dx/(ver||1)*duw-v[3]*dt*.9;v[4]+=dy/(ver||1)*duw-v[4]*dt*.9;x.globalAlpha=a*.93;x.drawImage(wolkjes[i%wolkjes.length],X-b/2,Y-h/2,b,h)})
 if(weerNu==1){const X=bx+bw*.93,Y=by-bh*.06,R=Math.hypot(bw,bh)*.7,g=x.createRadialGradient(X,Y,0,X,Y,R);g.addColorStop(0,'#fff0b870');g.addColorStop(.4,'#ffe39a26');g.addColorStop(1,'#ffe39a00');x.fillStyle=g;x.globalAlpha=a;x.fillRect(bx,by,bw,bh)
  x.fillStyle='#fff6d0';vlok.forEach(v=>{v[1]-=dt*.012*v[2];if(v[1]<-.02)v[1]=1.02;x.globalAlpha=a*(.35+.35*Math.sin(nu/800+v[2]*20));x.beginPath();x.arc(bx+(v[0]+Math.sin(nu/2400+v[2]*9)*.012)*bw,by+v[1]*bh,2.6*v[2]*(sch+.3),0,7);x.fill()})}
 if(weerNu==3){const f=dt*60;x.globalAlpha=a;x.fillStyle='#fff';x.beginPath();vlok.forEach(v=>{v[1]+=v[2]*1.9*sch*f/bh;v[0]+=Math.sin(nu/700+v[2]*9)*.7*sch*f/bw;if(v[1]>1){v[1]=-.03;v[0]=Math.random()*1.1}const X=bx+v[0]*bw,Y=by+v[1]*bh,r=v[2]*3.6*Math.max(.55,sch);x.moveTo(X+r,Y);x.arc(X,Y,r,0,7)});x.fill()}
 if(weerNu==2){const f=dt*60,wind=-.16-.12*Math.sin(nu/2300)-.07*Math.sin(nu/830+1);x.lineCap='round'
  // drie lagen: ver weg klein, vaag en traag, dichtbij lang, helder en snel
  for(let laag=0;laag<3;laag++){x.globalAlpha=a*[.28,.5,.8][laag];x.strokeStyle=['#b9d4f2','#cfe3ff','#e8f2ff'][laag];x.lineWidth=[1,1.6,2.3][laag]*Math.max(.6,sch);x.beginPath()
   vlok.forEach((v,i)=>{if(i%3!=laag)return;const d=.55+laag*.35+v[2]*.2,sp=(9+v[2]*6)*d*sch*f,l=(10+v[2]*14)*d*sch
    v[1]+=sp/bh;v[0]+=sp*wind/bw;const X=bx+v[0]*bw,Y=by+v[1]*bh
    if(v[1]>v[3]){if(laag==2&&spat.length<60)spat.push([X,Y,nu]);v[1]=-.04-Math.random()*.1;v[0]=Math.random()*1.25-.05;v[3]=.55+Math.random()*.5}
    x.moveTo(X,Y);x.lineTo(X-wind*l,Y-l)});x.stroke()}
  spat=spat.filter(q=>nu-q[2]<320);x.strokeStyle='#e8f2ff';x.lineWidth=1.2*Math.max(.6,sch);spat.forEach(q=>{const t=(nu-q[2])/320;x.globalAlpha=a*.6*(1-t);x.beginPath();x.ellipse(q[0],q[1],(3+t*9)*sch+1,(1+t*2.5)*sch+.5,0,0,7);x.stroke()})}
 x.restore()}
function lint(nu){const aan=glad(T,1.8,1.92)*(1-glad(T,2.62,2.7)),x=$('#lint').getContext('2d'),wk=rust?0:kracht();$('#muis').style.opacity=aan;const zelf=px>=0&&(fijn||nu-laatst<1600);if(zelf&&fijn)$('#muis').style.opacity=0;$('#podium').classList.toggle('eigenmuis',aan>.5&&fijn)
 if(!aan&&!ringen.length&&!wk&&!vuil)return;vuil=aan||ringen.length||wk;x.globalAlpha=1;x.clearRect(0,0,vw,vh);if(wk)weerbeeld(x,nu,wk)
 // ringen waar je klikt
 ringen=ringen.filter(r=>nu-r[2]<700);ringen.forEach(r=>{const q=clamp((nu-r[2])/700);x.globalAlpha=1-q;x.lineWidth=9*(1-q)+1;x.strokeStyle=kleur?kleur[1]:`hsl(${nu/4} 95% 65%)`;x.beginPath();x.arc(r[0],r[1],8+q*64,0,7);x.stroke()})
 if(!aan){pad=[];vonken=[];mx=vw*.75;my=vh*.5;d2.x=vw*.9;d2.y=vh*.6;return}
 // raakt niemand iets aan, dan maakt de muis zelf een rustig rondje in het lege stuk
 const a=nu/1000,dt=dtNu,ox=mx,oy=my,top=tel?speelY[0]+30:vh*.2,on=vh-(tel?70:vh*.16),gx=zelf?px:tel?vw*(.5+.26*Math.sin(a*.7)):vw*(.7+.19*Math.sin(a*.62)),gy=zelf?py-$('#podium').getBoundingClientRect().top:(top+on)/2+(on-top)/2*.8*Math.sin(a*1.24),v=1-Math.exp(-dt*(zelf?60:3.2));mx+=(gx-mx)*v;my+=(gy-my)*v
 const weg=Math.hypot(mx-ox,my-oy);if(soort=='lint'){if(weg>.3)pad.unshift([mx,my,nu])}else{const om=soort=='stip'?15:17;rest+=Math.min(weg,900);while(rest>om){rest-=om;const u=weg?rest/weg:0,s=soort=='stip'?0:11;strooi(mx-(mx-ox)*u+(Math.random()-.5)*s,my-(my-oy)*u+(Math.random()-.5)*s,(Math.random()-.5)*16,s?14:0,.75,s?6+Math.random()*6:8)}}
 while(pad.length&&nu-pad[pad.length-1][2]>550)pad.pop()
 x.lineCap='round';x.globalAlpha=aan;for(let n=1;n<pad.length-1;n++){const u=1-(nu-pad[n][2])/550;if(u<=0)break;const a=pad[n-1],b=pad[n],c=pad[n+1];x.beginPath();x.moveTo((a[0]+b[0])/2,(a[1]+b[1])/2);x.quadraticCurveTo(b[0],b[1],(b[0]+c[0])/2,(b[1]+c[1])/2);x.lineWidth=Math.max(.5,dik*u);x.strokeStyle=mengsel(u,1,b[2]*.26%360);x.stroke()}
 vonken=vonken.filter(q=>(q.oud+=dt)<q.leef);vonken.forEach(q=>{q.x+=q.vx*dt;q.y+=q.vy*dt;q.draai+=dt*1.5;const t=q.oud/q.leef,r=q.r*(1-t*.7);x.fillStyle=mengsel(1-t,1-t,q.h);if(soort=='ster')sterpad(x,q.x,q.y,r*1.25,5,q.draai);else if(soort=='glans')sterpad(x,q.x,q.y,r*1.5,4,0);else{x.beginPath();x.arc(q.x,q.y,r,0,7);x.fill()}})
 $('#muis').style.transform=`translate(${mx}px,${my}px)`
 buddy(x,nu,dt,aan)}
requestAnimationFrame(beeld)
// ---------- Nuviko-venster om te proberen ----------
const rijen=[['Velieko',L('Opened 2 hours ago','Geopend 2 uur geleden'),L('169.1 MB','169,1 MB'),1],['Curviko',L('Opened 22 minutes ago','Geopend 22 minuten geleden'),L('9.4 MB','9,4 MB'),1],['Widiko',L('Opened 1 hour ago','Geopend 1 uur geleden'),L('15.7 MB','15,7 MB'),1],['Ikooniko',L('Make your icons your own.','Maak je iconen van jezelf.'),L('about 8 MB','ongeveer 8 MB'),0],['Dockiko',L('Make your Dock your own.','Maak je Dock van jezelf.'),L('about 7 MB','ongeveer 7 MB'),0]].map(r=>({n:r[0],s:r[1],m:r[2],aan:r[3],v:-1}))
const regel=(r,i)=>`<li><img src="b/i-${r.n}.webp" alt=""><div><b>${r.n}</b><span>${r.v>=0?L('Installing','Bezig met installeren'):r.s}</span></div><small>${r.m}</small><button data-r="${i}" style="--v:${Math.max(0,r.v)}%">${r.v>=0?r.v+'%':r.aan?'Open':L('Install','Installeer')}</button></li>`
const venster=()=>{const o=rijen.filter(r=>r.aan),n=rijen.filter(r=>!r.aan);$('#v-home').innerHTML=`<h3>${L('Everything is up to date','Alles is bijgewerkt')}</h3><p>${o.length} ${L('apps on this Mac · checked now','apps op deze Mac · gecontroleerd nu')}</p><ul>${o.map(r=>regel(r,rijen.indexOf(r))).join('')}</ul>${n.length?`<h4>${L('Not on this Mac yet','Nog niet op deze Mac')}</h4><ul>${n.map(r=>regel(r,rijen.indexOf(r))).join('')}</ul><div class="alles"><span>${L('Try them all? Nothing opens by itself.','Alles proberen? Er opent niets vanzelf.')}</span><button data-r="alles">${L('Install all','Installeer alles')} (${n.length})</button></div>`:`<div class="alles"><span>${L('Complete. Go play.','Compleet. Nu mag je spelen.')}</span><button data-r="weer">${L('Once more','Nog een keer')}</button></div>`}`};venster()
const zetop=r=>{if(r.aan||r.v>=0)return;r.v=0;const t=setInterval(()=>{r.v=Math.min(100,r.v+4+Math.floor(Math.random()*9));if(r.v>=100){clearInterval(t);r.v=-1;r.aan=1;r.s=L('Just installed','Net geïnstalleerd');venster();$$('#v-home li').forEach(l=>l.textContent.startsWith(r.n)&&plop(l,.94));return}venster()},90)}
$('#venster').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const r=b.dataset.r;if(b.dataset.p){$$('#venster nav button').forEach(x=>x.setAttribute('aria-current',x==b));wissel($('.pagina'),()=>{$('#v-home').hidden=b.dataset.p!='home';$('#v-stijl').hidden=b.dataset.p!='stijl'})}else if(b.dataset.kleur){const [a,c,k]=b.dataset.kleur.split(',');const s=$('#venster').style;s.setProperty('--a',a);s.setProperty('--c',c);s.setProperty('--k',k)}else if(r=='alles')rijen.forEach(zetop);else if(r=='weer'){rijen[3].aan=rijen[4].aan=0;rijen[3].s=L('Make your icons your own.','Maak je iconen van jezelf.');rijen[4].s=L('Make your Dock your own.','Maak je Dock van jezelf.');venster()}else if(r){rijen[r].aan?naar(+r+1,b):zetop(rijen[r])}})
// ---------- slepen naar Programma's ----------
{const s=$('#sleepmij'),m=$('#doelmap');let x0,y0;const klaar=()=>{const a=s.getBoundingClientRect(),b=m.getBoundingClientRect();s.style.transition='transform .45s cubic-bezier(.5,0,.3,1),opacity .2s .35s,scale .45s';s.style.transform=`translate(${b.left-a.left+(s.x||0)+(b.width-a.width)/2}px,${b.top-a.top+(s.y||0)}px)`;s.style.scale=.5;s.style.opacity=0;setTimeout(()=>{m.classList.add('ja');wissel($('#dmg p'),()=>$('#dmg p').textContent=L('Done. That is all of step 1.','Klaar. Zo makkelijk is stap 1.'))},420);setTimeout(()=>{m.classList.remove('ja');s.style.transition='opacity .4s';s.style.scale=1;s.style.transform='';s.style.opacity=1;s.x=s.y=0},2600)}
 s.onpointerdown=e=>{if(s.style.opacity==='0')return;e.preventDefault();s.setPointerCapture(e.pointerId);x0=e.clientX;y0=e.clientY;s.style.transition='none';s.onpointermove=q=>{s.x=q.clientX-x0;s.y=q.clientY-y0;s.style.transform=`translate(${s.x}px,${s.y}px)`;const b=m.getBoundingClientRect();m.classList.toggle('over',q.clientX>b.left-20&&q.clientX<b.right+20)};s.onpointercancel=s.onpointerup=q=>{s.onpointermove=s.onpointerup=null;m.classList.remove('over');const b=m.getBoundingClientRect();if(Math.hypot(s.x||0,s.y||0)<5||q.clientX>b.left-20&&q.clientX<b.right+20)klaar();else{s.style.transition='transform .4s cubic-bezier(.3,1.5,.5,1)';s.style.transform='';s.x=s.y=0}}};s.onclick=e=>{if(e.detail==0)klaar()}}
// ---------- koffie ----------
let slok=0;const vul=()=>{const h=[0,.33,.66,1][slok],tekst=[L('Everything is free and stays free. A coffee does help us make it.','Alles is gratis en dat blijft zo. Een koffie helpt wel bij het maken.'),L('A small sip. Click again.','Een bodempje. Klik nog eens.'),L('Almost.','Bijna.'),L('Full. Thank you, that is how new apps happen.','Vol. Dank je, zo komt er weer een app bij.')][slok];const v=$('#koffievlak').style;v.transitionDuration=[.9,1.75,1.75,2.05][slok]+'s';v.transitionTimingFunction=slok?'cubic-bezier(.4,.1,.3,1)':'cubic-bezier(.5,0,.3,1)';v.transform=`translateY(${(1-h)*100}%)`;$('#beker').classList.toggle('vol',slok==3);wissel($('#koffie p'),()=>$('#koffie p').textContent=tekst)};$('#beker').onclick=e=>{slok=(slok+1)%4;vul()
 // inschenken: hoe voller de mok, hoe hoger het klinkt, net als bij een echte beker
 if(slok&&e.isTrusted&&geluidAan&&!document.hidden){actiefGeluid?.pause();const a=schenk()[slok-1];a.currentTime=0;actiefGeluid=a;a.play().catch(()=>{})}}
// de drie schenkgeluiden staan klaar zodra je bij de mok komt, zodat geluid en vullen samen beginnen
let schenkKlaar;const schenk=()=>schenkKlaar||=[1,2,3].map(n=>{const a=new Audio('b/geluid/schenk-'+n+'.mp3');a.preload='auto';return a});for(const t of ['pointerenter','focus','touchstart'])$('#beker').addEventListener(t,schenk,{passive:true,once:true})
// ---------- rest van de pagina ----------
if(!rust&&'IntersectionObserver' in window){document.documentElement.classList.add('js');const o=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('zie');o.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});$$('main>section h2,main>section .groot,#download .links>*:not(h2),#venster,#toon,.stappen li,#lijst li,#uitleg,#hulp details,#beker,#koffie .knop').forEach(e=>{e.style.setProperty('--w',[...e.parentNode.children].indexOf(e)*60+'ms');e.classList.add('komt');o.observe(e)})}
// de voet ligt onder de pagina en komt tevoorschijn

$$('#blokjes button').forEach((b,n)=>b.onclick=()=>{b.animate([{translate:'0 0'},{translate:'0 -70px',rotate:n%2?'14deg':'-14deg',easing:'ease-in'},{translate:'0 0'},{translate:'0 -18px'},{translate:'0 0'}],{duration:750,easing:'ease-out'});boven(b,[
 L('All your apps in one place.','Al je apps op één plek.'),
 L('Give your wallpaper some life.','Laat je achtergrond bewegen.'),
 L('Give your cursor a trail.','Geef je cursor een spoor.'),
 L('Put useful widgets on your desktop.','Zet handige widgets op je bureaublad.'),
 L('Give your folders their own look.','Geef je mappen een eigen stijl.'),
 L('Arrange your Dock your way.','Deel je Dock zelf in.')
 ][n])})
// ---------- uitleg: elke app laat zichzelf zien ----------
{const U=$('#uitleg'),scherm=$('#u-scherm'),hand=$('#u-hand'),tegels=$('#u-tegels'),stapT=$('#u-stap'),film2=$('#u-film'),rijtjes=$$('#lijst li');let beurt=0,nuI=-1,ziet=0,zelf=0
const plaatjes=[['b/k-uil.webp','b/k-orbit.webp','b/k-gat.webp'],['b/c-snoep.webp','b/c-goud.webp','b/c-neon.webp'],['weer','timer','notitie'],['b/f3.webp','b/f5.webp','b/f8.webp'],docks.slice(1).map(d=>`linear-gradient(100deg,${d[1]},${d[2]})`)]
const zinnen=[[L('Pick a wallpaper','Kies een achtergrond'),L('Done. It moves right away','Klaar. Hij beweegt meteen'),L('Changed your mind? Easy','Toch een andere? Zo gewisseld')],[L('Pick a cursor','Kies een cursor'),L('Your mouse has a tail now','Je muis heeft nu een staart'),L('And another one','En weer een nieuwe')],[L('Grab a widget','Pak een widget'),L('Put it where you like','Zet hem waar je wilt'),L('As many as you want','Zoveel als je wilt')],[L('Pick a look','Kies een uiterlijk'),L('Goodbye, boring blue','Weg is het saaie blauw'),L('Every folder can differ','Elke map mag anders')],[L('Pick a colour','Kies een kleur'),L('Your Dock follows at once','Je Dock doet direct mee'),L('And just as easily back','Net zo makkelijk weer anders')]]
$('#u-mappen').innerHTML='<img src="b/f0.webp" alt="">'.repeat(4);$('#u-dock').innerHTML=[...Array(8).keys()].map(i=>`<img src="b/d${i}.webp" alt="">`).join('')
const wacht=ms=>new Promise(r=>setTimeout(r,ms)),zin=(i,n)=>wissel(stapT,()=>stapT.innerHTML=`<i>${n+1}</i>${zinnen[i][n]}`)
const naarP=async(x,y,ms=750)=>{hand.style.transitionDuration=ms+'ms';hand.style.left=x+'%';hand.style.top=y+'%';await wacht(ms+60)}
const tegelP=k=>{const a=U.getBoundingClientRect(),b=tegels.children[k].getBoundingClientRect();return [(b.left+b.width*.55-a.left)/a.width*100,(b.top+b.height*.6-a.top)/scherm.offsetHeight*100]}
const tik=k=>{plop(hand,.75);[...tegels.children].forEach((t,n)=>t.classList.toggle('aan',n==k));plop(tegels.children[k],.88)}
const staart=async(kl,b,rond)=>{for(let q=0;q<rond&&beurt==b;q++){const h=q/rond*Math.PI*2,x=64+15*Math.sin(h),y=38+17*Math.sin(h*2);hand.style.transitionDuration='60ms';hand.style.left=x+'%';hand.style.top=y+'%';const d=document.createElement('i');d.className='stip';d.style.cssText=`left:${x}%;top:${y}%;background:${kl[q%2]}`;scherm.append(d);d.animate([{scale:1,opacity:.95},{scale:.1,opacity:0}],{duration:700}).onfinish=()=>d.remove();await wacht(34)}}
const wij=[`<b>17°</b><span>${L('Partly cloudy','Half bewolkt')}</span>`,'<b>17:30</b><span>Focus</span>',L('Present for Sam<br>(do NOT forget)','Cadeau voor Sam<br>(NIET vergeten)')]
async function speel(i,stil){const b=++beurt,goed=()=>beurt==b;nuI=i;rijtjes.forEach((l,n)=>l.classList.toggle('aan',n==i));U.style.setProperty('--k',getComputedStyle(rijtjes[i]).getPropertyValue('--k'));U.style.setProperty('--i',getComputedStyle(rijtjes[i]).getPropertyValue('--i'))
 wissel($('#u-venster'),()=>{$('#u-naam').innerHTML=`<img src="b/i-${apps[i]}.webp" alt="">${apps[i]}`;tegels.innerHTML=plaatjes[i].map((p,n)=>i==4?`<u style="background:${p}"></u>`:i==2?`<u class="tw tw${n}">${wij[n]}</u>`:`<u class="${i==0?'heel':''}"><img src="${p}" alt=""></u>`).join('')});zin(i,0)
 $$('#uitleg .los,#uitleg .stip').forEach(x=>x.remove());film2.style.opacity=0;film2.pause();$('#u-foto').style.opacity=0;hand.src='b/c-curviko.webp';$$('#u-mappen img').forEach(m=>m.src='b/f0.webp');$('#u-mappen').style.opacity=i==3?1:0;$('#u-dock').style.setProperty('--d1','#f4f6f9d9');$('#u-dock').style.setProperty('--d2','#f4f6f9d9');$('#u-door').textContent=L(`Try ${apps[i]} above`,`Probeer ${apps[i]} hierboven`);$('#u-door').dataset.naar=i+1
 if(stil)return;await naarP(60,72,500);await wacht(350)
 for(const [ronde,k] of [[1,1],[2,2]]){if(!goed())return;const [x,y]=tegelP(k);await naarP(x,y);if(!goed())return;tik(k);await wacht(160);if(!goed())return
  if(i==0){film2.src=`b/${k==1?'orbit':'gat'}-klein.mp4`;film2.play().catch(()=>{});film2.style.opacity=1;film2.animate([{clipPath:`circle(0% at ${x}% ${y}%)`},{clipPath:`circle(130% at ${x}% ${y}%)`}],{duration:750,easing:'ease-in-out'});zin(i,ronde);await naarP(70,60);await wacht(1700)}
  if(i==1){hand.src=plaatjes[1][k];plop(hand,.3);zin(i,ronde);await naarP(64,38);await staart(k==1?['#ff9d2e','#ffe27a']:['#2bff9d','#c8ff5a'],b,62)}
  if(i==2){const l=document.createElement('u');l.className=`tw tw${k} los`;l.innerHTML=wij[k];l.style.cssText=`left:${x}%;top:${y}%`;scherm.append(l);const [zx,zy]=k==1?[60,24]:[82,46];await wacht(40);l.classList.add('groot');l.style.left=hand.style.left=zx+'%';l.style.top=hand.style.top=zy+'%';hand.style.transitionDuration='900ms';await wacht(960);if(!goed())return;plop(l,1.12);zin(i,ronde);await wacht(1300)}
  if(i==3){zin(i,ronde);const m=$$('#u-mappen img');for(let q=0;q<4;q++){if(!goed())return;m[q].src=ronde==1?plaatjes[3][k]:`b/f${[3,2,9,10][q]}.webp`;plop(m[q],.6);await wacht(150)}await naarP(72,62);await wacht(1000)}
  if(i==4){const d=docks[k+1];$('#u-dock').style.setProperty('--d1',d[1]);$('#u-dock').style.setProperty('--d2',d[2]);zin(i,ronde);await naarP(34,88);[...$('#u-dock').children].forEach((q,n)=>q.animate([{transform:'none'},{transform:'translateY(-22%) scale(1.25)'},{transform:'none'}],{duration:460,delay:n*95,easing:'ease-in-out'}));await naarP(80,88,900);await wacht(700)}}
 await wacht(700);if(goed()&&ziet)speel(zelf?i:(i+1)%5)}
const kiesU=i=>{zelf=1;if(i!=nuI)speel(i,rust)};$('#lijst').addEventListener('pointerover',e=>{const l=e.target.closest('li');if(l&&e.pointerType=='mouse')kiesU(rijtjes.indexOf(l))});$('#lijst').addEventListener('click',e=>{const q=e.target.closest('[data-u]');if(q)kiesU(+q.dataset.u)});$('#lijst').addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))kiesU(rijtjes.indexOf(e.target.closest('li')))})
speel(0,1);new IntersectionObserver(([e])=>{const v=e.isIntersecting;if(v&&!ziet){ziet=1;speel(nuI,rust)}else if(!v){ziet=0;beurt++;film2.pause()}},{threshold:.35}).observe(U)}
// stap 1 doet zichzelf voor, tot je het zelf probeert
if(!rust){const s=$('#sleepmij'),m=$('#doelmap');let zelf=0,z=0,t;s.addEventListener('pointerdown',()=>{zelf=1;s.classList.remove('demo')});const doe=()=>{if(zelf||!z)return;if(!$('#dmg').classList.contains('aan')){t=setTimeout(doe,500);return}const a=s.getBoundingClientRect(),b=m.getBoundingClientRect(),dx=b.left+b.width/2-a.left-a.width/2,dy=b.top-a.top;s.classList.add('demo');s.style.transition='none';const an=s.animate([{transform:'none'},{transform:'none',offset:.16},{transform:'scale(.94)',offset:.24},{transform:`translate(${dx}px,${dy}px) scale(.94)`,offset:.72},{transform:`translate(${dx}px,${dy}px) scale(.35)`,opacity:1,offset:.84},{transform:`translate(${dx}px,${dy}px) scale(.3)`,opacity:0,offset:.88},{transform:'none',opacity:0,offset:.9},{transform:'none',opacity:1}],{duration:3400,easing:'ease-in-out'});setTimeout(()=>!zelf&&z&&plop(m,.9),2750);an.onfinish=()=>{s.classList.remove('demo');t=setTimeout(doe,1600)};s.addEventListener('pointerdown',()=>an.cancel(),{once:true})};new IntersectionObserver(([e])=>{const v=e.isIntersecting;if(v&&!z){z=1;t=setTimeout(doe,900)}else if(!v){z=0;clearTimeout(t)}},{threshold:.6}).observe($('#dmg'))}

// ---------- installeren: de vier stappen spelen zichzelf na ----------
{const T4=$('#toon'),wijs=$('#wijs'),lis=$$('.stappen li'),inst=$('.inst'),zeker=$('#zeker'),af=$('.klaar'),wacht=ms=>new Promise(r=>setTimeout(r,ms));let beurt=0,nu4=1,ziet=0,vast=0
const naar4=async(el,ms=800)=>{const a=T4.getBoundingClientRect(),b=el.getBoundingClientRect();wijs.style.transitionDuration=ms+'ms,'+ms+'ms,.3s';wijs.style.left=(b.left+b.width*.6-a.left)/a.width*100+'%';wijs.style.top=(b.top+b.height*.6-a.top)/a.height*100+'%';await wacht(ms+140)}
const tik4=async el=>{plop(wijs,.75);el.classList.add('tikje');plop(el,.93);await wacht(420);el.classList.remove('tikje')}
async function stap4(n,stil){const b=++beurt,ok=()=>b==beurt;nu4=n;lis.forEach((l,i)=>{l.classList.toggle('aan',i==n-1);l.firstChild.setAttribute('aria-current',i==n-1?'step':'false')});$('#dmg').classList.toggle('aan',n==1);$('#s2').classList.toggle('aan',n==2);$('#s3').classList.toggle('aan',n>2)
 inst.classList.toggle('open',n==4);inst.classList.remove('omlaag');$('.priv').classList.toggle('aan',n==4);zeker.style.visibility='hidden';af.classList.remove('aan');wijs.style.opacity=n==1||stil?0:1
 if(stil){if(n==3){inst.classList.add('open');$('.priv').classList.add('aan')}if(n==4)inst.classList.add('omlaag');return}
 await wacht(n==1?6200:650);if(!ok())return
 if(n==2){await wacht(700);if(!ok())return;await naar4($('#s2 .goed'));if(!ok())return;await wacht(350);await tik4($('#s2 .goed'));await wacht(900)}
 if(n==3){await naar4($('.priv'),950);if(!ok())return;await tik4($('.priv'));if(!ok())return;$('.priv').classList.add('aan');inst.classList.add('open');await wacht(1500)}
 if(n==4){await naar4($('.vak'),600);if(!ok())return;inst.classList.add('omlaag');await wacht(1200);if(!ok())return;await naar4($('.toch'));if(!ok())return;await tik4($('.toch'));if(!ok())return;zeker.style.visibility='visible';plop(zeker,.85);await wacht(800);if(!ok())return;await naar4(zeker.querySelector('.goed'),650);if(!ok())return;await tik4(zeker.querySelector('.goed'));if(!ok())return;wijs.style.opacity=0;af.classList.add('aan');plop(af.firstChild,.4);await wacht(2800)}
 if(ok()&&ziet&&!vast)stap4(n%4+1)}
lis.forEach((l,i)=>l.firstChild.onclick=()=>{vast=0;stap4(i+1,rust)});$('#sleepmij').addEventListener('pointerdown',()=>{vast=1;beurt++})
new IntersectionObserver(([e])=>{if(e.isIntersecting&&!ziet){ziet=1;if(!vast)stap4(nu4,rust)}else if(!e.isIntersecting){ziet=0;beurt++}},{threshold:.4}).observe(T4)}

// ---------- telefoon: elke veeg is één stap; na het verhaal scroll je weer vrij ----------
const stops=[...Array(7)].map(()=>{const d=document.createElement('i');d.className='stop';$('#verhaal').append(d);return d}),vrij=document.createElement('i')
vrij.id='vrij';document.body.append(vrij)
const voortgang=document.createElement('div');voortgang.id='voortgang';voortgang.setAttribute('aria-hidden','true');voortgang.innerHTML='<span></span>'.repeat(7)+'<b></b>';$('#podium').append(voortgang)
const stippen=[...voortgang.querySelectorAll('span')];let stipNu=-1
const zetStops=()=>{const top=$('#verhaal').offsetTop;stops.forEach((d,n)=>d.style.top=plek(n)+'px');vrij.style.height='0';vrij.style.top=top+lang()+'px';vrij.style.height=Math.max(0,document.documentElement.scrollHeight-top-lang())+'px'}
zetStops();addEventListener('resize',zetStops);addEventListener('load',zetStops);document.fonts?.ready.then(zetStops);if(window.ResizeObserver)new ResizeObserver(zetStops).observe(document.body)
// ---------- het zwarte gat is de eerste achtergrond, en hij beweegt meteen ----------
$('#k-muur button[data-v="gat"]')?.click()
// telefoon: binnen het verhaal is elke veeg precies één stap (net als het scrollwiel op een Mac); daarna scroll je gewoon vrij
if(matchMedia('(pointer:coarse)').matches){let veegX=0,veegY=null,veegT=0,stuur=null,stapDoel=0,stapTot=0,proberen=false
 const cursorTest=$('#cursor-test')
 cursorTest.onclick=()=>{proberen=cursorTest.getAttribute('aria-pressed')!=='true';cursorTest.setAttribute('aria-pressed',proberen);cursorTest.textContent=proberen?L('Stop trying','Stop met testen'):L('Try your cursor','Test je cursor');document.body.classList.toggle('cursor-test',proberen)}
 addEventListener('touchstart',e=>{veegY=null;if(proberen&&document.body.classList.contains('cursor-test')&&doelS===2&&e.target.closest('#podium')&&!e.target.closest('button,a,.kies')){stuur='cursor';return}if(e.touches.length>1||e.target.closest('#greep,#sleepmij,[contenteditable]:focus'))return;const t=e.touches[0];veegX=t.clientX;veegY=t.clientY;veegT=performance.now();stuur=null;if(veegT>stapTot)stapDoel=scene()},{passive:true})
 addEventListener('touchmove',e=>{if(stuur==='cursor'){const t=e.touches[0];px=t.clientX;py=t.clientY;laatst=performance.now();if(e.cancelable)e.preventDefault();return}if(veegY==null)return;const t=e.touches[0],dx=t.clientX-veegX,dy=t.clientY-veegY
  if(stuur==null){if(Math.hypot(dx,dy)<8)return;const op6=Math.abs(scrollY-lang())<=2
   // alleen verticaal vegen binnen het verhaal; vanaf de laatste stap verder naar beneden mag gewoon scrollen
   stuur=Math.abs(dy)>Math.abs(dx)&&(scrollY<lang()-2||op6&&dy>0);if(!stuur){veegY=null;return}}
  if(e.cancelable)e.preventDefault()},{passive:false})
 addEventListener('touchend',e=>{if(stuur==='cursor'){stuur=null;return}if(veegY==null||!stuur){veegY=null;return}const dy=e.changedTouches[0].clientY-veegY,snel=performance.now()-veegT<260;veegY=null
  if(Math.abs(dy)<(snel?16:40))return
  stapDoel=Math.max(0,Math.min(6,stapDoel+(dy<0?1:-1)));stapTot=performance.now()+650;scrollTo({top:plek(stapDoel),behavior:rust?'auto':'smooth'})})
 addEventListener('touchcancel',()=>veegY=null)}

// ---------- Dock: iconen verslepen, en ook het saaie Dock en het Dock bij 'Liever los?' doen mee ----------
const saaiDock=[...$$('#saai .dock img')].sort((a,b)=>a.dataset.i-b.dataset.i)
let sleep=null,sleepKlaar=0
dockElement.addEventListener('pointerdown',e=>{const q=e.target.closest('img');if(!q||e.button)return;sleep={q,x0:e.clientX,id:e.pointerId,actief:0}})
addEventListener('pointermove',e=>{if(!sleep||e.pointerId!==sleep.id)return
 if(!sleep.actief){if(Math.abs(e.clientX-sleep.x0)<8)return;sleep.actief=1;sleep.q.sl=1;try{dockElement.setPointerCapture(e.pointerId)}catch{}}
 const q=sleep.q,n=q.nextElementSibling,v=q.previousElementSibling,d=(e.clientX-sleep.x0)/S
 if(n&&d>(n.offsetLeft-q.offsetLeft)/2){const st=n.offsetLeft-q.offsetLeft;n.after(q);sleep.x0+=st*S;n.sx=(n.sx||0)+st;speelGeluid(variant('dock'))}
 else if(v&&d<-(q.offsetLeft-v.offsetLeft)/2){const st=q.offsetLeft-v.offsetLeft;v.before(q);sleep.x0-=st*S;v.sx=(v.sx||0)-st;speelGeluid(variant('dock'))}
 q.sx=(e.clientX-sleep.x0)/S})
const sleepStop=e=>{if(!sleep||e.pointerId!==sleep.id)return;if(sleep.actief){sleep.q.sl=0;sleepKlaar=performance.now();const z=$('#saai .dock');[...dockElement.children].forEach(q=>z.append(saaiDock[+q.dataset.i]))}sleep=null}
addEventListener('pointerup',sleepStop);addEventListener('pointercancel',sleepStop)
// het saaie Dock (links van de schuif) reageert net als het echte
$('#saai .dock').addEventListener('click',e=>{const q=e.target.closest('img');if(q)dockElement.onclick({target:dockElement.querySelector(`img[data-i="${q.dataset.i}"]`),isTrusted:e.isTrusted})})
// het Dock bij 'Liever los?': klikken laat een icoon wippen, de muzieknoot laat alles vijf seconden dansen
let uDans=0
$('#u-dock').addEventListener('click',e=>{const q=e.target.closest('img');if(!q)return;const nu=performance.now(),alle=[...$('#u-dock').children],n=alle.indexOf(q)
 if(n===5){if(nu<uDans)return;uDans=nu+dansDuur;if(e.isTrusted&&geluidAan&&!document.hidden){dansGeluid?.pause();dansGeluid=new Audio('b/geluid/dans.mp3?2');dansGeluid.play().catch(()=>{})}
  if(!rust)alle.forEach((x,k)=>x.animate([...Array(26)].map((_,f)=>({transform:`translateY(${-Math.max(0,Math.sin(f*1.15-k*.75))*22}%) rotate(${Math.sin(f*2.6+k*1.9)*7}deg)`})),{duration:dansDuur,easing:'linear'}))}
 else{if(e.isTrusted)speelGeluid(variant('dock'));if(!rust)q.animate([{transform:'none'},{transform:'translateY(-30%)'},{transform:'none'},{transform:'translateY(-12%)'},{transform:'none'}],{duration:700,easing:'ease-out'})}})
// laat zien dat een widget geluid maakt
const toonGeluidAan=()=>document.documentElement.classList.toggle('stil',!geluidAan);toonGeluidAan();geluidKnop.addEventListener('click',toonGeluidAan)
// het briefje blijft een briefje: hooguit 600 tekens
$('#briefje div').addEventListener('input',e=>{const d=e.target;if(d.textContent.length>600){d.textContent=d.textContent.slice(0,600);const r=document.createRange();r.selectNodeContents(d);r.collapse(false);const z=getSelection();z.removeAllRanges();z.addRange(r)}})
