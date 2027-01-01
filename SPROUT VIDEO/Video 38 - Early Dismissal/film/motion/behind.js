/* Video 38, version 3 "Eventually": the man stays in front the whole time and the story he tells plays behind him.
   Kitchen, emails, one bad email, emails turn into to-dos, one list, one tick. Units are 540 x 960.
   Every contact and move is declared once here; sound.py reads the same list. V = when each word is heard. */
const V=WORDS.behind,LEN=V.end,CORAL='#ffb09c',CREAM='#fffaf0';
const PILE_=['trip','bake','lunch','book','pic','paj','gym','choir','room','eyes'],DO=['pick','trip','paj'];
const MH=k=>k=='trip'?104:87,CW=380,RH=67,BH=CW*RH/361,F3=1000,KZ=CW/320;
let CLIPT=0;{const s0=window.seek;window.seek=(i,s,f)=>{CLIPT=s;s0(i,s,f)}}           // the man holds one frame inside the shutter, so his face never doubles
const shadowBox=(x,y,w,h,r,b,dy,a,c='#fff')=>{ctx.save();ctx.shadowColor=`rgba(30,62,43,${a})`;ctx.shadowBlur=b*2;ctx.shadowOffsetY=dy*2;box(x,y,w,h,r,c);ctx.restore()};
const man=[],clip=[],shade_=[];
/* which moment of the 5 second clip he is in. It runs forward to a look up, back down to reading, then forward to a second look up. Turns are eased. */
const LOOK=3.45,T1=V.today-.06,T2=V.now-.12,T3=V.i2-.06,PLAY=(()=>{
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

opening('The story behind him','behind',LEN,()=>{
 const E0=max(V.email+.34,V.eventually-.42);                                          // the green wall comes down and the pile grows
 const sheet=move(E0,.6,'cam',{kind:'swing',pan:[0,0],gain:0});
 /* emails: middle of the card, tilt, side it comes from, the moment it lands */
 const E=[['trip',188,226,-4,-1,V.i+.12],['bake',356,92,3,1,V.every+.02],['lunch',172,352,3,-1,V.school+.02],['book',420,214,-3,1,V.email+.02],
  ['pic',196,62,-2,-1,E0+.24],['paj',392,152,-4,1,E0+.34],['gym',168,456,-3,-1,E0+.45],['choir',436,268,3,1,E0+.55],['room',130,556,4,-1,E0+.66],['eyes',96,652,-3,-1,E0+.78]];
 E.forEach(([k,x,y,r,s,a],i)=>{cue(['soft','touch','land'][i%3],a,{pan:s*.35,gain:i<4?0:-3});if(i<4||i%2)move(a-.4,.4,'land',{kind:'paper',pan:[s*.7,s*.3],gain:i<4?-4:-7})});
 const RISE=V.early-.12,TD=.72,rise=move(RISE-.55,.55,'land',{kind:'envelope',pan:[0,0],gain:0});cue('land',RISE,{gain:2});
 const calm=move(RISE-.55,.7,'cam');                                                   // the pile steps back for the bad email
 const under=move(V.today-.04,.34,'cam',{kind:'bamboo',pan:[-.1,.1],gain:-5});
 const GO=V.now-.12,sort=move(GO,.62,'cam',{kind:'swing',pan:[.2,-.2],gain:-2});
 const snap={pick:max(V.turns+.12,GO+.75)};snap.trip=max(V.into+.04,snap.pick+.3);snap.paj=max(V.one+.06,snap.trip+.3);
 const turn=k=>EASE.mid(clamp((t-snap[k]+TD)/TD)*.7)/EASE.mid(.7);
 DO.forEach((k,i)=>{move(snap[k]-TD*.8,TD*.8,'mid',{kind:['envelope','paper','bamboo'][i],pan:[-.15,-.1],gain:[-1,-5,-2][i]});cue('block',snap[k],{take:[0,1,3][i],pan:-.12})});
 /* the list rises from behind his head and takes the three to-dos */
 const Q=1.2,LX=270-361*Q/2,LY=84,JOIN=max(V.list+1.3,snap.paj+.6),join=move(JOIN-.62,.62,'cam',{kind:'swing',pan:[0,0],gain:-1});cue('land',JOIN-.08,{gain:1});
 const slotY=i=>LY+Q*(64+RH*(i+.5)),WY={pick:232,trip:337,paj:436};
 const L=[['trip',V.what1,V.what2-.06],['paj',V.what2,V.pickup-.06],['pick',V.pickup,V.i2-.2]].map(([k,a,b])=>[k,max(a-.02,JOIN+.12),b]);L.forEach(([k,a],i)=>cue('touch',a+.1,{pan:-.1,gain:-1}));
 const lift=k=>{const [,a,b]=L.find(l=>l[0]==k);return EASE.cam(clamp((t-a)/.45))*(1-EASE.mid(clamp((t-b)/.25)))},any=()=>max(...DO.map(lift));
 const TICK=V.time;cue('down',TICK,{pan:-.2,gain:2});cue('up',TICK+.1,{pan:-.2});
 const X=V.weird+1.05,off=move(X,.5,'cam',{kind:'swing',pan:[0,0],gain:0}),EC=X+.64;cue('land',EC,{gain:1});cue('touch',EC+.62,{gain:-1});
 /* the man. s = size, he always touches the right edge, because the clip cuts his sleeve there */
 const small=move(E0+.12,.75,'cam'),lean=move(V.today-.12,.5,'cam'),back=move(GO,.8,'cam'),near=move(V.i2-.3,.8,'cam');
 function pose(){let s=mix(1,.84,small())+.035*lean();s=mix(s,.6,back());s=mix(s,.84,near());const d=max(small(),0),dy=108*s*d+EASE.in(clamp((t-X)/.42))*860;return [s,dy]}
 const N_=()=>max(1,min(120,1+floor(clipAt(CLIPT)*24+1e-6)));
 function shadowOf(n){if(shade_[n])return shade_[n];const c=document.createElement('canvas');c.width=200;c.height=300;const o=c.getContext('2d');o.filter='blur(6px)';o.drawImage(man[n],30,30,135,240);o.filter='none';o.globalCompositeOperation='source-in';o.fillStyle=K;o.fillRect(0,0,200,300);return shade_[n]=c}
 function him(){const [s,dy]=pose();if(dy>=900)return;const n=N_();ctx.save();ctx.imageSmoothingQuality='high';
  if(t<E0+.1){const z=push();ctx.translate(270,330);ctx.scale(z,z);ctx.translate(-270,-330)}
  ctx.translate(540*(1-s),960*(1-s)+dy);ctx.scale(s,s);ctx.save();ctx.globalAlpha*=.34*clamp((t-.2)/.4);ctx.drawImage(shadowOf(n),-120,-112,800,1200);ctx.restore();ctx.drawImage(man[n],0,0,540,960);ctx.restore()}
 const push=()=>1+.03*EASE.mid(clamp(CLIPT/E0))*(1-EASE.mid(clamp((CLIPT-E0+.35)/.42)));
 function ground(){const u=sheet();if(u<1){ctx.save();ctx.imageSmoothingQuality='high';const z=push();ctx.translate(270,330);ctx.scale(z,z);ctx.translate(-270,-330);ctx.drawImage(clip[N_()],0,0,540,960);ctx.restore()}
  if(u>0){const g=ctx.createLinearGradient(60,0,400,960);g.addColorStop(0,'#e2ece3');g.addColorStop(.6,'#cbdbce');g.addColorStop(1,'#bccfc0');ctx.save();if(u<1){ctx.shadowColor='rgba(30,62,43,.3)';ctx.shadowBlur=50}round(-20,-1060+u*1060,580,1000,u<1?36*(1-u):0);ctx.fillStyle=g;ctx.fill();ctx.restore()}}
 const side=(w,h,rr,cb)=>sprite(w,h,4,()=>{ctx.imageSmoothingQuality='high';box(0,0,w,h,rr,'#fff');ctx.save();round(0,0,w,h,rr);ctx.clip();cb();ctx.restore()});
 const FRONT={},BACK={},DIM={},CARD={};
 for(const k of [...PILE_,'pick']){const h=MH(k)*KZ;FRONT[k]=side(CW,h,21,()=>ctx.drawImage(img['mail-'+k],0,0,CW,h));CARD[k]=sprite(CW+80,h+80,3,()=>{ctx.save();ctx.shadowColor='rgba(30,62,43,.26)';ctx.shadowBlur=36;ctx.shadowOffsetY=21;box(40,40,CW,h,21,'#fff');ctx.restore();ctx.drawImage(FRONT[k],40,40,CW,h)})}
 for(const k of DO){const h=MH(k)*KZ;BACK[k]=side(CW,BH,18,()=>ctx.drawImage(img['row-'+k],0,0,CW,BH));DIM[k]=[side(CW,h,21,()=>box(0,0,CW,h,0,K)),side(CW,BH,18,()=>box(0,0,CW,BH,0,K))]}
 const DONE=side(CW,BH,18,()=>ctx.drawImage(img['row-pick-done'],0,0,CW,BH));
 /* a real turn around the middle line: thin slices, each at its own depth */
 function slices(m,th,bk,al=1){const h=m.lh,n=44,c=cos(th),q=sin(th),at=v=>{const mm=bk?-v:v,s=F3/(F3+mm*q);return [mm*c*s,s]};
  if(al<.004)return;ctx.save();ctx.globalAlpha*=al;for(let i=0;i<n;i++){const v0=-h/2+h*i/n,v1=v0+h/n,[a,s0]=at(v0),[b,s1]=at(v1),w=CW*(s0+s1)/2,y=min(a,b),hh=abs(b-a);if(hh<.02)continue;ctx.drawImage(m,0,m.height*i/n,m.width,m.height/n,-w/2,al<1?y:y-.15,w,al<1?hh:hh+.3)}ctx.restore()}
 const plain=(k,x,y,z,r,al)=>layer(x,y,z,r,1,()=>{const c=CARD[k],h=MH(k)*KZ;ctx.imageSmoothingQuality='high';ctx.drawImage(c,-c.lw/2,-c.lh/2,c.lw,c.lh);if(al<.995){ctx.globalAlpha*=1-al;box(-CW/2-.4,-h/2-.4,CW+.8,h+.8,21.4,'#d3e0d5')}});
 /* where a pile card is, before the to-dos start */
 function inPile([k,x,y,r,s,a]){const u=EASE.land(clamp((t-a+.4)/.4)),c=calm();return [x+s*(1-u)*470+s*c*(y<290?(s<0?-250:215):-36*s*-1),y+(1-u)*-30+c*(y<290?-20:26),r+s*(1-u)*9+spring(a,2.2,18,9),.965*mix(1,.95,c),mix(1,.42,c)]}
 function pile(){for(const e of E){const [k,,,,s,a]=e;if(t<a-.4||k=='trip'&&t>=GO||k=='paj'&&t>=GO)continue;const [x,y,r,z,al]=inPile(e),g=EASE.in(clamp((t-GO+.05)/.34));if(g>=1)continue;plain(k,x+s*g*430,y,z,r,al)}}
 function todo(k){const i=DO.indexOf(k),h0=MH(k)*KZ;if(k=='pick'?t<RISE-.55:t<GO)return;if(t>=JOIN&&t>JOIN+.02)return;
  let x,y,r,z,al=1;const g=sort();
  if(k=='pick'){const u=rise();x=270;y=mix(470,190,u)+spring(RISE,9,17,8);r=mix(5,-1.6,u)+spring(V.today,1.6,22,7);z=mix(.8,1.18,u)+spring(V.today,.035,20,8)}
  else{[x,y,r,z,al]=inPile(E.find(e=>e[0]==k))}
  const go=turn(k),th=PI*go+spring(snap[k],.22,19,10),bk=th>PI/2,up=sin(PI*clamp(go)),j=join();
  const wash=1-al;al=1;x=mix(x,232,g);y=mix(y,WY[k],g);r=mix(r,[-1.6,1.4,-1.8][i]*(1-.6*go),g);z=mix(z,1,g);
  x=mix(x,270,j);y=mix(y,slotY(i),j)-up*8;r*=1-j;z=mix(z,361*Q/CW,j)*(1+.05*up);
  const h=(bk?BH:h0)*max(.03,abs(cos(th))),sh=.24*(1-j*.9);
  layer(x,y,z,r,al,()=>{ctx.imageSmoothingQuality='high';shadowBox(-CW/2+3,-h/2+1,CW-6,max(1,h-2),mix(18,3,j),18+14*up,9+18*up,sh,'#fff');
   if(abs(th)<.002||(bk&&abs(th-PI)<.002)){const s=bk?BACK[k]:FRONT[k];ctx.drawImage(s,-CW/2,-s.lh/2,CW,s.lh)}else{const e=3*abs(sin(th));if(abs(cos(th))<.2)box(-CW/2+4,-e/2,CW-8,e,1.5,'#e6ebe4');slices(bk?BACK[k]:FRONT[k],th,bk);slices(DIM[k][+bk],th,bk,.18*sin(th)**2)}
   if(wash*(1-g)>.004){ctx.save();ctx.globalAlpha*=wash*(1-clamp(g*1.6));box(-CW/2-.4,-h/2-.4,CW+.8,h+.8,21.4,'#d3e0d5');ctx.restore()}
   if(k=='pick'){const u=under(),f=1-clamp((t-GO)/.2);if(u>0&&f>0){ctx.save();ctx.globalAlpha*=f;ctx.strokeStyle='#e8705a';ctx.lineWidth=2.8;ctx.lineCap='round';ctx.beginPath();const x0=-CW/2+18,w=180;for(let q=0;q<=24*u;q++){const v=q/24;ctx.lineTo(x0+v*w,14.4+sin(v*9)*1.1-v*1.2)}ctx.stroke();ctx.restore()}}})}
 function list(){if(t<JOIN-.62)return;const j=join(),o=off(),y0=(1-j)*560-o*620,A=any();ctx.save();ctx.translate(LX,LY+y0+spring(JOIN-.08,4,18,9));ctx.scale(Q,Q);ctx.imageSmoothingQuality='high';
  const H_=64+3*RH+35;shadowBox(0,0,361,H_,16,20,10,.2);ctx.save();round(0,0,361,H_,16);ctx.clip();ctx.drawImage(img.head,0,0,361,64);
  DO.forEach((k,i)=>{const y=64+RH*i;if(t<JOIN)box(8,y+3,345,RH-6,12,'#eef3ee');else ctx.drawImage(img['row-'+k],0,y,361,RH)});
  const u=clamp((t-TICK)/.08);if(u>0){ctx.globalAlpha=u;ctx.drawImage(img['row-pick-done'],0,64,361,RH);ctx.globalAlpha=1}
  ctx.drawImage(t>=TICK+.05?img.foot1:img.foot,0,64+3*RH,361,35);if(A>0){ctx.globalAlpha=.55*A;ctx.fillStyle='#fff';ctx.fillRect(0,0,361,H_);ctx.globalAlpha=1}ctx.restore();
  /* the row he is naming comes forward */
  DO.forEach((k,i)=>{const l=lift(k);if(l<.004||t<JOIN)return;layer(180.5,64+RH*(i+.5)-3*l,1+.085*l,0,1,()=>{shadowBox(-180,-RH/2,360,RH,mix(2,14,l),16*l,8*l,.26*l);ctx.drawImage(BACK[k],-180.5,-RH/2,361,RH)})});
  const p=spring(TICK,.5,20,9);if(u>0&&t<TICK+.7)layer(22,64+RH/2,1+p,0,1,()=>{ctx.beginPath();ctx.rect(-10.5,-10.5,21,21);ctx.clip();ctx.drawImage(img['row-pick-done'],-22,-RH/2,361,RH)});
  ctx.restore()}
 /* beside him: "What to" stays while sign and wear join it, then the pickup replaces all of it */
 const corner=(q,at,y,z,out,o={})=>{if(t<at-LEAD||t>out+.2)return;const a=at-LEAD,u=EASE.rise(clamp((t-a)/.7)),v=EASE.in(clamp((t-out)/.15));text(q,40,y+(1-u)*z*.6-v*22,z,o.c||K,{...o,left:true,al:clamp((t-a)/.09)*(1-v)})},GI={it:true,c:G,wt:600};
 const CLOV=sprite(300,320,4,()=>{ctx.imageSmoothingQuality='high';ctx.shadowColor='rgba(30,62,43,.28)';ctx.shadowBlur=60;ctx.shadowOffsetY=40;ctx.drawImage(img.knit,30,20,240,240*img.knit.height/img.knit.width)});
 function end(){const u=off();if(u<=0)return;const g=ctx.createLinearGradient(0,0,200,960);g.addColorStop(.3,'#f4f1ea');g.addColorStop(1,'#dfe9df');ctx.save();ctx.shadowColor='rgba(30,62,43,.2)';ctx.shadowBlur=40;round(-10,(1-u)*1010,560,1000,36*(1-u));ctx.fillStyle=g;ctx.fill();ctx.restore();
  const f=EASE.fall(clamp((t-EC+.36)/.36));if(t>EC-.36)layer(270,mix(80,330,f),1+spring(EC,.05,18,8),mix(-14,0,f)+spring(EC,3,17,7),clamp((t-EC+.36)/.12),()=>ctx.drawImage(CLOV,-150,-150,300,320),1-spring(EC,.07,18,8));
  words([['Sprout',EC+.06,{c:G}]],270,540,95);const b=pop(EC+.62,17,10);if(b>0)layer(270,632,b,0,1,()=>{box(-108,-31,216,62,31,G);text('Get Sprout',0,9,26,'#fff')});
  const q=EASE.out(clamp((t-EC-.85)/.25));text('joinsprout.co',270,716+(1-q)*6,24,K,{fam:'Inter',al:q})}
 return ()=>{
  if(t<X+.5){ground();pile();list();DO.forEach(todo);him();
   cap('I read every',V.read-.1,'school email.',V.school,E0+.02,{x:270,y:690,sz:62});cap('',9e9,'Eventually.',V.eventually,RISE-.3);cap('Early dismissal...',V.early,'today?',V.today,GO+.08,{c:CORAL,sz:62});
   if(t<JOIN){const o={out:JOIN-.42};say(116,40,['Now',V.now,o],['Sprout',V.sprout,o],['turns',V.turns,o],['them',V.them,o]);say(170,50,['into',V.into,o],['one',V.one,{it:true,c:G,...o}],['list.',V.list,{it:true,c:G,...o}])}
   const o1=V.pickup-.27,o2=V.i2-.3;corner('What to',V.what1,528,32,o1);corner('sign.',V.sign,580,54,o1,GI);corner('wear.',V.wear,632,54,o1,GI);corner('Pickup at',V.pickup,556,32,o2);corner('noon.',V.noon,612,56,o2,GI);
   cap('I was on time.',V.i2,'It felt weird.',V.it,X+.1)}
  end()}},[[E0_(),E0_()+.9],[V.now-.15,V.now+.6],[V.list-.1,V.list+.9],[V.weird+1.05,V.weird+1.65]]);
function E0_(){return max(V.email+.34,V.eventually-.42)}

window.ready=(async()=>{
 await Promise.all(['500 40px Playfair','italic 500 40px Playfair','italic 600 40px Playfair','600 20px Inter','500 20px Inter'].map(f=>document.fonts.load(f,'today?')));
 const get=async(o,k,u)=>{const m=new Image();m.src=u;await m.decode();o[k]=m};
 await Promise.all(['head','foot','foot1','row-pick-done',...DO.map(k=>'row-'+k),...[...PILE_,'pick'].map(k=>'mail-'+k)].map(k=>get(img,k,'../ui/'+k+'.png')));await get(img,'knit','../assets/ui/knit.webp');
 const last=Math.ceil((V.email+1.6)*24)+4;
 for(let i=1;i<=120;i+=20)await Promise.all(Array.from({length:Math.min(20,121-i)},(_,j)=>[get(man,i+j,'../ui/man/'+String(i+j).padStart(3,'0')+'.webp'),get(clip,i+j,'../ui/clip/'+String(i+j).padStart(3,'0')+'.jpg')]).flat());return true})();
