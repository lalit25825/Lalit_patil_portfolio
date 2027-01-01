'use strict';
const $ = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const arrow = '<svg aria-hidden="true"><use href="#arrow"/></svg>';
const models = [
  {
    "title": "Vision<em>Triage</em>",
    "repo": "VisionTriage",
    "demo": "/vision",
    "kind": "Computer vision",
    "when": "2026 · Internship extension",
    "lead": "Which predictions should a human check?",
    "body": "The classifier reached 91.13% accuracy on 10,000 Fashion-MNIST images. A review rule flagged 1,074 cases and raised accuracy to 95.35% on the remaining images.",
    "detail": "I compared a ridge classifier with a neural network using pixels and image gradients. The baseline scored 81.15% on the same test set.",
    "role": "I calibrated prediction sets on 5,000 separate images and exposed the review decision through FastAPI.",
    "tech": "Python / OpenCV / FastAPI",
    "color": "#fd643d",
    "url": "https://github.com/lalit25825/VisionTriage"
  },
  {
    "title": "Intent<em>Desk</em>",
    "repo": "IntentDesk",
    "kind": "Natural language processing",
    "when": "2026",
    "lead": "Route a banking question to the right team.",
    "body": "Combining MiniLM embeddings with TF-IDF improved macro F1 from 88.45% to 93.46% across 77 banking intents.",
    "detail": "Short banking messages can use different words for the same problem. I paired semantic embeddings with features that preserve exact terms.",
    "role": "I trained a linear SVM on the combined features and evaluated it on 3,080 BANKING77 test messages.",
    "tech": "MiniLM / TF-IDF / SVM",
    "color": "#b4adff",
    "url": "https://github.com/lalit25825/IntentDesk"
  },
  {
    "title": "Orbit<em>Cover</em>",
    "repo": "OrbitCover",
    "kind": "Satellite imagery",
    "when": "2026",
    "lead": "Identify land use from satellite images.",
    "body": "A ResNet-18 feature extractor and logistic regression scored 92.81% macro F1 on 4,050 held-out EuroSAT images.",
    "detail": "EuroSAT contains 27,000 satellite images across ten land-cover classes. My Extra Trees baseline reached 77.56% macro F1.",
    "role": "I froze the ResNet-18 weights and tuned regularization on a separate validation set before testing the classifier.",
    "tech": "ResNet-18 / Logistic regression",
    "color": "#aed6bb",
    "url": "https://github.com/lalit25825/OrbitCover"
  },
  {
    "title": "Indian Sign Language <em>Detector</em>",
    "kind": "Computer vision",
    "when": "Feb 2026 · Team member",
    "pos": "0% 100%",
    "lead": "Recognizing hand gestures in real time.",
    "body": "Our team combined camera input, OpenCV and machine learning to identify Indian Sign Language gestures as the user signs.",
    "detail": "Each frame contains more than a gesture. We needed a way to separate the hand from the surrounding image and represent its position for classification.",
    "role": "I worked with my team on image processing and gesture recognition in Python. OpenCV processes camera frames before a machine learning model classifies the gesture.",
    "tech": "Python / OpenCV"
  },
  {
    "title": "Weather <em>to Value</em>",
    "kind": "Machine learning",
    "when": "Model experiment",
    "pos": "100% 100%",
    "lead": "How much can rainfall tell us about crop prices?",
    "body": "I tested a simple linear regression model in Python with rainfall as the input and crop price as the target.",
    "detail": "Prices reflect more than the weather. This was a small experiment to see which parts of a market a single variable can explain.",
    "role": "I compared observed prices with the fitted line to look for gaps between predictions and real observations. Those gaps are a starting point for testing other inputs, such as supply and demand."
  }
];
const apps = [
  {
    "title": "Agri<em>Twin</em>",
    "kind": "Multi-agent AI",
    "when": "2026 · Team lead",
    "pos": "0% 0%",
    "lead": "A digital twin of an agricultural supply chain.",
    "body": "I led a team connecting harvest, climate, pricing and logistics agents. Across 1,353 simulations, our planner improved modeled net proceeds by 0.75% over a greedy allocation.",
    "detail": "If a harvest comes early, where can the crop go? A nearby warehouse might be full, or the route to a more distant market might be disrupted. The model brings these decisions together so we can explore the trade-offs.",
    "role": "I connected the web interface to FastAPI and PostgreSQL. We used linear programming to plan shipments against 18,367 historical prices.",
    "url": "https://github.com/lalit25825/AgriTwin",
    "repo": "AgriTwin",
    "demo": "/dispatch",
    "tech": "FastAPI / PostgreSQL / Multi-agent AI"
  },
  {
    "title": "Seat<em>Rush</em>",
    "repo": "SeatRush",
    "kind": "Backend engineering",
    "when": "Developer",
    "lead": "What happens when 100 people book the last seat?",
    "body": "A 72-seat booking app lets you run a race for one test seat and see which requests succeed.",
    "detail": "A second reservation can slip through if two requests read the same seat as available. The demo isolates that race from normal bookings.",
    "role": "I built the reservation API and SQLite storage with .NET 10 and added a repeatable race so the result can be inspected locally.",
    "tech": "C# / .NET 10 / SQLite",
    "color": "#9ab7e5",
    "url": "https://github.com/lalit25825/SeatRush"
  },
  {
    "title": "Krishi<em>ment</em>",
    "kind": "Full-stack web",
    "when": "Nov 2025 · Team lead",
    "pos": "100% 0%",
    "lead": "Plan farm crews around worker availability.",
    "body": "The scheduling tool compares two assignment policies across 20,000 simulated shifts while respecting capacity and eligibility rules.",
    "detail": "Farm work often depends on a narrow window of time. Workers need to know where a job is and when it starts before reaching out.",
    "role": "I led the hiring platform team and extended the workflow with a Django crew planner to compare how workers are assigned.",
    "repo": "KRISHIMENT",
    "color": "#bbce86",
    "tech": "Django / Python",
    "url": "https://github.com/lalit25825/KRISHIMENT"
  },
  {
    "title": "Java<em>Forge</em>",
    "kind": "Compiler design",
    "when": "Nov 2024 · Developer",
    "java": true,
    "lead": "Compile expressions into JVM bytecode.",
    "body": "I implemented constant folding and checked generated code against a reference evaluator in 10,000 differential checks.",
    "detail": "A program can compile successfully and still produce the wrong result. I wanted to see how source code turns into the instructions the JVM actually executes.",
    "role": "I inspected bytecode instructions and constant pool entries in the generated .class files. I then ran the programs and compared the results with the expected output.",
    "repo": "JavaForge",
    "tech": "Java / JDK 24 / JVM",
    "url": "https://github.com/lalit25825/JavaForge"
  }
];
const projects = [...models,...apps];
const stack = [
  'Python|JavaScript|Java|C#|.NET|SQL|C++|C|React|Django|FastAPI|Flask|Node.js|Express|HTML5|CSS3',
  'Machine learning|TensorFlow|Keras|OpenCV|Scikit-learn|Generative AI|NLP|Computer vision|Multi-agent systems|Digital twins',
  'PostgreSQL|Pandas|MySQL|NumPy|MongoDB|Tableau|Power BI|Docker|Git|GitHub|Linux|VS Code|REST APIs'
];
$('#stack').innerHTML = stack.map(line => {
  const row = line.split('|').map(s=>'<span>'+s+'</span>').join('');
  return '<div class="track"><div>'+row+'</div><div aria-hidden="true">'+row+'</div></div>';
}).join('');
const label = i => '0'+(i+1)+' &nbsp; / &nbsp; '+projects[i].kind;
const demoLink = p => p.demo ? `<a class="btn hot" href="${p.demo}">${p.demo==='/vision'?'Explore results':'Try planner'} ${arrow}</a>` : '';
function projectCard(p,i) {
  const name=p.title.replace(/<[^>]+>/g,'');
  const artwork=p.color ? `<img loading="lazy" src="assets/${p.repo}.png" alt="">` : '<small>Concept preview</small>';
  return `<article class="piece ${p.tech?'':'compact'}">
    <button class="preview ${p.java?'java':''}" style="--pos:${p.pos||'center'};${p.color?'background:'+p.color:''}" aria-label="View ${name} details" data-work="${i}">${artwork}</button>
    <div class="caption"><div class="label">${p.tech||p.kind}</div>
    <h3>${p.title}</h3><p>${p.body}</p>
    <div class="actions"><button class="more" data-work="${i}" aria-label="Read about ${name}">Details ${arrow}</button>
    ${p.url?`<a class="more" href="${p.url}" target="_blank" rel="noopener" aria-label="${name} GitHub">GitHub ${arrow}</a>`:''}${demoLink(p)}</div></div>
  </article>`;
}
function mountDeck(root,items,offset){
  root.innerHTML='<div class="picker">'+items.map((p,i)=>`<button aria-controls="panel-${i+offset}"><small>0${i+1}</small><span>${p.title.replace(/<[^>]+>/g,'')}</span>${arrow}</button>`).join('')+'</div><div class="stage" aria-live="polite">'+items.map((p,i)=>projectCard(p,i+offset)).join('')+'</div>';
  const buttons=[...root.querySelectorAll('.picker button')], panels=[...root.querySelectorAll('article')];
  let current=0,start;
  function select(n){
    current=(n+items.length)%items.length;
    panels.forEach((panel,i)=>{
      panel.id='panel-'+(i+offset);
      panel.hidden=i!==current;
      buttons[i].setAttribute('aria-pressed',i===current);
    });
    const row=buttons[current].parentElement;
    row.scrollLeft=buttons[current].offsetLeft;
  }
  buttons.forEach((button,i)=>{
    button.onclick=()=>select(i);
    button.onkeydown=e=>{
      if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;
      e.preventDefault();select(i+(['ArrowRight','ArrowDown'].includes(e.key)?1:-1));buttons[current].focus();
    }
  });
  const stage=root.querySelector('.stage');
  stage.ontouchstart=e=>start=e.touches[0];
  stage.ontouchend=e=>{
    if(!start)return;
    const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
    if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.6)select(current-Math.sign(dx));
    start=null;
  };
  select(0);
}
mountDeck($('#models'),models,0);
mountDeck($('#apps'),apps,models.length);
const modal=$('#modal');
function show(content){
  $('#content').innerHTML=content;
  if(!modal.open) modal.showModal();
  modal.scrollTop=0;
  $('.close').focus({preventScroll:true});
}
function openWork(i){
  const p=projects[i];
  show(`<div class="label">${label(i)}</div><h2 id="dialogTitle">${p.title}</h2><small>${p.when}</small>
    <p>${p.body}</p><p>${p.detail}</p><h3>My contribution</h3><p>${p.role}</p>
    <div class="actions">${demoLink(p)}${p.url?'<a class="btn hot" href="'+p.url+'" rel="noopener" target="_blank">GitHub '+arrow+'</a>':''}
    <button class="btn" id="next">Next project →</button></div>`);
  $('#next').onclick=()=>openWork((i+1)%projects.length);
}
all('[data-work]').forEach(el=>el.onclick=()=>openWork(+el.dataset.work));
$('.close').onclick=()=>modal.close();
modal.addEventListener('click',e=>{
  const box=modal.getBoundingClientRect();
  if(e.target===modal && (e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)) modal.close();
});
$('#credentials').onclick=()=>{
  const awards=[['3rd','AI and Innovation Sprints · 2026'],['5th','Hack The Flame Grand Finale · 2025'],['3rd','Project Based Learning Competition · 2025'],['1st','Code Relay Competition · 2025']];
  const certs=['GenAI Data Analytics · Tata iQ','Cybersecurity · Mastercard','Software Engineering · JPMorgan Chase','SQL, Advanced · HackerRank','JavaScript, Intermediate · HackerRank'];
  show('<div class="label">Recognition</div><h2 id="dialogTitle">Awards</h2>'+
    awards.map(a=>'<div class="cred"><span>'+a[0]+'</span>'+a[1]+'</div>').join('')+
    '<h3>Certificates</h3>'+certs.map((c,i)=>'<a class="cred" href="assets/0'+(i+1)+'.jpg" target="_blank" rel="noopener">'+c+arrow+'</a>').join(''));
};
let resetCopy;
$('#copyEmail').onclick=async()=>{
  const email='lalitpatil25825@gmail.com',text=$('#copyEmail span');
  try{await navigator.clipboard.writeText(email);text.textContent='Email copied';}
  catch{window.prompt('Copy my email',email);return;}
  clearTimeout(resetCopy);resetCopy=setTimeout(()=>text.textContent='Copy email',2400);
};

const header=$('header'),toggle=$('#toggle'),nav=all('nav a'),sections=all('main>section');
function menu(open){
  toggle.setAttribute('aria-expanded',String(open));
  header.classList.toggle('open',open);
  toggle.firstChild.nodeValue=open?'Close ':'Menu ';
}
toggle.onclick=()=>menu(!header.classList.contains('open'));
document.addEventListener('click',e=>{if(!toggle.contains(e.target))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&header.classList.contains('open')){menu(false);toggle.focus()}});
function updateNav(){
  const max=document.documentElement.scrollHeight-innerHeight;
  let current=sections.filter(s=>s.getBoundingClientRect().top<innerHeight*.43).pop()||sections[0];
  if(scrollY>=max-5)current=sections.at(-1);
  for(const a of nav)if(a.hash==='#'+current.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
  header.classList.toggle('stuck',scrollY>30);
  $('#progress').style.transform='scaleX('+Math.min(1,Math.max(0,scrollY/max))+')';
}
addEventListener('scroll',updateNav,{passive:true});
addEventListener('resize',updateNav);
updateNav();
if(!reduced){
  const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
    if(e.isIntersecting){e.target.classList.remove('waiting');observer.unobserve(e.target)}
  }),{rootMargin:'0px 0px -5% 0px'});
  all('.reveal').forEach(el=>{el.classList.add('waiting');observer.observe(el)});
}
function fitTitle(){
  $('h1').style.setProperty('--fit',$('.hero-text').clientWidth/$('h1').offsetWidth);
}
document.fonts.ready.then(fitTitle);
addEventListener('resize',fitTitle);
fitTitle();

// An animated title sequence. A click, key press or scroll skips straight to the page.
const opening=$('#opening');
let openingTimer,showing=false,assembled=performance.now();
function enter(){
  if(!showing)return;
  showing=false;
  clearTimeout(openingTimer);
  opening.style.opacity=0;
  opening.style.pointerEvents='none';
  assembled=performance.now()+1050;
  setTimeout(()=>{if(!showing)opening.hidden=true},500);
}
function intro(){
  if(reduced||showing)return;
  showing=true;
  opening.hidden=false;
  opening.style.opacity=1;
  opening.style.pointerEvents='auto';
  opening.innerHTML=[...'LALIT PATIL'].map((c,i)=>`<span class="chrome" style="--x:${(5-i)*7}vw;--y:${i%2?-50:50}vh;--r:${(i%3-1)*100}deg;animation-delay:${i*34+150}ms">${c===' '?'&nbsp;':c}</span>`).join('');
  openingTimer=setTimeout(()=>{
    const target=$('h1').getBoundingClientRect();
    opening.innerHTML='<div class="chrome transition-title">PORTFOLIO</div>';
    const title=opening.firstChild;
    Object.assign(title.style,{fontSize:getComputedStyle($('h1')).fontSize,lineHeight:'1',letterSpacing:'-.061em',fontWeight:748,paddingRight:'.06em'});
    const scale=target.width/title.offsetWidth;
    title.animate([{opacity:0,transform:'scale(.7)'},{offset:.29,opacity:1,transform:'scale(.74)'},{opacity:1,transform:'translateY('+(target.top+target.height/2-innerHeight/2)+'px) scaleX('+scale+')'}],{duration:740,fill:'both',easing:'cubic-bezier(.32,.05,.16,1)'});
    openingTimer=setTimeout(enter,700);
  },1340);
}
opening.onclick=enter;
addEventListener('keydown',enter);
addEventListener('scroll',enter,{passive:true});
if(!location.hash && scrollY<5)intro();
$('.brand').addEventListener('click',()=>{if(scrollY<5)intro()});

// The point map is sampled from the portrait at build time so file:// previews also work.
const dust=$('#dust'),ctx=dust.getContext('2d'),photo=$('#portrait');
const random=Math.random;
const scatter=Array.from({length:portraitPoints.length/2},(_,i)=>({
  x:portraitPoints[i*2]/512-.5,y:portraitPoints[i*2+1]/512-.5,
  dx:(random()-.5)*1.3,dy:(random()-.5)*1.35,s:.7+random()*1.55
}));
const flecks=Array.from({length:850},()=>[random(),random(),random(),random()*6.283]);
let w,h,side,cy,mouseX=-1000,mouseY=-1000;
function resizeDust(){
  w=dust.clientWidth;h=dust.clientHeight;
  const d=Math.min(devicePixelRatio,1.75);
  dust.width=w*d;dust.height=h*d;ctx.setTransform(d,0,0,d,0,0);
  const bounds=photo.getBoundingClientRect();
  side=Math.max(bounds.width,bounds.height);
  cy=bounds.top-$('#home').getBoundingClientRect().top+bounds.height/2;
  if(reduced)draw(0);
}
photo.addEventListener('load',resizeDust);
addEventListener('resize',resizeDust);
$('#home').addEventListener('pointermove',e=>{mouseX=e.clientX;mouseY=e.clientY+scrollY});
$('#home').addEventListener('pointerleave',()=>mouseX=-1000);
function draw(t){
  if(scrollY>=h+40||showing)return;
  const spread=reduced?0:Math.min(1,Math.max(0,scrollY/h*2.65,(assembled-t)/1050));
  photo.style.opacity=Math.max(0,1-spread*2.6);
  ctx.clearRect(0,0,w,h);
  ctx.fillStyle='#f5f7ff';
  for(const [a,b,s,f] of flecks){
    const x=a*w+Math.cos(f+t*.00028)*12,y=b*h+Math.sin(t*.00035+f)*14;
    const m=Math.max(0,1-Math.hypot(x-mouseX,y-mouseY)/150);
    const size=.45+s*.95+m*.8;
    ctx.globalAlpha=(.08+s*.48)*(.8+.2*Math.sin(t*.002+f));
    ctx.fillRect(x+(x-mouseX)*m*.22,y+(y-mouseY)*m*.22,size,size);
  }
  if(spread>.001){
    ctx.globalAlpha=Math.min(.9,spread*4)*(1-spread*.73);
    for(let i=0;i<scatter.length;i+=w<700?2:1){
      const p=scatter[i],s=p.s*(h/860+.24);
      ctx.fillRect(w/2+p.x*side+p.dx*spread*w,cy+p.y*side+p.dy*spread*h,s,s);
    }
  }
  ctx.globalAlpha=1;
}
resizeDust();
if(!reduced){
  let prev=0;
  function tick(t){
    if(t-prev>=(scrollY>0||assembled>t?15:32)){draw(t);prev=t}
    requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}
