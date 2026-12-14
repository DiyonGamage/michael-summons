(()=>{
const P=window.PARTY, host=P.host||"Michael", B=document.body, key=B.dataset.who, root=key?"../":"";
const F="https://commons.wikimedia.org/wiki/Special:FilePath/";
const A={
 michael:{angel:"Michael",title:"Commander of the Host",col:"#ffb347",file:"GuidoReni_MichaelDefeatsSatan.jpg",cap:"Guido Reni, The Archangel Michael Defeating Satan, c. 1636"},
 arya:{name:"Arya",art:"gabriel",angel:"Gabriel",title:"the Herald",col:"#8fc6ff",pts:7,
  file:"Luca Signorelli - The Archangel Gabriel - Walters 37520.jpg",cap:"Luca Signorelli, The Archangel Gabriel",
  grace:"The voice that carries. When you speak, the room turns to listen.",charge:"Announce your arrival loudly. A herald does not slip in quietly.",omen:"A trumpet sounds and your phone lights up. That was not a coincidence."},
 nethula:{name:"Nethula",art:"raphael",angel:"Raphael",title:"the Healer",col:"#72e8b0",pts:8,
  file:"Andrea del Verocchio - Tobias and the Angel.jpg",cap:"Andrea del Verrocchio and workshop, Tobias and the Angel",
  grace:"The calm in the storm. People feel lighter after sitting beside you.",charge:"Guard the group's spirits. Nobody sits alone tonight.",omen:"A green light on your road means the night is already blessed."},
 bhanu:{name:"Bhanu",art:"uriel",angel:"Uriel",title:"the Flame of God",col:"#ff8a2a",pts:9,
  file:"Joseph Mallord William Turner (1775-1851) - The Angel Standing in the Sun - N00550 - National Gallery.jpg",cap:"J. M. W. Turner, The Angel Standing in the Sun, 1846",
  grace:"The fire that does not go out. Your energy lights the whole host.",charge:"Keep the night burning. If the party dims, you know what to do.",omen:"A candle that flickers twice is calling your name."},
 mihiranga:{name:"Mihiranga",art:"raziel",angel:"Raziel",title:"Keeper of Secrets",col:"#c49bff",pts:11,
  file:"William-Adolphe Bouguereau (1825-1905) - Song of the Angels (1881).jpg",cap:"William-Adolphe Bouguereau, Song of the Angels, 1881",
  grace:"The one who knows. You notice what everyone else walks past.",charge:"Witness everything. The stories of this night are yours to keep.",omen:"A book falls open. The page says: do not be late."},
 kavitha:{name:"Kavitha",art:"jophiel",angel:"Jophiel",title:"the Light of Beauty",col:"#ffcf7a",pts:10,
  grace:"The bright one. Any room looks better once you have walked in.",charge:"Bring the light. No dull face survives near you tonight.",omen:"A sudden ray of sun means your seat is already waiting."},
 binu:{name:"Binu",art:"sariel",angel:"Sariel",title:"Watcher of the Moon",col:"#cfe0ff",pts:13,
  file:"WLA_amart_Angel_1887_Abbott_Handerson_Thayer.jpg",cap:"Abbott Handerson Thayer, Angel, 1887",
  grace:"The quiet watcher. Loyal, steady, and there when it matters.",charge:"Watch over the host until the last one is safely home.",omen:"When the moon follows your ride, you are on the right path."},
};
const me=A[key]||A.michael, art=me.art||"michael";
document.documentElement.style.setProperty("--a",me.col);

/* each angel gets its own seal */
function seal(n,prog){
 const step=Math.floor((n-1)/2); let star="";
 for(let i=0;i<=n;i++){const a=i*step*2*Math.PI/n;star+=(i?"L":"M")+(100+62*Math.sin(a)).toFixed(1)+" "+(100-62*Math.cos(a)).toFixed(1)}
 let ticks="";for(let i=0;i<48;i++)ticks+=`<path d="M100 14v${i%4?5:10}" transform="rotate(${i*7.5} 100 100)"/>`;
 return `<svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><circle cx="100" cy="100" r="86"/><circle cx="100" cy="100" r="72"/><g class="spin">${ticks}<path d="${star}"/></g><circle cx="100" cy="100" r="28" fill="#0b1130"/><path d="M100 78v44M84 92h32M90 112q10 12 20 0" stroke-width="2.5"/>${prog?'<circle class="prog" cx="100" cy="100" r="95"/>':''}</svg>`;
}

const when=P.date?new Date(P.date):null, ok=when&&!isNaN(when);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const wa=t=>`https://wa.me/${(P.whatsapp||"").replace(/\D/g,"")}?text=${encodeURIComponent(t)}`;
const painting=!me.file?"":`<section class="old"><h2>As the old masters saw ${me.angel}</h2><figure><img loading="lazy" alt="${me.cap}" src="${F+encodeURIComponent(me.file)}?width=900"><figcaption>${me.cap}<br>via Wikimedia Commons</figcaption></figure></section>`;
const card=(front,back,cls="")=>`<button class="card ${cls}" aria-pressed="false"><span class="face front">${seal(me.pts||12)}<h3>${front}</h3></span><span class="face back" aria-hidden="true"><h3>${front}</h3><p>${back}</p></span></button>`;
const later="තව ටිකකින් කියන්නම්";
const map=/^https:\/\//.test(P.mapLink||"")?`<p style="margin-top:28px"><a class="btn" lang="si" href="${esc(P.mapLink)}" target="_blank" rel="noopener">සිතියම</a></p>`:'';
const gathering=`<section class="si" lang="si"><h2>රහස් කාඩ් හතර හරවන්න</h2><div class="cards">
 ${card("කවදද?",ok?when.toLocaleString("si-LK",{weekday:"long",month:"long",day:"numeric",hour:"numeric",minute:"2-digit",timeZone:"Asia/Colombo"}):esc(P.day||later))}
 ${card("කොහෙද?",P.place?esc(P.place):later)}
 ${card("අඳින්නේ මොනවද?",esc(P.dress||"කැමති එකක්"))}
 ${card("අන්තිම රහස","උඹ ගොබ්බයෙක්","last")}
 </div>${map}${ok?'<div class="count" role="timer" lang="en"></div>':''}</section>`;

const main=document.querySelector("main");
if(key){
 main.innerHTML=`<div class="hero"><img class="angel" src="${root}art/${art}.webp" alt="The archangel ${me.angel}"><h1 class="foil ${me.name.length>7?'long':''}">${me.name}</h1><p>You walk with ${me.angel}, ${me.title}</p></div>
 <section><div class="letter"><p>And it came to pass that the heavens were opened, and a summons went out across the city.</p><p>${me.name}, you are called. ${esc(host)} the Archangel marks another year upon the earth, and will not celebrate it without you.</p><p>Fear not. There will be food.</p><p class="sign">${esc(host)}</p></div></section>
 <section><h2>Turn your three cards</h2><div class="cards">${card("Your grace",me.grace)}${card("Your charge",me.charge)}${card("Your omen",me.omen)}</div></section>
 ${gathering}${painting}
 <section><h2>The laws of heaven</h2><a class="btn main" href="${root}rules/index.html">📜 Heaven Rules</a></section>
 <section><h2>Answer the call, ${me.name}</h2><a class="btn main" target="_blank" rel="noopener" href="${wa(`${me.name} here. ${me.angel} has answered. I will be there! 🪽`)}">I will be there</a><button class="btn" id="refuse">I cannot descend</button></section>
 <footer>This summons was sealed for ${me.name} alone.</footer>`;
}else{
 main.innerHTML=`<div class="hero"><img class="angel" src="${root}art/michael.webp" alt="The Archangel Michael with a flaming sword"><h1 class="foil">${esc(host)}</h1><p>Commander of the Host is calling his angels</p></div>
 <section><div class="letter"><p>Each of the chosen holds a seal of their own. Open the link that was sent to you, and your name will be spoken.</p></div></section>
 <section><h2>The laws of heaven</h2><a class="btn main" href="${root}rules/index.html">📜 Heaven Rules</a></section>${painting}`;
}
main.querySelectorAll(".old img").forEach(i=>i.onerror=()=>i.closest("section").remove());
main.querySelectorAll(".card").forEach(c=>c.onclick=()=>{const on=c.getAttribute("aria-pressed")!=="true";c.setAttribute("aria-pressed",on);c.querySelector(".front").setAttribute("aria-hidden",on);c.querySelector(".back").setAttribute("aria-hidden",!on);if(on)chime()});

const cd=main.querySelector(".count");
if(cd){const tick=()=>{let s=Math.max(0,(when-Date.now())/1000|0);cd.innerHTML=[["days",s/86400],["hours",s/3600%24],["minutes",s/60%60],["seconds",s%60]].map(([l,v])=>`<span><b>${v|0}</b>${l}</span>`).join("")};tick();setInterval(tick,1000)}

/* sound: synthesised choir and thunder, so no audio files */
let ac,master,muted=false;
function sound(){
 try{ac=new(window.AudioContext||window.webkitAudioContext)();}catch(e){return}
 master=ac.createGain();master.gain.value=1;master.connect(ac.destination);
 const t=ac.currentTime, lp=ac.createBiquadFilter();lp.frequency.value=1100;
 const pad=ac.createGain();pad.gain.setValueAtTime(0,t);pad.gain.linearRampToValueAtTime(.09,t+4);lp.connect(pad);pad.connect(master);
 [146.8,220,293.7,370,440].forEach((f,i)=>[-6,6].forEach(d=>{const o=ac.createOscillator(),g=ac.createGain();o.type=i<2?"sine":"triangle";o.frequency.value=f;o.detune.value=d;g.gain.value=.22-i*.025;o.connect(g);g.connect(lp);o.start()}));
 const n=ac.createBuffer(1,ac.sampleRate*2.5,ac.sampleRate),a=n.getChannelData(0);let l=0;for(let i=0;i<a.length;i++){l=(l+.02*(Math.random()*2-1))/1.02;a[i]=l*3.5*Math.pow(1-i/a.length,2)}
 const s=ac.createBufferSource(),g=ac.createGain();s.buffer=n;g.gain.value=.7;s.connect(g);g.connect(master);s.start();
 const m=document.getElementById("mute");m.style.display="block";m.onclick=()=>{muted=!muted;master.gain.value=muted?0:1;m.textContent=muted?"Sound on":"Sound off"};
}
function chime(){if(!ac||muted)return;[880,1318.5,1760].forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.09;o.frequency.value=f;g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.001,t+1.6);o.connect(g);g.connect(master);o.start(t);o.stop(t+1.7)})}
document.addEventListener("visibilitychange",()=>ac&&(document.hidden?ac.suspend():ac.resume()));

const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
/* drifting embers */
const sp=document.getElementById("sparks"),sx=sp.getContext("2d");let W,H,dots=[];
const size=()=>{W=sp.width=storm.width=innerWidth;H=sp.height=storm.height=innerHeight};
const storm=document.getElementById("storm"),lx=storm.getContext("2d");addEventListener("resize",size);size();
for(let i=0;i<70;i++)dots.push({x:Math.random(),y:Math.random(),r:Math.random()*1.8+.4,v:Math.random()*.0006+.0002,p:Math.random()*7});
(function f(t){sx.clearRect(0,0,W,H);for(const d of dots){if(!calm)d.y-=d.v;if(d.y<0)d.y=1;sx.fillStyle=`rgba(255,224,150,${.25+.3*Math.sin(t/900+d.p)})`;sx.beginPath();sx.arc(d.x*W+Math.sin(t/2000+d.p)*14,d.y*H,d.r,0,7);sx.fill()}requestAnimationFrame(f)})(0);
function lightning(){
 lx.clearRect(0,0,W,H);lx.fillStyle="rgba(190,220,255,.35)";lx.fillRect(0,0,W,H);lx.strokeStyle="#eaf6ff";lx.shadowColor="#6fb8ff";lx.shadowBlur=22;
 for(let k=0;k<3;k++){let x=W*(.2+.3*k),y=0;lx.lineWidth=3-k*.6;lx.beginPath();lx.moveTo(x,y);while(y<H*.75){x+=(Math.random()-.5)*90;y+=Math.random()*60+18;lx.lineTo(x,y)}lx.stroke()}
 setTimeout(()=>lx.clearRect(0,0,W,H),110);
}

/* banishment: refusing casts you out, with credits */
const no=document.getElementById("refuse");
if(no)no.onclick=()=>{
 const n=me.name, roll=[["A heavenly production",`The Fall of ${n}`],["Starring",`${n} as The Disappointment`],["Also starring",`${esc(host)} as The One Who Will Remember This`],["Excuse written by","Nobody who was believed"],["\"Busy that day\" consultant",`${n}, again`],["Your slice of cake eaten by","Everyone. Twice."],["Wings repossessed by","The Department of Wings"],["Halo","Sold to pay for the food you did not eat"],["New address","Lucifer's spare room. No Wi-Fi."],["Stunt double for showing up","Not available either"],["Special thanks","To the friends who actually come"],["","No friendships were harmed.<br>One is under review."]];
 const f=document.createElement("div");f.id="fall";f.setAttribute("role","dialog");f.setAttribute("aria-modal","true");f.setAttribute("aria-label",n+" is banished from heaven");
 f.innerHTML=`<img src="${root}art/fallen.webp" alt="A fallen angel with black wings and red eyes"><div class="screen"><div class="roll"><h2>BANISHED</h2><p>${n}, you said no.<br>Heaven has cast you out, like Lucifer before you.</p>${roll.map(([a,b])=>`<div><span>${a}</span><strong>${b}</strong></div>`).join("")}<h2>THE END</h2><p>(unless you repent)</p></div></div>
 <nav><a class="btn main" target="_blank" rel="noopener" href="${wa(`${n} here. I repent! I will be there 🙏`)}">I repent, I will be there</a><a class="btn" target="_blank" rel="noopener" href="${wa(`${n} here. I choose to stay fallen. Sorry, I can't make it. Happy birthday!`)}">Stay fallen and tell ${esc(host)}</a><button class="btn" id="back">Go back</button></nav>`;
 B.appendChild(f);B.classList.add("locked");main.inert=true;if(!calm){lightning();setTimeout(lightning,300)}doom();
 const close=()=>{f.remove();B.classList.remove("locked");main.inert=false;removeEventListener("keydown",esck);no.focus()},esck=e=>e.key==="Escape"&&close();
 addEventListener("keydown",esck);f.querySelector("#back").onclick=close;f.querySelector("#back").focus();
};
function doom(){if(!ac||muted)return;const t=ac.currentTime;[220,110,73].forEach((hz,i)=>{const o=ac.createOscillator(),g=ac.createGain();o.type="sawtooth";o.frequency.setValueAtTime(hz,t);o.frequency.exponentialRampToValueAtTime(hz/4,t+3.5);g.gain.setValueAtTime(.09-i*.02,t);g.gain.exponentialRampToValueAtTime(.001,t+3.8);o.connect(g);g.connect(master);o.start(t);o.stop(t+4)})}

/* press and hold */
const gate=document.getElementById("gate"),btn=document.getElementById("seal");
btn.innerHTML=seal(me.pts||12,true);const ring=btn.querySelector(".prog");
B.classList.add("locked");scrollTo(0,0);
let start=0,raf,done=false;
function open(){if(done)return;done=true;cancelAnimationFrame(raf);sound();
 if(!calm){lightning();setTimeout(lightning,260)}
 setTimeout(()=>{gate.classList.add("gone");B.classList.remove("locked");B.classList.add("open")},calm?0:420)}
function step(){const k=Math.min(1,(performance.now()-start)/1300);ring.style.strokeDashoffset=597*(1-k);if(k>=1)open();else raf=requestAnimationFrame(step)}
function down(e){if(done||e.button>0)return;start=performance.now();btn.classList.add("holding");cancelAnimationFrame(raf);step()}
function up(){if(done)return;cancelAnimationFrame(raf);btn.classList.remove("holding");ring.style.strokeDashoffset=597}
btn.addEventListener("pointerdown",down);["pointerup","pointerleave","pointercancel"].forEach(n=>btn.addEventListener(n,up));
btn.addEventListener("contextmenu",e=>e.preventDefault());
btn.addEventListener("click",e=>{if(e.detail===0)open()}); // keyboard and screen readers
})();
