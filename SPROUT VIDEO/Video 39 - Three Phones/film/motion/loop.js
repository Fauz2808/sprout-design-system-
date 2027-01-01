/* Video 39 "Three phones". Tony's brief, 1 Jan 2027: the Casa ad (three phones take turns in front), but every phone says something else.
   Reference, measured: 9.6 s, 4:5, phones turn at 2.3, 5.1 and 7.9 s, each turn 0.7 s, then about 2 s completely still.
   Ours: 12 s on the music's 0.6 s beat. Each phone lands on a beat and its own line arrives with it. Units are 540 wide. */
EASE.io=u=>.5-.5*cos(PI*u);
const LEN=12,TURN=[2.7,6.3,9.3],TD=.9,GI={it:true,c:G};                 // a turn starts here and lands 0.9 s later: 3.6, 7.2, 10.2
const io=(a,d)=>EASE.io(clamp((t-a)/d));
/* layout: icon, headline, phones, button */
const L=FEED?{icon:[44,50],top:92,sz:38,lh:43,py:240,pz:.60,dx:139,btn:618,fade:534,note:663}:{icon:[122,68],top:192,sz:47,lh:54,py:374,pz:.67,dx:143,btn:782,fade:690,note:826};
const PHW=393,PHH=852;
/* Tony's three lines, then the closing line from the approved Video 37 script */
const LINES=[
 [0,TURN[0],[['To-dos',0],['created',1]],[['from',2],['class',3,GI],['emails',4,GI]]],
 [TURN[0]+.35,TURN[1],[['AI',0],['that',1],['registers',2],['for',3]],[['summer',4,GI],['camps',5,GI],['and',6]],[['sports',7,GI],['leagues',8,GI]]],
 [TURN[1]+.35,TURN[2],[['Parent',0],['directory',1]],[['for',2],['your',3],['neighborhood',4,GI]],[['and',5],['schools',6,GI]]],
 [TURN[2]+.35,99,[['One',0],['app',1]],[['for',2],['all',3,GI],['of',4,GI],['it.',5,GI]]]];
opening('Three phones','loop',LEN,()=>{
 TURN.forEach((a,i)=>{move(a,TD,'io',{kind:['swing','bamboo','swing'][i],pan:[.45,-.1],gain:1});cue('land',a+TD-.05,{gain:-1});cue('soft',a+TD-.02,{gain:-3})});
 const TICK=[1.2,1.8];TICK.forEach((a,i)=>cue('down',a,{gain:1,pan:-.1}));cue('soft',2.1,{gain:-6});
 const REG=TURN[0]+TD+.3,DIR=TURN[1]+TD+.3;cue('touch',REG,{gain:-2});cue('touch',REG+.6,{gain:-4});[0,1,2].forEach(i=>cue('touch',DIR+i*.3,{take:0,gain:-4-i}));
 const turn=()=>TURN.reduce((s,a)=>s+io(a,TD),0);                       // 0, 1, 2, 3: how many phones have come to the front
 const bump=(at,d=.5)=>{const u=clamp((t-at)/d);return sin(PI*u)*(1-u*.35)};
 const pic=(im,x,y,w,h)=>{const k=im.width/PHW;ctx.drawImage(im,x*k,y*k,w*k,h*k,x,y,w,h)};
 /* a part of the screen that steps forward for a moment */
 const lift=(im,x,y,w,h,r,at)=>{const b=bump(at);if(b<.003)return;layer(x+w/2,y+h/2,1+.045*b,0,1,()=>{ctx.save();ctx.shadowColor=`rgba(30,62,43,${.22*b})`;ctx.shadowBlur=34*b;ctx.shadowOffsetY=12*b;box(-w/2,-h/2,w,h,r,'#fff');ctx.restore();
  ctx.save();round(-w/2,-h/2,w,h,r);ctx.clip();ctx.translate(-x-w/2,-y-h/2);pic(im,x,y,w,h);ctx.restore()})};
 const SCREEN=[
  ()=>{const d=t>=TICK[1]+.05;ctx.drawImage(d?img.emails:img['emails-none'],0,0,PHW,PHH);
   TICK.forEach((a,i)=>{const y=[358,522][i],on=t>=a;if(d||on){pic(img.emails,30,y-2,24,24)}const p=spring(a,.5,18,8);if(on&&abs(p)>.004)layer(42,y+10,1+p,0,1,()=>{ctx.save();round(-10,-10,20,20,4);ctx.clip();ctx.translate(-42,-y-10);pic(img.emails,30,y-2,24,24);ctx.restore()})})},
  ()=>{ctx.drawImage(img.camp,0,0,PHW,PHH);lift(img.camp,48.4,132,328.4,45.6,16,REG);lift(img.camp,48.4,190,328.4,171.5,18,REG+.6)},
  ()=>{ctx.drawImage(img.directory,0,0,PHW,PHH);[326,412,498].forEach((y,i)=>lift(img.directory,16,y,361,80,12,DIR+i*.3))}];
 const shadow=sprite(PHW+220,PHH+240,1,()=>{ctx.shadowColor='rgba(30,62,43,.34)';ctx.shadowBlur=70;ctx.shadowOffsetY=34;box(102,92,PHW+16,PHH+16,56,'#fff')});
 function phone(i,x,z,s,wash){ctx.save();ctx.translate(x,L.py+(1-s)*PHH*L.pz*.42);const k=L.pz*s;ctx.scale(k,k);ctx.translate(-PHW/2,0);ctx.imageSmoothingQuality='high';
  ctx.drawImage(shadow,-110,-100);box(-9,-9,PHW+18,PHH+18,57,'#dfe3da');box(-7.6,-7.6,PHW+15.2,PHH+15.2,55.6,'#fffdf8');
  ctx.save();round(0,0,PHW,PHH,48);ctx.clip();SCREEN[i]();if(wash>.003){ctx.globalAlpha=wash;ctx.fillStyle=P;ctx.fillRect(0,0,PHW,PHH)}ctx.restore();ctx.restore()}
 function phones(){const T=turn(),a=[0,1,2].map(i=>{const th=TAU*(i-T)/3;return {i,x:270+L.dx/sin(TAU/3)*sin(th),d:cos(th)}}).sort((p,q)=>p.d-q.d);
  for(const p of a){const v=clamp((p.d+.5)/1.5),s=mix(.86,1,v)-.08*clamp((-.5-p.d)/.5);phone(p.i,p.x,p.d,s,.34*(1-v))}}
 function ground(){const g=ctx.createLinearGradient(0,0,0,FH);g.addColorStop(0,'#f4f1ea');g.addColorStop(.55,'#eef0e7');g.addColorStop(1,'#dfe9df');ctx.fillStyle=g;ctx.fillRect(0,0,FW,FH)}
 function foot(){const g=ctx.createLinearGradient(0,L.fade,0,L.btn-22);g.addColorStop(0,'rgba(227,235,226,0)');g.addColorStop(.75,'rgba(227,235,226,.94)');g.addColorStop(1,'rgba(226,234,225,1)');ctx.fillStyle=g;ctx.fillRect(0,L.fade,FW,FH-L.fade);
  ctx.save();ctx.shadowColor='rgba(24,99,56,.28)';ctx.shadowBlur=26;ctx.shadowOffsetY=12;box(270-118,L.btn-29,236,58,29,G);ctx.restore();text('Download Sprout',270,L.btn+8.5,25,'#fff');
  text('App screens shown for illustration.',270,L.note,FEED?11:12,'#5f6c62',{fam:'Inter',wt:450})}
 /* words rise one after another, the whole line leaves together in 0.3 s */
 function line([at,out_,...rows]){if(t<at-.1||t>out_+.35)return;const q=EASE.in(clamp((t-out_)/.3)),n=3-rows.length;
  rows.forEach((r,j)=>{for(const w of layout(r.map(([s,k,o={}])=>[s,at+k*.065,o]),L.sz)){const u=EASE.out(clamp((t-w.at)/.5)),f=clamp((t-w.at)/.2);if(f<=0||q>=1)continue;
   text(w.s,270+w.x,L.top+L.sz*.8+(j+n/2)*L.lh+(1-u)*L.sz*.5-q*L.sz*.45,L.sz,w.o.c||K,{it:w.o.it,left:true,al:f*(1-q)})}})}
 return ()=>{ground();phones();foot();ctx.save();ctx.shadowColor='rgba(30,62,43,.2)';ctx.shadowBlur=22;ctx.shadowOffsetY=10;const [iy,is]=L.icon;box(270-is/2,iy-is/2,is,is,is*.225,'#fff');ctx.restore();ctx.save();round(270-is/2,iy-is/2,is,is,is*.225);ctx.clip();ctx.drawImage(img.icon,270-is/2,iy-is/2,is,is);ctx.restore();LINES.forEach(line)}},
 TURN.map(a=>[a,a+TD]));
window.ready=(async()=>{await Promise.all(['500 40px Playfair','italic 500 40px Playfair','450 12px Inter'].map(f=>document.fonts.load(f,'To-dos')));
 await Promise.all([['emails','png'],['emails-none','png'],['camp','png'],['directory','png'],['icon','webp']].map(async([k,x])=>{const m=new Image();m.src='../ui/'+k+'.'+x;await m.decode();img[k]=m}));return true})();
