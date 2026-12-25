{
/* ---------- config ---------- */
const STORE = 'aaj-v1';

/* ---------- strings ---------- */
const STR = {
en:{brand:'AAUTT',brandSub:'Afro-Arab Union for Tourism and Travel',navCountries:'Countries',navThemes:'Tourism types',navFilms:'Films',navJourney:'My journey',
searchLabel:'Search countries and places',searchPh:'Search a country or place',
heroTitle:'Twenty-two Arab nations. One world.',heroSub:'From the Atlantic to the Gulf, tap a flag to step inside.',
heroCta:'Explore the countries',heroCta2:'Watch the films',heroHint:'Hover to pause the ring, tap a flag to open.',heroHintTouch:'Tap a flag to open.',fNamePh:'Nile to Atlantic',fFromPh:'Muscat, Oman',
cTitle:'Country guide',cSub:'The 22 members of the Arab League, from the Atlantic to the Gulf. Each opens onto its own landmarks, history, food, crafts and music.',
tTitle:'Tourism types',tSub:'Seven ways to travel across the Arab world. Pick one to see its places and the countries that offer it.',tPlaces:'Featured places',tCountries:'Countries',tClip:'Footage',tTabs:'Tourism types',heroPause:'Pause the background video',tourTypes:{cul:'Cultural tourism',rel:'Religious tourism',arc:'Archaeological tourism',des:'Desert tourism',sea:'Coastal tourism',nat:'Nature tourism',urb:'Cities and souqs'},photoBy:'Photo',zoom:'View the full-size photo',onStock:'on',tourPhotos:'Tourism photos: Wikimedia Commons, with author and licence shown beside each, and Unsplash, with the photographer named. Tourism clips: Pexels. “Read more” links go to Wikipedia.',full4k:'Open the 4K file',filmTitle:'See it in 4K',mapLink:'Open on the map',readMore:'Read more on Wikipedia',textSrc:'Text',tPhotos:'Photos',clip:'Clip',tourNav:'Jump to a tourism type',tourLoad:'Loading the places…',tourErr:'The places could not be loaded.',retry:'Try again',heroPlay:'Play the background video',tPause:'Pause this video',tPlay:'Play this video',
fTitle:'22 countries on film',fSub:'Short travel films from each country. Videos play from YouTube.',
jTitle:'My journey',jSub:'Save countries from any panel, then turn them into a route card you can copy and share.',
hold:'Hold to clear the list',fName:'Route name',fFrom:'Travelling from',fWhen:'Trip length',w1:'3 days',w2:'5 days',w3:'7 days',w4:'10 days',w5:'14 days',
send:'Build my route card',fBig:'From the Atlantic to the Indian Ocean.',fAbout:'A showcase of the Arab countries of Africa, for travellers from across the Arab world and beyond.',
fC1:'Maghreb & Nile',fC2:'Horn & islands',fC3:'Arabian Peninsula',fC4:'Levant & Mesopotamia',src:'Country information compiled from public sources including UNESCO, national statistics offices, the World Bank, UN Tourism and Wikipedia. Videos belong to their creators on YouTube.',save:'Add to my journey',saved:'In my journey',
capital:'Capital',lang:'Languages',cur:'Currency',pop:'Population',area:'Area',unesco:'UNESCO sites',arrivals:'Visitors per year',best:'Best time to visit',climate:'Climate',secFood:'Food and drink',secCraft:'Crafts and dress',secMusic:'Music, festivals and traditions',secNature:'Nature and activities',tip:'Tip',moreFilms:'More films',rCopy:'Copy as text',rCopied:'Copied to clipboard',rEmpty:'Save at least one country first.',rFrom:'From',rDays:'days',rBuilt:'Route card ready',rDay:'day',rDaysN:'days',rSee:'See',
tabs:['Overview','Tourism','History','Places','Culture','Film'],next:['See the tourism types','Read the history','Explore the places','Taste the culture','Watch the films','Next: '],
step:(a,b)=>`Section ${a} of ${b}`,empty:'Your route is empty. Open a country and tap “Add to my journey”.',cleared:'List cleared',added:'Added to your journey',removed:'Removed from your journey',
noRes:'No match. Try “Sahara”, “Cairo” or “Djerba”.',watch:'Watch on YouTube',unesco:'UNESCO World Heritage',noPhoto:'Photo to come',
credTitle:'Credits and sources',photos:'Photographs from Wikimedia Commons: ',banners:'Country banners, from Wikimedia Commons: ',sending:'Building…',eName:'Please name your route.',ready:'Ready',route:'Route',film:'Film',by:'By',open:'Open',close:'Close',orbitAria:n=>`Open ${n}`},
ar:{brand:'AAUTT',brandSub:'الاتحاد الأفريقي العربي للسياحة والأسفار',navCountries:'الدول',navThemes:'أنواع السياحة',navFilms:'الأفلام',navJourney:'رحلتي',
searchLabel:'ابحث عن دولة أو مكان',searchPh:'ابحث عن دولة أو مكان',
heroTitle:'اثنتان وعشرون دولة عربية، عالم واحد.',heroSub:'من الأطلسي إلى الخليج، المس علماً لتدخل الدولة.',
heroCta:'استكشف الدول',heroCta2:'شاهد الأفلام',heroHint:'مرّر المؤشر لإيقاف الدائرة، والمس علماً للفتح.',heroHintTouch:'المس علماً للفتح.',fNamePh:'من النيل إلى الأطلسي',fFromPh:'مسقط، عُمان',
cTitle:'دليل الدول',cSub:'الدول الاثنتان والعشرون الأعضاء في جامعة الدول العربية، من الأطلسي إلى الخليج. كل واحدة تفتح على معالمها وتاريخها ومطبخها وحرفها وموسيقاها.',
tTitle:'أنواع السياحة',tSub:'سبع طرق للسفر في العالم العربي. اختر واحدة لتتعرف على أماكنها والدول التي تقدمها.',tPlaces:'أماكن مميزة',tCountries:'الدول',tClip:'اللقطات',tTabs:'أنواع السياحة',heroPause:'إيقاف فيديو الخلفية',tourTypes:{cul:'السياحة الثقافية',rel:'السياحة الدينية',arc:'السياحة الأثرية',des:'السياحة الصحراوية',sea:'السياحة الشاطئية',nat:'السياحة الطبيعية',urb:'سياحة المدن والأسواق'},photoBy:'الصورة',zoom:'عرض الصورة بالحجم الكامل',onStock:'على',tourPhotos:'صور السياحة: ويكيميديا كومنز، مع اسم المصوّر والرخصة بجانب كل صورة، وUnsplash مع اسم المصوّر. المقاطع السياحية: Pexels. روابط «اقرأ المزيد» تقود إلى ويكيبيديا.',full4k:'افتح ملف 4K',filmTitle:'شاهدها بدقة 4K',mapLink:'افتح على الخريطة',readMore:'اقرأ المزيد في ويكيبيديا',textSrc:'النص',tPhotos:'الصور',clip:'المقطع',tourNav:'انتقل إلى نوع السياحة',tourLoad:'جارٍ تحميل المواقع…',tourErr:'تعذّر تحميل المواقع.',retry:'حاول مرة أخرى',heroPlay:'تشغيل فيديو الخلفية',tPause:'إيقاف هذا الفيديو',tPlay:'تشغيل هذا الفيديو',
fTitle:'22 دولة في أفلام',fSub:'أفلام سفر قصيرة من كل دولة. تُعرض الفيديوهات من يوتيوب.',
jTitle:'رحلتي',jSub:'احفظ الدول من أي لوحة، ثم حوّلها إلى بطاقة مسار تنسخها وتشاركها.',
hold:'اضغط مطولاً لمسح القائمة',fName:'اسم المسار',fFrom:'السفر من',fWhen:'مدة الرحلة',w1:'3 أيام',w2:'5 أيام',w3:'7 أيام',w4:'10 أيام',w5:'14 يوماً',
send:'أنشئ بطاقة مساري',fBig:'من الأطلسي إلى المحيط الهندي.',fAbout:'نافذة على الدول العربية في أفريقيا، للمسافرين من أنحاء العالم العربي وخارجه.',
fC1:'المغرب العربي والنيل',fC2:'القرن الأفريقي والجزر',fC3:'شبه الجزيرة العربية',fC4:'بلاد الشام والرافدين',src:'جُمعت معلومات الدول من مصادر عامة منها اليونسكو ومكاتب الإحصاء الوطنية والبنك الدولي ومنظمة السياحة التابعة للأمم المتحدة وويكيبيديا. الفيديوهات ملك لأصحابها على يوتيوب.',save:'أضف إلى رحلتي',saved:'في رحلتي',
capital:'العاصمة',lang:'اللغات',cur:'العملة',pop:'السكان',area:'المساحة',unesco:'مواقع اليونسكو',arrivals:'الزوار سنوياً',best:'أفضل وقت للزيارة',climate:'المناخ',secFood:'الطعام والشراب',secCraft:'الحرف واللباس',secMusic:'الموسيقى والمهرجانات والتقاليد',secNature:'الطبيعة والأنشطة',tip:'نصيحة',moreFilms:'مزيد من الأفلام',rCopy:'انسخ كنص',rCopied:'تم النسخ',rEmpty:'احفظ دولة واحدة على الأقل أولاً.',rFrom:'من',rDays:'أيام',rBuilt:'بطاقة المسار جاهزة',rDay:'يوم',rDaysN:'أيام',rSee:'شاهد',
tabs:['نظرة عامة','السياحة','التاريخ','الأماكن','الثقافة','الفيلم'],next:['اكتشف أنواع السياحة','اقرأ التاريخ','اكتشف الأماكن','تذوّق الثقافة','شاهد الأفلام','التالي: '],
step:(a,b)=>`القسم ${a} من ${b}`,empty:'مسارك فارغ. افتح دولة واضغط «أضف إلى رحلتي».',cleared:'تم مسح القائمة',added:'أُضيفت إلى رحلتك',removed:'أُزيلت من رحلتك',
noRes:'لا نتائج. جرّب «الصحراء» أو «القاهرة» أو «جربة».',watch:'شاهد على يوتيوب',unesco:'تراث عالمي لليونسكو',noPhoto:'الصورة قريباً',
credTitle:'الحقوق والمصادر',photos:'الصور من ويكيميديا كومنز: ',banners:'صور أغلفة الدول من ويكيميديا كومنز: ',sending:'جارٍ الإنشاء…',eName:'يرجى تسمية مسارك.',ready:'جاهز',route:'المسار',film:'فيلم',by:'من',open:'افتح',close:'إغلاق',orbitAria:n=>`افتح ${n}`}
};

/* ---------- helpers ---------- */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let lang='en';
const S=()=>STR[lang];
const tx=p=>Array.isArray(p)?p[lang==='ar'?1:0]:p[lang];
const byId=id=>COUNTRIES.find(c=>c.id===id);
const flagSrc=code=>FLAGS[code]||'';
const ytOk=id=>/^[A-Za-z0-9_-]{11}$/.test(id);
const store={get(){try{return JSON.parse(localStorage.getItem(STORE))||{}}catch{return{}}},set(v){try{localStorage.setItem(STORE,JSON.stringify(v))}catch{}}};
let saved=new Set((store.get().saved||[]).filter(byId));
const persist=()=>store.set({saved:[...saved],lang});
const toastEl=$('#toast');let tT;
const toast=m=>{toastEl.textContent=m;toastEl.classList.add('show');clearTimeout(tT);tT=setTimeout(()=>toastEl.classList.remove('show'),1800)};
// a phone card never needs more than 960px
const narrow=u=>innerWidth<700&&+(u.match(/\/(\d+)px-/)||[0,0])[1]>960?u.replace(/\/\d+px-/,'/960px-'):u;
const photo=(src,c,label,extra='')=>`<div class="ph" style="--c1:${c.c1};--c2:${c.c2}">${src?`<img src="${esc(narrow(src))}" alt="${esc(label)}" loading="lazy" decoding="async" referrerpolicy="no-referrer">`:''}<div class="mark"><img src="${flagSrc(c.code)}" alt=""><i>${esc(label)}</i></div>${extra}</div>`;

/* Skeleton handoff: image load / error state on every .ph */
const phOf=t=>t.parentElement?.classList.contains('ph')?t.parentElement:null;
document.addEventListener('load',e=>{const t=e.target;if(t.tagName!=='IMG')return;t.classList.add('ok');phOf(t)?.classList.add('ok')},true);
document.addEventListener('error',e=>{const t=e.target;if(t.tagName!=='IMG')return;t.classList.add('bad');const ph=phOf(t);if(ph&&!ph.classList.contains('ok'))ph.classList.add('noimg')},true);
const settle=root=>root.querySelectorAll('.ph').forEach(ph=>{const i=ph.querySelector(':scope > img');if(!i)ph.classList.add('noimg');else if(i.complete&&i.naturalWidth)ph.classList.add('ok');else if(i.complete)ph.classList.add('noimg')});

/* ---------- i18n ---------- */
function applyLang(){
  const s=S();document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
  $$('[data-i]').forEach(el=>{const v=s[el.dataset.i];if(typeof v==='string')el.textContent=v});
  $$('[data-ip]').forEach(el=>el.placeholder=s[el.dataset.ip]);
  if(matchMedia('(hover: none)').matches)$('.hero .hint').textContent=s.heroHintTouch;
  $('#langTgl').setAttribute('aria-checked',lang==='ar');$('#lEn').classList.toggle('on',lang==='en');$('#lAr').classList.toggle('on',lang==='ar');
  document.title=s.brand+' · '+s.brandSub;
  renderAll();
  if(cur)renderDrawer(false);
}

/* a figure such as "109.5 million (CAPMAS, 2026)": the number stays large, the source goes underneath */
function figure(v){const i=v.indexOf(' ('),split=i>0&&v.endsWith(')'),main=split?v.slice(0,i):v;
  return`<b${main.length>30?' class="long"':''}>${esc(main)}${split?`<small>${esc(v.slice(i+2,-1))}</small>`:''}</b>`}

/* ---------- pill guide (tabs with sliding indicator) ---------- */
function pills(box,items,sel,onSel){
  const ind=box.querySelector('.ind');
  box.querySelectorAll('button').forEach(b=>b.remove());
  items.forEach(it=>{const b=document.createElement('button');b.type='button';b.role='tab';b.dataset.v=it.v;b.textContent=it.t;b.setAttribute('aria-selected',it.v===sel);b.tabIndex=it.v===sel?0:-1;box.appendChild(b)});
  const move=()=>{const a=box.querySelector('[aria-selected=true]');if(!a)return;ind.style.width=a.offsetWidth+'px';ind.style.transform=`translateX(${a.offsetLeft}px)`;ind.style.top=a.offsetTop+'px'};
  box.onclick=e=>{const b=e.target.closest('button');if(!b)return;box.querySelectorAll('button').forEach(x=>{x.setAttribute('aria-selected',x===b);x.tabIndex=x===b?0:-1});move();onSel(b.dataset.v)};
  box.onkeydown=e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;const bs=[...box.querySelectorAll('button')];let i=bs.indexOf(document.activeElement);if(i<0)return;e.preventDefault();
    const fwd=(e.key==='ArrowRight')!==(lang==='ar');i=e.key==='Home'?0:e.key==='End'?bs.length-1:(i+(fwd?1:-1)+bs.length)%bs.length;bs[i].focus();bs[i].click()};
  requestAnimationFrame(move);box._move=move;
}
addEventListener('resize',()=>$$('.pills').forEach(p=>p._move?.()));

// true while a country page covers the home page: background motion stops then
const covered=()=>document.body.classList.contains('lock');

/* ---------- hero orbit ---------- */
const orbit=$('#orbit'),ring=$('#ring');
function renderOrbit(){
  ring.innerHTML=COUNTRIES.map((c,i)=>`<button class="fl" data-id="${c.id}" style="--a:${i*360/COUNTRIES.length-90}deg" aria-label="${esc(S().orbitAria(tx(c.name)))}"><span class="in"><img src="${flagSrc(c.code)}" alt=""><span class="tip">${esc(tx(c.name))}</span></span></button>`).join('');
  sizeOrbit();syncOrbit();
}
// Each flag counter-spins against the ring so it stays upright. A rebuilt flag must start in phase with the ring,
// otherwise it is tilted by however far the ring has turned (upside down after a language swap).
function syncOrbit(){
  const ra=ring.getAnimations()[0];if(!ra)return;
  const t=ra.currentTime;
  ring.querySelectorAll('.in').forEach(el=>el.getAnimations().forEach(a=>{a.currentTime=t}));
}
function sizeOrbit(){orbit.style.setProperty('--rad',(orbit.clientWidth*0.43)+'px')}
new ResizeObserver(sizeOrbit).observe(orbit);
ring.addEventListener('click',e=>{const b=e.target.closest('.fl');if(b)openCountry(b.dataset.id,b)});
const coreCap=$('#coreCap'),coreEl=$('#core'),coreFlag={};
const GEO={egypt:[30.8,26.8],tunisia:[9.5,34],morocco:[-6.5,32],algeria:[2.6,28],libya:[17.2,27],sudan:[30,15.5],mauritania:[-10.9,20.3],somalia:[46,5.5],djibouti:[42.6,11.8],comoros:[43.3,-11.7],saudi:[44.5,24],uae:[54.3,23.9],qatar:[51.2,25.3],bahrain:[50.55,26.05],kuwait:[47.6,29.3],oman:[57,20.6],yemen:[47.5,15.8],iraq:[43.7,33],syria:[38.5,35],lebanon:[35.85,33.85],jordan:[36.5,31],palestine:[35.2,31.9]};
const ISO={eg:'818',tn:'788',ma:'504',dz:'012',ly:'434',sd:'729',mr:'478',so:'706',dj:'262',km:'174',sa:'682',ae:'784',qa:'634',bh:'048',kw:'414',om:'512',ye:'887',iq:'368',sy:'760',lb:'422',jo:'400',ps:'275'};
const globe=(()=>{
  const lite=matchMedia('(pointer: coarse), (max-width: 860px)').matches;
  const cv=$('#globe'),ctx=cv.getContext('2d'),proj=D3G.geoOrthographic().clipAngle(90).precision(lite?1.6:.6),path=D3G.geoPath(proj,ctx),grat=D3G.geoGraticule10();
  // phones draw a coarser outline: points closer than about a degree are invisible at that size
  const thin=ring=>{const out=[ring[0]];for(let i=1;i<ring.length-1;i++){const [x,y]=ring[i],[a,b]=out[out.length-1];if(Math.abs(x-a)+Math.abs(y-b)>1.1)out.push(ring[i])}out.push(ring[ring.length-1]);return out.length<5?ring:out};
  const coarse=g=>!lite?g:g.type==='Polygon'?{type:g.type,coordinates:g.coordinates.map(thin)}:g.type==='MultiPolygon'?{type:g.type,coordinates:g.coordinates.map(p=>p.map(thin))}:g;
  const feats=WORLD.map(f=>({id:f.id,type:'Feature',geometry:coarse(f.g)}));
  const arab=new Set(COUNTRIES.map(c=>ISO[c.code]));
  const others=feats.filter(f=>!arab.has(f.id)),arabF=feats.filter(f=>arab.has(f.id));
  const col=n=>{const e=document.createElement('i');e.style.color=`var(${n})`;e.style.display='none';document.body.appendChild(e);const c=getComputedStyle(e).color;e.remove();return c};
  let C={},rot=[-20,-24,0],tgt=[-20,-24],act=null,px=0,raf=0,t0=performance.now();
  const palette=()=>{C={ocean:col('--nile-2'),sea2:col('--nile'),land:col('--on-nile-2'),arab:col('--dune-1'),act:col('--sun'),line:col('--on-nile-2')}};
  const size=()=>{const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,lite?1.5:2);px=r.width;cv.width=cv.height=Math.round(r.width*d);ctx.setTransform(d,0,0,d,0,0);proj.scale(r.width/2-1).translate([r.width/2,r.width/2]);draw()};
  const draw=(now=performance.now())=>{
    const w=(now-t0)/1000,wob=reduce||lite?0:5*Math.sin(w*.55);
    proj.rotate([rot[0]+wob,rot[1]+wob*.25,0]);
    ctx.clearRect(0,0,px,px);
    const g=ctx.createRadialGradient(px*.38,px*.3,px*.05,px/2,px/2,px*.55);g.addColorStop(0,C.sea2);g.addColorStop(1,C.ocean);
    ctx.beginPath();path({type:'Sphere'});ctx.fillStyle=g;ctx.fill();
    ctx.beginPath();path(grat);ctx.globalAlpha=.12;ctx.strokeStyle=C.line;ctx.lineWidth=.6;ctx.stroke();ctx.globalAlpha=1;
    ctx.lineWidth=.5;
    // one path per colour: three fills a frame instead of one per country
    const paintSet=(list,fill,alpha)=>{ctx.beginPath();list.forEach(f=>path(f));ctx.globalAlpha=alpha;ctx.fillStyle=fill;ctx.fill();ctx.globalAlpha=.55;ctx.strokeStyle=C.ocean;ctx.stroke()};
    paintSet(others,C.land,.34);paintSet(arabF,C.arab,.95);
    if(act)paintSet(feats.filter(f=>f.id===ISO[act.code]),C.act,1);
    ctx.globalAlpha=1;
    if(act){const p=proj(GEO[act.id]);if(p&&D3G.geoDistance(GEO[act.id],[-(rot[0]+wob),-(rot[1]+wob*.25)])<1.5){const k=reduce||lite?0:(w*1.2)%1;ctx.beginPath();ctx.arc(p[0],p[1],5+k*16,0,6.283);ctx.strokeStyle=C.act;ctx.globalAlpha=.9*(1-k);ctx.lineWidth=2;ctx.stroke();ctx.globalAlpha=1;ctx.beginPath();ctx.arc(p[0],p[1],4.5,0,6.283);ctx.fillStyle=C.act;ctx.fill();ctx.lineWidth=1.5;ctx.strokeStyle=C.ocean;ctx.stroke()}}
    ctx.beginPath();path({type:'Sphere'});const sh=ctx.createRadialGradient(px*.4,px*.35,px*.3,px/2,px/2,px*.52);sh.addColorStop(0,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(0,0,0,.38)');ctx.fillStyle=sh;ctx.fill();
  };
  // 30 frames a second, and nothing while the page is scrolling or a country page covers the globe
  let last=0,hold=0,gap=30,dirty=true;
  addEventListener('scroll',()=>{hold=performance.now()+180},{passive:true});
  const step=now=>{raf=requestAnimationFrame(step);if(now<hold||now-last<gap||covered())return;last=now;
    let d0=tgt[0]-rot[0];d0=((d0+540)%360)-180;const d1=tgt[1]-rot[1];
    // phones: draw only while turning to the next country, then rest
    if(lite&&!dirty&&Math.abs(d0)<.5&&Math.abs(d1)<.5)return;dirty=false;
    const ease=lite?.22:.09;rot[0]+=d0*ease;rot[1]+=d1*ease;const at=performance.now();draw(now);gap=Math.min(200,Math.max(30,(performance.now()-at)*3))};
  const vis=new IntersectionObserver(es=>{const on=es[0].isIntersecting;cancelAnimationFrame(raf);if(on&&!reduce)raf=requestAnimationFrame(step);else if(on)draw()});
  palette();new ResizeObserver(size).observe(cv);vis.observe(cv);matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{palette();draw()});
  return{show(c){act=c;dirty=true;const g=GEO[c.id];tgt=[-g[0],-g[1]*.7];if(reduce){rot=tgt.slice();draw()}},redraw:draw};
})();
let coreI=0,coreC=COUNTRIES[0];
function cycleCore(){const c=COUNTRIES[coreI%COUNTRIES.length];coreC=c;coreFlag.src=flagSrc(c.code);coreCap.textContent=tx(c.name);globe.show(c);coreI++}
coreEl.addEventListener('click',()=>openCountry(coreC.id,coreEl));
coreEl.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openCountry(coreC.id,coreEl)}});
cycleCore();if(!reduce)setInterval(()=>{if(!document.hidden&&!covered())cycleCore()},3600);

/* Magnetic button */
const mag=$('#magBtn'),magIn=mag.querySelector('.mag-in');
if(!reduce&&matchMedia('(pointer:fine)').matches){
  const zone=mag.parentElement;
  zone.addEventListener('pointermove',e=>{const r=mag.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,dx=e.clientX-cx,dy=e.clientY-cy,d=Math.hypot(dx,dy);
    if(d<140){mag.style.transform=`translate(${dx*.28}px,${dy*.34}px)`;magIn.style.transform=`translate(${dx*.12}px,${dy*.12}px)`}else{mag.style.transform='';magIn.style.transform=''}});
  zone.addEventListener('pointerleave',()=>{mag.style.transform='';magIn.style.transform=''});
}

/* ---------- countries grid + velocity tilt ---------- */
let region='all';
function renderGrid(){
  $('#grid').innerHTML=COUNTRIES.map(c=>`<button class="card${region!=='all'&&c.region!==region?' hide':''}" data-id="${c.id}" style="--c1:${c.c1};--c2:${c.c2}">
    ${photo(c.img,c,tx(c.name))}
    <img class="flag" src="${flagSrc(c.code)}" alt=""><span class="ar" lang="ar">${lang==='ar'?'':esc(c.name.ar)}</span>
    <span class="body"><span class="h3">${esc(tx(c.name))}</span><span class="p">${esc(tx(c.tag))}</span>
    <span class="cap"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>${esc(S().capital)}: ${esc(tx(c.facts.capital))}</span></span></button>`).join('');
  settle($('#grid'));
}
function renderRegions(){pills($('#regionPills'),REGIONS.map(r=>({v:r.id,t:r[lang]})),region,v=>{region=v;$$('#grid .card').forEach(cd=>cd.classList.toggle('hide',v!=='all'&&byId(cd.dataset.id).region!==v))})}
$('#grid').addEventListener('click',e=>{const b=e.target.closest('.card');if(b)openCountry(b.dataset.id,b)});
if(!reduce&&matchMedia('(pointer:fine)').matches){
  const st=new WeakMap();
  const tick=card=>{const s=st.get(card);s.rx+=(s.tx-s.rx)*.18;s.ry+=(s.ty-s.ry)*.18;s.tx*=.86;s.ty*=.86;
    card.style.transform=`rotateX(${s.rx.toFixed(2)}deg) rotateY(${s.ry.toFixed(2)}deg)`;
    if(Math.abs(s.rx)+Math.abs(s.ry)+Math.abs(s.tx)+Math.abs(s.ty)>.05)s.raf=requestAnimationFrame(()=>tick(card));else{card.style.transform='';s.raf=0}};
  $('#grid').addEventListener('pointermove',e=>{const card=e.target.closest('.card');if(!card)return;const now=performance.now();
    let s=st.get(card);if(!s){s={lx:e.clientX,ly:e.clientY,lt:now,rx:0,ry:0,tx:0,ty:0,raf:0};st.set(card,s)}
    const dt=Math.max(8,now-s.lt),vx=(e.clientX-s.lx)/dt,vy=(e.clientY-s.ly)/dt;s.lx=e.clientX;s.ly=e.clientY;s.lt=now;
    const cl=v=>Math.max(-12,Math.min(12,v));s.ty=cl(s.ty+vx*7);s.tx=cl(s.tx-vy*7);if(!s.raf)s.raf=requestAnimationFrame(()=>tick(card))});
}

/* ---------- media: hero montage, tourism types ---------- */
const MED='media/';
const saveData=!!(navigator.connection&&navigator.connection.saveData);
const motionOk=!reduce&&!saveData;   // otherwise the posters stay and nothing autoplays

/* hero montage: muted loop behind the headline, with a pause control (WCAG 2.2.2) */
const hv=$('#heroVid'),hp=$('#heroPlay');
let hUser=true,hView=true;
function syncHero(){if(!motionOk)return;if(hUser&&hView&&!document.hidden&&!covered())hv.play().catch(()=>{});else hv.pause();hp.setAttribute('aria-pressed',!hUser);hp.setAttribute('aria-label',hUser?S().heroPause:S().heroPlay)}
if(motionOk){
  hv.src=MED+(matchMedia('(max-width:700px)').matches?'hero-360.mp4':'hero-720.mp4');hp.hidden=false;
  hp.onclick=()=>{hUser=!hUser;syncHero()};
  new IntersectionObserver(es=>{hView=es[0].isIntersecting;syncHero()},{threshold:.15}).observe($('.hero'));
}

/* tourism types */
const tVid=$('#tVid'),tPlay=$('#tPlay');
let typeId=TYPES[0].id,clipI=0,curClip='',tUser=true,tView=false;
const typeClips=t=>Object.keys(MEDIA_CREDITS.loops).filter(k=>k.startsWith(t.id+'-'));
const placeOf=(c,en)=>c.places.find(p=>p.n[0]===en);
const extA=(u,t)=>`<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(t)}</a>`;
function syncType(){if(!motionOk)return;if(tUser&&tView&&!document.hidden&&!covered())tVid.play().catch(()=>{});else tVid.pause();tPlay.setAttribute('aria-pressed',!tUser);tPlay.setAttribute('aria-label',tUser?S().tPause:S().tPlay)}
function setClip(){
  const t=TYPES.find(x=>x.id===typeId),ks=typeClips(t),k=ks[clipI%ks.length],m=MEDIA_CREDITS.loops[k];
  $('#tCap').innerHTML=esc(S().tClip)+': '+esc(tx(m.w))+' · '+extA(m.u,m.s+' / '+m.a);
  if(k===curClip)return;curClip=k;
  tVid.poster=MED+'types/'+k+'.jpg';
  if(motionOk){tVid.src=MED+'types/'+k+'.mp4';tVid.loop=ks.length===1;tPlay.hidden=false;syncType()}
}
function paintType(){
  const t=TYPES.find(x=>x.id===typeId);
  $('#tName').textContent=tx(t.en);$('#tDesc').textContent=tx(t.d);
  $('#tPlaces').innerHTML=t.picks.map(pk=>{const c=byId(pk.c),p=c&&placeOf(c,pk.p);if(!p)return'';return`<li><button type="button" data-id="${c.id}"><img src="${flagSrc(c.code)}" alt=""><span><b>${esc(tx(p.n))}</b><small>${esc(tx(c.name))}</small></span></button></li>`}).join('');
  $('#tFlags').innerHTML=t.list.map(id=>{const c=byId(id);return`<button type="button" data-id="${id}" aria-label="${esc(S().orbitAria(tx(c.name)))}" title="${esc(tx(c.name))}"><img src="${flagSrc(c.code)}" alt=""></button>`}).join('');
  setClip();
}
function renderTypes(){
  $('#typePills').setAttribute('aria-label',S().tTabs);
  pills($('#typePills'),TYPES.map(t=>({v:t.id,t:tx(t.s)})),typeId,v=>{typeId=v;clipI=0;paintType();$('#typePills [aria-selected=true]')?.scrollIntoView({inline:'center',block:'nearest',behavior:reduce?'auto':'smooth'})});
  paintType();
}
tVid.addEventListener('ended',()=>{clipI++;setClip();syncType()});
tPlay.onclick=()=>{tUser=!tUser;syncType()};
new IntersectionObserver(es=>{tView=es[0].isIntersecting;syncType()},{threshold:.25}).observe($('#tStage'));
document.addEventListener('visibilitychange',()=>{syncHero();syncType()});
$('#tStage').addEventListener('click',e=>{const b=e.target.closest('button[data-id]');if(b)openCountry(b.dataset.id,b,b.closest('#tPlaces')?'places':'tourism')});

/* ---------- films ---------- */
let film='egypt';
function facade(c,v=c.videos[0]){return`<button class="facade" data-yt="${esc(v.id)}" aria-label="${esc(tx(v.t))}">${ytOk(v.id)?`<img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="" referrerpolicy="no-referrer">`:''}<img class="fl" src="${flagSrc(c.code)}" alt=""><span class="tt">${esc(tx(v.t))}</span><span class="play"><svg width="30" height="30" viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z"/></svg></span></button>`}
function playIn(box){box.addEventListener('click',e=>{const f=e.target.closest('.facade');if(!f)return;const id=f.dataset.yt;if(!ytOk(id))return;
  const ifr=document.createElement('iframe');ifr.src=`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;ifr.title=f.getAttribute('aria-label');ifr.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';ifr.referrerPolicy='strict-origin-when-cross-origin';ifr.allowFullscreen=true;f.replaceWith(ifr)})}
let fIdx=0;
function renderFilm(){const c=byId(film),v=c.videos[Math.min(fIdx,c.videos.length-1)],p=$('#player');p.style.setProperty('--c1',c.c1);p.style.setProperty('--c2',c.c2);p.innerHTML=facade(c,v);
  $('#pMeta').innerHTML=`<h3>${esc(tx(c.name))}</h3><p>${esc(tx(v.t))}</p>${v.by?`<p>${esc(S().by)} ${esc(v.by)}</p>`:''}<a href="https://www.youtube.com/watch?v=${esc(v.id)}" target="_blank" rel="noopener noreferrer">${esc(S().watch)}</a>${c.videos.length>1?`<div class="more" role="group" aria-label="${esc(S().moreFilms)}">${c.videos.map((x,i)=>`<button type="button" data-vi="${i}" aria-current="${i===fIdx}">${esc(tx(x.t))}</button>`).join('')}</div>`:''}`;
  $$('#strip button').forEach(b=>b.setAttribute('aria-current',b.dataset.id===film))}
function renderStrip(){$('#strip').innerHTML=COUNTRIES.map(c=>`<button data-id="${c.id}" aria-current="${c.id===film}"><span class="th" style="--c1:${c.c1};--c2:${c.c2}"><img class="y" src="https://i.ytimg.com/vi/${esc(c.videos[0].id)}/mqdefault.jpg" alt="" loading="lazy" referrerpolicy="no-referrer"><img class="f" src="${flagSrc(c.code)}" alt=""></span><b>${esc(tx(c.name))}</b><small>${esc(tx(c.videos[0].t))}</small></button>`).join('');renderFilm()}
$('#strip').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;film=b.dataset.id;fIdx=0;renderFilm();$('#player').scrollIntoView({behavior:reduce?'auto':'smooth',block:'nearest'})});
playIn($('#player'));
$('#pMeta').addEventListener('click',e=>{const b=e.target.closest('[data-vi]');if(b){fIdx=+b.dataset.vi;renderFilm()}});
const scrollStrip=d=>{const s=$('#strip');s.scrollBy({left:d*s.clientWidth*.8*(lang==='ar'?-1:1),behavior:reduce?'auto':'smooth'})};
$('#sPrev').onclick=()=>scrollStrip(-1);$('#sNext').onclick=()=>scrollStrip(1);
$('#strip').addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();scrollStrip(e.key==='ArrowRight'?1:-1)}});

/* ---------- my journey + hold to confirm ---------- */
function renderChips(){
  const box=$('#chips');
  box.innerHTML=saved.size?[...saved].map(id=>{const c=byId(id);return`<span class="chip" role="group"><button class="lk" data-open="${id}" style="all:unset;display:inline-flex;gap:8px;align-items:center;cursor:pointer"><img src="${flagSrc(c.code)}" alt="">${esc(tx(c.name))}</button><button class="x" data-rm="${id}" aria-label="${esc(S().removed)}: ${esc(tx(c.name))}" style="border:0;background:none;cursor:pointer"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></span>`}).join(''):`<p class="empty">${esc(S().empty)}</p>`;
  $('#hold').hidden=!saved.size;
}
$('#chips').addEventListener('click',e=>{const o=e.target.closest('[data-open]'),r=e.target.closest('[data-rm]');
  if(r){saved.delete(r.dataset.rm);persist();renderChips();toast(S().removed)}else if(o)openCountry(o.dataset.open,o)});
{
  const hb=$('#hold');let ht=0;
  const start=e=>{if(e.type==='keydown'&&!(e.key===' '||e.key==='Enter'))return;if(e.repeat)return;e.preventDefault();hb.classList.remove('done');hb.classList.add('holding');
    ht=setTimeout(()=>{hb.classList.remove('holding');hb.classList.add('done');saved.clear();persist();renderChips();updateSave();toast(S().cleared);navigator.vibrate?.(30)},reduce?600:1300)};
  const stop=()=>{clearTimeout(ht);hb.classList.remove('holding')};
  hb.addEventListener('pointerdown',start);hb.addEventListener('keydown',start);
  ['pointerup','pointerleave','pointercancel','keyup','blur'].forEach(ev=>hb.addEventListener(ev,stop));
  hb.addEventListener('contextmenu',e=>e.preventDefault());
}

/* ---------- route card: labels above inputs + button to progress ---------- */
{
  const f=$('#form'),btn=$('#send'),note=$('#fNote'),card=$('#routeCard');let busy=false,lastText='';
  f.addEventListener('submit',e=>{e.preventDefault();if(busy)return;const n=$('#fName'),err=$('#eName');
    if(!saved.size){note.textContent=S().rEmpty;note.className='note';return}
    n.setAttribute('aria-invalid',n.value.trim().length<2);
    if(n.value.trim().length<2){err.textContent=S().eName;n.focus();return}err.textContent='';
    busy=true;btn.classList.remove('ok');btn.classList.add('run');$('#sendT').textContent=S().sending;note.textContent='';card.hidden=true;
    setTimeout(()=>{btn.classList.remove('run');btn.classList.add('ok');$('#sendT').innerHTML=`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg>${esc(S().rBuilt)}`;
      const ids=[...saved],days=+$('#fWhen').value,base=Math.floor(days/ids.length),extra=days-base*ids.length,from=$('#fFrom').value.trim();
      const rows=ids.map((id,i)=>{const c=byId(id),d=Math.max(1,base+(i<extra?1:0));return{c,d,pl:c.places.slice(0,3).map(p=>tx(p.n)).join(', ')}});
      const unit=d=>d===1?S().rDay:S().rDaysN;
      lastText=`${n.value.trim()}${from?` · ${S().rFrom} ${from}`:''} · ${days} ${S().rDays}\n`+rows.map((r,i)=>`${i+1}. ${tx(r.c.name)} (${r.d} ${unit(r.d)}): ${r.pl}`).join('\n');
      card.innerHTML=`<h3>${esc(n.value.trim())}</h3><p class="note">${from?esc(S().rFrom)+' '+esc(from)+' · ':''}${days} ${esc(S().rDays)}</p><ol>${rows.map(r=>`<li><img src="${flagSrc(r.c.code)}" alt=""><div><b>${esc(tx(r.c.name))} <small>(${r.d} ${esc(unit(r.d))})</small></b><span>${esc(r.pl)}</span></div></li>`).join('')}</ol><button type="button" class="copy" id="rCopy">${esc(S().rCopy)}</button>`;
      card.hidden=false;busy=false;
      setTimeout(()=>{btn.classList.remove('ok');$('#sendT').textContent=S().send},3500)},reduce?200:1500)});
  card.addEventListener('click',e=>{if(!e.target.closest('#rCopy'))return;try{navigator.clipboard.writeText(lastText).then(()=>toast(S().rCopied),()=>toast(S().rCopied))}catch{toast(S().rCopied)}});
  f.addEventListener('input',e=>{if(e.target.getAttribute('aria-invalid')==='true')e.target.setAttribute('aria-invalid','false')});
}

/* ---------- search expand ---------- */
{
  const box=$('#search'),q=$('#q'),sb=$('#sbtn'),res=$('#results');let act=-1,items=[];
  const open=()=>{box.classList.add('open');q.tabIndex=0;sb.setAttribute('aria-expanded','true');sb.setAttribute('aria-label',S().close);setTimeout(()=>q.focus(),60)};
  const close=()=>{box.classList.remove('open');q.tabIndex=-1;q.value='';res.classList.remove('show');sb.setAttribute('aria-expanded','false');sb.setAttribute('aria-label',S().searchLabel)};
  sb.onclick=()=>box.classList.contains('open')?(q.value?run():close()):open();
  const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064B-\u065F]/g,'');
  const run=()=>{const v=norm(q.value.trim());act=-1;if(!v){res.classList.remove('show');return}
    items=[];COUNTRIES.forEach(c=>{const hitC=[c.name.en,c.name.ar,...c.facts.capital].some(x=>norm(x).includes(v));if(hitC)items.push({c,label:tx(c.name),sub:tx(c.facts.capital),tab:'overview'});
      c.places.forEach(p=>{if(p.n.some(x=>norm(x).includes(v))||p.d.some(x=>norm(x).includes(v)))items.push({c,label:tx(p.n),sub:tx(c.name),tab:'places'})})});
    items=items.slice(0,8);
    res.innerHTML=items.length?items.map((it,i)=>`<button role="option" data-n="${i}" id="r${i}"><img src="${flagSrc(it.c.code)}" alt=""><span>${esc(it.label)}<small>${esc(it.sub)}</small></span></button>`).join(''):`<p>${esc(S().noRes)}</p>`;res.classList.add('show')};
  q.addEventListener('input',run);
  const go=i=>{const it=items[i];if(!it)return;close();openCountry(it.c.id,sb,it.tab)};
  res.addEventListener('click',e=>{const b=e.target.closest('button');if(b)go(+b.dataset.n)});
  q.addEventListener('keydown',e=>{const bs=[...res.querySelectorAll('button')];
    if(e.key==='Escape'){close();sb.focus()}
    else if(e.key==='ArrowDown'||e.key==='ArrowUp'){if(!bs.length)return;e.preventDefault();act=(act+(e.key==='ArrowDown'?1:-1)+bs.length)%bs.length;bs.forEach((b,i)=>b.classList.toggle('act',i===act));q.setAttribute('aria-activedescendant','r'+act)}
    else if(e.key==='Enter'){e.preventDefault();go(act<0?0:act)}});
  document.addEventListener('pointerdown',e=>{if(box.classList.contains('open')&&!box.contains(e.target)&&!q.value)close()});
}

/* ---------- origin-aware menu ---------- */
{
  const btn=$('#menuBtn'),pop=$('#pop');
  const fill=()=>{pop.innerHTML=COUNTRIES.map(c=>`<button role="menuitem" data-id="${c.id}"><img src="${flagSrc(c.code)}" alt=""><span>${esc(tx(c.name))}<small>${esc(tx(c.facts.capital))}</small></span></button>`).join('')};
  const place=()=>{const r=btn.getBoundingClientRect(),w=pop.offsetWidth,vw=innerWidth;let left=Math.min(Math.max(12,r.left+r.width/2-w/2),vw-w-12);const top=r.bottom+10;
    pop.style.left=left+'px';pop.style.top=top+'px';pop.style.transformOrigin=`${r.left+r.width/2-left}px -10px`};
  const open=()=>{fill();pop.classList.add('show');place();btn.setAttribute('aria-expanded','true');pop.querySelector('button')?.focus()};
  const close=(f=true)=>{pop.classList.remove('show');btn.setAttribute('aria-expanded','false');if(f)btn.focus()};
  // phones have the country cards right there, so the menu item scrolls to them instead of opening a list
  btn.onclick=()=>{if(matchMedia('(max-width:900px)').matches)$('#countries').scrollIntoView({behavior:reduce?'auto':'smooth'});else pop.classList.contains('show')?close():open()};
  {const nav=$('.nav');let y=scrollY;addEventListener('scroll',()=>{const n=scrollY;if(n<=140)nav.classList.remove('tight');else if(Math.abs(n-y)>8)nav.classList.toggle('tight',n>y);else return;y=n},{passive:true})}
  pop.addEventListener('click',e=>{const b=e.target.closest('button');if(b){close(false);openCountry(b.dataset.id,btn)}});
  pop.addEventListener('keydown',e=>{const bs=[...pop.querySelectorAll('button')],i=bs.indexOf(document.activeElement);
    if(e.key==='Escape')close();else if(['ArrowDown','ArrowRight'].includes(e.key)){e.preventDefault();bs[(i+1)%bs.length].focus()}else if(['ArrowUp','ArrowLeft'].includes(e.key)){e.preventDefault();bs[(i-1+bs.length)%bs.length].focus()}else if(e.key==='Tab')close(false)});
  document.addEventListener('pointerdown',e=>{if(pop.classList.contains('show')&&!pop.contains(e.target)&&e.target!==btn)close(false)});
  addEventListener('resize',()=>pop.classList.contains('show')&&place());addEventListener('scroll',()=>pop.classList.contains('show')&&close(false),{passive:true});
}

/* ---------- country drawer: magic opening from origin ---------- */
const dr=$('#drawer'),TABS=['overview','tourism','history','places','culture','film'];
let cur=null,tab='overview',lastFocus=null,skTimer=0;
function openCountry(id,originEl,startTab='overview'){
  const c=byId(id);if(!c)return;
  const wasOpen=dr.classList.contains('open');
  if(!wasOpen){lastFocus=originEl||document.activeElement;const r=originEl?.getBoundingClientRect?.();
    dr.style.setProperty('--ox',r?(r.left+r.width/2)+'px':'50%');dr.style.setProperty('--oy',r?(r.top+r.height/2)+'px':'50%');}
  cur=c;tab=startTab;dr.hidden=false;loadTour(c.id).catch(()=>{});
  dr.style.setProperty('--c1',c.c1);dr.style.setProperty('--c2',c.c2);
  renderDrawer(true);
  if(!wasOpen){document.body.classList.add('lock');dr.classList.remove('open');void dr.offsetWidth;dr.classList.add('open');setTimeout(()=>$('#dClose').focus(),60);syncHero();syncType()}
  else{dr.scrollTo({top:0,behavior:'auto'});const f=$('#dFlag');f.style.transition='none';f.style.transform='scale(.2) rotate(-200deg)';f.style.opacity='0';void f.offsetWidth;f.style.transition='';f.style.transform='';f.style.opacity=''}
  if(location.hash.slice(1)!==id){try{history.pushState(null,'','#'+id)}catch{location.hash=id}}
}
function closeCountry(){if(!cur)return;dr.classList.remove('open');for(const v of dr.querySelectorAll('video'))v.pause();document.body.classList.remove('lock');cur=null;syncHero();syncType();
  setTimeout(()=>{if(!cur)dr.hidden=true},720);
  try{history.replaceState(null,'',location.pathname+location.search)}catch{}
  lastFocus?.focus?.({preventScroll:true});}
function renderDrawer(withSkeleton){
  const c=cur,s=S();
  $('#dName').textContent=tx(c.name);$('#dAr').textContent=lang==='ar'?c.name.en:c.name.ar;$('#dAr').lang=lang==='ar'?'en':'ar';$('#dTag').textContent=tx(c.tag);
  const di=$('#dImg');if(di.dataset.src!==c.img){di.classList.remove('ok');di.dataset.src=c.img;const k=bannerCredit(c);di.sizes='100vw';di.srcset=k&&k.w?srcsetOf(c.img,k.w,[1280,1920]):'';di.src=c.img;di.alt=tx(c.name)}
  const dc=$('#dCredit'),bc=bannerCredit(c);
  if(bc){dc.hidden=false;dc.href=commonsUrl(bc.f);dc.textContent=`${bc.a} · ${bc.l}`}else{dc.hidden=true;dc.removeAttribute('href');dc.textContent=''}
  const dz=$('#dZoom');dz.hidden=!(bc&&bc.w>=1920);if(bc){dz.textContent=resTag(bc.w);dz.setAttribute('aria-label',s.zoom)}
  $('#dFlag').src=flagSrc(c.code);$('#dFlag').alt='';
  $('#dClose').setAttribute('aria-label',s.close);
  pills($('#dTabs'),TABS.map((t,i)=>({v:t,t:s.tabs[i]})),tab,v=>{tab=v;paint(false);const top=$('.dhero').offsetHeight-parseFloat(getComputedStyle($('.dtabs')).top);dr.scrollTo({top,behavior:reduce||dr.scrollTop>top?'auto':'smooth'})});
  updateSave();paint(withSkeleton);
}
function paint(withSkeleton){
  const c=cur,s=S(),body=$('#dBody'),i=TABS.indexOf(tab);
  // main button stays in the same spot; only its label changes
  const mb=$('#dMain'),ml=$('#dMainL'),nextC=COUNTRIES[(COUNTRIES.indexOf(c)+1)%COUNTRIES.length];
  const label=i<TABS.length-1?s.next[i]:s.next[TABS.length-1]+tx(nextC.name);
  if(ml.textContent!==label){mb.classList.add('swap');setTimeout(()=>{ml.textContent=label;mb.classList.remove('swap')},reduce?0:160)}
  $('#dStep').textContent=s.step(i+1,TABS.length);
  clearTimeout(skTimer);
  const html=panelHTML(c,tab);
  if(withSkeleton&&!reduce){body.innerHTML=`<div class="sk" aria-hidden="true"><i class="big"></i><i></i><i></i><i></i></div>`;skTimer=setTimeout(()=>{body.innerHTML=html;settle(body)},380)}
  else{body.innerHTML=html;settle(body)}
}
/* Wikimedia serves fixed thumbnail widths; only ask for sizes the original can fill */
const isStock=u=>u.startsWith('https://images.unsplash.com/');
const atW=(u,w)=>isStock(u)?`${u}&auto=format&fit=max&q=75&w=${w}`:u.replace(/\/\d+px-/,'/'+w+'px-');
const srcsetOf=(u,max,list)=>isStock(u)||/\/\d+px-/.test(u)?list.filter(w=>w<max).map(w=>atW(u,w)+' '+w+'w').join(', '):'';
const resTag=w=>w>=3840?'4K':w>=1280?'HD':'';
const licLink=(l,u)=>u?extA(u,l):esc(l);
/* ---------- tourism tab: one data file per country, loaded when needed (data/<id>.js) ---------- */
const tourJobs={},tourData=id=>window.TOURD&&window.TOURD[id];
function loadTour(id){
  if(tourData(id))return Promise.resolve();
  return tourJobs[id]||(tourJobs[id]=new Promise((ok,no)=>{const el=document.createElement('script');el.src='data/'+encodeURIComponent(id)+'.js';
    el.onload=()=>ok();el.onerror=()=>{delete tourJobs[id];el.remove();no()};document.head.appendChild(el)}));
}
const L=a=>a?a[lang==='ar'?1:0]||a[0]:'';
// Unsplash asks for the photographer and itself to be named and linked, with these parameters
const UTM='?utm_source=aautt&utm_medium=referral';
const credit=p=>p.au?`${extA(p.au+UTM,p.a)} ${esc(S().onStock)} ${extA('https://unsplash.com/'+UTM,'Unsplash')}`:`${extA(commonsUrl(p.f),p.a||'Wikimedia Commons')} (${licLink(p.l,p.lu)})`;
function siteHTML(x,i){
  const s=S(),m=x.g[0],name=L(x.n),page=x.s&&x.s[lang==='ar'&&x.s[1]?1:0];
  const wiki=page?`https://${lang==='ar'&&x.s[1]?'ar':'en'}.wikipedia.org/wiki/${encodeURIComponent(page.replace(/ /g,'_'))}`:'';
  const shot=m?`<button class="shot" type="button" data-z="${i}:0" aria-label="${esc(s.zoom+': '+name)}"><img src="${esc(atW(m.u,m.w>960?960:500))}" srcset="${esc(srcsetOf(m.u,m.w,[500,960]))}" sizes="(max-width:700px) 100vw, 420px" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">${resTag(m.w)?`<span class="res">${resTag(m.w)}</span>`:''}</button>`:'';
  const thumbs=x.g.length>1?`<div class="thumbs">${x.g.slice(1).map((p,k)=>`<button type="button" data-z="${i}:${k+1}" aria-label="${esc(s.zoom+': '+name+' '+(k+2))}"><img src="${esc(atW(p.u,330))}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer"></button>`).join('')}</div>`:'';
  return`<article class="place tcard">${shot}${thumbs}<div class="b"><h4>${esc(name)}</h4>${x.h?`<p class="hook">${esc(L(x.h))}</p>`:''}${x.d&&L(x.d)?`<p class="det">${esc(L(x.d))}</p>`:''}`+
    `<p class="links">${x.c?extA(`https://www.openstreetmap.org/?mlat=${x.c[0]}&mlon=${x.c[1]}#map=12/${x.c[0]}/${x.c[1]}`,s.mapLink):''}${wiki?extA(wiki,s.readMore):''}</p>`+
    `<p class="pc">${x.g.length?`${esc(s.tPhotos)}: ${x.g.map(credit).join(' · ')}`:''}${x.d&&wiki&&!x.own?` · ${esc(s.textSrc)}: ${extA(wiki,'Wikipedia')} (${extA('https://creativecommons.org/licenses/by-sa/4.0/','CC BY-SA 4.0')})`:''}</p></div></article>`;
}
/* 4K travel clips. Wide screens get the full file; phones and data saver get 1080p. */
const bigScreen=()=>!saveData&&innerWidth>=1024;
function reelHTML(r){const s=S(),big=bigScreen(),title=L(r.t);
  return`<figure class="reel${r.v?' tall':''}"><div class="frame"><video controls playsinline muted loop preload="none" poster="${esc(r.poster+'?auto=compress&cs=tinysrgb&w=960')}" src="${esc(big?r.max:r.hd)}" aria-label="${esc(title)}"></video><span class="res">${r.q}</span></div>`+
    `<figcaption><b>${esc(title)}</b><span>${esc(s.clip)}: ${extA(r.page,r.a+' / Pexels')}${big||r.max===r.hd?'':` · ${extA(r.max,s.full4k)}`}</span></figcaption></figure>`;
}
/* countries without stock footage show their 4K film here instead */
const filmHTML=c=>/4K/.test(c.videos[0].t[0])?`<section class="tfilm"><h3>${esc(S().filmTitle)}</h3><div class="player dplayer" style="--c1:${c.c1};--c2:${c.c2}">${facade(c)}</div></section>`:'';
function tourHTML(c){
  const s=S(),t=tourData(c.id);
  if(!t){loadTour(c.id).then(()=>{if(cur===c&&tab==='tourism')paint(false)},()=>{if(cur===c&&tab==='tourism')$('#dBody').innerHTML=`<div class="panel tour"><p>${esc(S().tourErr)}</p><button type="button" class="vplay retry">${esc(S().retry)}</button></div>`});
    return`<div class="panel tour"><p role="status">${esc(s.tourLoad)}</p></div>`}
  const reels=t.reels||[],kinds=Object.keys(t.intro);
  return`<div class="panel tour"><nav class="tnav" aria-label="${esc(s.tourNav)}">${kinds.map(k=>`<button type="button" data-k="${k}">${esc(s.tourTypes[k])} <span>${t.sites.filter(x=>x.k===k).length}</span></button>`).join('')}</nav>`+
    (reels.length?'':filmHTML(c))+
    kinds.map(k=>{const list=t.sites.map((x,i)=>[x,i]).filter(([x])=>x.k===k),films=reels.filter(r=>r.k===k);
      return`<section class="tsec" id="t-${k}"><header class="thead"><h3>${esc(s.tourTypes[k])}</h3><p>${esc(L(t.intro[k]))}</p></header>${films.length?`<div class="reels">${films.map(reelHTML).join('')}</div>`:''}<div class="tsites" data-n="${list.length}">${list.map(([x,i])=>siteHTML(x,i)).join('')}</div></section>`}).join('')+`</div>`;
}
/* full-size viewer (up to 3840 px wide) */
const origOf=u=>u.replace(/^https:\/\/thumb\.wikimedia\.org/,'https://upload.wikimedia.org').replace(/\/thumb(\/.+)\/[^/]+$/,'$1');
const zoom=$('#zoom'),zImg=$('#zImg');
function openZoom(o){
  // wider than 3840: the 3840 thumbnail; otherwise the original file (no upscaled sizes). Data saver: a smaller thumbnail.
  zImg.src=saveData?atW(o.u,o.w>1920?1920:960):o.w>3840||isStock(o.u)?atW(o.u,Math.min(o.w,3840)):origOf(o.u);zImg.alt=o.title;
  $('#zCap').innerHTML=esc(o.title)+' · '+credit(o);
  $('#zClose').setAttribute('aria-label',S().close);zoom.showModal();
}
$('#zClose').onclick=()=>zoom.close();
zoom.addEventListener('click',e=>{if(e.target===zoom)zoom.close()});
zoom.addEventListener('close',()=>{zImg.removeAttribute('srcset');zImg.removeAttribute('src')});
$('#dBody').addEventListener('click',e=>{
  if(!cur)return;
  if(e.target.closest('.retry'))return paint(false);
  const jump=e.target.closest('.tnav button');
  if(jump){const sec=$('#t-'+jump.dataset.k);dr.scrollTo({top:dr.scrollTop+sec.getBoundingClientRect().top-$('.dtabs').getBoundingClientRect().bottom-12,behavior:reduce?'auto':'smooth'});return}
  const t=tourData(cur.id);if(!t)return;
  const z=e.target.closest('[data-z]');
  if(z){const [i,k]=z.dataset.z.split(':').map(Number),x=t.sites[i];openZoom({...x.g[k],title:L(x.n)});return}
});
$('#dZoom').onclick=()=>{const k=cur&&bannerCredit(cur);if(k)openZoom({u:cur.img,w:k.w,f:k.f,a:k.a,l:k.l,lu:k.u,title:tx(cur.name)})};
const ICON={food:'<path d="M4 11h16a8 8 0 0 1-16 0zM8 4v3M12 3v4M16 4v3"/>',craft:'<path d="M12 3l2.6 5.6L20 9.5l-4 4 1 5.5-5-2.8-5 2.8 1-5.5-4-4 5.4-.9z"/>',music:'<path d="M9 18V6l11-2v12"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',nature:'<path d="M3 20h18M5 20l5-9 3 5 2-3 4 7M16 6a2 2 0 1 0 .01 0"/>'};
function panelHTML(c,t){
  const s=S();
  if(t==='tourism')return tourHTML(c);
  if(t==='overview')return`<div class="panel"><div class="stats">${['pop','area','unesco','arrivals'].map(k=>`<div style="--c1:${c.c1}">${figure(tx(c.facts[k]))}<span>${esc(s[k])}</span></div>`).join('')}</div><div class="ov"><div><p class="intro">${esc(tx(c.intro))}</p>${c.note?`<p class="cnote">${esc(tx(c.note))}</p>`:''}</div><dl class="facts">${['capital','lang','cur','best','climate'].map(k=>`<div><dt>${esc(s[k])}</dt><dd>${esc(tx(c.facts[k]))}</dd></div>`).join('')}</dl></div></div>`;
  if(t==='history')return`<div class="panel"><ol class="tl">${c.history.map(h=>`<li><b>${esc(lang==='ar'?h[1]:h[0])}</b><p>${esc(lang==='ar'?h[3]:h[2])}</p></li>`).join('')}</ol></div>`;
  if(t==='places')return`<div class="panel places">${c.places.map(p=>`<article class="place">${photo(p.img,c,tx(p.n))}<div class="b">${p.c?`<div class="meta2"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>${esc(tx(p.c))}</div>`:''}<h3>${esc(tx(p.n))}</h3><p>${esc(tx(p.d))}</p>${p.t?`<p class="tip">${esc(s.tip)}: ${esc(tx(p.t))}</p>`:''}${p.u?`<span class="badge">${esc(s.unesco)}</span>`:''}</div></article>`).join('')}</div>`;
  if(t==='culture'){const secs=[['food','secFood'],['craft','secCraft'],['music','secMusic'],['nature','secNature']];
    return`<div class="panel">${secs.map(([k,h])=>`<section class="csec"><h3>${esc(s[h])}</h3><div class="cult">${c.culture[k].map(x=>`<article><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round">${ICON[k]}</svg><h3>${esc(lang==='ar'?x[1]:x[0])}</h3><p>${esc(lang==='ar'?x[3]:x[2])}</p></article>`).join('')}</div></section>`).join('')}</div>`}
  return`<div class="panel"><div class="vlist">${c.videos.map(v=>`<div><div class="player dplayer" style="--c1:${c.c1};--c2:${c.c2}">${facade(c,v)}</div><h4>${esc(tx(v.t))}</h4></div>`).join('')}</div></div>`;
}
playIn($('#dBody'));
// one clip at a time
$('#dBody').addEventListener('play',e=>{for(const v of $('#dBody').querySelectorAll('video'))if(v!==e.target)v.pause()},true);
// the tab bar gets a solid strip above it once it sticks under the round buttons (narrow screens)
new IntersectionObserver(es=>$('.dtabs').classList.toggle('stuck',!es[0].isIntersecting),{root:dr,rootMargin:'-65px 0px 0px 0px'}).observe($('.dhero'));
function updateSave(){if(!cur)return;const on=saved.has(cur.id),b=$('#dSave');b.setAttribute('aria-pressed',on);b.querySelector('span').textContent=on?S().saved:S().save}
$('#dSave').onclick=()=>{const id=cur.id;if(saved.has(id)){saved.delete(id);toast(S().removed)}else{saved.add(id);toast(S().added)}persist();updateSave();renderChips()};
$('#dMain').onclick=()=>{const i=TABS.indexOf(tab);if(i<TABS.length-1){$('#dTabs').querySelectorAll('button')[i+1].click()}else{const n=COUNTRIES[(COUNTRIES.indexOf(cur)+1)%COUNTRIES.length];openCountry(n.id)}};
const step=d=>{const n=COUNTRIES[(COUNTRIES.indexOf(cur)+d+COUNTRIES.length)%COUNTRIES.length];openCountry(n.id,null,tab)};
$('#dPrev').onclick=()=>step(-1);$('#dNext').onclick=()=>step(1);$('#dClose').onclick=closeCountry;
dr.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();closeCountry();return}
  if(e.key==='Tab'){const f=[...dr.querySelectorAll('button,a[href],iframe,[tabindex="0"]')].filter(x=>x.offsetParent!==null||x.closest('.dtop,.dfoot'));if(!f.length)return;const a=f[0],z=f[f.length-1];
    if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
function fromHash(){const id=location.hash.slice(1);if(byId(id)){if(!cur||cur.id!==id)openCountry(id,null)}else if(cur)closeCountry()}
addEventListener('hashchange',fromHash);addEventListener('popstate',fromHash);

/* ---------- banner credits (HC lives in data_heroes.js) ---------- */
const commonsUrl=f=>'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(f.replace(/ /g,'_'));
// only credit a banner while it is the picture actually shown (a country without HC falls back to a place photo)
const bannerCredit=c=>(typeof HC!=='undefined'&&HC[c.id]&&c.img===H[c.id])?HC[c.id]:null;

/* ---------- footer ---------- */
function renderFooter(){
  const li=c=>`<li><button class="lk" data-id="${c.id}">${esc(tx(c.name))}</button></li>`;
  [['fl1',['maghreb','nile']],['fl2',['horn']],['fl3',['gulf']],['fl4',['levant']]].forEach(([id,rs])=>{$('#'+id).innerHTML=COUNTRIES.filter(c=>rs.includes(c.region)).map(li).join('')});
  const seen=new Map();COUNTRIES.forEach(c=>c.places.forEach(p=>{if(p.f&&!seen.has(p.f))seen.set(p.f,tx(p.n))}));
  $('#credits').innerHTML=seen.size?esc(S().photos)+[...seen].map(([f,n])=>`<a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g,'_'))}" target="_blank" rel="noopener noreferrer">${esc(n)}</a>`).join(', ')+'.':'';
  // hero banners: CC BY / CC BY-SA need author + licence (linked) + a link to the source file
  $('#credits2').innerHTML=esc(S().banners)+COUNTRIES.filter(c=>bannerCredit(c)).map(c=>{const k=bannerCredit(c);
    return `<a href="${esc(commonsUrl(k.f))}" target="_blank" rel="noopener noreferrer">${esc(tx(c.name))}</a> (${esc(k.a)}, ${k.u?`<a href="${esc(k.u)}" target="_blank" rel="noopener noreferrer">${esc(k.l)}</a>`:esc(k.l)})`}).join('; ')+'.';
  // footage: hero montage and tourism-type loops (creator and source linked; licence where it needs naming)
  const cr=m=>`${esc(tx(m.w))} (${m.u?extA(m.u,m.a):esc(m.a)}, ${esc(m.s)}${m.l?', '+(m.lu?extA(m.lu,m.l):esc(m.l)):''})`,s=S();
  $('#credits3').innerHTML=esc(s.footage)+esc(s.footHero)+': '+MEDIA_CREDITS.hero.map(cr).join('; ')+'. '+esc(s.footTypes)+': '+Object.values(MEDIA_CREDITS.loops).map(cr).join('; ')+'. '+esc(s.tourPhotos);
}
$('footer').addEventListener('click',e=>{const b=e.target.closest('button[data-id]');if(b)openCountry(b.dataset.id,b)});

/* ---------- language toggle (toggle squash) ---------- */
$('#langTgl').onclick=()=>{lang=lang==='en'?'ar':'en';persist();applyLang()};

function renderAll(){renderOrbit();renderRegions();renderGrid();renderTypes();renderStrip();renderChips();renderFooter();syncHero();syncType();coreCap.textContent=tx(coreC.name)}


/* ---------- photo resolver: lead image of each landmark's Wikipedia article (Commons files only) ---------- */
const IMGK='aaj-img-v2';
const okFile=(f,u)=>f&&u&&u.includes('/wikipedia/commons/')&&!/(^|[_ ])(map|logo|montage|flag|coat|locator|location|roman_empire)|\.svg$/i.test(f);
function repaintPlaces(){if(cur&&tab==='places'){const y=dr.scrollTop;$('#dBody').innerHTML=panelHTML(cur,tab);settle($('#dBody'));dr.scrollTop=y}}
async function wpQuery(params){
  const u='https://en.wikipedia.org/w/api.php?action=query&format=json&formatversion=2&origin=*&redirects=1&prop=pageimages&piprop=thumbnail%7Cname&pithumbsize=900&'+params;
  const r=await fetch(u,{referrerPolicy:'no-referrer'});if(!r.ok)throw 0;return r.json()}
async function resolveImages(){
  let cache={};try{cache=JSON.parse(localStorage.getItem(IMGK))||{}}catch{}
  const all=[];COUNTRIES.forEach(c=>c.places.forEach(p=>all.push(p)));
  const apply=(p,hit)=>{p.img=hit.u;p.f=hit.f};
  // 1) from cache
  all.forEach(p=>{const h=cache[p.n[0]];if(h)apply(p,h)});
  const need=all.filter(p=>!p.img);
  // 2) batch by article titles
  const titles=[...new Set(need.flatMap(p=>p.wp))];
  const map={};
  for(let i=0;i<titles.length;i+=40){
    try{const j=await wpQuery('titles='+titles.slice(i,i+40).map(encodeURIComponent).join('%7C'));const q=j.query||{};
      const hop={};(q.normalized||[]).forEach(n=>hop[n.from]=n.to);(q.redirects||[]).forEach(n=>hop[n.from]=n.to);
      const pg={};(q.pages||[]).forEach(x=>{if(x.thumbnail&&okFile(x.pageimage,x.thumbnail.source))pg[x.title]={u:x.thumbnail.source.split('?')[0],f:x.pageimage}});
      titles.slice(i,i+40).forEach(t=>{let k=t,n=0;while(hop[k]&&n++<4)k=hop[k];if(pg[k])map[t]=pg[k]})}catch{}
  }
  need.forEach(p=>{for(const t of p.wp){if(map[t]){apply(p,map[t]);break}}});
  repaintPlaces();
  // 3) search fallback for the rest
  for(const c of COUNTRIES)for(const p of c.places.filter(p=>!p.img)){
    try{const j=await wpQuery('generator=search&gsrnamespace=0&gsrlimit=4&gsrsearch='+encodeURIComponent(p.n[0]+' '+c.name.en));
      const hits=(j.query?.pages||[]).sort((x,y)=>x.index-y.index).find(x=>x.thumbnail&&okFile(x.pageimage,x.thumbnail.source));
      if(hits)apply(p,{u:hits.thumbnail.source.split('?')[0],f:hits.pageimage})}catch{}
  }
  all.forEach(p=>{if(p.img)cache[p.n[0]]={u:p.img,f:p.f}});
  try{localStorage.setItem(IMGK,JSON.stringify(cache))}catch{}
  COUNTRIES.forEach(c=>{if(!c.img){const p=c.places.find(p=>p.img);if(p)c.img=p.img}});
  repaintPlaces();renderFooter();renderGrid();
}

/* ---------- boot ---------- */
lang=store.get().lang==='ar'?'ar':'en';
applyLang();
fromHash();
resolveImages();
}
