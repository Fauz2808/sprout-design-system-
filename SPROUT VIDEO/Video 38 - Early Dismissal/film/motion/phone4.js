/* Video 38, version 4 "School emails, sorted". 12.6 s, near to Fambot's reel: dad, one list, one page that says what Sprout does.
   One clean cut from dad to the app. He is never shown again. Units are 540 x 960. V = when each word is heard.
   Every contact and move is declared once here; sound.py reads the same list. */
const V=WORDS.phone4,LEN=V.end,CORAL='#ffb09c',CREAM='#fffaf0';
const PX=49,PY0=306,PZ=1.125,DO=['pick','trip','paj'];
const MH=k=>k=='trip'?104:87,CW=380,RH=67,BH=CW*RH/361,F3=1000,KZ=CW/320;
EASE.io=u=>.5-.5*cos(PI*u);
let CLIPT=0;{const s0=window.seek;window.seek=(i,s,f)=>{CLIPT=s;s0(i,s,f)}}           // the clip holds one frame inside the shutter, and the cut falls between two frames
const clip=[],LOOK=3.45,CUT=V.sprout-.13,clipAt=s=>min(4.95,s+LOOK-V.today+.05);      // he looks up at 3.45 s of the clip, heard on "today?"
const shadowBox=(x,y,w,h,r,b,dy,a,c='#fff')=>{ctx.save();ctx.shadowColor=`rgba(30,62,43,${a})`;ctx.shadowBlur=b*2;ctx.shadowOffsetY=dy*2;box(x,y,w,h,r,c);ctx.restore()};

opening('School emails, sorted','phone4',LEN,()=>{
 const io=(a,d,x=t)=>EASE.io(clamp((x-a)/d));
 /* three phrases on his sweater */
 const C4=[['Field trip.',V.field,606,39],['Pajama day.',V.pajama,655,39],['Early dismissal...',V.early,704,39]];C4.forEach((c,i)=>cue('touch',c[1],{pan:.1,gain:-4}));
 /* cut to the app: three emails wait above the phone, the phone comes up, each email turns over and lands as its to-do. Early dismissal lands last, on top */
 const UP=V.into-.62,PD=1.15,up=move(UP,PD,'io',{kind:'swing',pan:[0,0],gain:0});cue('land',UP+PD-.12,{gain:-1});
 cue('block',CUT+.02,{take:0,gain:-1});const arrive=move(CUT-.25,.95,'io');
 const TD=1.05,S0={trip:V.into-.42,paj:V.into-.2,pick:V.into+.06},turn=k=>io(S0[k],TD),JOIN=k=>max(S0[k]+TD,UP+PD);
 ['trip','paj','pick'].forEach((k,i)=>{move(S0[k],TD,'io',{kind:['envelope','paper','bamboo'][i],pan:[-.1,.1],gain:[-2,-5,-2][i]});cue('block',S0[k]+TD-.1,{take:[1,3,0][i],pan:[-.08,.08,0][i],gain:-2})});
 const WY={pick:392,trip:552,paj:708},WR={pick:-1.5,trip:1.3,paj:-1.2},WZ=1.09;
 /* the tick, in the breath between "No digging." and "No surprises." */
 const TICK=V.no2-.13,lean=()=>io(V.no1-.3,2.2);cue('down',TICK,{gain:3,pan:-.25});cue('up',TICK+.1,{pan:-.25});
 /* last page */
 const X=V.school2-.72,off=move(X,.9,'io',{kind:'swing',pan:[0,0],gain:0}),EC=V.school2+.16;cue('land',EC,{gain:-1});cue('touch',EC+1.62,{gain:-1});

 function dad(){const n=max(1,min(119,1+floor(clipAt(CLIPT)*24+1e-6))),z=1+.045*io(0,CUT+1.2,CLIPT);ctx.save();ctx.imageSmoothingQuality='high';ctx.translate(300,300);ctx.scale(z,z);ctx.translate(-300,-300);ctx.drawImage(clip[n],0,0,540,960);ctx.restore();
  const sh=(x,y,w,h,a)=>{ctx.save();ctx.translate(x,y);ctx.scale(1,h/w);const g=ctx.createRadialGradient(0,0,0,0,0,w);g.addColorStop(0,`rgba(15,35,24,${a})`);g.addColorStop(.55,`rgba(15,35,24,${a*.62})`);g.addColorStop(1,'rgba(15,35,24,0)');ctx.fillStyle=g;ctx.fillRect(-w,-w,2*w,2*w);ctx.restore()};
  sh(348,690,250,170,.5*io(0,.35));
  ctx.save();ctx.shadowColor='rgba(15,35,24,.6)';ctx.shadowBlur=16;ctx.shadowOffsetY=2;
  for(const [s,a,y,z] of C4){const u=EASE.out(clamp((t-a+.07)/.2));text(s,348,y+(1-u)*9,z,CREAM,{al:u,wt:600})}
  {const u=EASE.out(clamp((t-V.today+.07)/.2));text('today?',348,779+(1-u)*12,76,CORAL,{al:u,it:true,wt:600})}ctx.restore()}
 function green(y,r){const g=ctx.createLinearGradient(60,0,400,960);g.addColorStop(0,'#e2ece3');g.addColorStop(.6,'#cbdbce');g.addColorStop(1,'#bccfc0');ctx.save();ctx.shadowColor='rgba(30,62,43,.10)';ctx.shadowBlur=30;round(-1,y,542,1000-y,r);ctx.fillStyle=g;ctx.fill();ctx.restore()}
 const ground=()=>{page(P);green(280,36)};
 const side=(w,h,rr,cb)=>sprite(w,h,4,()=>{ctx.imageSmoothingQuality='high';box(0,0,w,h,rr,'#fff');ctx.save();round(0,0,w,h,rr);ctx.clip();cb();ctx.restore()});
 const FRONT={},BACK={},DIM={};
 for(const k of DO){const h=MH(k)*KZ;FRONT[k]=side(CW,h,21,()=>ctx.drawImage(img['mail-'+k],0,0,CW,h));BACK[k]=side(CW,BH,18,()=>ctx.drawImage(img['row-'+k],0,0,CW,BH));DIM[k]=[side(CW,h,21,()=>box(0,0,CW,h,0,K)),side(CW,BH,18,()=>box(0,0,CW,BH,0,K))]}
/* a real turn around the middle line: thin slices, each at its own depth */
 function slices(m,th,bk,al=1){const h=m.lh,n=44,c=cos(th),q=sin(th),at=v=>{const mm=bk?-v:v,s=F3/(F3+mm*q);return [mm*c*s,s]};
  if(al<.004)return;ctx.save();ctx.globalAlpha*=al;for(let i=0;i<n;i++){const v0=-h/2+h*i/n,v1=v0+h/n,[a,s0]=at(v0),[b,s1]=at(v1),w=CW*(s0+s1)/2,y=min(a,b),hh=abs(b-a);if(hh<.02)continue;ctx.drawImage(m,0,m.height*i/n,m.width,m.height/n,-w/2,al<1?y:y-.15,w,al<1?hh:hh+.3)}ctx.restore()}

 const PY=()=>PY0+(1-up())*522+(1-arrive())*26-off()*1000,slot=i=>PY0+PZ*(166+64+RH*(i+.5));
 function todo(k){const i=DO.indexOf(k),h0=MH(k)*KZ;if(t>=JOIN(k))return;
  const go=turn(k),th=PI*go,bk=th>PI/2,hi=sin(PI*go),j=go,a=1-arrive();
  const x=270,y=mix(WY[k]+a*(14+10*i),slot(i),j)-hi*10,r=WR[k]*(1-j),z=mix(WZ,361*PZ/CW,j)*(1+.05*hi)*(1+.03*a);
  const h=(bk?BH:h0)*max(.03,abs(cos(th))),sh=.24*(1-j);
  layer(x,y,z,r,1,()=>{ctx.imageSmoothingQuality='high';shadowBox(-CW/2+3,-h/2+1,CW-6,max(1,h-2),mix(18,3,j),18+14*hi,9+18*hi,sh,'#fff');
   if(th<.002||PI-th<.002){const s=bk?BACK[k]:FRONT[k];ctx.drawImage(s,-CW/2,-s.lh/2,CW,s.lh)}else{const e=3*abs(sin(th));if(abs(cos(th))<.2)box(-CW/2+4,-e/2,CW-8,e,1.5,'#e6ebe4');slices(bk?BACK[k]:FRONT[k],th,bk);slices(DIM[k][+bk],th,bk,.18*sin(th)**2)}})}
 /* the Daily Brief */
 function phone(){ctx.save();{const q=1+.03*lean();ctx.translate(270,PY()+PZ*230);ctx.scale(q,q);ctx.translate(-270,-PY()-PZ*230)}ctx.translate(PX,PY());ctx.scale(PZ,PZ);ctx.imageSmoothingQuality='high';shadowBox(-7,-7,407,944,51,22,10,.2,'#fffdf8');
  ctx.save();round(0,0,393,930,44);ctx.clip();box(0,700,393,230,0,P);ctx.drawImage(img.screen,0,0,393,760);const y0=166,end_=64+3*RH,h=end_+35;
  ctx.save();ctx.translate(16,y0);box(0,0,361,h,16,'#fff');round(0,0,361,h,16);ctx.clip();ctx.drawImage(img.head,0,0,361,64);
  DO.forEach((k,i)=>{const y=64+RH*i;if(t<JOIN(k))box(8,y+3,345,RH-6,12,'#eef3ee');else ctx.drawImage(img['row-'+k],0,y,361,RH)});
  const u=clamp((t-TICK)/.1),ty=64+RH;if(u>0){ctx.globalAlpha=u;ctx.drawImage(img['row-trip-done'],0,ty,361,RH);ctx.globalAlpha=1;
   const p=1+spring(TICK,.4,18,8);ctx.save();ctx.translate(22,ty+RH/2);ctx.scale(p,p);ctx.beginPath();ctx.rect(-10.5,-10.5,21,21);ctx.clip();ctx.drawImage(img['row-trip-done'],-22,-RH/2,361,RH);ctx.restore()}
  ctx.drawImage(t>=TICK+.05?img.foot1:img.foot,0,end_,361,35);ctx.restore();
  ctx.drawImage(img.today,16,y0+h+16,361,27);box(16,y0+h+54,361,170,16,'#fff');ctx.drawImage(img.event,16,y0+h+54,361,170);ctx.restore();
  /* a fingertip */
  const a=io(TICK-.62,.25)*(1-io(TICK+.22,.25));if(a>0){const g=io(TICK-.62,.56),d=clamp((t-TICK+.05)/.05)-EASE.out(clamp((t-TICK-.1)/.2));layer(mix(120,38,g),y0+ty+RH/2+mix(70,0,g),1-.16*d,0,a,()=>{ctx.beginPath();ctx.arc(0,0,19,0,TAU);ctx.fillStyle=`rgba(30,62,43,${.2+.12*d})`;ctx.fill();ctx.strokeStyle='rgba(255,255,255,.75)';ctx.lineWidth=1.5;ctx.stroke()})}
  ctx.restore()}
 /* headline words ease up into place and ease out */
 const line=(y,sz,out,...w)=>{for(const r of layout(w.map(([s,k,o={}])=>[s,k-.14,o]),sz)){const u=io(r.at,.5),v=io(out,.35);if(u<=0||v>=1)continue;text(r.s,270+r.x,y+(1-u)*sz*.4-v*sz*.35,sz,r.o.c||K,{it:r.o.it,wt:r.o.wt||500,left:true,al:io(r.at,.32)*(1-v)})}},GI={it:true,c:G};
 const CLOV=sprite(300,320,4,()=>{ctx.imageSmoothingQuality='high';ctx.shadowColor='rgba(30,62,43,.28)';ctx.shadowBlur=60;ctx.shadowOffsetY=40;ctx.drawImage(img.knit,30,20,240,240*img.knit.height/img.knit.width)});

 function end(){const u=off();if(u<=0)return;const g=ctx.createLinearGradient(0,0,200,960);g.addColorStop(.3,'#f4f1ea');g.addColorStop(1,'#dfe9df');ctx.save();ctx.shadowColor='rgba(30,62,43,.2)';ctx.shadowBlur=40;round(-10,(1-u)*1010,560,1000,36*(1-u));ctx.fillStyle=g;ctx.fill();ctx.restore();
  const f=io(EC-.75,.85);layer(270,mix(300,246,f),mix(.66,.8,f),mix(-10,0,f),io(EC-.75,.5),()=>ctx.drawImage(CLOV,-150,-150,300,320));
  const w=(a,cb,y)=>{const q=io(a,.6);if(q>0)layer(270,y+(1-q)*22,1,0,q,cb)};
  w(V.school2-.2,()=>text('School emails,',0,0,70,K),468);w(V.sorted-.24,()=>text('sorted.',0,0,92,G,{it:true}),556);
  w(V.sorted+.32,()=>text('One list, every morning.',0,0,25,K,{fam:'Inter',wt:500}),622);
  w(EC+1.25,()=>{box(-108,-31,216,62,31,G);text('Get Sprout',0,9,26,'#fff')},706);w(EC+1.4,()=>text('joinsprout.co',0,0,22,K,{fam:'Inter'}),782)}
 return ()=>{if(CLIPT<CUT)return dad();
  if(off()<1){ground();phone();['paj','trip','pick'].forEach(todo);
   const o1=V.no1-.5,o2=X-.05;line(128,37,o1,['Sprout',V.sprout],['turns',V.turns],['school',V.school],['emails',V.emails]);line(202,54,o1,['into',V.into],['one',V.one,GI],['simple',V.simple,GI],['list.',V.list,GI]);
   line(132,52,o2,['No',V.no1],['digging.',V.digging]);line(208,62,o2,['No',V.no2,GI],['surprises.',V.surprises,GI])}
  end()}},[[V.into-.6,V.into+1.2],[V.school2-.75,V.school2+.2]]);

window.ready=(async()=>{
 await Promise.all(['500 40px Playfair','600 40px Playfair','italic 500 40px Playfair','italic 600 40px Playfair','600 20px Inter','500 20px Inter'].map(f=>document.fonts.load(f,'today?')));
 const get=async(o,k,u)=>{const m=new Image();m.src=u;await m.decode();o[k]=m};
 await Promise.all(['screen','today','event','head','foot','foot1','row-trip-done',...DO.map(k=>'row-'+k),...DO.map(k=>'mail-'+k)].map(k=>get(img,k,'../ui/'+k+'.png')));await get(img,'knit','../assets/ui/knit.webp');
 await Promise.all(Array.from({length:119},(_,j)=>get(clip,j+1,'../ui/clip/'+String(j+1).padStart(3,'0')+'.jpg')));return true})();
