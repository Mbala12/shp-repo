
(()=>{
/* ---------- i18n ---------- */
const EN={nav1:"About",nav2:"Services",nav3:"Events",nav4:"Gallery",nav5:"Contact",nav6:"New Covenant",
heroEy:"Heirs of Promises Sanctuary · Montréal",heroH:"Inherit the <em>promises</em> of God.",heroP:"A Christian family in the heart of Montréal — come to worship, praise, grow in the Word and make lasting friendships.",heroB1:"Visit us on Sunday",heroB2:"Watch live",scroll:"Scroll",
cdD:"days",cdH:"hours",cdM:"min",cdS:"sec",
abEy:"Our vision",abH:"Leading men and women to…",abP:"Inspired by Hebrews 6:12, we believe it is through faith and patience that we inherit the promises. Our mission rests on three commitments.",
v1:"Live the reality of God's promises for a fulfilled life in Christ.",v2:"Be expressions of Christ in our respective communities.",v3:"Contribute to the progress of community life.",pastor:"Led by Apostle Gabriel Veyi",
st1:"gatherings every week",st2:"followers on Facebook",st3:"Instagram posts",st4:"edition of COHE",
svEy:"Service times",svH:"Come as you are.",svP:"Three gatherings every week to praise, pray and grow together — in person at 5655 rue de Marseille, or online.",
live:"LIVE NOW",d0:"Sunday",s0:"Sunday Service",s0p:"Praise, worship and preaching of the Word. The whole family is welcome.",d1:"Wednesday · Zoom",s1:"Bible Teaching",s1p:"An online midweek gathering to go deeper in the Word, wherever you are.",d2:"Friday",s2:"Prayer Night",s2p:"An evening to seek God's face, intercede and be renewed.",
evEy:"Events",evH:"Moments that leave a mark.",ev1t:"Convention · Recap",ev1s:"Heirs Convention Canada — “Let us re-dig the wells of our fathers”",ev1d:"August 13–16, 2026",ev2t:"Seminar",ev2h:"Renewal Seminar",ev2p:"Days of teaching, testimonies and prayer with guests from here and abroad, to rekindle faith and restore hearts.",ev2b:"Follow upcoming dates",
gaEy:"Gallery",gaH:"Life at the Sanctuary",fAll:"All",fL:"Worship",fP:"The Word",fE:"Events",g1:"The congregation",g2:"Praise",g3:"Teaching",g4:"Worship",g6:"Preaching",g7:"Prayer",g8:"Sharing the Word",g9:"Hands lifted",g10:"Seminar",
coEy:"Get in touch",coH:"There's a place for you.",coP:"Need transportation, have a prayer request, or planning a visit? Write to us — we'd love to welcome you.",iAddr:"Address",iTel:"Phone",iMail:"Email",
formPrivacy:"Your information will be sent through FormSubmit so it can be delivered to us by email.",sendError:"We couldn't send your message. Please try again or contact us directly.",ncSendError:"We couldn't send your information. Please try again or contact us directly.",
fH:"Write to us",fP2:"We read every message with care.",t1:"Visit",t2:"Prayer",t3:"Transport",lN:"Your name",lE:"Email address",lM:"Message",send:"Send my message",
dH:"Message sent",dP:"Thanks for writing to us. We will get back to you as soon as possible.",dCopy:"Copy text",dAgain:"← New message",
ncEy:"New Covenant",ncH:"Start Your Journey",ncP:"Whether this is your first visit or you are ready to give your life to Christ, tell us a little about yourself. We will follow up with you personally.",ncFormH:"First timers / new converts form",ncFormP:"Please complete the information that applies to you.",ncName:"Full name *",ncPhone:"Phone number *",ncEmail:"Email address *",ncAddress:"Address",ncChurch:"Church you currently attend",ncInvited:"Who invited you?",ncSex:"Sex *",ncMale:"Male",ncFemale:"Female",ncMarital:"Marital status *",ncSingle:"Single",ncMarried:"Married",ncEngaged:"Engaged",ncDivorced:"Divorced",ncSeparated:"Separated",ncWidowed:"Widowed",ncMaritalOtherLabel:"Other",ncMaritalSpecify:"Please specify your marital status",ncJoin:"Are you willing to join our church? *",ncYes:"Yes",ncNotYet:"Not yet",ncCommitted:"Are you currently committed to another church? *",ncNo:"No",ncHeard:"How did you hear about us?",ncFamily:"Family",ncFriend:"Friend",ncOnline:"Online",ncOther:"Other",ncSpecify:"Please specify",ncTime:"Best time to call or visit",ncSelectTime:"Choose a time",ncMorning:"Morning",ncAfternoon:"Afternoon",ncEvening:"Evening",ncAnytime:"Anytime",ncTransport:"I need help with transportation to service",ncPrayer:"Prayer requests",ncSubmit:"Send my information",ncReady:"Thank you for reaching out",ncReadyText:"Your information has been sent to the Sanctuary. We will be in touch.",ft:"Hebrews 6:12"};
const FR={};document.querySelectorAll('[data-i18n]').forEach(e=>FR[e.dataset.i18n]=e.innerHTML);
let lang='fr';try{lang=localStorage.getItem('shp-lang')||'fr'}catch(e){}
const T=k=>(lang==='en'?EN:FR)[k]||FR[k]||'';
function setLang(l){lang=l;try{localStorage.setItem('shp-lang',l)}catch(e){}
  document.documentElement.lang=l;
  document.querySelectorAll('[data-i18n]').forEach(e=>{const v=(l==='en'?EN:FR)[e.dataset.i18n];if(v)e.innerHTML=v});
  document.querySelectorAll('.lang button').forEach(b=>b.classList.toggle('on',b.dataset.lang===l));
  showVerse(vi,true);tick();}
document.querySelectorAll('.lang button').forEach(b=>b.onclick=()=>setLang(b.dataset.lang));

/* ---------- nav ---------- */
const nav=document.getElementById('nav');
const onScroll=()=>{nav.classList.toggle('solid',scrollY>60);
  let cur='';document.querySelectorAll('section[id]').forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.4)cur=s.id});
  document.querySelectorAll('.links a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+cur));};
addEventListener('scroll',onScroll,{passive:true});onScroll();
const burger=document.getElementById('burger');
function closeNav(){nav.classList.remove('open');burger.setAttribute('aria-expanded','false')}
burger.onclick=()=>{const open=nav.classList.toggle('open');burger.setAttribute('aria-expanded',String(open))};
document.getElementById('navBackdrop').onclick=closeNav;
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeNav()});
document.querySelectorAll('.links a').forEach(a=>a.addEventListener('click',closeNav));

/* ---------- hero slideshow ---------- */
const sl=[...document.querySelectorAll('#slides img')],dots=document.getElementById('dots');let si=0,st;
sl.forEach((_,i)=>{const b=document.createElement('button');b.onclick=()=>go(i,true);dots.appendChild(b)});
function go(i,user){sl[si].classList.remove('on');dots.children[si].classList.remove('on');si=(i+sl.length)%sl.length;sl[si].classList.add('on');dots.children[si].classList.add('on');if(user){clearInterval(st);st=setInterval(()=>go(si+1),6000)}}
dots.children[0].classList.add('on');st=setInterval(()=>go(si+1),6000);
addEventListener('scroll',()=>{if(scrollY<innerHeight)document.getElementById('slides').style.transform=`translateY(${scrollY*.35}px)`},{passive:true});

/* ---------- reveal ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(e=>io.observe(e));

/* ---------- counters ---------- */
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);
  const el=e.target,to=+el.dataset.to,t0=performance.now(),dur=1800;
  const step=t=>{const p=Math.min(1,(t-t0)/dur),v=Math.round(to*(1-Math.pow(1-p,3)));el.textContent=v.toLocaleString(lang==='en'?'en-CA':'fr-CA');if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)}),{threshold:.6});
document.querySelectorAll('.num').forEach(n=>cio.observe(n));

/* ---------- verses (LSG 1910 / KJV) ---------- */
const V=[
 {fr:"En sorte que vous ne vous relâchiez point, et que vous imitiez ceux qui, par la foi et la persévérance, héritent des promesses.",frR:"Hébreux 6:12",en:"That ye be not slothful, but followers of them who through faith and patience inherit the promises.",enR:"Hebrews 6:12"},
 {fr:"Jésus-Christ est le même hier, aujourd'hui, et éternellement.",frR:"Hébreux 13:8",en:"Jesus Christ the same yesterday, and to day, and for ever.",enR:"Hebrews 13:8"},
 {fr:"Car, pour ce qui concerne toutes les promesses de Dieu, c'est en lui qu'est le oui; c'est pourquoi encore l'Amen par lui est prononcé à la gloire de Dieu.",frR:"2 Corinthiens 1:20",en:"For all the promises of God in him are yea, and in him Amen, unto the glory of God by us.",enR:"2 Corinthians 1:20"}];
const vT=document.getElementById('vText'),vR=document.getElementById('vRef'),vd=document.getElementById('vdots');let vi=0,vt;
V.forEach((_,i)=>{const b=document.createElement('button');b.setAttribute('aria-label','Verset '+(i+1));b.onclick=()=>{showVerse(i);clearInterval(vt);vt=setInterval(()=>showVerse(vi+1),8000)};vd.appendChild(b)});
function showVerse(i,instant){vi=(i+V.length)%V.length;const put=()=>{vT.textContent=V[vi][lang];vR.textContent=V[vi][lang+'R'];vT.classList.remove('out');[...vd.children].forEach((b,k)=>b.classList.toggle('on',k===vi))};
  if(instant){put();return}vT.classList.add('out');setTimeout(put,600)}
showVerse(0,true);vt=setInterval(()=>showVerse(vi+1),8000);

/* ---------- live countdown (America/Toronto) ---------- */
const SV=[{k:'s0',dow:0,sh:10,sm:30,eh:13,em:0},{k:'s1',dow:3,sh:21,sm:0,eh:22,em:0},{k:'s2',dow:5,sh:21,sm:0,eh:24,em:0}];
const fmt=new Intl.DateTimeFormat('en-US',{timeZone:'America/Toronto',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
function mtlNow(){const p={};fmt.formatToParts(new Date()).forEach(x=>p[x.type]=x.value);return new Date(Date.UTC(+p.year,p.month-1,+p.day,+p.hour,+p.minute,+p.second))}
const pad=n=>String(n).padStart(2,'0');
function tick(){
  const now=mtlNow();let best=null,live=null;
  for(let d=-1;d<=7;d++){const day=new Date(now);day.setUTCDate(now.getUTCDate()+d);day.setUTCHours(0,0,0,0);
    SV.forEach((s,idx)=>{if(day.getUTCDay()!==s.dow)return;
      const a=new Date(day);a.setUTCHours(s.sh,s.sm);const b=new Date(day);b.setUTCHours(s.eh,s.em);
      if(now>=a&&now<b)live={s,idx,a,b};
      else if(a>now&&(!best||a<best.a))best={s,idx,a}});}
  document.querySelectorAll('.svc').forEach(c=>c.classList.toggle('is-live',!!live&&+c.dataset.svc===live.idx));
  const pulse=document.getElementById('pulse');pulse.classList.toggle('live',!!live);
  const loc=lang==='en'?'en-CA':'fr-CA';
  const dayName=dt=>dt.toLocaleDateString(loc,{weekday:'long',day:'numeric',month:'long',timeZone:'UTC'});
  const time=dt=>dt.toLocaleTimeString(loc,{hour:'2-digit',minute:'2-digit',timeZone:'UTC'});
  let target;
  if(live){document.getElementById('pulseTxt').textContent=lang==='en'?'Live now':'En direct maintenant';
    document.getElementById('nextName').textContent=T(live.s.k);
    document.getElementById('nextWhen').textContent=(lang==='en'?'Ends at ':'Se termine à ')+(live.s.eh===24?'00:00':time(live.b));target=live.b;}
  else{document.getElementById('pulseTxt').textContent=lang==='en'?'Next gathering':'Prochain rendez-vous';
    document.getElementById('nextName').textContent=T(best.s.k);
    const w=dayName(best.a);document.getElementById('nextWhen').textContent=w.charAt(0).toUpperCase()+w.slice(1)+' · '+time(best.a)+(best.s.dow===3?' · Zoom':' · 5655, rue de Marseille');target=best.a;}
  let diff=Math.max(0,Math.floor((target-now)/1000));
  document.getElementById('cd-d').textContent=Math.floor(diff/86400);
  document.getElementById('cd-h').textContent=pad(Math.floor(diff%86400/3600));
  document.getElementById('cd-m').textContent=pad(Math.floor(diff%3600/60));
  document.getElementById('cd-s').textContent=pad(diff%60);
}
tick();setInterval(tick,1000);

/* ---------- 3D tilt on service cards ---------- */
if(matchMedia('(hover:hover)').matches)document.querySelectorAll('.svc').forEach(c=>{
  c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(900px) rotateY(${x*8}deg) rotateX(${-y*8}deg)`});
  c.addEventListener('mouseleave',()=>c.style.transform='')});

/* ---------- gallery filter + lightbox ---------- */
const figs=[...document.querySelectorAll('#gallery figure')];
document.querySelectorAll('#filters button').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('#filters button').forEach(x=>x.classList.toggle('on',x===b));
  figs.forEach(f=>{const show=b.dataset.f==='all'||f.dataset.cat===b.dataset.f;f.classList.toggle('hide',!show);if(show){f.classList.add('in')}})});
const lb=document.getElementById('lb'),li=document.getElementById('lbImg'),lc=document.getElementById('lbCap');let cur=0;
const vis=()=>figs.filter(f=>!f.classList.contains('hide'));
function openLb(f){const v=vis();cur=v.indexOf(f);show();lb.classList.add('open');document.body.style.overflow='hidden'}
function show(){const v=vis(),f=v[(cur+v.length)%v.length];cur=v.indexOf(f);li.src=f.querySelector('img').src;lc.textContent=f.querySelector('figcaption').textContent}
function close(){lb.classList.remove('open');document.body.style.overflow=''}
figs.forEach(f=>f.onclick=()=>openLb(f));
lb.querySelector('.x').onclick=close;lb.querySelector('.p').onclick=e=>{e.stopPropagation();cur--;show()};lb.querySelector('.n').onclick=e=>{e.stopPropagation();cur++;show()};
lb.onclick=e=>{if(e.target===lb)close()};
addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft'){cur--;show()}if(e.key==='ArrowRight'){cur++;show()}});

/* ---------- form ---------- */
const formSubmitUrl='https://formsubmit.co/ajax/jayapoulah@gmail.com';
async function sendNotification(form,payload,status){
  const button=form.querySelector('button[type="submit"]');
  button.disabled=true;form.setAttribute('aria-busy','true');status.hidden=true;
  try{
    const response=await fetch(formSubmitUrl,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(payload)});
    const result=await response.json();
    if(!response.ok||!(result.success===true||result.success==='true'))throw new Error(result.message||`FormSubmit returned HTTP ${response.status}.`);
    return true;
  }catch(error){
    console.error('Unable to deliver form notification:',error);
    status.textContent=`${T(form.id==='covenantForm'?'ncSendError':'sendError')} ${error instanceof Error?error.message:''}`;
    status.hidden=false;
    return false;
  }finally{
    button.disabled=false;form.removeAttribute('aria-busy');
  }
}
const ncForm=document.getElementById('covenantForm');
if(ncForm){
  const ncOther=document.getElementById('ncHeardOther'),ncOtherWrap=document.getElementById('ncOtherWrap');
  const ncMaritalOther=document.getElementById('ncMaritalOther'),ncMaritalOtherWrap=document.getElementById('ncMaritalOtherWrap');
  ncOther.addEventListener('change',()=>{ncOtherWrap.hidden=!ncOther.checked});
  document.querySelectorAll('input[name="ncHeard"]').forEach(r=>r.addEventListener('change',()=>{if(r!==ncOther)ncOtherWrap.hidden=true}));
  ncMaritalOther.addEventListener('change',()=>{
    ncMaritalOtherWrap.hidden=!ncMaritalOther.checked;
    document.getElementById('ncMaritalOtherText').required=ncMaritalOther.checked;
  });
  document.querySelectorAll('input[name="ncMarital"]').forEach(r=>r.addEventListener('change',()=>{
    if(r!==ncMaritalOther){
      ncMaritalOtherWrap.hidden=true;
      document.getElementById('ncMaritalOtherText').required=false;
    }
  }));
  ncForm.addEventListener('submit',async e=>{
    e.preventDefault();
    if(!ncForm.checkValidity()){ncForm.reportValidity();return}
    const d=new FormData(ncForm),lines=[];
    const fields=[
      ['fullName','Nom complet'],['phone','Téléphone'],['email','Courriel'],['address','Adresse'],['church','Église actuelle'],['invited','Invité(e) par'],
      ['ncSex','Sexe'],['ncMarital','État civil'],['maritalOther','Précision état civil'],['ncJoin','Se joindre à l’église'],['ncCommitted','Engagé dans une autre église'],
      ['ncHeard','Découverte'],['otherText','Précision'],['bestTime','Meilleur moment'],['prayer','Sujets de prière']
    ];
    if(!ncMaritalOther.checked)d.delete('maritalOther');
    if(!ncOther.checked)d.delete('otherText');
    fields.forEach(([key,label])=>{const value=d.get(key);if(value)lines.push(label+': '+value)});
    lines.push('Transport: '+(d.has('transport')?'Oui':'Non'));
    const subject='Nouvelle alliance – '+(d.get('fullName')||'');
    const payload={};d.forEach((value,key)=>{payload[key]=value});
    payload.name=d.get('fullName');payload._replyto=d.get('email');payload._subject=subject;payload._template='table';payload.transport=d.has('transport')?'Oui':'Non';payload.message=lines.join('\n');
    if(!await sendNotification(ncForm,payload,document.getElementById('ncFormStatus')))return;
    document.getElementById('covenantBody').style.display='none';
    document.getElementById('covenantDone').classList.add('show');
  });
}

const form=document.getElementById('form'),body=document.getElementById('formBody'),done=document.getElementById('done');let text='';
form.addEventListener('submit',async e=>{e.preventDefault();
  const n=nm.value.trim(),c=em.value.trim(),m=msg.value.trim();
  [nm,em,msg].forEach(i=>i.style.borderColor=i.value.trim()?'':'var(--red)');
  em.style.borderColor=!em.validity.valid?'var(--red)':em.value.trim()?'':'var(--red)';
  if(!n||!c||!m||!em.validity.valid)return;
  const t=form.querySelector('input[name=type]:checked').closest('label').innerText.trim();
  const subj=`[${t}] ${n}`;text=`${subj}\n\n${m}\n\n— ${n}\n${c}`;
  const payload={name:n,email:c,_replyto:c,_subject:subj,_template:'table',type:t,message:m};
  if(!await sendNotification(form,payload,document.getElementById('contactFormStatus')))return;
  document.getElementById('preview').textContent=text;
  body.style.display='none';done.classList.add('show')});
document.getElementById('copyBtn').onclick=async function(){try{await navigator.clipboard.writeText(text);this.textContent=lang==='en'?'Copied ✓':'Copié ✓'}catch(e){this.textContent=lang==='en'?'Select & copy above':'Sélectionnez le texte ci-dessus'}};
document.getElementById('again').onclick=e=>{e.preventDefault();form.reset();body.style.display='';done.classList.remove('show');document.getElementById('copyBtn').textContent=T('dCopy')};

document.getElementById('yr').textContent=new Date().getFullYear();
if(lang!=='fr')setLang(lang);
})();
