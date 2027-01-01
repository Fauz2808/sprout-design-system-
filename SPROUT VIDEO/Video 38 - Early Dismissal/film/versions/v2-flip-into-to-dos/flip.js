/* Video 38, version 2: the clip, then each school email flips over and its to-do is on the back. Then the three join one list.
   The clip, voice, headline and app layers are the same as version 1 (open.js). Units are 540 x 960.
   Every contact and move is declared once here; sound.py reads the same list. */
const D=WORDS.open,LEN=10.6,CORAL='#ffb09c',CREAM='#fffaf0',CUT=4.62;
/* when each phrase is really heard, measured on Voice-open.wav */
const V={field:.23,thu:.69,paj:1.36,fri:2.28,early:2.86,today:3.96,sprout:4.96,turns:5.41,school:5.72,emails:6.19,into:6.72,one:7.01,list:7.36};
const KEYS_=['paj','trip','pick'],PZ=1.125,PX=49,PY=306,RH=67,MH={paj:87,trip:104,pick:87};
let CLIPT=0;{const s0=window.seek;window.seek=(i,s,f)=>{CLIPT=s;s0(i,s,f)}}      // the clip holds one frame inside the shutter, so faces never double
const shadowBox=(x,y,w,h,r,b,dy,a,c='#fff')=>{ctx.save();ctx.shadowColor=`rgba(30,62,43,${a})`;ctx.shadowBlur=b*2;ctx.shadowOffsetY=dy*2;box(x,y,w,h,r,c);ctx.restore()};
/* captions on the clip: small lead, big word below. each word fades in with an 8px rise just before it is heard */
function cap(lead,a,big,b,out,c=CREAM){if(t<a-.05||t>=out)return;ctx.save();ctx.shadowColor='rgba(15,35,24,.65)';ctx.shadowBlur=18;ctx.shadowOffsetY=2;
 const w=(s,at,y,sz,o)=>{const u=EASE.out(clamp((t-at+.03)/.16));text(s,270,y+(1-u)*4,sz,o.c,{...o,al:u})};
 w(lead,a,690,25,{c:CREAM,fam:'Inter',wt:600});w(big,b,756,70,{c,it:true,wt:600});ctx.restore()}
const say=(y,sz,...w)=>words(w.map(([s,k,o={}])=>[s,k-LEAD,o]),270,y,sz);
const G_=o=>({it:true,c:G,...o});

opening('Emails flip into to-dos','open',LEN,()=>{
 /* wall poses: middle of the card, tilt */
 const WALL={trip:[256,404,-3],paj:[283,556,2.4],pick:[264,706,-1.6]},hitW={trip:4.98,paj:5.33,pick:5.73},FALL=.36;
 const up=8.2,rise=move(up,1.1,'cam',{kind:'swing',pan:[0,0],gain:-1});
 ['trip','paj','pick'].forEach((k,i)=>cue(['land','soft','touch'][i],hitW[k],{pan:[-.15,.15,0][i],gain:[0,-1,0][i]}));
 const CW=416,BH=CW*RH/361,F3=1000;                                                      // card width on the wall, height of a to-do at that width, lens
 /* the turn: ends still moving, snaps flat on its sound */
 const TD=.75,snap={trip:6.8,paj:7.2,pick:7.66},turn=k=>EASE.mid(clamp((t-snap[k]+TD)/TD)*.7)/EASE.mid(.7);
 ['trip','paj','pick'].forEach((k,i)=>{move(snap[k]-TD,TD,'mid',{kind:['envelope','paper','bamboo'][i],pan:[[-.15,-.1],[.15,.1],[0,0]][i],gain:[-1,-5,-2][i]});cue('block',snap[k],{take:[0,1,3][i],pan:[-.12,.12,0][i],gain:0})});
 /* the join: field trip and pajamas slide down together, early dismissal goes over them to the top */
 const hitL={trip:9.1,paj:9.1,pick:9.62},FL={trip:.85,paj:.85,pick:.34},SLOT={pick:0,trip:1,paj:2};
 cue('land',9.1,{gain:-2});cue('block',9.62,{take:2,gain:2});
 const fly=k=>EASE.mid(clamp((t-hitL[k]+FL[k])/FL[k])*.62)/EASE.mid(.62);
 const kick=()=>spring(9.1,4,19,9)+spring(9.62,7,19,9);
 function wall(){page(P);ctx.save();ctx.shadowColor='rgba(30,62,43,.10)';ctx.shadowBlur=30;const g=ctx.createLinearGradient(0,280,540,960);g.addColorStop(0,'#d8e6da');g.addColorStop(.6,'#c5d7c8');g.addColorStop(1,'#b9cebd');round(0,280,540,760,36);ctx.fillStyle=g;ctx.fill();ctx.restore()}
 function phone(){const off=(1-rise())*720;if(off>=719)return;
  ctx.save();ctx.translate(PX,PY+off+kick()*.35);ctx.scale(PZ,PZ);ctx.imageSmoothingQuality='high';shadowBox(-7,-7,407,790,51,22,10,.2,'#fffdf8');
  ctx.save();round(0,0,393,760,44);ctx.clip();ctx.drawImage(img.screen,0,0,393,760);
  const y0=166+kick()*.6,end=64+3*RH,h=end+35;box(16,y0,361,h,16,'#fff');ctx.save();round(16,y0,361,h,16);ctx.clip();ctx.drawImage(img.head,16,y0,361,64);
  for(const k of KEYS_){const y=y0+64+RH*SLOT[k];if(t<hitL[k]+.13)box(24,y+3,345,RH-6,12,'#eef3ee');else ctx.drawImage(img['row-'+k],16,y,361,RH)}
  ctx.drawImage(img.foot,16,y0+end,361,35);ctx.restore();
  ctx.drawImage(img.today,16,y0+h+16,361,27);box(16,y0+h+54,361,170,16,'#fff');ctx.drawImage(img.event,16,y0+h+54,361,170);ctx.restore();ctx.restore()}
 /* both sides of a card, drawn once */
 const side=(w,h,rr,cb)=>sprite(w,h,4,()=>{ctx.imageSmoothingQuality='high';box(0,0,w,h,rr,'#fff');ctx.save();round(0,0,w,h,rr);ctx.clip();cb();ctx.restore()});
 const FRONT={},BACK={},DIM={};for(const k of KEYS_){const h=MH[k]*1.3;FRONT[k]=side(CW,h,23,()=>ctx.drawImage(img['mail-'+k],0,0,CW,h));BACK[k]=side(CW,BH,20,()=>ctx.drawImage(img['row-'+k],0,0,CW,BH));DIM[k]=[side(CW,h,23,()=>box(0,0,CW,h,0,K)),side(CW,BH,20,()=>box(0,0,CW,BH,0,K))]}
 /* a real turn around the middle line: thin slices, each at its own depth */
 function slices(m,th,back,al=1){const h=m.lh,n=44,c=cos(th),q=sin(th),at=v=>{const mm=back?-v:v,s=F3/(F3+mm*q);return [mm*c*s,s]};
  if(al<.004)return;ctx.save();ctx.globalAlpha*=al;for(let i=0;i<n;i++){const v0=-h/2+h*i/n,v1=v0+h/n,[a,s0]=at(v0),[b,s1]=at(v1),w=CW*(s0+s1)/2,y=min(a,b),hh=abs(b-a);if(hh<.02)continue;
   ctx.drawImage(m,0,m.height*i/n,m.width,m.height/n,-w/2,al<1?y:y-.15,w,al<1?hh:hh+.3)}ctx.restore()}
 function mail(k){const [wx,wy,wr]=WALL[k],at=hitW[k];if(t<at-FALL)return;
  const f=EASE.fall(clamp((t-at+FALL)/FALL)),air=1-f,go=turn(k),th=PI*go+spring(snap[k],.24,19,10),back=th>PI/2,up3=sin(PI*clamp(go));
  const u=t<hitL[k]-FL[k]?0:fly(k),m=clamp((t-hitL[k])/.2);if(m>=1)return;
  const x=mix(wx,PX+PZ*196.5,k=='pick'?EASE.cam(clamp((t-8.2)/.85)):u),y0=wy+air*34-up3*8,ty=PY+(1-rise())*720+PZ*(166+64+RH*(SLOT[k]+.5))+kick(),lift=k=='pick'?EASE.cam(clamp((t-8.2)/.6))*(1-u):sin(PI*u)*.35;
  /* early dismissal first rises clear of the other two and waits above the list, then drops into the top row */
  const o=k=='pick'?EASE.cam(clamp((t-8.2)/.85)):0,yh=mix(y0,516,o),y=mix(yh,ty,u),r=mix(mix(mix(wr*2.4,wr,f),wr*.35,go),0,u),z=(1+.42*air)*(1+.05*up3)*(1+spring(at,.05,20,10))*mix(1,361*PZ/CW,u)*(1+.045*lift);
  const h=(back?BH:MH[k]*1.3)*max(.03,abs(cos(th))),sh=(1-EASE.out(m))*(.22+.08*lift);
  layer(x,y,z,r,clamp((t-at+FALL)/FALL/.4),()=>{ctx.imageSmoothingQuality='high';
   if(sh>.004)shadowBox(-CW/2+3,-h/2+1,CW-6,max(1,h-2),mix(20,4,m),18+30*air+16*up3+12*lift,8+24*air+20*up3+8*lift,sh*(1-.4*air),'#fff');
   if(abs(th)<.002||(back&&abs(th-PI)<.002)){const s=back?BACK[k]:FRONT[k];ctx.drawImage(s,-CW/2,-s.lh/2,CW,s.lh)}else{
    /* the card has a 3 unit edge, seen when it stands on its side */
    const e=3*abs(sin(th));if(abs(cos(th))<.2)box(-CW/2+4,-e/2,CW-8,e,1.5,'#e6ebe4');
    slices(back?BACK[k]:FRONT[k],th,back);slices(DIM[k][+back],th,back,.18*sin(th)**2)}})}
 return ()=>{
  if(t<CUT){const n=max(1,min(120,1+floor(CLIPT*24+1e-6))),z=1+.035*EASE.mid(clamp(CLIPT/CUT));
   ctx.save();ctx.imageSmoothingQuality='high';ctx.translate(270,330);ctx.scale(z,z);ctx.translate(-270,-330);ctx.drawImage(clip[n],0,0,540,960);ctx.restore();
   const g=ctx.createLinearGradient(0,590,0,870);g.addColorStop(0,'rgba(15,35,24,0)');g.addColorStop(.45,'rgba(15,35,24,.42)');g.addColorStop(1,'rgba(15,35,24,0)');ctx.fillStyle=g;ctx.fillRect(0,590,540,280);
   cap('Field trip',V.field,'Thursday.',V.thu,V.paj-.05);cap('Pajama day',V.paj,'Friday.',V.fri,V.early-.05);cap('Early dismissal...',V.early,'today?',V.today,CUT,CORAL);return}
  wall();phone();
  /* the whole sentence stays up, so every phrase can be read for at least .8 s */
  say(116,40,['Sprout',V.sprout],['turns',V.turns]);say(172,54,['school',V.school,G_()],['emails',V.emails,G_()]);
  say(234,54,['into',V.into],['one',V.one,G_()],['list.',V.list,G_()]);
  for(const k of ['paj','trip','pick'])mail(k)}},[[4.62,5.76],[6.02,7.72],[8.2,9.66]]);

const clip=[];
window.ready=(async()=>{
 await Promise.all(['500 40px Playfair','italic 500 40px Playfair','italic 600 40px Playfair','600 20px Inter','500 20px Inter'].map(f=>document.fonts.load(f,'today?')));
 const get=async(o,k,u)=>{const m=new Image();m.src=u;await m.decode();o[k]=m};
 await Promise.all(['screen','head','foot','today','event',...KEYS_.flatMap(k=>['row-'+k,'mail-'+k])].map(k=>get(img,k,'../ui/'+k+'.png')));
 for(let i=1;i<=120;i+=20)await Promise.all(Array.from({length:Math.min(20,121-i)},(_,j)=>get(clip,i+j,'../ui/clip/'+String(i+j).padStart(3,'0')+'.jpg')));return true})();
