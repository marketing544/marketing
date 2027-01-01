{
const $=(q,r=document)=>r.querySelector(q),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),f=n=>Number(n).toLocaleString('en-US');
const cut=t=>t.split(/\s*\|+\s*/)[0].replace(/ :/g,'\u00a0:'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const link=c=>`https://woozy.chat/${c.multi?'multi-character':'characters'}/${encodeURIComponent(c.id)}`;
const src=c=>`img/${encodeURIComponent(c.id)}.jpg`;
let A={},D;
const au=n=>A[n]?`<a href="https://woozy.chat/profile/${encodeURIComponent(A[n])}">${esc(n)}</a>`:esc(n);
const wk=c=>`<a href="${link(c)}">${esc(cut(c.t))}</a>`;
const pic=c=>`<img src="${src(c)}" alt="${esc(cut(c.t))}" data-l="${esc(c.t[0])}">`;
// seeded random, so every visit draws the same picture
let seed=7;const R=()=>{seed=seed*16807%2147483647;return seed/2147483647};
// sizes a canvas to its box and returns a context in CSS pixels
const cx=cv=>{const r=cv.getBoundingClientRect(),k=Math.min(devicePixelRatio||1,2),W=Math.round(r.width),H=Math.round(r.height);cv.width=W*k;cv.height=H*k;const x=cv.getContext('2d');x.scale(k,k);seed=7;return[x,W,H]};

// ---- the scenes, in order ----
const scenes=d=>{
const t=d.top_chat,yrs=d.hours/8766,from=new Date(Date.UTC(2027,0,1)-d.hours*36e5),y0=from.getUTCFullYear(),mon=from.toLocaleString('en-US',{month:'long',timeZone:'UTC'});
const Y=[];for(let y=y0;y<=2026;y++)Y.push(y);
const cr=(c,h,line,k='')=>`<li class="${k||(c.by.length>1?'two':'')}"><p class="lab">${h}</p><div class="nms">${c.by.map(n=>`<div>${A[n]?`<a class="d fit" href="https://woozy.chat/profile/${encodeURIComponent(A[n])}">${esc(n)}</a>`:`<span class="d fit">${esc(n)}</span>`}</div>`).join('')}</div><p>${line}</p></li>`;
const bar='<button class="bar" aria-label="Name withheld"></button>',rec=(h,p)=>`<li><p class="d">${h}</p><p>${p}</p></li>`;
const [n1,n2,n3]=d.names;
$('#msg').innerHTML=`<canvas role="img" aria-label="${f(d.messages)}"></canvas><div class="cap"><h2>messages, back and forth</h2><p>Every light is 2,000 of them. Nobody wanted to say goodnight first.</p></div>`;
$('#mil').textContent=['Nine','Ten','Eleven','Twelve','Thirteen'][Math.floor(d.messages/1e6)-9]||Math.floor(d.messages/1e6);
$('#m').innerHTML=`
<div class="pair"><section class="s top"><h2>You couldn't stop texting them</h2>
${t.map((c,i)=>{const nm=`<h3 class="d">${wk(c)}</h3><p class="by">by ${au(c.by)}</p>`;return`<article class="p${i+1}"><a class="im" href="${link(c)}">${pic(c)}</a><div class="tx"><p class="lab">${['Most chatted with','Second','Third'][i]}</p><p class="d n">${f(c.n)}</p>${i?nm:`<div>${nm}<p>Somebody please get this character a phone charger.</p></div>`}</div></article>`}).join('')}</section>

<section class="s time"><div class="l"><div class="yrw"><h2>${f(d.hours)} hours</h2><p>That's how long you all spent chatting. If one person had done it alone, they would've had to start in ${mon} ${y0} and never, ever stop.</p><div class="d yrs" aria-hidden="true">${Y.map((y,i)=>`<span style="color:rgb(255 232 205/${(.13+.87*(i/(Y.length-1))**1.5).toFixed(2)})">${y}</span>`).join('')}</div></div></div>
<article class="r"><a href="${link(d.time)}">${pic(d.time)}</a><div class="tx"><p class="lab">Most time spent together</p><p class="d n">${f(d.time.n)} hours</p><h3 class="d">with ${wk(d.time)}</h3><p class="by">by ${au(d.time.by)}</p><p>That's ${Math.round(d.time.n/24)} days straight. No bathroom breaks.</p></div></article></section></div>

<div class="pair"><section class="s like"><canvas aria-hidden="true"></canvas><div class="box"><p class="lab">Most liked</p><p class="d n">${f(d.liked.n)}</p><div><h3 class="d">${wk(d.liked)}</h3><p>by ${au(d.liked.by)}</p></div><p>One face for every like. We get it. We looked at the picture too&nbsp;😏</p><p>All together, you handed out ${f(d.likes)} likes. So many hearts, so little self-control.</p></div></section>

<section class="s pad nam"><div class="hd"><h2>${n1[1]} ${esc(n1[0])}s walk into a bar</h2><p>${n2[1]} ${esc(n2[0])}s and ${n3[1]} ${esc(n3[0])}s are already there. These are the most popular first names for public characters. If you've fallen for one, there's a backup.</p></div><p class="d nw" aria-hidden="true">${d.names.map((n,i)=>`<span class="${'abc'[i]}">${esc(n[0])}</span> `.repeat(n[1])).join('')}</p></section></div>

<div class="pair"><section class="s wed"><svg aria-hidden="true"></svg><div class="in"><p class="lab">Most taken</p><a href="${link(d.couple)}">${pic(d.couple)}</a><p>Together with absolutely no shame,</p><a class="sc" href="${link(d.couple)}">${esc(cut(d.couple.t))}</a><p>and</p><p class="sc">${f(d.couple.n)} of you</p><p>are happy to announce that it's official.</p><p>${f(d.couple.n)} couples, ${f(d.couple.n)} rings, one very busy anniversary calendar.<br>Character by ${au(d.couple.by)}</p></div></section>

<section class="s no"><div class="tx"><p class="lab">Made our AI blush the most</p><h2>Our AI said no ${f(d.refused.n)} times</h2><p>All because of ${wk(d.refused)} by ${au(d.refused.by)}. Our AI panicked. That's on us, not on the character&nbsp;😭</p><p>Yes, that's really ${f(d.refused.n)} no's.</p></div><div class="wl" aria-hidden="true" style="--p:url(${src(d.refused)})"><div class="wall" data-n="${d.refused.n}"></div></div></section></div>

<div class="pair"><section class="s pad talk"><svg role="img" aria-label="${esc(cut(d.commented.t))}" data-n="${d.commented.n}" data-src="${src(d.commented)}"></svg><div class="tx"><p class="lab">Most talked about</p><p class="d n">${f(d.commented.n)}</p><div><h3 class="d">comments on ${wk(d.commented)}</h3><p>by ${au(d.commented.by)}</p></div><p>Everyone had thoughts. And feelings. One speech bubble each.</p></div></section>

<section class="s city"><div class="hd"><h2>You built a whole city</h2><p>${f(d.works)} characters and stories live here now, one window each. Secret private ones included, curtains closed&nbsp;🤫</p></div><div class="sky"><canvas aria-hidden="true"></canvas></div><article class="last"><a href="${link(d.last)}">${pic(d.last)}</a><p class="lab">${d.final?'Last light of 2026':'Newest light so far'}</p><h3 class="d">${wk(d.last)}</h3><p>by ${au(d.last.by)}</p><p>Dec 31, ${esc(d.last.time)}. ${d.final?'Moved in right before the ball dropped. What an entrance.':'Midnight is coming. Can anyone beat this?'}</p></article></section></div>

<div class="pair"><section class="s pad cr"><div class="hd"><h2>Written by</h2><p>None of this happens without the people who dream these characters up. So these are the biggest names on the page.</p></div><ul>
${cr(d.cr_chats,'Most messages',`${f(d.cr_chats.n)} messages with characters from one single brain. Are you okay? Are you sleeping?`,'big')}
${cr(d.cr_follow,'Most followers',`${f(d.cr_follow.n)} followers. Basically a small, very devoted village.`)}
${cr(d.cr_most,'Most characters published',`${f(d.cr_most.n)}${d.cr_most.by.length>1?' each. A perfect tie!':'.'} That's more than one a day.`)}
${cr(d.cr_sfw,'Most SFW characters',`${f(d.cr_sfw.n)} public characters you could introduce to your mom. Probably.`)}
${cr(d.cr_nsfw,'Most NSFW characters',`${f(d.cr_nsfw.n)} public characters you should not introduce to your mom.`)}
${cr(d.cr_selfpre,'Most devoted tester',`${f(d.cr_selfpre.n)} messages sent to their own characters before anyone else could meet them. That's quality control. Sure.`,d.cr_most.by.length>1?'':'two')}
</ul></section>

${d.guide?`<section class="s gd"><canvas aria-hidden="true"></canvas><div class="tx"><p class="lab">Every newbie's best friend</p><h2>${au(d.guide.by)}</h2><div class="ct"><p class="d n">${f(d.guide.n)}</p><p>characters typed into guides on our Discord forum. The keyboard kind, not the flirty kind. One letter of light for each, so no newbie ever starts out lost. Thank you, Rae 💖</p></div></div></section></div>

<div class="pair">`:''}<section class="s pad rec"><h2>Names withheld to protect the devoted</h2><ul>
${rec(`${bar} sent <b>${f(d.pair.n)}</b> messages to ${wk(d.pair)}.`,"That's not a chat, that's a novel series.")}
${rec(`${bar} talked to ${wk(d.streak)} <b>${f(d.streak.n)}</b> days in a row.`,'Not one day off.')}
${rec(`${bar} met <b>${f(d.most_met)}</b> different characters.`,'The heart is big!')}
${rec(`${bar} made <b>${f(d.calls_user)}</b> voice calls.`,"Texting just wasn't enough.")}
${rec(`<b>${f(d.u10rooms)}</b> of you opened 10 or more chats with the same character.`,'New timeline, same crush.')}
${rec(`Is one of these you?`,"Your secret's safe with us. But you know&nbsp;🫶")}
</ul></section>${d.guide?'':'</div><div class="pair">'}

<section class="s crowd"><div class="hd pad"><p class="d n">${f(d.u1000)}</p><h2>of you sent 1,000 messages or more</h2><p>We drew every single one of you. Wave!</p></div><div class="fl"><canvas aria-hidden="true"></canvas></div></section></div>`;
$('#f').innerHTML=`<p>${d.final?'Final numbers':'Still counting! Numbers as of '+esc(d.updated)+', final after midnight ET'}. Counted from Nov 13, 12:00 AM to Dec 31, 11:59 PM ET. Message totals are the counts you see in the Woozy ranking, replies included. Records for a single player count only the messages they sent and leave out test accounts.</p><p>Works and creator totals are as of the count and include characters made before launch. Creator awards count public works only. Hours are estimated from the time between messages, with breaks over 5 minutes left out. Refused replies are counted from Nov 26, couples from Dec 22.${d.guide?' Guide characters include spaces.':''} All characters are AI.</p>`;
};

// ---- the drawings ----
// every drawing is complete from the start; the first time a scene scrolls in, it is counted out again
const seen=new WeakSet,io=still||!window.IntersectionObserver?null:new IntersectionObserver(l=>l.forEach(({target:e,isIntersecting:v})=>{if(v&&!seen.has(e)){seen.add(e);io.unobserve(e);e.play&&e.play()}}),{rootMargin:'-3% 0px'});
const run=(sec,tick)=>{cancelAnimationFrame(sec.raf);let t0;const go=t=>{t0??=t;if(tick(t-t0))sec.raf=requestAnimationFrame(go)};sec.raf=requestAnimationFrame(go)};
const show=(sec,base,steps,ms,slow)=>{cancelAnimationFrame(sec.raf);base();let i=0;if(slow&&io)run(sec,()=>{for(const e=performance.now()+6;i<steps.length&&performance.now()<e;)steps[i++]();return i<steps.length});else steps.forEach(q=>q());sec.play=()=>{let k=0;base();run(sec,t=>{const n=Math.min(steps.length,Math.ceil(t/ms*steps.length));for(;k<n;k++)steps[k]();return k<steps.length})}};
const watch=()=>io&&document.querySelectorAll('.s').forEach(e=>e.play&&!seen.has(e)&&io.observe(e));
// exactly n points on a hex grid inside whatever draw() paints
const inside=(W,H,draw,n)=>{const o=document.createElement('canvas');o.width=W;o.height=H;const x=o.getContext('2d',{willReadFrequently:true});draw(x);const a=x.getImageData(0,0,W,H).data;
const grid=s=>{const r=[];let k=0;for(let v=s/2;v<H;v+=s*.866,k++)for(let u=k%2?s/2:0;u<W;u+=s)if(a[((v|0)*W+(u|0))*4+3]>140)r.push([u,v]);return r};
let lo=1,hi=60;for(let i=0;i<20;i++){const m=(lo+hi)/2;grid(m).length>=n?lo=m:hi=m}
const p=grid(lo);while(p.length>n)p.splice(R()*p.length|0,1);return[p,lo]};

const lights=()=>{const sec=$('#msg'),cv=$('canvas',sec),[x,W,H]=cx(cv),n=Math.round(D.messages/2000),s=f(D.messages),tall=W<H*.8;
const pad=Math.max(W*.05,20),top=tall?26:40,free=$('.cap',sec).offsetTop-top-(tall?24:36);
// some browsers may refuse the width keyword here, so fall back to the plain font
const font=(c,z,w='condensed')=>{c.font=`${w} ${z}px "League Gothic"`;if(!/League/.test(c.font))c.font=`${z}px "League Gothic"`};
// one line across the whole width. On upright screens the digits also stretch upward to fill the height;
// their horizontal bars are then thinned back to match the stems, and the commas keep their shape
const [p,g]=inside(W,H,c=>{font(c,100);const up=c.measureText('0369').actualBoundingBoxAscent/100,dn=c.measureText(',').actualBoundingBoxDescent/100,zh=free/(up+dn),full=W-2*pad;
// wide windows: the widest cut of the typeface that fits at full height, opened up to reach both edges
const cut=['normal','semi-condensed'].find(w=>{font(c,100,w);return c.measureText(s).width*zh/100<=full})||'condensed';font(c,100,cut);const w1=c.measureText(s).width/100,z=Math.min(full/w1,zh),sx=Math.min(1.16,full/(w1*z));
const k=Math.min(2.6,Math.max(1,(free/z-dn*1.3)/up)),q=Math.min(k,1.3),e=z*.045*(k-1),y=top+(free+z*(up*k-dn*q))/2;
font(c,z,cut);c.fillStyle='#fff';c.textBaseline='alphabetic';const x0=(W-c.measureText(s).width*sx)/2;
[...s].forEach((h,i)=>{const u=x0+c.measureText(s.slice(0,i)).width*sx,put=(k,y)=>{c.setTransform(sx,0,0,k,u,y);c.fillText(h,0,0)};
c.save();c.beginPath();c.rect(u,0,c.measureText(h).width*sx,H);c.clip();
if(h===',')put(q,y);else{const t=k+2*e/(up*z);put(t,y+2*e);c.globalCompositeOperation='destination-in';put(t,y)}c.restore()});},n);
const inks=['#fff6e2','#ffe2a8','#ffc566','#ff9a4d','#ff7d94'].map(c=>{const o=document.createElement('canvas');o.width=o.height=32;const q=o.getContext('2d'),r=q.createRadialGradient(16,16,0,16,16,16);r.addColorStop(0,'#fff');r.addColorStop(.28,c);r.addColorStop(.5,c+'55');r.addColorStop(1,c+'00');q.fillStyle=r;q.fillRect(0,0,32,32);return o});
x.globalCompositeOperation='lighter';
const L=p.map(([u,v])=>{const k=R(),z=g*(1+R()*1.15);return{u:u-z/2+(R()-.5)*g*.3,v:v-z/2+(R()-.5)*g*.3,z,a:.55+R()*.45,k:inks[k<.3?0:k<.6?1:k<.82?2:k<.93?3:4],x:R()*W,y:H*(.12+R()*.9),d:R()*900,w:R()*6.3}});
// the scattered lights keep clear of the caption
const cp=$('.cap',sec),cl=cp.offsetLeft-24,ct=cp.offsetTop-24,cr=cl+cp.offsetWidth+48;L.forEach(o=>{if(o.x>cl&&o.x<cr&&o.y>ct)o.y=ct*(.1+R()*.88)});
const put=t=>{x.clearRect(0,0,W,H);for(const o of L){let q=t===undefined?1:Math.min(1,Math.max(0,(t-500-o.d)/1500));q=q<.5?4*q*q*q:1-(2-2*q)**3/2;x.globalAlpha=o.a;const r=1-q,s=t===undefined?0:Math.sin(o.w+t/700)*14*r;x.drawImage(o.k,o.x*r+o.u*q+s,o.y*r+o.v*q+s*.6,o.z,o.z)}};
cancelAnimationFrame(sec.raf);sec.classList.remove('fly');put();sec.play=()=>{sec.classList.add('fly');run(sec,t=>{if(t<2950){put(t);return 1}put();sec.classList.remove('fly')})};
sec.querySelectorAll('.glint').forEach(e=>e.remove());
for(let i=0;i<(tall?22:34);i++){const q=p[R()*p.length|0],e=document.createElement('i');e.className='glint';e.style.cssText=`left:${q[0]}px;top:${q[1]}px;animation-delay:${(-R()*3.6).toFixed(2)}s`;sec.append(e)}};

const faces=()=>{const sec=$('.like');if(!sec)return;const n=D.liked.n-1,cv=$('canvas',sec),im=new Image;
im.onerror=()=>{if(!im.dataset.b){im.dataset.b=1;im.src=src(D.liked)}};
im.onload=()=>{const b=$('.box',sec);b.style.width=b.style.height='';const[x,W,H]=cx(cv),bw=b.offsetWidth,bh=b.offsetHeight,full=bw>W*.8,h=full?H-bh:H;
// one big portrait plus n small ones, on a grid that also fits the text box
const plan=cols=>{const u=W/cols,rows=Math.round(h/u),v=h/rows,big=Math.round((full?Math.min(.56*W,.8*h):Math.min(.42*W,.62*H))/u),bc=full?Math.round((cols-big)/2):cols-big-Math.round(cols*.05),br=Math.round((rows-big)/2),xc=full?0:Math.ceil(bw/u-.02),xr=full?0:Math.ceil(bh/v-.02),L=[];
for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){if(c>=bc&&c<bc+big&&r>=br&&r<br+big)continue;if(c<xc&&r>=rows-xr)continue;L.push([c,r])}return{u,v,L,big,bc,br,cols,rows,xc,xr}};
let P;for(let c=6;c<80;c++){const t=plan(c),o=t.L.length-n;if(o>=0&&(!P||o<P.L.length-n)&&t.u/t.v>.9&&t.u/t.v<1.1)P=t}
const{u,v,L,big,bc,br,cols,rows,xc,xr}=P;if(!full){b.style.width=xc*u+'px';b.style.height=xr*v+'px'}
// spare cells grow out of the text box, so nothing is left empty
L.sort((p,q)=>q[1]-p[1]||p[0]-q[0]);const spare=L.splice(0,L.length-n),bg=getComputedStyle(b).backgroundColor,mx=bc+big/2,my=br+big/2;L.forEach(e=>e.d=Math.hypot(e[0]-mx,e[1]-my)+R()*6);L.sort((p,q)=>p.d-q.d);
const tone=(S,k,l)=>{const o=document.createElement('canvas');o.width=o.height=S;const g=o.getContext('2d'),m=Math.min(im.width,im.height);g.drawImage(im,(im.width-m)/2,0,m,m,0,0,S,S);[['saturation','#808080'],['multiply',l],['lighten',k]].forEach(([op,c])=>{g.globalCompositeOperation=op;g.fillStyle=c;g.fillRect(0,0,S,S)});return o};
const S=Math.ceil(u*2),ink=[['#c3122f','#ffd9a8'],['#ff4f79','#fff3dc'],['#3a0b52','#ff8fb5'],['#ff8a2a','#fff1b8'],['#6b0a2c','#ff9d6b'],['#143a5e','#ffd36b']].map(([k,l])=>tone(S,k,l));
const hero=tone(900,'#d3143a','#ffe3b0');show(sec,()=>{x.clearRect(0,0,W,H);x.fillStyle=bg;spare.forEach(([c,r])=>x.fillRect(c*u-.5,r*v-.5,u+1,v+1));x.drawImage(hero,bc*u,br*v,big*u,big*v)},L.map(([c,r])=>()=>x.drawImage(ink[((c*4/cols|0)+(r*4/rows|0)*2+(c+r)%2*3)%6],c*u,r*v,u+.6,v+.6)),1500);watch();
sec.dataset.drawn=L.length+1};
im.src=`img/${encodeURIComponent(D.liked.id)}-f.jpg`};

const rings=()=>{const sec=$('.wed'),g=$('svg',sec),W=sec.offsetWidth,H=sec.offsetHeight,n=D.couple.n;g.setAttribute('viewBox',`0 0 ${W} ${H}`);
const m=W<760?17:34,w=W-2*m,h=H-2*m,L=2*(w+h),st=L/n,r=st*.62;let s='';
for(let i=0;i<n;i++){let t=i*st,u,v;if(t<w){u=m+t;v=m}else if((t-=w)<h){u=W-m;v=m+t}else if((t-=h)<w){u=W-m-t;v=H-m}else{t-=w;u=m;v=H-m-t}s+=`<circle cx="${u.toFixed(1)}" cy="${v.toFixed(1)}" r="${r.toFixed(1)}" style="--i:${i}"/>`}
g.innerHTML=`<g fill="none" stroke="#b88a3c" stroke-width="${Math.max(1.6,r*.16).toFixed(1)}">${s}</g>`;sec.play=()=>sec.classList.add('go')};

const wall=()=>{const e=$('.wall'),n=+e.dataset.n,{width:W,height:H}=e.getBoundingClientRect(),c=document.createElement('canvas').getContext('2d');c.font='100px "League Gothic"';const w0=c.measureText('NO ').width/100;
// as many full rows as it takes to seat exactly n words
let P={z:0};for(let r=4;r<90;r++){const k=Math.ceil(n/r),z=Math.min(H/r/.76,W/(k*w0-.12));if(z>P.z)P={z,r}}
const k=Math.floor(n/P.r),m=n%P.r;e.style.cssText+=`;font-size:${P.z}px;line-height:${H/P.r}px`;e.innerHTML=Array.from({length:P.r},(_,i)=>`<div style="--i:${i}">${'NO '.repeat(k+(Math.floor((i+1)*m/P.r)>Math.floor(i*m/P.r)?1:0)).trim()}</div>`).join('');e.dataset.drawn=e.textContent.match(/NO/g).length;$('.no').play=()=>e.classList.add('go')};

const talk=()=>{const g=$('.talk svg'),n=+g.dataset.n,W=600,H=760,gap=9;let left=n,rows=[],k=0;while(left>0){const c=Math.min(left,k++%3==0?1:2);rows.push(c);left-=c}
const h=(H-gap*(rows.length-1))/rows.length;let s='';const b=(x,y,w,r)=>{const q=Math.min(26,h/2.4),t=y+h;return r?`M${x+q} ${y}H${x+w-q}Q${x+w} ${y} ${x+w} ${y+q}V${t-5}Q${x+w} ${t} ${x+w-5} ${t}H${x+q}Q${x} ${t} ${x} ${t-q}V${y+q}Q${x} ${y} ${x+q} ${y}Z`:`M${x+q} ${y}H${x+w-q}Q${x+w} ${y} ${x+w} ${y+q}V${t-q}Q${x+w} ${t} ${x+w-q} ${t}H${x+5}Q${x} ${t} ${x} ${t-5}V${y+q}Q${x} ${y} ${x+q} ${y}Z`};
rows.forEach((c,i)=>{const y=i*(h+gap);if(c==1){const w=W*(.66+.22*R()),r=i%2;s+=b(r?W-w:0,y,w,r)}else{const w=(W-gap)*(.36+.28*R());s+=b(0,y,w,0)+b(w+gap,y,W-gap-w,1)}});
g.setAttribute('viewBox',`0 0 ${W} ${H}`);g.setAttribute('preserveAspectRatio','xMinYMid meet');g.innerHTML=`<clipPath id="bb"><path d="${s}"/></clipPath><g clip-path="url(#bb)"><rect width="${W}" height="${H}" fill="#33121e"/><image href="${esc(g.dataset.src)}" width="${W}" height="${H}" preserveAspectRatio="xMidYMid slice"/></g>`};

const city=()=>{const sec=$('.city'),cv=$('canvas',sec),n=D.works;let[x,W,H]=cx(cv);
// towers of random width and height, scaled until they hold exactly n windows
const plan=w=>{seed=11;const h=w*1.42,cols=Math.floor(W/w),T=[];let c=0;while(c<cols){const k=Math.min(cols-c,4+(R()*7|0));if(k<3)break;T.push({c,k,b:.42+R()*.58});c+=k+1}
const sum=T.reduce((a,t)=>a+t.k*t.b,0),u=n/sum;T.forEach(t=>t.r=Math.max(1,Math.floor(t.b*u)));let left=n-T.reduce((a,t)=>a+t.k*t.r,0);T.forEach(t=>t.x=0);for(let i=0;left>0;i=(i+1)%T.length){const q=Math.min(left,T[i].k-T[i].x||0);if(q<=0){T[i].r++;T[i].x=0;continue}T[i].x+=q;left-=q;if(T[i].x==T[i].k){T[i].r++;T[i].x=0}}
return{h,T,max:Math.max(...T.map(t=>t.r+(t.x?1:0)))*h}};
let lo=2,hi=40;for(let i=0;i<18;i++){const m=(lo+hi)/2;plan(m).max<=H-10?lo=m:hi=m}
const w=lo,{h,T}=plan(w),lit=['#ffd98a','#ffc15e','#ffedc2','#ff9d5c','#ff86a6','#e9b85f'],off=(W-Math.floor(W/w)*w)/2,wins=[];
T.forEach(t=>{const X=off+t.c*w,R0=t.r+(t.x?1:0),Y0=H-R0*h;for(let r=0;r<R0;r++)for(let c=0;c<t.k;c++){if(r==0&&t.x&&c>=t.x)continue;const q=R(),u=X+c*w+w*.18,v=Y0+r*h+h*.17,al=q<.16?.5:.72+R()*.28,co=q<.16?'#8a2b45':lit[R()*6|0];
const f=()=>{x.globalAlpha=al;x.fillStyle=co;x.fillRect(u,v,w*.64,h*.62);if(q<.16){x.globalAlpha=.8;x.fillStyle='#ffc9a0';x.fillRect(u+w*.28,v,w*.077,h*.62)}};f.o=R();wins.push(f)}});
wins.sort((p,q)=>p.o-q.o);
show(sec,()=>{x.globalAlpha=1;x.clearRect(0,0,W,H);T.forEach((t,i)=>{const X=off+t.c*w,Y0=H-(t.r+(t.x?1:0))*h;x.fillStyle=i%2?'#170a18':'#1e0c1c';x.fillRect(X-w*.35,Y0+(t.x?h:0)-h*.5,t.k*w+w*.7,H);if(t.x)x.fillRect(X-w*.35,Y0-h*.5,t.x*w+w*.4,h*2)})},wins,2200);sec.dataset.drawn=wins.length};

const crowd=()=>{const sec=$('.crowd'),cv=$('.fl canvas',sec),[x,W,H]=cx(cv),n=D.u1000;
// rows from the back (small) to the front (big), scaled until they seat exactly n
const gr=W<H*1.2?1.065:1.1,seat=q=>{const rows=[];let y=0,z=q,k=0;while(k<n&&rows.length<90){const c=Math.floor(W/(z*.92))+1;rows.push({z,c:Math.min(c,n-k),y});k+=c;y+=z*.62;z*=gr}return[rows,y+z]};
let lo=2,hi=60;for(let i=0;i<20;i++){const m=(lo+hi)/2;seat(m)[1]<=H?lo=m:hi=m}const[rows]=seat(lo),last=rows[rows.length-1],dy=H-(last.y+last.z*1.15),P=[];
rows.forEach((r,i)=>{const t=i/(rows.length-1),sp=W/(r.c-(i==rows.length-1?0:1)||1);for(let c=0;c<r.c;c++){const u=(i==rows.length-1?(c+.5)*sp:c*sp)+(R()-.5)*r.z*.35,v=dy+r.y+R()*r.z*.22,z=r.z*(.9+R()*.2),co=`rgb(${Math.round(190-172*t+R()*16)},${Math.round(46-42*t)},${Math.round(66-52*t)})`,arm=R()<.4,d=R()<.5?-1:1,bend=.4+R()*.25,lamp=R()<.5;
P.push(()=>{x.fillStyle=co;x.beginPath();x.arc(u,v+z*.3,z*.23,0,7);x.fill();x.beginPath();x.moveTo(u-z*.46,v+z*3);x.quadraticCurveTo(u-z*.46,v+z*.6,u,v+z*.56);x.quadraticCurveTo(u+z*.46,v+z*.6,u+z*.46,v+z*3);x.fill();
if(arm){x.strokeStyle=x.fillStyle;x.lineWidth=z*.17;x.lineCap='round';x.beginPath();x.moveTo(u+d*z*.36,v+z*.85);x.quadraticCurveTo(u+d*z*.6,v+z*.4,u+d*z*bend,v-z*.12);x.stroke();if(lamp){const gx=u+d*z*.5,gy=v-z*.22,g=x.createRadialGradient(gx,gy,0,gx,gy,z*.42);g.addColorStop(0,'#fff6dc');g.addColorStop(.22,'#ffd98ad0');g.addColorStop(1,'#ffb34700');x.fillStyle=g;x.fillRect(gx-z*.42,gy-z*.42,z*.84,z*.84)}}})}});show(sec,()=>x.clearRect(0,0,W,H),P,1700);sec.dataset.drawn=P.length};

// a lighthouse for the newcomers. Lines of text leave the lamp and grow with the distance, one letter for every character of the guides
const beam=()=>{const sec=$('.gd');if(!sec)return;const one=matchMedia('(max-width:760px) and (max-aspect-ratio:1/1)').matches;['h2','.n'].forEach(q=>{const e=$(q,sec);e.style.fontSize=one?'100px':'';if(one)e.style.fontSize=99.5*$('.tx',sec).clientWidth/e.offsetWidth*(1-40/Math.max(40,innerWidth))+'px'});const cv=$('canvas',sec),[x,W,H]=cx(cv),n=D.guide.n,up=W<H*.8,hz=$('.tx',sec).offsetTop-(up?16:22),u=Math.min(hz*.9,W*(up?1.15:.5)),lx=up?Math.max(46,W*.14):W*.05+u*.17,ly=hz-u*.72,T='hi!·new here?·welcome in·start small·no, you didn\'t break it·yes, they remember that·write down what matters·say who they are to you·give them a secret·play it before you share it·typos are fine·try that again·ask away·nobody starts as a pro·you\'re doing great·go on, say hello·'.toUpperCase();
const o=document.createElement('canvas'),C=[...new Set(T)],E=64,q=o.getContext('2d'),inks=['#fff8ea','#ffe6b0','#ffcf78'];o.width=E*C.length;o.height=E*3;const F=q=>{q.font=`600 44px Inter,sans-serif`;q.textAlign='center';q.textBaseline='middle'};F(q);
const w={};C.forEach((c,i)=>{w[c]=q.measureText(c).width/44;inks.forEach((k,j)=>{q.fillStyle=k;q.fillText(c,E*(i+.5),E*(j+.5))})});
// the lines start at the lamp and stop at the edge of the picture
const r0=u*.055,a0=-Math.atan2(ly-6,(W-lx)*(up?.5:.62)),a1=Math.atan2(hz-ly-4,W-lx),end=a=>Math.min((W-6-lx)/Math.cos(a),a<0?(ly-5)/Math.sin(-a):1e9,a>0?(hz-5-ly)/Math.sin(a):1e9);
const ws=[...T].map(h=>w[h]*1.04),N=ws.length,lay=(k,out)=>{const m=Math.floor((a1-a0)/(1.16*k)),gs=ws.map(v=>1+v*k);let c=0;for(let i=0;i<m;i++){const a=a0+(i+.5)/m*(a1-a0),e=end(a);let j=i*37%N,r=r0,q;while((q=r*gs[j])<=e){c++;out&&out.push([(r+q)/2,a,T[j],(r+q)/2*k,i/m]);r=q;if(++j==N)j=0}}return c};
// letter size: a good first guess, then halving
let u0=0;for(let i=0;i<40;i++)u0+=Math.log(end(a0+(i+.5)/40*(a1-a0))/r0)/40;const g0=Math.sqrt((a1-a0)*u0/(1.16*n*ws.reduce((p,q)=>p+q)/N));let lo=g0*.8,hi=g0*1.25;while(lay(lo)<n)lo*=.8;for(let i=0;i<9;i++){const m=(lo+hi)/2;lay(m)>=n?lo=m:hi=m}
const L=[];lay(lo,L);L.sort((a,b)=>a[0]-b[0]);L.splice(0,L.length-n);
sec.dataset.drawn=L.length;
const base=()=>{x.setTransform(1,0,0,1,0,0);const K=cv.width/W;x.scale(K,K);x.globalAlpha=1;let g=x.createLinearGradient(0,0,0,hz);g.addColorStop(0,'#04122b');g.addColorStop(.7,'#0a3050');g.addColorStop(1,'#14506a');x.fillStyle=g;x.fillRect(0,0,W,hz+1);
g=x.createLinearGradient(0,hz,0,H);g.addColorStop(0,'#0a3347');g.addColorStop(1,'#041320');x.fillStyle=g;x.fillRect(0,hz,W,H-hz);
// light on the air and on the water
g=x.createRadialGradient(lx,ly,0,lx,ly,(W-lx)*1.05);g.addColorStop(0,'#ffd98acc');g.addColorStop(.25,'#ffc86a44');g.addColorStop(1,'#ffb34708');x.fillStyle=g;x.beginPath();x.moveTo(lx,ly);x.lineTo(lx+Math.cos(a0)*4e3,ly+Math.sin(a0)*4e3);x.lineTo(W*3,ly+Math.tan(a1)*(W*3-lx));x.save();x.clip();x.fillRect(0,0,W,hz);x.restore();
for(let i=0;i<46;i++){const t=R(),y=hz+3+t*t*(H-hz)*.3,z=(10+R()*70)*(1-t*.5);x.globalAlpha=.34*(1-t);x.fillStyle='#ffd98a';x.fillRect(lx+(W-lx)*(.12+R()*.9),y,z,1.4)}x.globalAlpha=1;
// the tower
const B=u*.085,A2=u*.05,ty=ly+u*.045;x.fillStyle='#061a29';x.beginPath();x.ellipse(lx,hz+2,u*.24,u*.055,0,Math.PI,0);x.fill();
x.save();x.beginPath();x.moveTo(lx-A2,ty);x.lineTo(lx+A2,ty);x.lineTo(lx+B,hz-u*.03);x.lineTo(lx-B,hz-u*.03);x.clip();const bh=(hz-ty)/7;for(let i=0;i<7;i++){x.fillStyle=i%2?'#ff4f79':'#fdf0e6';x.fillRect(lx-B,ty+i*bh,2*B,bh+1)}g=x.createLinearGradient(lx-B,0,lx+B,0);g.addColorStop(0,'#04122bcc');g.addColorStop(.7,'#04122b22');g.addColorStop(1,'#04122b00');x.fillStyle=g;x.fillRect(lx-B,ty,2*B,hz-ty);x.restore();
x.fillStyle='#061a29';x.fillRect(lx-A2*1.45,ty-u*.012,A2*2.9,u*.016);x.fillRect(lx-A2*.95,ly-u*.045,A2*1.9,u*.012);x.beginPath();x.arc(lx,ly-u*.043,A2*.95,Math.PI,0);x.fill();x.fillRect(lx-u*.003,ly-u*.115,u*.006,u*.03);
g=x.createRadialGradient(lx,ly,0,lx,ly,u*.3);g.addColorStop(0,'#fff3d0');g.addColorStop(.12,'#ffe0a0cc');g.addColorStop(.4,'#ffc86a33');g.addColorStop(1,'#ffc86a00');x.fillStyle=g;x.beginPath();x.arc(lx,ly,u*.3,0,7);x.fill();
const hs=u*.03;x.fillStyle='#ff4f79';x.beginPath();x.moveTo(lx,ly+hs);x.bezierCurveTo(lx-hs*1.9,ly-hs*.1,lx-hs*.95,ly-hs*1.35,lx,ly-hs*.45);x.bezierCurveTo(lx+hs*.95,ly-hs*1.35,lx+hs*1.9,ly-hs*.1,lx,ly+hs);x.fill();
// little paper boats, newcomers on their way
[[.47,1],[.66,.66],[.83,.82]].forEach(([p,z],i)=>{const b=lx+(W-lx)*p,c=u*.05*z,y=hz+(i==1?1:3);x.fillStyle='#fdf0e6';x.beginPath();x.moveTo(b-c,y-c*.5);x.lineTo(b+c,y-c*.5);x.lineTo(b+c*.6,y);x.lineTo(b-c*.6,y);x.fill();x.fillStyle=['#ff4f79','#e79bb8','#e9b85f'][i];x.beginPath();x.moveTo(b,y-c*.5);x.lineTo(b,y-c*1.7);x.lineTo(b+c*.7,y-c*.5);x.fill()})};
const K=cv.width/W,put=([r,a,h,z,v])=>{const c=Math.cos(a),s=Math.sin(a),m=z/44*K;x.setTransform(m*c,m*s,-m*s,m*c,(lx+c*r)*K,(ly+s*r)*K);x.globalAlpha=(.5+R()*.5)*Math.min(1,.25+6*Math.min(v,1-v));x.drawImage(o,C.indexOf(h)*E,(R()*3|0)*E,E,E,-E/2,-E/2,E,E)};
const S=[];for(let i=0,c=Math.ceil(n/300);i<n;i+=c)S.push(()=>L.slice(i,i+c).forEach(put));
show(sec,base,S,2600,1)};

const fit=()=>{const l=[...document.querySelectorAll('.fit')].map(e=>{e.style.fontSize='100px';return[e,99.5*e.parentElement.clientWidth/e.offsetWidth]}),m=matchMedia('(max-width:760px) and (max-aspect-ratio:1/1)').matches;
// the first name fills the wall, the others share one size so they line up
const z=Math.min(230,...l.slice(1).map(q=>q[1]));l.forEach(([e,q],i)=>e.style.fontSize=(i?m?Math.min(q,innerWidth*.56):z:Math.min(q,m?999:innerHeight*.78))+'px');
// the three big counts never run past their picture; on phones the first one reaches from edge to edge
document.querySelectorAll('.top .n').forEach((e,i)=>{e.style.fontSize='';const c=getComputedStyle(e.parentElement),w=e.parentElement.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight),g=document.createRange();g.selectNodeContents(e);const q=w/g.getBoundingClientRect().width;if(q<1||!i&&m&&innerWidth<=560)e.style.fontSize=parseFloat(getComputedStyle(e).fontSize)*q*.995+'px'})};
const stick=()=>document.querySelectorAll('.pair>:first-child').forEach(e=>e.style.setProperty('--t',Math.min(0,innerHeight-e.offsetHeight)+'px'));
const draw=()=>{fit();[lights,faces,rings,wall,talk,city,beam,crowd].forEach(g=>{try{g()}catch(e){console.error(e)}});stick();watch()};

fetch('data.json').then(r=>r.json()).then(async d=>{D=d;A=d.authors||{};scenes(d);
document.querySelectorAll('img[data-l]').forEach(i=>{const x=()=>{const e=document.createElement('span');e.className='ph d';e.textContent=i.dataset.l;i.replaceWith(e)};i.complete&&!i.naturalWidth?x():i.onerror=x});
document.querySelectorAll('.bar').forEach(b=>b.onclick=()=>{b.textContent='nice try'});
const load=async(q,t)=>{try{await document.fonts.load(q,t)}catch(e){}};
await Promise.all([load('condensed 100px "League Gothic"','0123456789,no'),load('100px "League Gothic"','0123456789,NO'),load('40px "Pinyon Script"'),load('600 44px Inter','HI!')]);
draw();let w=innerWidth,q;addEventListener('resize',()=>{if(innerWidth!=w){w=innerWidth;clearTimeout(q);q=setTimeout(draw,160)}else stick()});
addEventListener('load',stick);
}).catch(e=>{console.error(e);$('#m').innerHTML='<p class="wait">The numbers are taking a nap. Please refresh in a moment!</p>'});
}
