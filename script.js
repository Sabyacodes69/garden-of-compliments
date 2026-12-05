const M=[
["Your laugh","Your laugh is the kind of sound that makes a bad day quietly pack its bags."],
["Your kindness","You’re kind in a way that isn’t for show, and that’s exactly why people feel it so deeply."],
["Your smile","Your smile doesn’t just light up a room. It makes people forget what they were worried about."],
["Your mind","The way you think is sharp, curious and a little bit magical. I could listen to you explain anything."],
["Your strength","You carry hard things with grace, and you’re honest about it. That’s what real strength looks like."],
["Your eyes","There’s a softness in how you look at the world, and the world is better for being seen by you."],
["Your presence","Being around you feels like finally exhaling."],
["Your style","You make simple things look effortless. Everything you wear seems to have been waiting for you."],
["Your heart","You love with your whole chest. Whoever gets that is unbelievably lucky."],
["Your courage","You’ve grown so much, and you still don’t see how brave you’ve been. I do."],
["Your little things","It’s the tiny things: the way you get excited, the way you tuck your hair. Those are my favourites."],
["Just you","You don’t have to be anything more than you are today. You’re already someone’s favourite person."]
];
const C=[["#ff8a9b","#c4122f"],["#d6477a","#6e0a2b"],["#ffd1dc","#f08aa5"],["#ff9fcf","#e0268a"],["#ffd2b0","#ff8a5c"],["#fffaf2","#e6c9a8"],
["#e4cfff","#9a6bd8"],["#fff09a","#f2b61c"],["#ffb3a0","#f2573a"],["#fbe3c8","#d9a46b"],["#ff92d8","#b3188f"],["#ffc0c0","#d9455f"]];
const g=document.getElementById('garden'),note=document.getElementById('note'),cnt=document.getElementById('cnt'),bar=document.getElementById('bar'),nm=document.getElementById('nm'),title=document.getElementById('title'),fin=document.getElementById('fin');
let opened=new Set();
const name=()=>nm.value.trim();

function build(){
  g.innerHTML='';opened=new Set();update();
  M.forEach((m,i)=>{
    const [a,b]=C[i],id='g'+i,st=`stroke="${b}" stroke-opacity=".4" stroke-width=".9"`;
    let p='';
    for(let k=0;k<5;k++)p+=`<g transform="translate(50 62) rotate(${k*72})"><ellipse cx="0" cy="-7" rx="4.5" ry="10" fill="#2fae7e"/></g>`;
    for(let k=0;k<5;k++)p+=`<g transform="translate(50 62) rotate(${k*72})"><ellipse class="pet" style="--i:${k}" cx="0" cy="-17" rx="15" ry="17" fill="url(#${id})" ${st}/></g>`;
    for(let k=0;k<5;k++)p+=`<g transform="translate(50 62) rotate(${36+k*72})"><ellipse class="pet" style="--i:${k+5}" cx="0" cy="-11" rx="12" ry="13" fill="url(#${id})" ${st}/></g>`;
    for(let k=0;k<4;k++)p+=`<g transform="translate(50 62) rotate(${20+k*90})"><ellipse class="pet" style="--i:${k+10}" cx="0" cy="-6" rx="8" ry="9" fill="url(#${id})" stroke="${b}" stroke-opacity=".6" stroke-width=".9"/></g>`;
    p+=`<path class="pet" style="--i:14;transform-origin:50% 50%" d="M50 62 c4 -2 5 4 0 5 c-6 1 -7 -8 1 -9 c9 -1 10 9 2 11" fill="none" stroke="${b}" stroke-width="1.6" stroke-linecap="round"/>`;
    const h=200+(i*37%5)*14;
    const btn=document.createElement('button');
    btn.className='fl';btn.style.cssText=`--h:${h}px;--c:${b};--d:${4+(i%4)*.7}s`;btn.setAttribute('aria-label','Rose '+(i+1)+': '+m[0]);
    btn.innerHTML=`<svg viewBox="0 0 100 170"><defs><radialGradient id="${id}" cx="50%" cy="85%" r="90%"><stop offset="0" stop-color="${b}"/><stop offset="1" stop-color="${a}"/></radialGradient></defs>
      <path d="M50 168 C46 130 54 100 50 66" stroke="#2fae7e" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M48.5 118 l-6 -3 l5 6Z M51.5 98 l6 -3 l-5 6Z M48.8 142 l-6 -2 l5 5Z" fill="#1f8f65"/>
      <path d="M50 130 C30 128 22 114 20 104 C38 106 48 114 50 130Z" fill="#35c590"/>
      <path d="M50 142 C70 140 80 128 82 118 C64 118 52 126 50 142Z" fill="#2fae7e"/>
      ${p}</svg><span class="hint">✦</span>`;
    btn.style.position='relative';
    btn.addEventListener('click',()=>bloom(btn,i));
    g.appendChild(btn);
  });
}
function bloom(btn,i){
  btn.classList.add('open');
  show(i);
  const r=btn.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height*.3;
  burst(x,y,C[i]);
  if(!opened.has(i)){opened.add(i);update();if(opened.size===M.length)setTimeout(finale,1500)}
}
function show(i){
  note.innerHTML=`<b>${M[i][0]}</b><p>${M[i][1]}</p>`;
  note.classList.remove('pop');void note.offsetWidth;note.classList.add('pop');
}
function update(){
  cnt.textContent=opened.size+' of '+M.length+' roses bloomed';
  bar.style.width=(opened.size/M.length*100)+'%';
}
function burst(x,y,cols){
  for(let k=0;k<14;k++){
    const s=document.createElement('span');s.className='bit';
    const ang=Math.random()*6.28,d=60+Math.random()*90;
    s.style.cssText=`left:${x}px;top:${y}px;background:${cols[k%2?1:0]};--x:${Math.cos(ang)*d}px;--y:${Math.sin(ang)*d-30}px;--r:${Math.random()*540}deg`;
    document.body.appendChild(s);setTimeout(()=>s.remove(),1500);
  }
}
function rain(){
  const all=C.flat();
  for(let k=0;k<70;k++){
    const s=document.createElement('span');s.className='rain';
    const t=3+Math.random()*3;
    s.style.cssText=`left:${Math.random()*100}vw;background:${all[k%all.length]};--x:${(Math.random()-.5)*160}px;animation-duration:${t}s;animation-delay:${Math.random()*2}s`;
    document.body.appendChild(s);setTimeout(()=>s.remove(),(t+2)*1000);
  }
}
function finale(){
  const n=name();
  document.getElementById('fh').textContent=n?'Every rose is yours, '+n:'Every rose is yours';
  document.getElementById('fp').textContent='You opened the whole garden. If there’s one thing to take with you, it’s this: you are loved, you are admired, and you are a lot more wonderful than you let yourself believe.';
  fin.classList.add('show');rain();
}
document.getElementById('again').onclick=()=>{fin.classList.remove('show');build();note.innerHTML='<b>A fresh garden</b><p>Tap a rose to begin again.</p>'};
nm.addEventListener('input',()=>{const n=name();title.textContent=n?'A Garden for '+n:'A Garden of Compliments'});

/* fireflies */
const cv=document.getElementById('sky'),cx=cv.getContext('2d');let W,H,F=[];
function size(){W=cv.width=innerWidth;H=cv.height=innerHeight;F=Array.from({length:55},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2+.8,v:Math.random()*.4+.1,p:Math.random()*6.28}))}
addEventListener('resize',size);size();
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
function draw(t){
  cx.clearRect(0,0,W,H);
  for(const f of F){
    if(!still){f.y-=f.v;f.x+=Math.sin(t/1500+f.p)*.35;if(f.y<-10){f.y=H+10;f.x=Math.random()*W}}
    const a=.35+.35*Math.sin(t/700+f.p);
    const gr=cx.createRadialGradient(f.x,f.y,0,f.x,f.y,f.r*6);
    gr.addColorStop(0,`rgba(255,226,140,${a})`);gr.addColorStop(1,'rgba(255,226,140,0)');
    cx.fillStyle=gr;cx.beginPath();cx.arc(f.x,f.y,f.r*6,0,6.28);cx.fill();
  }
  if(!still)requestAnimationFrame(draw);
}
requestAnimationFrame(draw);
build();

/* background music */
const au=new Audio('music.mp3');au.loop=true;au.volume=0;au.preload='auto';
let on=false,off=false;const mb=document.getElementById('mus');
function fade(to){clearInterval(au._f);au._f=setInterval(()=>{const d=to-au.volume;if(Math.abs(d)<.04){au.volume=to;clearInterval(au._f);if(!to)au.pause()}else au.volume=Math.max(0,Math.min(1,au.volume+Math.sign(d)*.04))},70)}
function ui(){mb.textContent=on?'🔊':(off?'🔇':'🎵');mb.classList.toggle('wait',!on&&!off);mb.setAttribute('aria-pressed',on)}
function play(){au.play().then(()=>{on=true;fade(.65);ui()}).catch(()=>{})}
mb.addEventListener('click',()=>{if(on){off=true;on=false;fade(0)}else{off=false;play()}ui()});
['pointerdown','keydown'].forEach(ev=>addEventListener(ev,e=>{if(!on&&!off&&!(e.target.closest&&e.target.closest('#mus')))play()}));
play();
