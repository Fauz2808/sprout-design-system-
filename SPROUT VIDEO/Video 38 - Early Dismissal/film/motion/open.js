/* Video 38, the first two scenes: the clip, then school emails landing in the To-Do List. Units are 540 x 960.
   Every contact and move is declared once here; sound.py reads the same list. App layers come from ../ui (same code as the storyboard). */
const D=WORDS.open,LEN=10,CORAL='#ffb09c',CREAM='#fffaf0',CUT=4.62;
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

opening('Emails land in the list','open',LEN,()=>{
 /* wall poses: middle of the card, tilt */
 const WALL={trip:[256,404,-3],paj:[283,556,2.4],pick:[264,706,-1.6]},hitW={trip:4.98,paj:5.33,pick:5.73},FALL=.36;
 const up=6.36,rise=move(up,1.1,'cam',{kind:'envelope',pan:[0,0],gain:1});
 /* gathered above the list, front to back */
 const STK={paj:[270,408,1.5],trip:[270,396,-2.2],pick:[270,384,1.2]},FL=.7,hitL={paj:7.72,trip:8.3,pick:8.9};
 ['trip','paj','pick'].forEach((k,i)=>cue(['land','soft','touch'][i],hitW[k],{pan:[-.15,.15,0][i],gain:[0,-1,0][i]}));
 KEYS_.forEach((k,i)=>{cue('block',hitL[k],{take:i,pan:0,gain:i==2?2:0});if(i==2)move(hitL[k]-FL,FL,'land',{kind:'swing',pan:[0,0],gain:-3})});
 const fly=k=>EASE.mid(clamp((t-hitL[k]+FL)/FL)*.62)/EASE.mid(.62);                      // still moving when it hits
 const gap=k=>EASE.cam(clamp((t-hitL[k]+.55)/.6));                                       // the list opens before the email arrives
 const rowY=k=>{let y=64;for(const q of ['pick','trip','paj']){if(q==k)return y;y+=RH*gap(q)}return y};
 const kick=()=>KEYS_.reduce((s,k)=>s+spring(hitL[k],7,19,9),0);
 function wall(){page(P);ctx.save();ctx.shadowColor='rgba(30,62,43,.10)';ctx.shadowBlur=30;const g=ctx.createLinearGradient(0,280,540,960);g.addColorStop(0,'#d8e6da');g.addColorStop(.6,'#c5d7c8');g.addColorStop(1,'#b9cebd');round(0,280,540,760,36);ctx.fillStyle=g;ctx.fill();ctx.restore()}
 function phone(){const off=(1-rise())*720;if(off>=719)return;
  ctx.save();ctx.translate(PX,PY+off+kick()*.35);ctx.scale(PZ,PZ);ctx.imageSmoothingQuality='high';shadowBox(-7,-7,407,790,51,22,10,.2,'#fffdf8');
  ctx.save();round(0,0,393,760,44);ctx.clip();ctx.drawImage(img.screen,0,0,393,760);
  const y0=166+kick()*.6,end=rowY('end'),h=end+35;box(16,y0,361,h,16,'#fff');ctx.save();round(16,y0,361,h,16);ctx.clip();ctx.drawImage(img.head,16,y0,361,64);
  for(const k of ['pick','trip','paj']){const g=gap(k),y=y0+rowY(k);if(g<=0)continue;
   const a=t>=hitL[k]+.13?1:0;if(a<1){ctx.globalAlpha=1-a;box(24,y+3,345,max(0,RH*g-6),12,'#eef3ee');ctx.globalAlpha=1}
   if(a>0){ctx.globalAlpha=a;ctx.drawImage(img['row-'+k],16,y,361,RH);ctx.globalAlpha=1}}
  ctx.drawImage(img.foot,16,y0+end,361,35);ctx.restore();
  ctx.drawImage(img.today,16,y0+h+16,361,27);box(16,y0+h+54,361,170,16,'#fff');ctx.drawImage(img.event,16,y0+h+54,361,170);ctx.restore();ctx.restore()}
 /* one email. it falls on the wall, gathers with the others, then drops into its row and becomes it */
 function mail(k){const [wx,wy,wr]=WALL[k],at=hitW[k];if(t<at-FALL)return;
  const f=clamp((t-at+FALL)/FALL),i=KEYS_.indexOf(k),q=EASE.cam(clamp((t-up-.02*i)/1.05)),u=t<hitL[k]-FL?0:fly(k),m=EASE.out(clamp((t-hitL[k])/.2));if(m>=1)return;
  const [sx,sy,sr]=STK[k],s1=spring(at,.05,20,10),ry=PY+PZ*(166+rowY(k)+RH/2)+kick();
  let x=mix(wx,sx,q),y=wy+(1-EASE.fall(f))*34,r=mix(wr*2.4,wr,EASE.fall(f)),z=mix(1.3*(1+.42*(1-EASE.fall(f))),1.12,q);const air=1-EASE.fall(f);
  y=mix(y,sy,q);r=mix(r,sr,q);x=mix(x,PX+PZ*196.5,u);y=mix(y,ry,u)-30*sin(PI*clamp(u*1.25))*(1-u);r=mix(r,0,u)+sin(PI*u)*-3;z=mix(z,361*PZ/320,u);
  const h=mix(MH[k],RH*PZ/z,m),w=320,sh=(1-m)*(.24+.06*sin(PI*u))*(1-.4*air);
  layer(x,y,z*(1+s1),r,clamp(f/.4),()=>{ctx.imageSmoothingQuality='high';if(sh>.004)shadowBox(-w/2,-h/2,w,h,mix(18,3,m),15+10*sin(PI*u)+26*air,7+22*air,sh,'#fff');
   else box(-w/2,-h/2,w,h,3,'#fff');
   const a=1-clamp((t-hitL[k]+.03)/.07);if(a>0){ctx.save();round(-w/2,-h/2,w,h,18);ctx.clip();ctx.globalAlpha*=a;ctx.drawImage(img['mail-'+k],-w/2,-MH[k]/2,w,MH[k]);ctx.restore()}
   const b=clamp((t-hitL[k]-.03)/.1);if(b>0){ctx.globalAlpha*=b;ctx.drawImage(img['row-'+k],-w/2,-h/2,w,h)}},z*(1-s1))}
 return ()=>{
  if(t<CUT){const n=max(1,min(120,1+floor(CLIPT*24+1e-6))),z=1+.035*EASE.mid(clamp(CLIPT/CUT));
   ctx.save();ctx.imageSmoothingQuality='high';ctx.translate(270,330);ctx.scale(z,z);ctx.translate(-270,-330);ctx.drawImage(clip[n],0,0,540,960);ctx.restore();
   const g=ctx.createLinearGradient(0,590,0,870);g.addColorStop(0,'rgba(15,35,24,0)');g.addColorStop(.45,'rgba(15,35,24,.42)');g.addColorStop(1,'rgba(15,35,24,0)');ctx.fillStyle=g;ctx.fillRect(0,590,540,280);
   cap('Field trip',V.field,'Thursday.',V.thu,V.paj-.05);cap('Pajama day',V.paj,'Friday.',V.fri,V.early-.05);cap('Early dismissal...',V.early,'today?',V.today,CUT,CORAL);return}
  wall();phone();
  /* the whole sentence stays up, so every phrase can be read for at least .8 s */
  say(116,40,['Sprout',V.sprout],['turns',V.turns]);say(172,54,['school',V.school,G_()],['emails',V.emails,G_()]);
  say(234,54,['into',V.into],['one',V.one,G_()],['list.',V.list,G_()]);
  for(const k of ['pick','trip','paj'])mail(k)}},[[4.62,5.76],[6.34,8.95]]);

const clip=[];
window.ready=(async()=>{
 await Promise.all(['500 40px Playfair','italic 500 40px Playfair','italic 600 40px Playfair','600 20px Inter','500 20px Inter'].map(f=>document.fonts.load(f,'today?')));
 const get=async(o,k,u)=>{const m=new Image();m.src=u;await m.decode();o[k]=m};
 await Promise.all(['screen','head','foot','today','event',...KEYS_.flatMap(k=>['row-'+k,'mail-'+k])].map(k=>get(img,k,'../ui/'+k+'.png')));
 for(let i=1;i<=120;i+=20)await Promise.all(Array.from({length:Math.min(20,121-i)},(_,j)=>get(clip,i+j,'../ui/clip/'+String(i+j).padStart(3,'0')+'.jpg')));return true})();
