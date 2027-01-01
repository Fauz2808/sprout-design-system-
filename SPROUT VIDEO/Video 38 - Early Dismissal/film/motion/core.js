/* One score per opening. Every move and every contact is declared once, here in the picture code.
   motion/score.py reads the same list and builds the sound from it, so sound cannot drift from picture. */
/* ?wide draws the 16:9 version: the picture area moves to the right, the words to the left. Vertical is unchanged. */
const WIDE=/wide/.test(location.search),V_=(v,w)=>WIDE?w:v,FW=V_(540,960),FH=V_(960,540);
const W=540,H=960,FPS=30,BEAT=.6;
const K='#1e3e2b',G='#186338',P='#f4f1ea',S='#d0dacf',Y='#efbd45',C='#f2e7d5',PAPER='#fffdf8',GREY='#6c7a70';
const {PI,cos,sin,exp,log,abs,max,min,hypot,floor}=Math,TAU=PI*2;
art.width=FW*2;art.height=FH*2;
const out=art.getContext('2d',{alpha:false}),buf=document.createElement('canvas');buf.width=FW*2;buf.height=FH*2;
let ctx=buf.getContext('2d',{alpha:false}),t=0,img={};
const LEAD=.09;                                                   // a word starts to rise just before its vowel
const clamp=x=>max(0,min(1,x)),mix=(a,b,v)=>a+(b-a)*v;
/* Curves fitted to the reference: quick start, long soft tail. "land" keeps its speed until the hit. */
const EASE={out:u=>1-(1-u)**2.2,rise:u=>(1-exp(-4.6*u))/(1-exp(-4.6)),cam:u=>1-(1-u)**5-5*u*(1-u)**4,mid:u=>u*u*u*(10-15*u+6*u*u),land:u=>5*u**4*(1-u)+u**5,in:u=>u**2.4,fall:u=>u*u};
let cues,moves;const SHOW=[];
function cue(sound,at,o={}){cues.push({sound,at,gain:0,pan:0,...o});return at}
/* a move returns a progress function; naming a sound gives the mixer its real speed curve */
function move(at,dur,ease='cam',snd=null){
 const f=(x=t)=>EASE[ease](clamp((x-at)/dur));f.at=at;f.end=at+dur;
 if(snd){const seen=snd.seen||1;const n=Math.ceil(dur*240),v=[];for(let i=0;i<=n;i++)v.push(abs(f(at+(i+.5)/240)-f(at+(i-.5)/240)));const m=max(...v);moves.push({at,dur,v:v.map((x,i)=>+(x/m*(seen<1?1-clamp((i/n-seen+.12)/.2):1)).toFixed(4)),gain:0,pan:[0,0],hz:1400,...snd})}
 return f}
const spring=(at,amp=.12,f=17,k=8)=>t<at?0:amp*exp(-k*(t-at))*sin(f*(t-at));          // starts at zero on the hit, so nothing jumps
const pop=(at,f=20,k=11)=>t<=at?0:1-exp(-k*(t-at))*cos(f*(t-at));                       // about 15% past, settled in 0.25 s
function opening(name,film,len,build,fast){SHOW.push({name,film,len,build,fast})}

function layer(x,y,z,rot,alpha,cb,zy=z){
 if(alpha<.003||!z||!zy)return;
 ctx.save();ctx.translate(x,y);if(rot)ctx.rotate(rot*PI/180);ctx.scale(z,zy);ctx.globalAlpha*=clamp(alpha);cb();ctx.restore()}
function round(x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,Math.max(0,r))}
function box(x,y,w,h,r,c){round(x,y,w,h,r);ctx.fillStyle=c;ctx.fill()}
const OK=.8,TK=.9,OX=702,OY=275,TX=250;                                             // wide: scale and middle of the picture area, scale and middle of the words
function base(){if(WIDE)ctx.setTransform(2*OK,0,0,2*OK,2*(OX-270*OK),2*(OY-600*OK));else ctx.setTransform(2,0,0,2,0,0)}
function full(cb){ctx.save();ctx.setTransform(2,0,0,2,0,0);cb();ctx.restore()}                // the whole frame, both formats
function said(y,cb){if(!WIDE)return cb();ctx.save();ctx.setTransform(2*TK,0,0,2*TK,2*(TX-270*TK),2*(270-(y<500?222:690)*TK));cb();ctx.restore()}
function page(c=P){full(()=>{ctx.fillStyle=c;ctx.fillRect(0,0,FW,FH)})}
function font(sz,it=false,wt=500,fam='Playfair',track=null){
 ctx.font=(it?'italic ':'')+wt+' '+sz+'px '+fam;ctx.letterSpacing=(track??(fam=='Playfair'?-.028:-.03))*sz+'px';ctx.textBaseline='alphabetic';ctx.textAlign='left';ctx.fontKerning='normal'}
function width(s,sz,it,wt,fam){font(sz,it,wt,fam);return ctx.measureText(s).width}
function text(s,x,y,sz,c=K,{it=false,wt=500,fam='Playfair',al=1,left=false}={}){
 if(al<.003)return;font(sz,it,wt,fam);const w=ctx.measureText(s).width;ctx.save();ctx.globalAlpha*=clamp(al);ctx.fillStyle=c;ctx.fillText(s,left?x:x-w/2,y);ctx.restore()}
/* Words of a line. Each rises 0.6 of its height, fades in, and can leave upward. [text, at, {it,c,out}] */
function layout(words,sz,gap=.25){let w=0;const a=words.map(([s,at,o={}])=>{const m=width(s,sz*(o.k||1),o.it,o.wt);const r={s,at,o,x:w,w:m};w+=m+gap*sz;return r});w-=gap*sz;a.forEach(r=>r.x-=w/2);a.w=w;return a}
function words(list,x,y,sz,c=K){said(y,()=>{
 for(const r of layout(list,sz)){
  const u=t<r.at?0:EASE.rise(clamp((t-r.at)/.85)),fade=clamp((t-r.at)/.09),q=r.o.out==null?0:EASE.in(clamp((t-r.o.out)/.15));
  if(fade<=0||q>=1)continue;
  text(r.s,x+r.x,y+(1-u)*sz*.62-q*sz*.7,sz*(r.o.k||1),r.o.c||c,{it:r.o.it,wt:r.o.wt||500,al:fade*(1-q),left:true})}})}
/* A word that is replaced in place: the old one leaves up in 3 frames, the new one springs up from below. */
function slot(versions,x,y,sz){
 let i=0;while(i+1<versions.length&&t>=versions[i+1][1])i++;
 const [s,at,o={}]=versions[i],now=width(s,sz,o.it),prev=i?versions[i-1]:null,was=prev?width(prev[0],sz,(prev[2]||{}).it):now,g=EASE.cam(clamp((t-at)/.4));
 const w=i?mix(was,now,g):now;
 return {w,draw(x0){ctx.save();ctx.beginPath();ctx.rect(x0-sz*.35,y-sz*1.02,max(w,now)+sz*.8,sz*1.42);ctx.clip();
  if(!i)text(s,x0,y,sz,o.c||K,{it:o.it,left:true});
  else{const lv=EASE.in(clamp((t-at)/.12)),u=pop(at+.05,15,10);
   if(lv<1)text(prev[0],x0,y-lv*sz*1.2,sz,(prev[2]||{}).c||K,{it:(prev[2]||{}).it,left:true});
   if(t>at+.05)text(s,x0,y+(1-u)*sz*1.25,sz,o.c||K,{it:o.it,left:true})}
  ctx.restore()}}}
/* clay art stands on its foot, so it can land and squash */
function clay(k,x,foot,w,{rot=0,sq=0,al=1}={}){const m=img[k],h=w*m.height/m.width;layer(x,foot,1+sq*.7,rot,al,()=>ctx.drawImage(m,-w/2,-h,w,h),1-sq)}
function chip(k,x,y,s,rot=0,al=1){const m=img[k],z=s/max(m.width,m.height);layer(x,y,z,rot,al,()=>ctx.drawImage(m,-m.width/2,-m.height/2))}
function shade(x,y,w,a=.13){if(w>1)layer(x,y,1,0,a,()=>{ctx.fillStyle=K;ctx.beginPath();ctx.ellipse(0,0,w/2,w*.05,0,0,TAU);ctx.fill()})}
/* short lines thrown out from a word, like the reference: 3 quick frames, then they coast */
function burst(at,x,y,rx,ry,n=16,c=[G,Y,'#e8806b']){
 if(t<at||t>at+.9)return;const u=EASE.rise(clamp((t-at)/.75)),a=1-clamp((t-at-.25)/.6);
 for(let i=0;i<n;i++){const th=TAU*(i+.5)/n+((i*37)%11-5)*.02,k=1+((i*53)%7)/12,d=.35+.9*u*k,l=9+((i*29)%5)*2.2,px=x+cos(th)*rx*d,py=y+sin(th)*ry*d;
  ctx.save();ctx.globalAlpha*=a;ctx.strokeStyle=c[i%c.length];ctx.lineWidth=3.2;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(px+cos(th)*l*(1-u*.4),py+sin(th)*l*(1-u*.4));ctx.stroke();ctx.restore()}}
/* named pointer. Phosphor cursor-fill, tip at 0,0. keys: [time, x, y, duration] */
const ARROW=new Path2D('M220.49,207.8,207.8,220.49a12,12,0,0,1-17,0l-56.57-56.57L115,214.09c0,.1-.08.21-.13.32a15.83,15.83,0,0,1-14.6,9.59l-.79,0a15.83,15.83,0,0,1-14.41-11L32.8,52.92A16,16,0,0,1,52.92,32.8L213,85.07a16,16,0,0,1,1.41,29.8l-.32.13-50.17,19.26,56.57,56.57A12,12,0,0,1,220.49,207.8Z');
function path(keys){let [,x,y]=keys[0];for(let i=1;i<keys.length;i++){const g=EASE.cam(clamp((t-keys[i][0])/keys[i][3]));x+=(keys[i][1]-keys[i-1][1])*g;y+=(keys[i][2]-keys[i-1][2])*g}return [x,y]}
function pointer(name,c,ink,keys,presses){
 const [x,y]=path(keys);let z=1;for(const p of presses)z-=.17*(clamp((t-p+.03)/.04)-EASE.out(clamp((t-p-.1)/.2)));
 layer(x,y,z,0,1,()=>{
  layer(0,0,.17,0,1,()=>{ctx.translate(-36,-36);ctx.shadowColor='rgba(30,62,43,.25)';ctx.shadowBlur=9;ctx.shadowOffsetY=5;ctx.lineJoin='round';ctx.strokeStyle=PAPER;ctx.lineWidth=26;ctx.stroke(ARROW);ctx.shadowColor='transparent';ctx.fillStyle=c;ctx.fill(ARROW)});
  const w=width(name,18,false,600,'Inter')+24;box(25,31,w,31,15.5,c);text(name,37,52.5,18,ink,{wt:600,fam:'Inter',left:true})})}
const press=(at,pan=0,g=0)=>{cue('down',at,{pan,gain:g});cue('up',at+.115,{pan,gain:g-4});return at};
/* pre-drawn sprites keep shadows cheap under motion blur */
function sprite(w,h,k,cb){const c=document.createElement('canvas');c.width=w*k;c.height=h*k;const o=ctx;ctx=c.getContext('2d');ctx.scale(k,k);cb();ctx=o;c.lw=w;c.lh=h;return c}

const N=12,SHUT=.55;                                              // motion blur: 12 moments inside a 200 degree shutter
let live=-1;
function start(i){cues=[];moves=[];live=i;SHOW[i].draw=SHOW[i].build();SHOW[i].cues=cues;SHOW[i].moves=moves}
const half=document.createElement('canvas');half.width=FW*2;half.height=FH*2;const hx=half.getContext('2d',{alpha:false});
window.seek=(i,s,fine)=>{if(live!==i)start(i);
 const G2=6,n=fine||(SHOW[i].fast&&SHOW[i].fast.some(([a,b])=>s>a&&s<b)?36:N),g=Math.ceil(n/G2);   // averaged in groups of six, so 8 bit rounding stays small
 for(let j=0;j<g;j++){for(let k=0;k<G2;k++){t=max(0,s+((j*G2+k+.5)/(g*G2)-.5)*SHUT/FPS);base();ctx.globalAlpha=1;page();SHOW[i].draw();hx.globalAlpha=1/(k+1);hx.drawImage(buf,0,0)}
  out.globalAlpha=1/(j+1);out.drawImage(half,0,0)}
 out.globalAlpha=1};
window.score=i=>{start(i);return {name:SHOW[i].name,film:SHOW[i].film,length:SHOW[i].len,cues:cues.slice().sort((a,b)=>a.at-b.at),moves}};
