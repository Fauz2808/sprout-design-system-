/* Video 38, version 3 "Eventually", with the phone. The emails pile up behind the man. After "today?" he drops away, the emails flip into to-dos
   and the phone from versions 1 and 2 takes over. After that he is never shown again: the last line plays on the phone. Units are 540 x 960.
   Every travel starts and ends slowly (EASE.io) and takes about a second.
   Every contact and move is declared once here; sound.py reads the same list. V = when each word is heard. */
const V=WORDS.phone2,LEN=V.end,CORAL='#ffb09c',CREAM='#fffaf0';
const PX=49,PY0=306,PZ=1.125,PILE_=['trip','bake','lunch','book','pic','paj','gym','choir','room','eyes'],DO=['pick','trip','paj'];
const MH=k=>k=='trip'?104:87,CW=380,RH=67,BH=CW*RH/361,F3=1000,KZ=CW/320;
EASE.io=u=>.5-.5*cos(PI*u);
let CLIPT=0;{const s0=window.seek;window.seek=(i,s,f)=>{CLIPT=s;s0(i,s,f)}}           // the man holds one frame inside the shutter, so his face never doubles
const shadowBox=(x,y,w,h,r,b,dy,a,c='#fff')=>{ctx.save();ctx.shadowColor=`rgba(30,62,43,${a})`;ctx.shadowBlur=b*2;ctx.shadowOffsetY=dy*2;box(x,y,w,h,r,c);ctx.restore()};
const man=[],clip=[],shade_=[];
/* which moment of the 5 second clip he is in. It runs forward to a look up, back down to reading, then forward to a second look up. Turns are eased. */
const LOOK=3.45,T1=V.today-.06,T2=V.now-.12,T3=V.i2+.12,PLAY=(()=>{
 const k=[],a=T1-LOOK;if(a>0)k.push([0,a],[a,.02]);else k.push([0,-a]);k.push([T1,LOOK]);
 const c=min(4.9,LOOK+T2-T1);k.push([T1+c-LOOK,c],[T2,c]);
 const T=T3-T2,d=(c-.12)+(LOOK-.12);if(d>=T){const x=(c+LOOK-T)/2;k.push([T2+c-x,x])}else k.push([T2+(c-.12)/d*T,.12]);k.push([T3,LOOK]);
 let s=T3,p=LOOK,up=1;while(s<LEN){const q=up?4.92:3.75;s+=abs(q-p);p=q;up=!up;k.push([s,p])}return k})();
const at_=s=>{let i=1;while(i<PLAY.length-1&&s>PLAY[i][0])i++;const [a,x]=PLAY[i-1],[b,y]=PLAY[i];return b-a<1e-6?y:mix(x,y,clamp((s-a)/(b-a)))};
const clipAt=s=>{let v=0;for(let i=0;i<9;i++)v+=at_(s+(i-4)*.03);return v/9};
/* captions on his sweater: small lead, big word below */
function cap(lead,a,big,b,out,{c=CREAM,x=352,y=742,sz=54,mv=true}={}){if(t<min(a,b)-.05||t>=out)return;const q=clamp((t-out+.12)/.12);ctx.save();ctx.globalAlpha*=1-q;
 const gu=EASE.out(clamp((t-min(a,b)+.03)/.2));ctx.save();ctx.translate(x,y+38);ctx.scale(1,.36);const g=ctx.createRadialGradient(0,0,0,0,0,215);g.addColorStop(0,`rgba(15,35,24,${.46*gu})`);g.addColorStop(1,'rgba(15,35,24,0)');ctx.fillStyle=g;ctx.fillRect(-215,-215,430,430);ctx.restore();
 ctx.shadowColor='rgba(15,35,24,.65)';ctx.shadowBlur=18;ctx.shadowOffsetY=2;
 const w=(s,at,yy,z,o)=>{if(!s)return;const u=EASE.out(clamp((t-at+.03)/.16));text(s,x,yy+(1-u)*5,z,o.c,{...o,al:u})};
 w(lead,a,y,23,{c:CREAM,fam:'Inter',wt:600});w(big,b,y+60,sz,{c,it:true,wt:600});ctx.restore()}
const say=(y,sz,...w)=>words(w.map(([s,k,o={}])=>[s,k-LEAD,o]),270,y,sz);


opening('Behind him, then the phone','phone2',LEN,()=>{
 const E0=V.eventually-.5,io=(a,d,x=t)=>EASE.io(clamp((x-a)/d));
 const sheet=move(E0,.95,'io',{kind:'swing',pan:[0,0],gain:0}),small=move(E0+.45,1,'io');
 /* emails: middle of the card, tilt, side it comes from, the moment it lands */
 const TR=.75,E=[['trip',188,226,-4,-1,V.read+.3],['bake',356,92,3,1,V.every+.3],['lunch',172,352,3,-1,V.school+.22],['book',420,214,-3,1,V.email+.32],
  ['pic',196,62,-2,-1,E0+.5],['paj',392,152,-4,1,E0+.63],['gym',168,456,-3,-1,E0+.76],['choir',436,268,3,1,E0+.89],['room',130,556,4,-1,E0+1.02],['eyes',96,652,-3,-1,E0+1.15]];
 E.forEach(([k,x,y,r,s,a],i)=>{cue(['soft','touch','land'][i%3],a-.1,{pan:s*.35,gain:i<4?-2:-5});if(i<4||i%2)move(a-TR,TR,'io',{kind:'paper',pan:[s*.7,s*.3],gain:i<4?-5:-8})});
 const RISE=V.early+.02,rise=move(RISE-.95,.95,'io',{kind:'envelope',pan:[0,0],gain:0}),calm=move(RISE-1,1,'io');cue('land',RISE-.1,{gain:0});
 const under=move(V.today-.02,.5,'io',{kind:'bamboo',pan:[-.1,.1],gain:-5});
 /* the switch: he sinks, the wall opens to the V1 and V2 layout, three emails glide into a row */
 const GO=V.now-.5,down=move(GO,1.05,'io',{kind:'swing',pan:[.2,0],gain:-1}),open_=move(GO+.1,1.1,'io'),sort=k=>io(GO+.06+.07*DO.indexOf(k),1.1);
 const TD=1,snap={pick:GO+2.05,trip:GO+2.4,paj:GO+2.75},turn=k=>io(snap[k]-TD,TD);
 DO.forEach((k,i)=>{move(snap[k]-TD,TD,'io',{kind:['envelope','paper','bamboo'][i],pan:[-.1,.1],gain:[-1,-5,-2][i]});cue('block',snap[k]-.1,{take:[0,1,3][i],pan:[0,-.08,.08][i],gain:-2})});
 /* the phone comes up and the three to-dos glide into it */
 const UP=V.list+.42,PD=1.2,up=move(UP,PD,'io',{kind:'swing',pan:[0,0],gain:0}),join=k=>io(UP+.06+.05*DO.indexOf(k),PD-.06),JOIN=UP+PD+.12;cue('land',UP+PD-.12,{gain:0});
 const WY={pick:398,trip:556,paj:712},WR={pick:-1.6,trip:1.5,paj:-1.4},WZ=1.09;
 const L=[['trip',V.what1,V.what2-.1],['paj',V.what2,V.pickup-.1],['pick',V.pickup,V.it+.1]].map(([k,a,b])=>[k,max(a-.08,JOIN-.02),b]);L.forEach(([k,a])=>cue('touch',a+.3,{gain:-2}));
 const lift=k=>{const [,a,b]=L.find(l=>l[0]==k);return io(a,.6)*(1-io(b,.5))},any=()=>max(...DO.map(lift));
 /* last line: the row stays forward, gets its tick, and the picture leans in slowly */
 const BACK_=V.i2-.42,lean=()=>io(BACK_,2);
 const TICK=V.time+.02;cue('down',TICK,{gain:2});cue('up',TICK+.1);
 const X=V.weird+1.1,off=move(X,1,'io',{kind:'swing',pan:[0,0],gain:0}),EC=X+1.55;cue('land',EC-.1,{gain:0});cue('touch',EC+.42,{gain:-2});
 /* the man. s = size, he always touches the right edge, because the clip cuts his sleeve there */
 function pose(){if(t<GO+1.1){const s=mix(1,.84,small())+.03*io(V.today-.15,.7);return [s,108*s*small()+720*down()]}
  return [1,2000]}
 const N_=()=>max(1,min(120,1+floor(clipAt(CLIPT)*24+1e-6)));
 function shadowOf(n){if(shade_[n])return shade_[n];const c=document.createElement('canvas');c.width=200;c.height=300;const o=c.getContext('2d');o.filter='blur(6px)';o.drawImage(man[n],30,30,135,240);o.filter='none';o.globalCompositeOperation='source-in';o.fillStyle=K;o.fillRect(0,0,200,300);return shade_[n]=c}

 const place=()=>{const [s,dy]=pose();ctx.translate(540*(1-s),960*(1-s)+dy);ctx.scale(s,s)};
 const push=()=>{const z=1+.03*io(0,E0,CLIPT)*(1-io(E0-.1,.8,CLIPT));ctx.translate(270,330);ctx.scale(z,z);ctx.translate(-270,-330)};
 function him(){const [s,dy]=pose();if(dy>=700)return;const n=N_();ctx.save();ctx.imageSmoothingQuality='high';if(t<E0+.8)push();place();
  ctx.save();ctx.globalAlpha*=.34*clamp((t-.2)/.4);ctx.drawImage(shadowOf(n),-120,-112,800,1200);ctx.restore();ctx.drawImage(man[n],0,0,540,960);ctx.restore()}
 function green(y,r){const g=ctx.createLinearGradient(60,0,400,960);g.addColorStop(0,'#e2ece3');g.addColorStop(.6,'#cbdbce');g.addColorStop(1,'#bccfc0');ctx.save();ctx.shadowColor='rgba(30,62,43,.10)';ctx.shadowBlur=30;round(-1,y,542,1000-y,r);ctx.fillStyle=g;ctx.fill();ctx.restore()}
 function ground(){const u=sheet();if(u<1){green(-40,0);ctx.save();ctx.imageSmoothingQuality='high';push();ctx.drawImage(clip[N_()],0,0,540,960);place();ctx.drawImage(clip[N_()],0,0,540,960);ctx.restore();
   if(u>0){const g=ctx.createLinearGradient(60,0,400,960);g.addColorStop(0,'#e2ece3');g.addColorStop(.6,'#cbdbce');g.addColorStop(1,'#bccfc0');ctx.save();ctx.shadowColor='rgba(30,62,43,.3)';ctx.shadowBlur=50;round(-20,-1060+u*1060,580,1000,36*(1-u));ctx.fillStyle=g;ctx.fill();ctx.restore()}return}
  const o=open_();if(o<=0)return green(-40,0);page(P);green(mix(-40,280,o),36)}
 const side=(w,h,rr,cb)=>sprite(w,h,4,()=>{ctx.imageSmoothingQuality='high';box(0,0,w,h,rr,'#fff');ctx.save();round(0,0,w,h,rr);ctx.clip();cb();ctx.restore()});
 const FRONT={},BACK={},DIM={},CARD={};
 for(const k of [...PILE_,'pick']){const h=MH(k)*KZ;FRONT[k]=side(CW,h,21,()=>ctx.drawImage(img['mail-'+k],0,0,CW,h));CARD[k]=sprite(CW+80,h+80,3,()=>{ctx.save();ctx.shadowColor='rgba(30,62,43,.26)';ctx.shadowBlur=36;ctx.shadowOffsetY=21;box(40,40,CW,h,21,'#fff');ctx.restore();ctx.drawImage(FRONT[k],40,40,CW,h)})}
 for(const k of DO){const h=MH(k)*KZ;BACK[k]=side(CW,BH,18,()=>ctx.drawImage(img['row-'+k],0,0,CW,BH));DIM[k]=[side(CW,h,21,()=>box(0,0,CW,h,0,K)),side(CW,BH,18,()=>box(0,0,CW,BH,0,K))]}
/* a real turn around the middle line: thin slices, each at its own depth */
 function slices(m,th,bk,al=1){const h=m.lh,n=44,c=cos(th),q=sin(th),at=v=>{const mm=bk?-v:v,s=F3/(F3+mm*q);return [mm*c*s,s]};
  if(al<.004)return;ctx.save();ctx.globalAlpha*=al;for(let i=0;i<n;i++){const v0=-h/2+h*i/n,v1=v0+h/n,[a,s0]=at(v0),[b,s1]=at(v1),w=CW*(s0+s1)/2,y=min(a,b),hh=abs(b-a);if(hh<.02)continue;ctx.drawImage(m,0,m.height*i/n,m.width,m.height/n,-w/2,al<1?y:y-.15,w,al<1?hh:hh+.3)}ctx.restore()}
 const plain=(k,x,y,z,r,al)=>layer(x,y,z,r,1,()=>{const c=CARD[k],h=MH(k)*KZ;ctx.imageSmoothingQuality='high';ctx.drawImage(c,-c.lw/2,-c.lh/2,c.lw,c.lh);if(al<.995){ctx.globalAlpha*=1-al;box(-CW/2-.4,-h/2-.4,CW+.8,h+.8,21.4,'#d3e0d5')}});

 const TICKED=side(CW,BH,18,()=>ctx.drawImage(img['row-pick-done'],0,0,CW,BH));
 /* where a pile card is, before the to-dos start */
 function inPile([k,x,y,r,s,a]){const u=EASE.io(clamp((t-a+TR)/TR)),c=calm();return [x+s*(1-u)*480+c*(y<290?(s<0?-250:215):-36),y+(1-u)*-30+c*(y<290?-20:26),r+s*(1-u)*8,.965*mix(1,.95,c),mix(1,.42,c)]}
 function pile(){for(const e of E){const [k,,,,s,a]=e;if(t<a-TR||(k=='trip'||k=='paj')&&t>=GO)continue;const [x,y,r,z,al]=inPile(e),g=io(GO,.95);if(g>=1)continue;plain(k,x+s*g*430,y,z,r,al)}}
 const PY=()=>PY0+(1-up())*720-off()*1000,slot=i=>PY0+PZ*(166+64+RH*(i+.5));
 function todo(k){const i=DO.indexOf(k),h0=MH(k)*KZ;if((k=='pick'?t<RISE-.95:t<GO)||t>=JOIN)return;
  let x,y,r,z,al=1;const g=sort(k);
  if(k=='pick'){const u=rise();x=270;y=mix(470,190,u);r=mix(5,-1.6,u);z=mix(.8,1.18,u)*(1+.03*sin(PI*io(V.today-.1,.8)))}else [x,y,r,z,al]=inPile(E.find(e=>e[0]==k));
  const go=turn(k),th=PI*go,bk=th>PI/2,hi=sin(PI*go),j=join(k),wash=1-al;
  x=mix(mix(x,270+[-8,8,-4][i],g),270,j);y=mix(mix(y,WY[k],g)-hi*8,slot(i),j);r=mix(r,WR[k]*(1-.6*go),g)*(1-j);z=mix(mix(z,WZ,g),361*PZ/CW,j)*(1+.05*hi);
  const h=(bk?BH:h0)*max(.03,abs(cos(th))),sh=.24*(1-j);
  layer(x,y,z,r,1,()=>{ctx.imageSmoothingQuality='high';shadowBox(-CW/2+3,-h/2+1,CW-6,max(1,h-2),mix(18,3,j),18+14*hi,9+18*hi,sh,'#fff');
   if(abs(th)<.002||(bk&&abs(th-PI)<.002)){const s=bk?BACK[k]:FRONT[k];ctx.drawImage(s,-CW/2,-s.lh/2,CW,s.lh)}else{const e=3*abs(sin(th));if(abs(cos(th))<.2)box(-CW/2+4,-e/2,CW-8,e,1.5,'#e6ebe4');slices(bk?BACK[k]:FRONT[k],th,bk);slices(DIM[k][+bk],th,bk,.18*sin(th)**2)}
   if(wash*(1-g)>.004){ctx.save();ctx.globalAlpha*=wash*(1-clamp(g*1.6));box(-CW/2-.4,-h/2-.4,CW+.8,h+.8,21.4,'#d3e0d5');ctx.restore()}
   if(k=='pick'){const u=under(),f=1-io(GO+.2,.6);if(u>0&&f>0){ctx.save();ctx.globalAlpha*=f;ctx.strokeStyle='#e8705a';ctx.lineWidth=2.8;ctx.lineCap='round';ctx.beginPath();const x0=-CW/2+18,w=180;for(let q=0;q<=24*u;q++){const v=q/24;ctx.lineTo(x0+v*w,14.4+sin(v*9)*1.1-v*1.2)}ctx.stroke();ctx.restore()}}})}
 /* the same phone as versions 1 and 2 */
 function phone(){if(t<UP||off()>=1)return;const A=any(),done=t>=TICK;ctx.save();{const q=1+.045*lean();ctx.translate(270,PY()+PZ*230);ctx.scale(q,q);ctx.translate(-270,-PY()-PZ*230)}ctx.translate(PX,PY());ctx.scale(PZ,PZ);ctx.imageSmoothingQuality='high';shadowBox(-7,-7,407,944,51,22,10,.2,'#fffdf8');
  ctx.save();round(0,0,393,930,44);ctx.clip();box(0,700,393,230,0,P);ctx.drawImage(img.screen,0,0,393,760);const y0=166,end_=64+3*RH,h=end_+35;
  ctx.save();ctx.translate(16,y0);box(0,0,361,h,16,'#fff');round(0,0,361,h,16);ctx.clip();ctx.drawImage(img.head,0,0,361,64);
  DO.forEach((k,i)=>{const y=64+RH*i;if(t<JOIN)box(8,y+3,345,RH-6,12,'#eef3ee');else ctx.drawImage(img['row-'+k],0,y,361,RH)});
  const u=clamp((t-TICK)/.1);if(u>0){ctx.globalAlpha=u;ctx.drawImage(img['row-pick-done'],0,64,361,RH);ctx.globalAlpha=1}
  ctx.drawImage(t>=TICK+.05?img.foot1:img.foot,0,end_,361,35);if(A>0){ctx.globalAlpha=.5*A;ctx.fillStyle='#fff';ctx.fillRect(0,0,361,h);ctx.globalAlpha=1}ctx.restore();
  ctx.drawImage(img.today,16,y0+h+16,361,27);box(16,y0+h+54,361,170,16,'#fff');ctx.drawImage(img.event,16,y0+h+54,361,170);ctx.restore();
  const T_=clamp((t-TICK)/.1);DO.forEach((k,i)=>{const l=lift(k);if(l<.004||t<JOIN)return;layer(196.5,y0+64+RH*(i+.5)-3*l,1+.07*l,0,1,()=>{shadowBox(-180,-RH/2,360,RH,mix(2,14,l),16*l,8*l,.26*l);ctx.drawImage(BACK[k],-180.5,-RH/2,361,RH);if(k=='pick'&&T_>0){ctx.save();ctx.globalAlpha*=T_;ctx.drawImage(TICKED,-180.5,-RH/2,361,RH);ctx.restore();const p=1+spring(TICK,.4,18,8);ctx.save();ctx.translate(-158.5,0);ctx.scale(p,p);ctx.beginPath();ctx.rect(-10.5,-10.5,21,21);ctx.clip();ctx.drawImage(img['row-pick-done'],-22,-RH/2,361,RH);ctx.restore()}})});
  ctx.restore()}
 /* headline words ease up into place and ease out */
 const line=(y,sz,out,...w)=>{for(const r of layout(w.map(([s,k,o={}])=>[s,k-.14,o]),sz)){const u=io(r.at,.5),v=io(out,.35);if(u<=0||v>=1)continue;text(r.s,270+r.x,y+(1-u)*sz*.4-v*sz*.35,sz,r.o.c||K,{it:r.o.it,wt:r.o.wt||500,left:true,al:io(r.at,.32)*(1-v)})}},GI={it:true,c:G};
 const CLOV=sprite(300,320,4,()=>{ctx.imageSmoothingQuality='high';ctx.shadowColor='rgba(30,62,43,.28)';ctx.shadowBlur=60;ctx.shadowOffsetY=40;ctx.drawImage(img.knit,30,20,240,240*img.knit.height/img.knit.width)});
 function end(){const u=off();if(u<=0)return;const g=ctx.createLinearGradient(0,0,200,960);g.addColorStop(.3,'#f4f1ea');g.addColorStop(1,'#dfe9df');ctx.save();ctx.shadowColor='rgba(30,62,43,.2)';ctx.shadowBlur=40;round(-10,(1-u)*1010,560,1000,36*(1-u));ctx.fillStyle=g;ctx.fill();ctx.restore();
  const f=io(EC-.8,.85);layer(270,mix(400,330,f),mix(.86,1,f),mix(-10,0,f),io(EC-.8,.5),()=>ctx.drawImage(CLOV,-150,-150,300,320));
  const w=(a,cb,y)=>{const q=io(a,.6);if(q>0)layer(270,y+(1-q)*22,1,0,q,cb)};
  w(EC-.35,()=>text('Sprout',0,0,95,G),540);w(EC+.02,()=>{box(-108,-31,216,62,31,G);text('Get Sprout',0,9,26,'#fff')},632);w(EC+.25,()=>text('joinsprout.co',0,0,24,K,{fam:'Inter'}),716)}
 return ()=>{
  if(t<X+1){ground();pile();phone();(t<GO+1.3?['trip','paj','pick']:DO).forEach(todo);him();
   cap('I read every',V.read-.1,'school email.',V.school,E0+.12,{x:270,y:690,sz:62});cap('',9e9,'Eventually.',V.eventually,RISE-.35);cap('Early dismissal...',V.early,'today?',V.today,GO+.12,{c:CORAL,sz:62});
   const o1=V.list+1.55-.35;line(128,40,o1,['Now',V.now],['Sprout',V.sprout],['turns',V.turns],['them',V.them]);line(200,58,o1,['into',V.into],['one',V.one,GI],['list.',V.list,GI]);
   const o2=V.pickup-.42,o3=BACK_+.05;line(134,48,o2,['What',V.what1],['to',V.to1],['sign.',V.sign,GI]);line(204,48,o2,['What',V.what2],['to',V.to2],['wear.',V.wear,GI]);
   line(124,42,o3,['Pickup',V.pickup],['at',V.at]);line(204,76,o3,['noon.',V.noon,GI]);
   const o4=X-.2;line(128,42,o4,['I',V.i2],['was',V.was],['on',V.on],['time.',V.time]);line(202,64,o4,['It',V.it,GI],['felt',V.felt,GI],['weird.',V.weird,GI])}
  end()}},[[V.eventually-.5,V.eventually+.9],[V.now-.5,V.now+.8],[V.list+.4,V.list+1.7],[V.weird+1.1,V.weird+2.1]]);

window.ready=(async()=>{
 await Promise.all(['500 40px Playfair','italic 500 40px Playfair','italic 600 40px Playfair','600 20px Inter','500 20px Inter'].map(f=>document.fonts.load(f,'today?')));
 const get=async(o,k,u)=>{const m=new Image();m.src=u;await m.decode();o[k]=m};
 await Promise.all(['screen','today','event','head','foot','foot1','row-pick-done',...DO.map(k=>'row-'+k),...[...PILE_,'pick'].map(k=>'mail-'+k)].map(k=>get(img,k,'../ui/'+k+'.png')));await get(img,'knit','../assets/ui/knit.webp');
 const last=Math.ceil((V.email+1.6)*24)+4;
 for(let i=1;i<=120;i+=20)await Promise.all(Array.from({length:Math.min(20,121-i)},(_,j)=>[get(man,i+j,'../ui/man/'+String(i+j).padStart(3,'0')+'.webp'),get(clip,i+j,'../ui/clip/'+String(i+j).padStart(3,'0')+'.jpg')]).flat());return true})();
