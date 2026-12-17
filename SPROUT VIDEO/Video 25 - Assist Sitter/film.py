"""Sprout Assist | sitter. python3 -B film.py 45 or 30. Use --proof DIR or --pilot to inspect."""
import argparse,base64,json,re,shutil,subprocess,tempfile,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parent
FPS=60
def uri(path):
 data=path.read_bytes();mime='image/png' if path.suffix=='.png' else 'font/woff2'
 if path.suffix=='.svg':
  mime='image/svg+xml'
  if path.stem!='knit-mask':
   raw=data.decode();w,h=map(float,re.search(r'viewBox="0 0 ([\d.]+) ([\d.]+)"',raw).groups())
   raw=re.sub(r'width="[\d.]+" height="[\d.]+"',f'width="1592" height="{round(h/w*1592)}"',raw,count=1)
   data=raw.encode()
 return 'data:'+mime+';base64,'+base64.b64encode(data).decode()
def bundle():
 return {f.stem:uri(f) for f in (ROOT/'assets').iterdir() if f.suffix in ['.png','.svg']}

ART=r"""async ({size,plan,images,fontSrc})=>{
const canvas=()=>{const a=document.createElement('canvas');a.width=size;a.height=size*16/9;return a};
const C=canvas(),stage=canvas(),scale=size/540;
const g=stage.getContext("2d",{alpha:false}),m=C.getContext("2d",{alpha:false});
if(!plan.liveui)document.body.replaceChildren(C);document.body.style.margin='0';
const sage='#e2e9e3',paper='#f4f1ea',green='#186338',ink='#1e3e2b',white='#fff';
const lines=plan.captions,B=plan.beats,short=plan.duration===30;
const clamp=x=>Math.min(1,Math.max(0,x)), lerp=(a,b,v)=>a+(b-a)*v;
let t;
const p=(a,b)=>clamp((t-a)/(b-a)),smooth=x=>x*x*(3-2*x),s=(a,b)=>smooth(p(a,b));
function ramp(a,b){let x=p(a,b);return x<.42?x*x/.42:1-(1-x)**2/.58}
function land(a,b){let x=p(a,b);return 1-(1-x)**2*(1-1.54*x)}
const pulse=(a,b)=>Math.sin(p(a,b)*Math.PI);
function layer(x,y,z,r,f){g.save();g.translate(x,y);g.rotate(r);g.scale(z,z);f();g.restore()}
function font(f,wt,tracking=-.048){
 g.font=wt+' '+f+'px -apple-system,BlinkMacSystemFont,system-ui,sans-serif';
 g.letterSpacing=tracking*f+'px';g.textAlign='center';g.textBaseline='alphabetic'
}
function label(str,x,y,f,wt,col,w,tracking=-.048){
 font(f,wt,tracking);g.fillStyle=col;g.fillText(str,x,y+.351*f,w)
}
function dot(x,y,r,col=green){if(r<=0)return;g.beginPath();g.arc(x,y,r,0,2*Math.PI);g.fillStyle=col;g.fill()}
function sheet(col,lift=1){
 g.save();g.shadowColor='rgba(30,62,43,'+(.14*lift)+')';g.shadowBlur=34*scale/2;
 g.shadowOffsetY=13*scale/2;g.fillStyle=col;g.fill();g.restore()
}
function rect(x,y,w,h,r){g.beginPath();g.roundRect(x-w/2,y-h/2,w,h,Math.min(w/2,h/2,r))}
// The backward camera move reveals one more line with each downbeat. First two periods
// are passed down the stack. The third travels around the incoming subject.

const A={};
await Promise.all(Object.entries(images).map(async([k,url])=>{
 let im=new Image();im.src=url;await im.decode();A[k]=im
}));
const knit=document.createElement('canvas');knit.width=knit.height=1024;
const kg=knit.getContext('2d');kg.drawImage(A.clover,0,0,1024,1024);kg.globalCompositeOperation='destination-in';
kg.drawImage(A['knit-mask'],0,0,1024,1024);A.clover=knit;
function draw(name,x,y,w,h=w*A[name].height/A[name].width){
 if(w>0&&h>0)g.drawImage(A[name],x-w/2,y-h/2,w,h)
}
function crop(x,y,w,h,r,fn){
 if(w<=0||h<=0)return;
 g.save();rect(x,y,w,h,r);g.clip();fn();g.restore()
}
function fill(x,y,w,h,r,color){rect(x,y,w,h,r);g.fillStyle=color;g.fill()}
function pop(x,y,a,r=26){
 const q=p(a,a+.36);
 if(q===0||q===1)return;
 g.save();g.globalAlpha=.21*Math.sin(Math.PI*q);
 dot(x,y,r*(1-.68*q));
 g.globalAlpha=.72*Math.sin(Math.PI*q);g.strokeStyle=green;g.lineWidth=2;
 g.beginPath();g.arc(x,y,r*(.32+q*1.16),0,2*Math.PI);g.stroke();g.restore()
}


const inter=new FontFace("Inter","url("+fontSrc+")",{weight:"100 900"});
await inter.load();document.fonts.add(inter);
const W=(i,j)=>B[i].words[j],S=i=>B[i].a;
function surface(x,y,w,h,r,fn,col=white,lift=1){
 if(w<.1||h<.1)return;
 rect(x,y,w,h,r);sheet(col,lift);
 crop(x,y,w,h,r,fn)
}
function pic(id,x,y,w,h,r=32,z=1,focus=.5,top=.32){
 const im=A.family,u=im.width/2,v=im.height/2;
 const d=Math.max(w/(u-10),h/(v-10))*z;
 const sw=w/d,sh=h/d;
 crop(x,y,w,h,r,()=>g.drawImage(im,(id%2)*u+5+(u-10-sw)*focus,Math.floor(id/2)*v+5+(v-10-sh)*top,sw,sh,x-w/2,y-h/2,w,h))
}
function title(str,y,at,f=68,col=green,out=0,w=474){
 const u=land(at,at+.37);
 if(u<=0||out>=1)return;
 crop(270,y,540,f*1.35,0,()=>label(str,270,y+1.38*f*(1-u-out),f,685,col,w,-.056))
}
function svg(id,x,y,w,top=0,h=0,l=0,span=361){
 let im=A[id],z=w/span;h=h||361*im.height/im.width;
 g.drawImage(im,l/361*im.width,top/361*im.width,span/361*im.width,h/361*im.width,x-w/2,y-h*z/2,w,h*z)
}
function inset(id,x,y,w,a,h,r=24,l=0,span=361){
 surface(x,y,w,h*w/span,r,()=>svg(id,x,y,w,a,h,l,span))
}
function stroke(x,y,w,h,r,frac=1,col=green){
 if(frac<=0)return;
 g.save();g.lineWidth=3;g.strokeStyle=col;g.setLineDash([Math.max(1,(2*w+2*h)*frac),1800]);rect(x,y,w,h,r);g.stroke();g.restore()
}
function guide(x1,y1,x2,y2,u,r=6){
 if(u<=0||u>=1)return;
 dot(lerp(x1,x2,u)+24*Math.sin(u*Math.PI),lerp(y1,y2,u)-50*Math.sin(u*Math.PI),r*Math.sin(u*Math.PI)**.42,green)
}
function request(){
 const a=S(2),D=W(2,5),T=W(2,6),K=W(2,7),N=W(2,10),done=W(2,11);
 const timed=!!plan.tempo;
 const reveal=timed?ramp(a-.081,a+.21):ramp(a-.09,a+.37),open=timed?ramp(D-.66,D-.249):ramp(D-.73,D-.15),kids=timed?ramp(K-.147,K+.126):ramp(K-.078,K+.248),note=timed?ramp(N-.526,N-.193):ramp(N-.39,N+.014),send=timed?ramp(done-.122,done+.167):ramp(done-.209,done+.24);
 const rise=ramp(done-.25,S(3)-.015);
 const bank=(1-reveal)*.09;
 title('Sprout Assist',177,a+.05,68,green,rise);
 const punch=timed?land(a+.26,a+.822)-ramp(D-.693,D-.297):0;
 const detail=timed?ramp(D-.55,D-.075)-ramp(K-.378,K-.056):0;
 const pan=timed?ramp(T-.219,T+.043):0;
 const y=435+14*open-99*kids-33*note+send*90;
 const width=284+191*open-58*kids+41*send;
 const high=240+144*open-226*kids-8*note+64*send;
 if(send<1){
 layer(270,y+220*(1-reveal),.55+.45*reveal+.174*punch,bank,()=>{
  surface(0,0,width,high,32,()=>{
   if(open<1)svg('tile',0,-317*open,284,0,150,0,177);
   if(open>0&&kids<1){
    const shift=451*(1-open)-442*kids;
    const day=t>=D-.025?'day':'when',time=t>=T-.058?'time':'day';
    layer(0,shift,1+.245*detail,0,()=>{
    g.translate(-detail*22*(1-pan),detail*(23-50*pan)-shift);
    svg(day,0,shift-96,475,0,141);
    svg(time,0,shift+95,475,247,151);
    pop(126,shift-54,D-.124,29);pop(-1,shift+60,T-.105,26);
    guide(121,shift-55,0,shift+58,ramp(D,T))
    })
   }
   if(kids>0){
    const shift=(1-kids)*349-290*send;
    svg(t>K?'kids':'one',0,shift,417,0,136);
    pop(74,shift+20,K-.09,25)
   }
  });
  if(open<.4)pop(5,38,timed?D-.667:a+.931,37)
 });
 }
 if(note>0&&send<1){
  const X=270+510*(1-note),Y=517-70*send;
  const u=clamp((t-(N-.116))/.26);
  surface(X,Y,417,137,25,()=>{
   svg('note',X,Y,417,122,118);
   if(u<1)fill(X-172+144*u+88,Y,177,39,0,'#efebe3')
  });
  pop(X-136,Y+4,N-.094,25)
 }
 if(send>0){
   const q=timed?land(done-.131,done+.218):land(done-.214,done+.243);
   surface(270,428+378*(1-q),458,436,28,()=>svg('order',270,428+378*(1-q),458,0,344));
   pop(270,600,done-.065,34)
 }
}
function cascade(){
 if(plan.ryan)return sitterReplies();
 const a=S(3),b=S(4),r=ramp(a-.036,a+.672),out=ramp(b-.175,b+.04);
 const busy=W(3,8),next=W(3,13),yes=W(3,17);
 const p1=ramp(busy-.215,busy+.22),p2=ramp(next-.235,next+.227),ok=ramp(yes-.319,yes-.084);
 const y=428-141*r,h=436-256*r,w=458+24*r;
 
 title('One at a time',141,a+.018,55,ink,p1);
 title('Busy.',141,busy-.073,61,ink,p2);
 title('Next up',141,next-.088,60,ink,ok);
 title('Yes!',141,yes-.287,66,green,out);
 const z=1-.065*out,travel=-832*out;
 layer(270,400+travel,z,0,()=>{
  g.translate(-270,-400);
  if(r>0)crop(270,575+193*(1-r),386,386*r,32*r,()=>pic(2,270,575+110*(1-r),386,386,32,1+.013*(1-p2),.52,.45));
  surface(270,y,w,h,28,()=>{
    const top=131*r-10*r,ht=344*(1-r)+133*r;
    const dy=y+(172-(top+ht/2))*w/361;
    const id=t<busy-.05?(t<W(3,1)?'order':'asked'):t<yes-.129?'busy':'booked';
    svg(id,270,dy,w,0,344);
    const row=y+(158.5-top-ht/2)*w/361;
    const pos=row+74*p2;
    const tr=r*(1-out);
    if(tr>0)stroke(270,pos,w*.912,69,18,tr,green);
    guide(466,row,466,row+74,p2);
    pop(465,row+74,yes-.123,29);
    
  });
 });
}


function bubble(str,x,y,me=true,f=30,zoom=1,rot=0,align=0,bg){
 font(f,540,-.026);let w=Math.min(466,g.measureText(str).width+48),h=2.45*f;
 x+=align*w/2;
 layer(x,y,zoom,rot,()=>{
  g.beginPath();g.roundRect(-w/2,-h/2,w,h,me?[31,31,9,31]:[31,31,31,9]);sheet(bg||(me?green:white),.67);
  label(str,0,0,f,540,me?white:ink,w-46,-.026)
 });
}
function enterMessage(str,y,me,a,f=30){
 const u=land(a,a+.345),dir=me?1:-1;if(!u)return;
 bubble(str,(me?497:43)+dir*(1-u)*143,y+(1-u)*73,me,f,.55+.45*u,-dir*.09*(1-u),-dir)
}
// V4 keeps the captions on real time while the camera travels in bursts.
// A short line can land sharply, a question needs space for a reaction.
// Read down one margin. A line stays on screen once it is spoken.
// Each row is [first word, baseline, maximum size, emphasis, reveal duration].
function paragraph(){
 const hook=plan.hook||0,end=S(1);
 const words=lines.filter(c=>c.b===0).flatMap(c=>c.text.split(' '));
 const rows=hook===3?[
  [0,183,64,0,.4],[3,263,74,1,.54],[6,338,61,0,.46],
  [9,461,96,1,.43],[11,533,60,0,.45],[14,606,60,0,.37],[16,677,67,1,.49]
 ]:hook===5?[
  [0,211,82,0,.39],[2,310,108,1,.52],
  [4,405,63,0,.46],[6,485,76,0,.49],[8,567,66,1,.57],
  [11,675,86,1,.45]
 ]:[
  [0,202,108,1,.36],[1,295,86,0,.51],
  [3,397,69,0,.42],[6,467,66,0,.41],[8,548,78,1,.49],
  [9,646,62,0,.34],[10,721,74,1,.43]
 ];
 const next=hook===3?2.84:hook===5?1.31:1.99;
 const third=hook===3?4.52:hook===5?4.98:4.3;
 const gather=ramp(next-.43,next+.36);
 const settle=ramp(third-.38,third+.18);
 const depart=ramp(end-.375,end+.067);
 const home=47,anchor=hook===3?202:211;
 const scale1=hook===3?1.025:hook===5?1.09:1.19;
 const zoom=lerp(scale1,1.035,gather)-.035*settle;
 const drop=lerp(hook===3?138:149,hook===3?37:59,gather)*(1-settle);
 const exit=821*depart;
 const Y=y=>anchor+(y-anchor)*zoom+drop-exit;
 let vx=home,vy=0;
 rows.forEach(([k,y,max,em,d],n)=>{
  const str=words.slice(k,rows[n+1]?.[0]).join(' ');
  const weight=em?717:603;
  const lead=n===rows.length-1?(hook===3?.25:.417):Math.min(d*.34,.17);
  const at=W(0,k)-(n?lead:.28);
  const u=ramp(at,at+d);
  const intro=k<(hook===3?9:hook===5?4:3);
  const bound=(intro?450/scale1:447/1.035);
  font(max,weight,-.036);
  const f=max*Math.min(1,bound/g.measureText(str).width);
  font(f,weight,-.036);
  const w=g.measureText(str).width;
  if(u>0){
   layer(home,Y(y),zoom,0,()=>{
    // A single baseline reveal. No camera reset or individual letter jumps.
    crop(220,-f*.30,488,f*1.20,0,()=>{
     g.fillStyle=em?green:ink;g.textAlign='left';
     g.fillText(str,0,(1-u)*(n?f*1.12:32))
    })
   })
  }
  if(n===rows.length-1){vx=home+w*zoom;vy=Y(y)+31}
 });
 // The underline tracks the last thought, folding into the first text.
 const last=rows.at(-1)[0];
 const underline=ramp(W(0,last)+.064,end-.404);
 const join=ramp(end-.29,end+.006);
 const len=(vx-home)*underline*(1-ramp(end-.391,end-.171));
 const x=lerp(home+(vx-home)*underline,short?270:369,join);
 const y=lerp(vy+exit,short?549:421,join);
 if(underline>0&&t<end+(short?-.035:.017)){
  if(len>0)fill(x-len/2,y,len,4,2,green);
  const h=lerp(12*underline,short?22:76,join);
  fill(x,y,lerp(12*underline,short?22:255,join),h,h*.5,green);
 }
}

function phrasing(){
 const end=S(1),hook=plan.hook||0,word=k=>W(0,k);
 const groups=hook===3?[
  [[0,68],[3,112],[4,81],[6,66]],[[9,108],[11,65],[14,73],[16,65]]
 ]:hook===5?[
  [[0,89],[2,123]],[[4,65],[6,108],[8,80],[10,96]],[[11,96]]
 ]:[[[0,153],[1,91]],[[3,71],[6,77],[8,83]],[[9,135],[10,81]]];
 const text=lines.filter(c=>!c.b).flatMap(c=>c.text.split(' ')),all=groups.flat();
 const greenWords=hook===3?[3,9,16]:hook===5?[2,6,10,11]:[0,8,10];
 const cuts=groups.map((group,j)=>j?word(group[0][0])-(hook===5&&j===2?.104:0):0);
 const shift=j=>j===0?1:j===1?ramp(cuts[j]-.155,cuts[j]+.114):ramp(cuts[j]-.166,cuts[j]+.096);
 const release=ramp(end-.286,end+.027);
 let dotX=0,dotY=0,travel=0;
 groups.forEach((group,j)=>{
  const from=cuts[j],last=j===groups.length-1,until=cuts[j+1]||end;
  const up=shift(j),exit=last?release:shift(j+1);
  if(up<=0||exit>=1)return;
  const pull=last?0:pulse(until-.39,until-.036);
  const y=417+553*(1-up)-553*exit+13*pull;
  const ring=1-up+exit;
  const tilt=(j%2?-1:1)*.038*Math.sin(Math.PI*ring);
  const rows=group.map(([k,f],i)=>{
   const after=all[all.findIndex(x=>x[0]===k)+1];
   const str=text.slice(k,after?after[0]:undefined).join(' ');
   const at=word(k),duration=(k===8&&!hook||k===10&&hook===5)?.35:hook===3&&f<80?.19:.245;
   const u=i?land(at-duration*.51,at+duration*.49):1;
   return {k,f,i,str,at,u,h:(f*.975+7)*u}
  });
  const height=rows.reduce((a,r)=>a+r.h,0);
  const load=rows.length>1?rows[1].u:0;
  const scaleIn=j?.84+.16*land(from-.116,from+.26):.64+.36*land(-.11,.21);
  const lean=j===1&&!hook?.07*ramp(word(6)-.12,word(8)+.14):0;
  const z=scaleIn*(1-.095*ring+.022*pull-lean);
  let offset=-height/2;
  layer(270,y,z,tilt,()=>{
   rows.forEach(({k,f,i,str,at,u,h})=>{
    if(u<=0)return;
    const yc=offset+h/2;
    offset+=h;
    const size=i?f:f*(1-.145*load);
    const width=i?462:462-48*load;
    const emphasis=greenWords.includes(k);
    const sweep=i&&emphasis?-1:1;
    crop(0,yc,530,h+5,0,()=>{
     layer(67*sweep*(1-u),yc+(1-u)*size*.88,1,0,()=>{
       label(str,0,0,size,emphasis?703:622,emphasis?green:ink,width,-.057)
     })
    })
   });
  });
  const bottom=417+height*.5*z+38;
  const cue=rows.at(-1).at;
  const reach=ramp(cue-.034,Math.min(cue+.215,until-.12));
  const retreat=ramp(until-.321,until-.139);
  const len=(hook===3?133:111)*reach*(1-retreat);
  const weight=up-exit;
  if(len>.1)fill(270,bottom,len*2,5,2,green);
  dotX+=weight*(270+len);
  dotY+=weight*bottom;
  if(!last)travel+=Math.min(ramp(until-.256,until-.043),1-ramp(until+.079,until+.235))
 });
 const meet=ramp(end-.315,end+.028);
 const targetX=short?270:369,targetY=short?549:421;
 const x=lerp(lerp(dotX/(1-release||1),514,travel),targetX,meet);
 const y=lerp(dotY/(1-release||1),targetY,meet)-Math.sin(meet*Math.PI)*59;
 if(t<end+.04){
   const w=lerp(15,short?22:255,meet),h=lerp(15,short?22:76,meet);
   fill(x,y,w,h,h*.5,green);
 }
}
function pressure(){
 const a=S(1),end=S(2),draft=short?a+.028:W(1,12)-.09;
 const leave=ramp(end-.292,end+.173);
 const cut=ramp(draft-.164,draft+.183);
 if(!short&&cut<1){
  const ask=[a+.02,a+1.466,a+3.31],reply=[a+1.056,a+3.062,a+3.896];
  const first=ramp(a+.81,a+1.64);
  const hold=ramp(a+2.25,a+2.74)-ramp(a+3.012,a+3.326);
  
  const crush=ramp(a+3.17,a+3.822);
  const y=-820*cut;
  layer(270,414+y,1-.07*hold+.042*crush,-.035*crush+.019*first,()=>{
   g.translate(-270,-414);
   title('Saturday?',144,a-.073,68,green,cut);
   for(let j=0;j<3;j++){
    const x=ask[j],ans=reply[j];
    if(t<x-(j?.13:0))continue;
    const lift=ask.slice(j+1).reduce((sum,v)=>sum+ramp(v-.105,v+.148),0);
    const cy=421+155*first-172*lift;
    const u=j?land(x-.128,x+.177):1;
    bubble('Free Saturday?',497+142*(1-u),cy+54*(1-u),true,31,u,-.025*lift,-1);
    const r=land(ans-.092,ans+.134),think=ramp(x+.15,j===1?a+2.58:ans-.12);
    if(think>0&&r<1){
     stroke(87,cy+76,34,34,17,think);
     for(let k=0;k<3;k++)dot(143+22*k,cy+76-6*Math.sin(17*(j===1?Math.min(t,a+2.58):t)-1.6*k),5,green)
    }
    if(r>0)bubble('So sorry, can’t!',41-69*(1-r),cy+79,false,29,r,0,1)
   }
  })
 }
 const u=land(draft-.08,draft+.209);
 if(u<=0)return;
 const follow=short?0:582*(1-cut);
 const full='hey who’s our sitter again';
 const type=.36*ramp(draft+.072,draft+.244)+.39*ramp(draft+.31,draft+.532)+.25*ramp(draft+.551,draft+.774);
 const erase=ramp(end-.616,end-.377);
 const text=full.slice(0,Math.ceil(full.length*type*(1-erase)));
 const focus=ramp(draft+.342,draft+.979)-ramp(end-.618,end-.354);
 title('To Dana',251+follow-47*focus,draft-.043,66-11*focus,ink,leave);
 const Y=423+follow+(short?126:167)*(1-u)+49*leave;
 const width=439+60*focus-375*leave;
 surface(270,Y,width,91+21*focus-28*leave,33,()=>{
  const f=29+5*focus;font(f,500,-.024);
  const n=Math.min(width-40,g.measureText(text).width);
  if(leave<.95){
   label(text,270,Y,f,500,ink,width-40,-.024);
   if(t<draft+.84||t>end-.691)fill(274+n/2,Y,3.3,34,1.6,green)
  }
 });
 if(leave>0)dot(270,Y,22*leave);
 if(!short)title('Surprise?',575,end-1.126,64,green,erase)
}
function exchange(){
 const a=S(3),b=S(4),busy=W(3,8),next=W(3,13),yes=W(3,17);
 const r=ramp(a-.048,a+.48),out=ramp(b-.158,b+.065);
 const p1=ramp(busy-.222,busy+.044),p2=ramp(next-.38,next-.042);
 const ok=ramp(yes-.398,yes-.106);
 const slide=ramp(a+1.03,a+1.394),askAt=a+1.32;
 const firstYes=Math.min(yes-.128,b-.574);
 // Isolate the active row, return to both candidates and pass the ring to Olivia.
 const first=ramp(W(3,6)-.44,W(3,6)+.065)-ramp(busy+.279,next-.56);
 const second=ramp(next+.187,next+.638);
 const solo=first+second;
 const y=428-107*r+18*solo,h=436-256*r-80*solo,w=458+24*r+7*solo;
 const lower=74*p2;
 layer(270,400-826*out,1-.1*out,0,()=>{
  g.translate(-270,-400);
  title('One at a time',153+28*first,a+.028,62,ink,p1);
  title('Busy.',156,busy-.18,82,ink,p2);
  title('Next up',152+19*second,next-.264,74,ink,ok);
  title('Yes!',164,yes-.262,94,green,out);
  crop(270,589,530,367,0,()=>{
   if(slide<1&&r>0){
    pic(2,270,592+219*(1-r)-375*slide,322,Math.max(1,311*r),32,1.04-.04*ramp(a+.093,a+.673),.52,.31)
   }
   if(slide>0){
    const lift=367*(1-slide)-393*p2;
    if(p2<1){
     label('Emma',270,480+lift-23*first,33,640,ink,405);
     enterMessage('Free Saturday?',562+lift-18*first,true,askAt-.116,35);
     typing(88,656+lift,busy-.854,busy-.265);
     enterMessage('So sorry, can’t!',665+lift,false,busy-.164,35)
    }
    if(p2>0){
     const z=393*(1-p2);
     label('Olivia',270,478+z-23*second,33,640,ink,405);
     enterMessage('Free Saturday?',562+z-18*second,true,next-.257,35);
     typing(88,647+z,next+.447,firstYes-.195);
     const u=land(firstYes-.092,firstYes+.125);
     if(u>0)bubble('Yes!',43,647+z+64*(1-u),false,44,u,0,1)
    }
   }
  });
  surface(270,y,w,h,28,()=>{
    const center=172*(1-r)+187.5*r+(lower-37)*solo*361/w;
    const dy=y+(172-center)*w/361;
    const id=t<busy-.035?(t<W(3,1)?'order':'asked'):t<firstYes?'busy':'booked';
    svg(id,270,dy,w,0,344);
    const row=y+(158.5-center)*w/361;
    const pos=row+lower;
    if(r>0)stroke(270,pos,w*.912,69,18,r*(1-out),green);
    guide(466,row,466,row+74,p2);
    pop(465,row+74,firstYes-.027,29)
  });
 })
}
function typing(x,y,a,b){
 if(t<=a||t>=b+.089)return;
 const v=land(a,a+.176)*(1-ramp(b-.038,b+.089));
 fill(x,y,102*v,55*v,27,white);
 for(let k=-1;k<2;k++)dot(x+18*k*v,y+5*Math.sin(16*(t-a)-k*1.6),5*v,green)
}
function reaction(){
 const a=S(5),b=S(6),send=a+1.376,reply=b-(plan.stack&&!short?1.071:1.227);
 const u=land(a-.158,a+.369),raise=ramp(a+1.055,a+1.435),leave=ramp(b-.326,b+.056);
 if(u<=0)return;
 const punch=land(reply-.094,reply+.288);
 const rise=113*punch+810*leave;
 const Y=444-186*raise-rise;
 title('Saturday',218,a-.012,78,ink,raise);
 const w=131+360*u-62*raise;
 layer(270,Y+224*(1-u),1,.063*(1-u),()=>{
  surface(0,0,w,58*w/361,22,()=>svg('push',0,0,w),paper)
 });
 if(raise>.5&&leave<1)title('To Dana',122-rise,a+1.28,52,ink,Math.min(1,punch+leave));
 enterMessage('Saturday. Dinner.',401-rise,true,send-.218,31);
 enterMessage('Sitter’s handled.',483-rise,true,send+.068,31);
 typing(114,604-rise,reply-(short?.558:.766),reply-.155);
 const got=land(reply-.078,reply+.163);
 if(got>0)bubble('Who is this??',48+222*punch,617+97*(1-got)-72*punch-810*leave,false,43+14*punch,got,-.045*(1-got),1-punch)
}
function lockFocus(){
 const a=S(6),b=S(7),txt=short?a+.784:W(6,8),ask=short?a+.993:W(6,10)-.414;
 const pay=short?W(6,7):W(6,15);
 const done=pay-(short?.794:.914);
 const arrive=ramp(a-.157,a+.427),lift=ramp(txt-.189,txt+.139);
 const paid=ramp(pay-.156,pay+.142),leave=ramp(b-.467,b+.039);
 const read=short?0:ramp(W(6,2)-.096,W(6,6)-.145)-ramp(txt-.558,txt-.131);
 const payFocus=ramp(pay+.274,pay+.789)-ramp(b-.773,b-.386);
 const faceY=173+58*read-547*leave+20*payFocus;
 const timeShift=ramp(pay-.279,pay+.062);
 layer(270,faceY+684*(1-ramp(a-.293,a+.152)),1,0,()=>{
  crop(0,0,488,116,0,()=>{
    label('8:48',0,-126*timeShift,109-28*read,655,green,413,-.062);
    label('10:30',0,126*(1-timeShift),106,655,green,413,-.062)
  })
 })
 const y=486-121*lift+122*paid+502*(1-arrive)-428*leave-38*read-25*payFocus;
 const w=486-13*lift+13*paid-14*pulse(txt-.129,txt+.176);
 const height=w*172/361-103*read-97*payFocus;
 surface(270,y,w,height,35,()=>{
   // Crop the existing Live Activity around the countdown, then around the Pay and Text row.
   const ww=w*(1+.446*read+.022*payFocus);
   const x=270+103*read;
   const top=y+49*read;
   if(paid<1)svg('live',x,top-paid*239,ww,0,172);
   const py=y+(1-paid)*239-61*payFocus;
   if(paid>0)svg('pay',270,py,ww,0,172);
   pop(270,y+w*57/361,txt-.144,29);
   if(t>pay)stroke(172,py+ww*57/361,250,49,25,ramp(pay+.018,pay+.34))
 },paper);
 const hide=ramp(pay-.24,pay+.037);
 if(t>ask-.15&&hide<1){
  crop(270,617,540,274,0,()=>{
   enterMessage('Can you stay 30 more min?',552+325*hide,true,ask-.146,26);
   enterMessage('Yes, until 10:30!',646+328*hide,false,done-.158,29)
  })
 }
 if(leave>0)pic(3,270,430+549*(1-leave),486,500,36,1.021,.5,.52)
}

function spokenOpening(){
 if(plan.stack)return paragraph();
 if(plan.tempo)return phrasing();
 const end=S(1),hook=plan.hook||0,word=k=>W(0,k);
 // Each line owns its portion of Tony's text and stays until the question turns.
 const groups=hook===3?[
  [[0,61],[3,100],[4,74],[6,64]],[[9,101],[11,64],[14,72],[16,63]]
 ]:hook===5?[
  [[0,82],[2,116]],[[4,66],[6,108],[8,80],[10,95]],[[11,94]]
 ]:[[[0,147],[1,90]],[[3,67],[6,72],[8,82]],[[9,123],[10,80]]];
 const lines0=lines.filter(c=>c.b===0).flatMap(c=>c.text.split(' '));
 const all=groups.flat(),closing=ramp(end-.332,end+.045);
 const key=hook===3?[3,9,16]:hook===5?[2,6,10,11]:[0,8,10];
 const cut=groups.map((group,k)=>k?word(group[0][0]):0);
 let posY=0,posX=0,dotSize=0;
 groups.forEach((group,j)=>{
  const from=cut[j],until=cut[j+1]||end;
  if(t<from-.29||t>until+.29)return;
  const last=j===groups.length-1;
  const up=j?ramp(from-.235,from+.18):1;
  const exit=last?closing:ramp(until-.235,until+.18);
  const y=414+603*(1-up)-603*exit;
  const rows=group.map(([k,f],idx)=>{
    let l=all[all.findIndex(x=>x[0]===k)+1];
    const part=lines0.slice(k,l?l[0]:undefined).join(' ');
    const start=word(k);
    const u=idx?land(start-.165,start+.143):1;
    const h=(f*.97+7)*u;
    return {k,f,idx,part,u,h,start}
  });
  let offset=-rows.reduce((v,c)=>v+c.h,0)/2;
  rows.forEach(({k,f,idx,part,u,h,start})=>{
   if(u<=0)return;
   const yc=y+offset+h/2;
   offset+=h;
   const zoom=idx?1:1+.08*(1-ramp(from-.07,from+.37))-.08*ramp(from+.28,from+.76);
   const ex=idx?1:1-.13*exit;
   const col=key.includes(k)?green:ink;
   const maxWidth=group.length===1?468:461;
   const anchor=270+(idx%2?-43:38)*(1-u);
   crop(270,yc,536,h+6,0,()=>{
    layer(anchor,yc+f*(1-u)*.89,ex,0,()=>{
     label(part,0,0,f*zoom,idx&&col===ink?585:692,col,maxWidth,-.058);
    })
   });
  });
  const ease=Math.sin(Math.PI*up)*.13;
  const center=414+offset+33;
  const weight=up-exit;
  posY+=weight*center;
  const at=rows[rows.length-1].start;
  const inked=ramp(at-.06,Math.min(at+.255,until-.095))*(1-ramp(until-.34,until-.14));
  const q=(1-ease)*inked*(last?(1-closing):1);
  const size=104+32*(hook===3);
  posX+=weight*size*q;
  dotSize+=weight*7;
  if(q>.01)fill(270-size*q*.05,center,size*q*2.1,5*q,3,green)
 });
 const going=short?0:1;
 let r=ramp(end-.34,end-.007);
 const swing=cut.slice(1).reduce((u,x)=>u+Math.min(ramp(x-.22,x-.028),1-ramp(x+.12,x+.205)),0);
 const cx=lerp(270+posX+(248-posX)*swing,going?368:270,r),cy=lerp(posY/Math.max(.001,1-closing),going?421:605,r)-53*Math.sin(r*Math.PI);
 if(t<end+.039){
   if(r>0){
    const w=lerp(14,going?258:25,r),h=lerp(14,going?76:25,r);
    fill(cx,cy,w,h,h/2,green)
   }else dot(cx,cy,Math.max(6,dotSize),green)
 }
}
function sitterReplies(){
 if(plan.tempo)return exchange();
 const a=S(3),b=S(4),busy=W(3,8),next=W(3,13),yes=W(3,17);
 const r=ramp(a-.036,a+.575),out=ramp(b-.19,b+.04);
 const p1=ramp(busy-.26,busy+.1),p2=ramp(next-.28,next+.138),ok=ramp(yes-.315,yes-.032);
 const y=428-107*r,h=436-256*r,w=458+24*r;
 const slide=ramp(a+1.11,a+1.554);
 const askAt=Math.min(a+1.41,busy-.63);
 const firstYes=Math.min(yes-.234,b-.574);
 const shift=-816*out;
 layer(270,400+shift,1-.045*out,0,()=>{
  g.translate(-270,-400);
  title('One at a time',152,a+.04,62,ink,p1);
  title('Busy.',152,busy-.118,79,ink,p2);
  title('Next up',152,next-.136,74,ink,ok);
  title('Yes!',152,yes-.25,90,green,out);
  crop(270,595,526,340,0,()=>{
   if(slide<1&&r>0){
    const hw=311*r;
    pic(2,270,592+219*(1-r)-350*slide,322,Math.max(1,hw),32,1.04-.04*ramp(a+.1,a+1.43),.52,.31)
   }
   if(slide>0){
    const lift=362*(1-slide)-361*p2;
    if(p2<1){
     label('Emma',270,478+lift,33,640,ink,405);
     enterMessage('Free Saturday?',562+lift,true,askAt-.108,35);
     enterMessage('So sorry, can’t!',665+lift,false,busy-.153,35)
    }
    if(p2>0){
     const z=361*(1-p2);
     label('Olivia',270,478+z,33,640,ink,405);
     enterMessage('Free Saturday?',562+z,true,next-.292,35);
     enterMessage('Yes!',665+z,false,firstYes-.077,42)
    }
   }
  });
  surface(270,y,w,h,28,()=>{
    const top=121*r,ht=344*(1-r)+133*r,dy=y+(172-(top+ht/2))*w/361;
    const id=t<busy-.05?(t<W(3,1)?'order':'asked'):t<firstYes?'busy':'booked';
    svg(id,270,dy,w,0,344);
    const row=y+(158.5-top-ht/2)*w/361;
    if(r>0)stroke(270,row+74*p2,w*.912,69,18,r*(1-out),green);
    guide(466,row,466,row+74,p2);
    pop(465,row+74,firstYes,29)
  });
 })
}
function opening(){
 if(plan.ryan)return spokenOpening();
 const three=plan.hook===3,five=plan.hook===5;
 const a=S(1),name=W(0,three?7:5),answer=W(0,three?12:five?11:9),ask=three?ramp(name-.63,name-.18):ramp(name-.41,name+.17),change=ramp(answer-.21,answer+.12),out=ramp(a-.312,a+.05);
 let start=ramp(0,.55);
 let cy=467+31*ask+157*out,sz=514-46*ask+16*change;
 let w=lerp(sz,247,out),h=lerp(521-53*ask+17*change,74,out);
 layer(270+(short?0:94)*out,cy-(short?189:234)*out,1,-.073*Math.sin(Math.PI*out),()=>{
  surface(0,0,w,h,32,()=>{
   pic(t<answer?0:1,0,0,w,h,32,1.09-.09*start+.033*ask+.042*Math.sin(change*Math.PI),.51,.16);
   if(out>0)fill(0,h*(1-out),w,h,0,green)
  });
 });
 if(three||five){
  const turn=three?W(0,9):name;
  const lift=ramp(turn-.29,turn+.015);
  const reveal=three?W(0,7):W(0,1);
  const mark=ramp(reveal+.035,reveal+.29)*(1-lift);
  if(three){
   title('A surprise',141-34*ask,-.22,85-12*ask,ink,lift);
   title('date night.',188,name-.25,82,green,lift)
  }else{
   const join=ramp(reveal-.04,reveal+.265);
   crop(270,132,540,148,0,()=>{
    label('Sitter',270-135*join,131-158*lift,110-35*join,690,ink,219,-.062);
    label('booked.',371+326*(1-join),131-158*lift,75,680,green,260,-.058)
   })
  }
  if(mark>0){
   const x=three?270:371,y=three?242:183,w=three?305:207;
   fill(x,y,w*mark,4,2,green);dot(x+w*.5*mark,y,6*mark)
  }
  if(three)title('Step one?',148,turn-.125,91,green,change);
  else {
   title('Without asking',103,name-.145,62,ink,change);
   title('my wife.',187,W(0,6)-.23,91,green,change)
  }
  title(three?'Ask my wife.':'Here’s how.',151,answer-.067,80,ink,out);
  return
 }
 const L=ramp(.55,.94);
 if(ask<1){
  crop(270,133,540,148,0,()=>{
   label('Dads,',270-138*L,130-154*ask,113-47*L,690,green,233,-.064);
   label('be honest.',359+390*(1-L),130-154*ask,61,670,ink,275,-.056)
  })
 }
 title('Name one',113,name-.31,68,ink,change);
 title('babysitter.',187,name+.018,80,green,change);
 const go=ramp(W(0,8)+.35,W(0,8)+.57);
 if(go>0&&change<1){
   const q=go*(1-change);fill(270,236,305*q,4,2,green);dot(270+154*q,236,6*q)
 }
 title('Me neither.',164,answer-.04,75,ink,out)
}
function oldway(){
 if(plan.tempo)return pressure();
 const a=S(1),b=S(2),draft=short?a+.02:W(1,12)-.082;
 const cut=ramp(draft-.12,draft+.277),leave=ramp(b-.363,b+.204);
 if(!short&&cut<1){
  const y=-802*cut;
  title('Saturday?',142+y,a-.077,68,green,cut);
  const times=[a+.017,a+1.51,a+2.76],wait=[a+.692,a+2.39,a+3.915];
  for(let j=0;j<3;j++){
   let idx=times[j],shift=times.slice(j+1).reduce((h,k)=>h+ramp(k-.128,k+.209),0);
   let ty=421+y-172*shift+153*ramp(a+.675,a+1.52);
   const open=j===0?land(a+.013,a+.17):land(idx-.13,idx+.247);
   if(t<(j===0?idx+.022:idx-.13))continue;
   bubble('Free Saturday?',j===0?497:497+(1-open)*162,ty,true,31,j===0?1:open,-.025*shift,-1);
   let v=ramp(idx+.157,wait[j]),reply=land(wait[j]-.05,wait[j]+.192);
   if(v>0&&reply<1){
    const r=17;stroke(87,ty+76,r*2,r*2,r,v);
    for(let k=0;k<3;k++)dot(143+22*k,ty+76-5*Math.sin(15*t-k),5,green)
   }
   if(reply>0)bubble('So sorry, can’t!',41-(1-reply)*72,ty+79,false,29,reply,0,1)
  }
 }
 const u=land(draft-.115,draft+.24);if(!u)return;
 const follow=short?0:582*(1-cut);
 title('To Dana',251+follow,draft-.117,66,ink,leave);
 const type=ramp(draft+.07,b-.89),erase=ramp(b-.754,b-.286),full='hey who’s our sitter again';
 const text=full.slice(0,Math.ceil(full.length*type*(1-erase)));
 const Y=423+follow+182*(1-u)+50*leave;
 const width=465-401*leave;
 surface(270,Y,width,91-28*leave,33,()=>{
   const f=29;font(f,500,-.024);const n=g.measureText(text).width;
   if(leave<.95){
    label(text,270, Y,f,500,ink,418,-.024);
    fill(274+n/2,Y,3.3,34,1.6,green)
   }
 });
 if(leave>0)dot(270,Y,22*leave);
 if(!short)title('Surprise?',572,b-1.26,58,green,erase)
}

function referrals(){
 const a=S(4),b=S(5),post=W(4,3),reply=W(4,9),u=ramp(post-.27,post+.21);
 const arrive=ramp(a-.208,a+.27),swap=plan.tempo?ramp(W(4,11)-.19,W(4,11)+.146):ramp(W(4,11)-.347,W(4,11)+.154),leave=ramp(b-.34,b+.035);
 layer(270,435-910*leave,1,0,()=>{
  g.translate(-270,-435);
  title('No sitters',318,a-.066,86,ink,u);
  title('saved?',410,a+.145,101,green,u);
  const grow=land(a-.182,a+.246);
  for(let i=0;i<2;i++){
   const x=240+60*i;
   if(arrive>0&&grow>0)dot(lerp(465+(x-270)*.24,lerp(x,270,u),grow),lerp(326,lerp(538,334,u),grow)-26*Math.sin(u*Math.PI),11*grow*(1-u))
  }
  title('Class chat',163,post-.218,67,green,swap);
  title('Two sitters',166,W(4,11)-.17,65,green);
  if(u>0){
    const y=356+207*(1-u)-39*swap;
    const inspect=plan.tempo?ramp(post+.019,post+.426)-ramp(reply-.962,reply-.538):0;
    inset('class',270,y+62*inspect,480+17*inspect,0,121,27)
  }
  if(t>reply-.61){
    const from=land(reply-.61,reply-(plan.tempo?.397:.284)),other=land(reply+.017,reply+(plan.tempo?.263:.366));
    crop(270,584,540,329,0,()=>{
     if(swap<1){
      bubble('Priya: Try Taylor!',42,502+129*(1-from)-269*swap,false,29,from,0,1);
      if(other>0)bubble('Aisha: Jordan is great.',42,596+150*(1-other)-269*swap,false,29,other,0,1)
     }
     if(swap>0){
      const y=554+268*(1-swap);
      inset(t<W(4,12)?'shared':'asking',270,y,480,120,134,28);
      stroke(270,y-37,440,69,16,ramp(W(4,12)-.1,W(4,12)+.28))
     }
    })
  }
 })
}
function confirmed(){
 if(plan.tempo)return reaction();
 const a=S(5),b=S(6),send=a+1.52,reply=b-1.281;
 const u=land(a-.22,a+.445),raise=ramp(a+1.09,a+1.59),leave=ramp(b-.339,b+.074);
 if(u<=0)return;
 const Y=436-178*raise-784*leave;
 title('Saturday',209,a+.028,75,ink,raise);
 const w=134+353*u;
 layer(270,Y+214*(1-u),1,.069*(1-u),()=>{
  surface(0,0,w,58*w/361,22,()=>svg('push',0,0,w),paper)
 });
 if(raise>.5&&leave<1)title('To Dana',122-532*leave,a+1.39,52,ink,leave);
 const shift=-824*leave;
 enterMessage('Saturday. Dinner.',401+shift,true,send-.36,31);
 enterMessage('Sitter’s handled.',483+shift,true,send+.006,31);
 const think=ramp(reply-.417,reply-.18)-ramp(reply-.12,reply+.04);
 if(think>0){
  fill(115,598+shift,112*think,64*think,30,white);
  for(let i=-1;i<2;i++)dot(115+21*i,598+shift+6*Math.sin(i*1.7+t*17),6*think,ink)
 }
 const got=land(reply-.083,reply+.193);
 if(got>0)bubble('Who is this??',48,616+85*(1-got)+shift,false,43,got,-.051*(1-got),1)
}
function dinner(){
 if(plan.tempo)return lockFocus();
 const a=S(6),b=S(7),txt=short?a+.73:W(6,8),ask=short?a+.92:W(6,10)-.321;
 const pay=short?a+2.485:W(6,15)+.005;
 const done=pay-(short?.745:.836),u=ramp(a-.088,a+.342);
 const up=ramp(txt-.172,txt+.215),paid=ramp(pay-.199,pay+.211),leave=ramp(b-.44,b+.041);
 const y=483-124*up+127*paid+545*(1-u)-404*leave;
 const faceY=172-532*leave;
 const timeShift=ramp(pay-.208,pay+.2);

 layer(270,faceY+686*(1-ramp(a-.295,a+.185)),1,0,()=>{

  crop(0,0,466,108,0,()=>{
    label('8:48',0,-122*timeShift,106,655,green,400,-.062);
    label('10:30',0,122*(1-timeShift),106,655,green,400,-.062)
  })
 })
 const w=488-19*up+19*paid-12*pulse(txt-.12,txt+.21);
 surface(270,y,w,w*172/361,36,()=>{
   svg('live',270,y-paid*237,w,0,172);
   if(paid>0)svg('pay',270,y+(1-paid)*237,w,0,172);
   pop(270,y+w*57/361,txt-.164,30);
   if(t>pay)stroke(172,y+w*57/361,249,49,25,ramp(pay+.04,pay+.446))
 },paper);
 const hide=ramp(pay-.289,pay+.081);
 if(t>ask-.14&&hide<1){
  crop(270,617,540,274,0,()=>{
   enterMessage('Can you stay 30 more min?',552+325*hide,true,ask-.14,26);
   enterMessage('Yes, until 10:30!',646+328*hide,false,done-.092,29)
  })
 }
 if(leave>0)pic(3,270,430+549*(1-leave),486,500,36,1.021,.5,.52)
}
function brand(){
 const a=S(7),close=plan.duration-(plan.stack?2.015:2.063);
 const pace=plan.stack?.704:1;
 if(t<a+.04)return;
 const start=plan.tempo?ramp(a+.046,a+.638):ramp(a+.046,a+.416),z=plan.tempo?ramp(a+.843*pace,a+1.262*pace):ramp(a+.736,a+1.338);
 const y=430-21*start,h=500-39*start;
 pic(3,270,y,486,h,36,1.021+.072*start,.51,.5);
 title('Sitter, handled.',702,a+.194,54,ink,z);
 const x=278,y2=431;
 if(z>0)crop(x,y2,1332*z,1332*z,666*z,()=>{
   fill(270,480,1100,1920,0,paper);
   const settle=land(a+.827*pace,close-.095);
   draw('clover',x-8*settle,y2-97*settle,442-270*settle);
   if(plan.liveui)title('That’s',453,a+.79,30,ink);
   crop(270,plan.liveui?519:494,510,plan.liveui?94:116,0,()=>label(plan.liveui?'Sprout Assist.':'Sprout Assist',270,(plan.liveui?517:493)+152*(1-land(a+1.128*pace,close-.04)),74,685,green,469,-.042));
   crop(270,593,503,74,0,()=>label('joinsprout.co',270,593+88*(1-land(a+1.498*pace,close)),43,590,ink,448,-.036))
 })
}


function subtitles(){
 const line=lines.find(c=>t>=c.start&&t<c.end);
 if(!line||(plan.ryan&&line.b===0)||line.headline||line.text.startsWith("'did"))return;
 const f=26;
 font(f,550,-.03);
 const str=line.text.replaceAll("'", '’'),step=g.measureText(' ').width;
 const len=g.measureText(str).width;
 g.save();g.translate(270,805);let fit=Math.min(1,464/len);g.scale(fit,fit);g.translate(-270,-805);
 let x=270-len/2;
 str.split(' ').forEach((v,i)=>{
  const w=g.measureText(v).width;
  g.fillStyle=t>=line.words[i]-.065?ink:'#728478';
  g.fillText(v,x+w/2,805);x+=step+w;
 });g.restore()
}

// A sentence becomes the first conversation. The punctuation leads the eye
// through a line, holds at the question, then expands into the typing dots.
function conversation(){
 const hook=plan.hook||0,three=hook===3,five=hook===5;
 const words=lines.filter(c=>!c.b).flatMap(c=>c.text.split(' '));
 const end=S(1),leave=plan.fullFocus?ramp(end-.415,end+.06):plan.journey?ramp(end-.296,end+.066):ramp(end-.352,end+.145);
 const at=k=>W(0,k);
 const pivot=three?at(9):five?at(4):at(3);
 const answer=three?at(14):five?at(11):at(9);
 // First thought on two large lines, easing back to make room underneath.
 const gather=ramp(pivot-.53,pivot+.216),lift=ramp(answer-.61,answer-.123);
 const down=three?127:five?152:157;
 const anchor=three?152:five?155:173;
 const y0=anchor+down*(1-gather)+48*(1-lift)-(plan.fullFocus?128:780)*leave;
 const start=three?1.04:five?1.17:1.26;
 const z=lerp(start,1,gather);
 const rows=three?[[0,0,58],[3,74,66],[6,141,58],[9,256,79],[11,324,57],[14,390,58]]:
   five?[[0,0,75],[2,86,94],[4,190,60],[6,261,74],[8,366,65]]:
   [[0,0,108],[1,87,80],[3,194,68],[6,266,67],[8,342,79]];
 const last=three?16:five?11:9;
 let underlineEnd=0,underlineY=0;
 const origin=45;
 rows.forEach(([k,row,F],i)=>{
  const text=words.slice(k,rows[i+1]?.[0]??last).join(' ');
  const emph=three?k===3||k===9:five?k===2||k===8:k===0||k===8;
  const first=at(k)<pivot;
  const wt=emph?716:610;
  const u=i?land(at(k)-.111,at(k)+(plan.fullFocus?.445:.34)):land(-.105,.42);
  if(u<=0)return;
  font(F,wt,-.039);
  const maxW=first?445/start:446;
  const f=F*Math.min(1,maxW/g.measureText(text).width);
  font(f,wt,-.039);
  const width=g.measureText(text).width;
  const size=(first?z:1)*(i?1:.84+.16*u);
  const y=first?y0+row*z:y0+row;
  const x=origin+(i?0:lerp(270-width*size/2-origin,0,ramp(.29,.96)));
  layer(x,y,size,0,()=>{
   if(plan.fullFocus)g.globalAlpha=1-clamp(leave*1.4);
   crop(width/2,-f*.31,width+25,1.2*f,0,()=>{
    g.fillStyle=emph?green:ink;g.textAlign='left';
    g.fillText(text,0,(1-u)*f*(i?1.12:.34))
   })
  });
  if(i===rows.length-1){underlineEnd=x+size*width;underlineY=y+27}
 });
 // Underline the first idea, let the same point move to the question.
 const line=three?141:five?86:87;
 const drawAt=three?1.84:five?.82:1.02;
 const run=ramp(drawAt,Math.max(drawAt+.25,pivot-.47));
 const retreat=ramp(pivot-.4,pivot+.025);
 const trace=ramp(pivot-.17,at(rows.at(-1)[0])+.149);
 const len=(three?317:five?247:307)*run*(1-retreat);
 const base=y0+line*z+25;
 if(len>0)fill(origin+len/2,base,len,5,2,green);
 const lastY=y0+rows.at(-1)[1]+28;
 const wait=three?4.48:five?4.16:3.74;
 const reach=three?0:ramp(at(rows.at(-1)[0])+.065,wait);
 const fold=ramp(wait,wait+(three?.14:.388));
 const baseX=origin+len-22*Math.sin(trace*Math.PI);
 const qlen=Math.max(0,underlineEnd-origin)*reach*(1-fold);
 if(qlen>.1)fill(origin+qlen/2,lastY,qlen,5,2,green);
 const targetY=three?625:five?659:643;
 const x=lerp(baseX+qlen,100,fold),y=lerp(lerp(base,lastY,trace),targetY-780*leave,fold);
 if(run>0&&fold<1)dot(x-(1-fold)*qlen*fold,y,7*(1-fold)*Math.min(1,run*4));
 const reply=three?4.52:five?4.89:4.265;
 const visible=ramp(reply-.084,reply+.215);
 const complete=three||five?visible:ramp(4.747,5.07);
 const finish=ramp(end-.367,end+.018);
 const txt=words.slice(last).join(' ');
 if(plan.liveui){liveReply({txt,words,three,five,fold,visible,complete,finish,origin,targetY});return}
 const f=three?49:five?59:51;
 font(f,624,-.04);
 const wEnd=Math.min(465,g.measureText(txt).width+58);
 const w=lerp(lerp(112,three||five?wEnd:171,visible),wEnd,complete);
 const h=lerp(66,118,visible);
 const mid=lerp(origin+w/2,short?270:369,finish);
 const cy=lerp(targetY,short?429:421,finish);
 const width=lerp(w,short?442:256,finish),height=lerp(h,short?99:76,finish);
 if(fold>0&&t<end+.021){
  layer(mid,cy,fold,0,()=>{
   const r=lerp(31,short?33:9,finish);
   g.beginPath();g.roundRect(-width/2,-height/2,width,height,[31,31,r,9+22*finish]);sheet(white,.72);
   g.save();g.clip();
   if(visible<1){
    for(let j=-1;j<2;j++)dot(j*22,5*Math.sin(16*t-1.3*j)-59*visible,6,green)
   }
   if(visible>0){
    font(f,624,-.04);g.textAlign='left';g.fillStyle=ink;
    const y=.344*f+(1-visible)*99-131*ramp(end-.355,end-.131);
    if(three||five)g.fillText(txt,-width/2+27,y,width-53);
    else{
     g.fillText(words[9],-width/2+27,y);
     g.fillStyle=green;
     g.fillText(words.slice(10).join(' '),-width/2+27+g.measureText(words[9]+' ').width,y+95*(1-complete))
    }
   }
   if(!short)fill(0,height*(1-finish),width+2,height,0,green);
   g.restore()
  })
 }
}
function waiting(){
 const a=S(1),end=S(2),draft=short?a:W(1,12)-.102;
 const intro=ramp(a+.014,a+.388);
 const shift=short?1:ramp(draft-.386,draft+.032);
 const fold=ramp(end-.513,end-.106);
 const first=W(1,5),last=W(1,9);
 if(!short&&shift<1){
  const lift=ramp(first-.53,first+.05);
  const y=590-315*lift-817*shift;
  title('Saturday?',133-816*shift,a-.013,68,green);
  if(lift<1){
   crop(270,361-816*shift,419,341,30,()=>pic(2,270,361+357*(1-intro)-382*lift-816*shift,419,341,30,1.063-.063*ramp(a,a+1.47),.5,.05))
  }
  if(t>=a+.017){
   const start=lerp(421,590,intro)-315*lift-817*shift;
   bubble('Free Saturday?',497,start,true,31,1,0,-1);
  }
  typing(99,y+97,first+.065,last-.305);
  enterMessage('So sorry, can’t!',y+94,false,last-.311,33);
  enterMessage('Free Saturday?',y+199,true,last+.006,33);
  typing(99,y+297,last+.33,draft-.197);
 }
 if(!short&&t<draft-.334)return;
 const oy=short?0:580*(1-shift);
 title('To Dana',241+oy,draft-.148,69,ink,fold);
 const full='hey who’s our sitter again';
 const type=.46*ramp(draft+.023,draft+.217)+.54*ramp(draft+.226,draft+.527);
 const erase=ramp(end-.712,end-.494);
 const text=full.slice(0,Math.ceil(full.length*type*(1-erase)));
 if(t>=a+.017&&fold<1){
  const y=429+oy;
  const w=442-369*fold;
  surface(270,y,w,99-26*fold,33,()=>{
   if(erase<1){
    const f=32;font(f,500,-.024);
    const n=Math.min(396,g.measureText(text).width);
    label(text,270,y,f,500,ink,401,-.024);
    if(type<1||erase>0)fill(274+n/2,y,3.3,34,1.6,green)
   }
  });
 }
}
// One editorial crop of the captured form. All four selections remain
// visible together. Only the selection changes during the spoken list.
function booking(){
 const a=S(2),b=S(3),day=W(2,5),time=W(2,6),kids=W(2,7),note=W(2,10);
 const arrive=land(a-.356,a+.211);
 const open=ramp(day-.491,day-.028);
 const send=ramp(b-.282,b+.237);
 const tapped=pulse(day-.564,day-.337);
 const w=lerp(417,463,open)+11*send;
 const h=lerp(417*150/177,436*463/361,open)-107*send;
 const y=429+27*open-25*send;
 const titleY=143-37*open+30*send;
 title('Sprout Assist',titleY,a-.286,69,green,send);
 if(arrive<=0)return;
 layer(270,y,Math.max(.001,arrive)*(1-.036*tapped),0,()=>{
  surface(0,0,w,h,34,()=>{
   if(open<1)svg('tile',0,-492*open,417,0,150,0,177);
   if(open>0){
    const k=463/361;
    const top=-218*k+508*(1-open)-567*send;
    const part=(id,off,src,high)=>svg(id,0,top+(off+high/2)*k,463,src,high);
    part(t<day-.03?'when':'day',0,0,140);
    part(t<time?'day':'time',139,244,146);
    part(t<kids?'one':'kids',284,62,63);
    part('note',346,130,89);
    if(t<note+.04){
     const u=ramp(note-.398,note+.04);
     fill((-148+103*u+55)*k,top+394*k,115*k,32*k,0,'#efebe3')
    }
    pop(96*k,top+101*k,day-.081,26);
    pop(0,top+191*k,time-.089,26);
    pop(82*k,top+315*k,kids-.105,25);
    pop(-113*k,top+394*k,note-.162,22)
   }
   if(send>0)svg('order',0,549*(1-send),474,0,344)
  });
  if(!open||open<.38)pop(-31,85,day-.577,35)
 })
}
// Keep the names in place. The ring passes down the actual order list.
// The request is retained through the handoff instead of two scene cuts.
function roster(){
 const a=S(3),b=S(4),busy=W(3,8),next=W(3,13),yes=W(3,17);
 const tap=W(3,1)+.175,ask=tap+.375;
 const focus=ramp(tap+.037,tap+.377);
 const closer=ramp(tap+.358,tap+.714);
 const hand=ramp(next-.534,next-.037);
 const answer=yes-.474;
 const leave=ramp(b+.015,b+.499);
 const y=431-101*focus-809*leave;
 const width=474+20*focus,height=452-282*focus+43*closer;
 const center=172+15*focus;
 const trim=61*closer,size=width/(361-trim);
 title('One at a time',136-809*leave,a-.092,62,ink);
 if(t>=a+.237){
  surface(270,y,width,height,34,()=>{
   const id=t<tap?'order':t<busy-.12?'asked':t<answer?'busy':'booked';
   // Both sides come from the roster. Close the empty gutter between rate
   // and priority while the camera pushes in, preserving every label.
   const split=237*size;
   const left=270-width/2,dy=y+(172-center)*size;
   function rowImage(source){
    if(closer<=.001){svg(source,270,dy,width,0,344);return}
    const cut=left+split;
    crop(270,y,width,height,0,()=>{
     svg(source,left+split/2,dy,split,0,344,0,237);
     svg(source,cut+(width-split)/2-.46,dy,width-split+.92,0,344,237+trim,124-trim)
    })
   }
   rowImage(id);
   if(id==='busy'&&hand<.47){
    crop(270,y+27.7*size,width,54.3*size,0,()=>rowImage('order'))
   }
   const top=y+(158.5-center)*size;
   const bottom=top+55.5*size;
   const amt=ramp(ask-.115,ask+.237);
   stroke(270,lerp(top,bottom,hand),width*.922,53*size,17,amt);
   pop(270,y+(307-center)*size,tap-.105,32);
   pop(474,bottom,answer-.066,31)
  })
 }
 const sy=809*leave;
 const firstOut=ramp(next-.59,next-.183);
 const q=land(ask-.052,ask+.358);
 if(q>0)bubble('Free Saturday?',497,552+85*(1-q)-sy-17*pulse(next-.39,next+.076),true,36,q,0,-1);
 typing(98,671-sy,ask+.376,busy-.345);
 const no=land(busy-.267,busy+.063);
 if(no>0&&firstOut<1)bubble('So sorry, can’t!',43-463*firstOut,671+67*(1-no)-sy,false,34,no,0,1);
 typing(98,671-sy,next-.012,answer-.143);
 const u=land(answer-.082,answer+.194);
 if(u>0)bubble('Yes!',43,671+59*(1-u)-sy,false,49,u,0,1)
}
function recommendations(){
 const a=S(4),b=S(5),post=W(4,3),reply=W(4,9),text=W(4,12);
 const leave=ramp(b-.345,b+.125);
 const u=ramp(post-.174,post+.292);
 const swap=ramp(text-.483,text+.048);
 const y=820*leave;
 title('No sitters',327,a+.258,83,ink,u);
 title('saved?',424,a+.333,96,green,u);
 title('Class chat',145-y,post-.088,70,green);
 if(u>0){
  inset('class',270,302+503*(1-u)-y,494,0,121,28);
  const A=land(reply-.647,reply-.28),B=land(reply-.047,reply+.311);
  if(A>0&&swap<1){
   crop(270,575-y,529,359,0,()=>{
    bubble('Priya: Try Taylor!',39,475+50*(1-A)-277*swap-y,false,34,A,0,1);
    if(B>0)bubble('Aisha: Jordan is great.',39,582+50*(1-B)-277*swap-y,false,34,B,0,1)
   })
  }
  if(swap>0){
   const cy=538+254*(1-swap)-y;
   inset(t<text?'shared':'asking',270,cy,493,120,134,28);
   stroke(270,cy-38,451,70,16,ramp(text-.069,text+.264))
  }
 }
}
function receipt(){
 const a=S(5),b=S(6),send=a+1.07,reply=b-1.197;
 const arrive=ramp(a+(short?.155:-.202),a+(short?.58:.211));
 if(!arrive)return;
 const shift=ramp(send-.245,send+.257),leave=ramp(b-.223,b+.253);
 const rise=835*leave;
 const y=408+470*(1-arrive)-190*shift-rise;

 title('To Dana',104-rise,send-.053,55,ink);
 // Center crop of the real lock-screen push, showing its full message.
 const ww=485,span=205+70*shift;
 surface(270,y,ww,58*ww/span,31,()=>{
  svg('push',270,y,ww,0,58,0,span)
 },paper);
 enterMessage('Saturday. Dinner.',384-rise,true,send-.091,35);
 enterMessage('Sitter’s handled.',478-rise,true,send+.254,35);
 typing(97,621-rise,reply-.584,reply-.172);
 const popIn=land(reply-.086,reply+.25);
 if(popIn>0)bubble('Who is this??',36,621-rise+48*(1-popIn),false,51,popIn,0,1)
}
function clockProof(){
 const a=S(6),b=S(7),txt=short?a+.654:W(6,8),ask=short?a+.89:W(6,10)-.378;
 const pay=W(6,short?7:15),accept=pay-(short?.87:1.023);
 const show=ramp(a-.123,a+.389);
 const move=ramp(txt-.316,txt+.158);
 const paid=ramp(pay-.279,pay+.196);
 const leave=ramp(b-.334,b+.05);
 const lift=757*leave;
 const y=469-128*move+127*paid+620*(1-show)-lift;
 const w=493;
 const ty=144+794*(1-show)-lift;
 crop(270,ty,508,137,0,()=>{
  label('8:48',270,ty-153*paid,105,661,green,436,-.055);
  label('10:30',270,ty+153*(1-paid),103,661,green,436,-.055)
 });
 const zoom=short?0:ramp(a+.648,a+1.71)-ramp(txt-.945,txt-.348);
 const h=172*w/361-128*zoom;
 surface(270,y,w,h,33,()=>{
  if(paid<1)svg('live',270+120*zoom,y+43*zoom-244*paid,w*(1+.49*zoom),0,172);
  const py=y+244*(1-paid);
  if(paid>0)svg('pay',270,py,w,0,172);
  pop(270,y+78,txt-.101,29);
  stroke(159,py+78,222,49,22,ramp(pay+.176,pay+.541));
  pop(159,py+78,pay+.536,25)
 },paper);
 const close=ramp(pay-.401,pay-.017);
 if(t>ask-.163&&close<1){
  crop(270,617,532,303,0,()=>{
   enterMessage('Can you stay 30 more min?',550+298*close,true,ask-.161,30);
   enterMessage('Yes, until 10:30!',658+298*close,false,accept-.125,34)
  })
 }
 if(leave>0)pic(3,270,430+551*(1-leave),486,500,36,1.021,.5,.52)
}
function bookingStory(){
 if(t<S(1)+.026)conversation();
 if(t>=S(1)-.094&&t<S(2)+.096)waiting();
 if(t>=S(2)-.39&&t<S(3)+.237)booking();
 if(t>=S(3)-.107&&t<S(4)+.5)roster();
 if(!short&&t>S(4)+.22&&t<S(5)+.13)recommendations();
 if(t>=S(5)-.21&&t<S(6)+.26)receipt();
 if(t>=S(6)-.13&&t<S(7)+.05)clockProof()
}

let liveReply;
if(plan.liveui){
 const style=document.createElement('style');
 style.textContent=`
 html,body{padding:0!important;margin:0!important;overflow:hidden!important;display:block!important}
 body>*:not(#film):not(#art){display:none!important}
 #film,#art{position:fixed;top:0;left:0;transform-origin:0 0;overflow:hidden}
 #film{width:540px;height:960px;transform:scale(${scale});color:${ink};font-family:Inter,sans-serif}
 #film *{animation:none!important;transition:none!important;scroll-behavior:auto!important;caret-color:transparent}
 #film>div{position:absolute;top:0;left:0;transform-origin:0 0;display:flow-root}
 #film .lock:not(.push-lock){position:static!important;display:block!important;inset:auto!important;width:100%!important;height:auto!important;padding:0!important;background:none!important;transform:none!important;opacity:1!important}
 #film .la,#film .lock:not(.push-lock) .lnote.pn{margin:0!important;background:${paper}!important;color:${ink};border-color:#d0dacf}
 #film .lock:not(.push-lock) .pn-tx *{color:${ink}!important}
 /* Crop the prototype lock screen to the outline of its glass notification. */
 #film .lock.push-lock{position:static!important;inset:auto!important;display:block!important;width:100%!important;height:auto!important;transform:none!important;opacity:1!important}
 /* Let the real card sample the scene, without the lock screen wallpaper. */
 #film .glass-push .lock.push-lock{background:transparent}
 #film .glass-push .lnote.pn{color:${ink};border-color:rgba(255,255,255,.6);-webkit-backdrop-filter:blur(5px);backdrop-filter:blur(5px)}
 #film .glass-push .pn-row b,#film .glass-push .pn-row small{color:inherit}
 #film .ugrid{display:block;margin:0;padding:0}
 #film .ut{width:100%}
 #film .jc-log{padding:0;overflow:visible}
 #film .jc-msg{margin:0}
 #film.floating .history .jc-bubble,#film.floating .hook-answer .jc-bubble,#film .open-chat .jc-bubble{box-shadow:0 3px 8px rgba(0,0,0,.18)}
 #film .open-chat .jc-msg+.jc-msg{margin-top:15px}
 #film .open-chat .jc-bubble span{display:inline-block}
 #film .history .jc-log{padding:14px 16px;flex:none}
 #film .history .jc-msg+.jc-msg{margin-top:10px}
 #film .full-note{display:block;min-height:0;height:auto;line-height:1.5;padding:3px 0 4px;overflow:hidden}
 #film .jc-msg+.jc-msg{margin-top:10px}
 #film .card{margin:0}
 #film .dlabel{margin-top:8px!important}
 #film .card .qk{scrollbar-width:none;mask-image:linear-gradient(to right,transparent,black 8%,black 92%,transparent)}
 #film .card .qk::-webkit-scrollbar{display:none}
 #film .card .qk-one,#film [data-lead],#film .ua-dur,#film .ua-days+.dlabel,#film .ua-days~.btn,#film .fact,#film .sl-foot{display:none!important}
 #film .sl{margin-top:10px}
 #film .sl-row{transform-origin:center}
 #film .sl-row small{white-space:nowrap}
 `;
 document.head.append(style);
 const root=document.createElement('div');root.id='film';
 if(plan.floating)root.classList.add('floating');
 stage.id='art';document.body.append(stage,root);
 const app=captureSitter(),kids=app.KIDS,emma={...app.SAVED[2],n:'Emma'},olivia={...app.SAVED[0],n:'Olivia'};
 const w={day:app.dayAt(2),from:1110,to:1320};
 const make=(width,html='')=>{
   let h=document.createElement('div');h.style.width=width+'px';h.innerHTML=html;root.append(h);return h
 };
 const builder=h=>({block(html){h.innerHTML=html;return h},scroll(){},me(){}});
 const tile=make(177,'<div class="ugrid ug-w">'+captureBook()+'</div>');
 const form=make(361),tmp=make(361);
 app.whenCard(builder(form),{preset:{w:'Fri',from:1080,to:1320}});
 const panel=form.querySelector('.card');
 app.kidsCard(builder(tmp),[kids[0]]);
 panel.append(tmp.querySelector('.pd-kids'));
 app.requestCard(builder(tmp),w,kids);
 const note=tmp.querySelector('[data-notes]'),fields=tmp.querySelector('.fields');
 fields.replaceChildren(note.closest('.field'));panel.append(fields);tmp.remove();
 note.placeholder='Bedtime, allergies…';note.rows=1;
 if(plan.chat)note.classList.add('full-note');
 else{note.style.minHeight='0';note.style.height='25px'}
 const sat=[...panel.querySelectorAll('.ua-day')].find(el=>el.textContent.includes('Sat'));
 const row=panel.querySelector('[data-start="1110"]'),child=panel.querySelectorAll('.pd-kid')[1];
 function rosterFor(names,shared){
   const h=make(320);
   app.whoCard(builder(h),names,{w,kids,line:s=>shared?'Shared by '+s.parent:'Saved by Dana',add:false});
   return h
 }
 const order=rosterFor([emma,olivia],false),shared=rosterFor(app.LEADS.slice(0,2),true);
 const locked=(width,body)=>make(width,'<div class="lock fam">'+body+'</div>');
 // Use the actual sitter confirmation card, with the demo date and time in place of an address.
 const push=plan.nativePush
   ? make(244,'<div class="lock fam push-lock sitter-push">'+SproutPush.card({
       title:olivia.n+' is booked',sub:w.day.long,body:app.tl(w.from)+' to '+app.tl(w.to)+'.'
     })+'</div>')
   : locked(258,SproutPush.card({title:'Olivia is confirmed',body:'Saturday, 6:30 PM to 10 PM.'}));
 if(plan.glass)push.classList.add('glass-push');
 if(plan.nativePush){
   const card=push.querySelector('.lnote.pn');
   push.firstChild.style.borderRadius=getComputedStyle(card).borderRadius
 }
 const activity=pay=>locked(315,app.laHtml({who:olivia,i:2,S:1110,E:pay?1350:1320,kids,amt:100},pay?1350:1248));
 const live=activity(false),paid=activity(true);
 const draft=make(350),thread=app.flowThread('Dana',{title:'Dana',direct:true,photo:'/assets/dana.webp'});
 const shadow=thread.message.getRootNode(),css=document.createElement('style');
 css.textContent=':host,main{position:relative!important;display:block!important;width:100%!important;min-height:0!important;height:auto!important;overflow:hidden!important;border-radius:20px}main>*:not(header):not(form){display:none!important}form,header{position:relative!important;inset:auto!important}*{animation:none!important;transition:none!important;caret-color:transparent}';
 if(plan.chat){
   // Preserve the prototype's real history slot between the header and composer.
   // This short illustrative exchange echoes the pickup question in Sprout UGC 1.
   draft.classList.add('history');
   css.textContent=css.textContent.replace(':not(form)',':not(form):not(#chat)');
   thread.add(app.classMessage({n:'Dana',photo:'/assets/dana.webp'},'Can you pick up the kids?'));
   thread.addReply('Yep, on my way.');
 }
 shadow.append(css);draft.append(shadow.host);thread.screen.remove();
 const answer=make(175,'<div class="jc-log"></div>');
 const reply=app.classMessage({n:'Me'},'',true);
 answer.classList.add('hook-answer');
 answer.firstChild.append(reply);reply.style.justifyContent='flex-start';
 const bubble=reply.querySelector('.jc-bubble');bubble.style.background=white;bubble.style.whiteSpace='nowrap';
 function chat(width,entries,free=false){
   if(plan.floating&&!free){
     // Same margins as Emma. Keep room for the longer outgoing messages.
     width-=39;
     free=true
   }
   const h=make(width,free?'<div class="jc-log"></div>':'<div class="card"><div class="jc-log"></div></div>');
   if(free)h.classList.add('open-chat');
   for(const [sender,text] of entries){
     const actor=sender===olivia.n?olivia:sender===emma.n?emma:{n:sender,photo:sender?'/assets/'+sender.toLowerCase()+'.webp':''};
     h.querySelector('.jc-log').append(app.classMessage(actor,text,!sender))
   }
   return h
 }
 const waiting=chat(plan.chat?182:225,[['','Free Saturday?'],['Emma','So sorry, can’t!'],['','Free Saturday?']],plan.chat);
 // Let Emma's response grow in the same bubble. Clip only the text, never the shadow.
 function emmaReply(reply,at){
   const dots=t<at;
   if(dots){
     if(!reply.children.length)reply.innerHTML='<span>•</span> <span>•</span> <span>•</span>';
     [...reply.children].forEach((el,j)=>el.style.transform='translateY('+(-2.5*pulse(at-.86+j*.09,at-.45+j*.09)-2.5*pulse(at-.41+j*.07,at-.14+j*.07))+'px)');
     reply.style.width=''
   }else{
     reply.textContent='So sorry, can’t!';
     reply.style.width='';reply.style.whiteSpace='nowrap';reply.style.overflow='hidden';
     const full=reply.offsetWidth;
     reply.style.width=lerp(49,full,land(at,at+.215))+'px'
   }
 }
 const yes=chat(231,[['','Free Saturday?'],['Olivia','Yes!']]);
 // Use the other parent's real class thread and run its private share flow locally.
 // Keep the header, post and action together. Omit unrelated messages and contact details.
 let room,picker,chip,choose,sendShare,emptyLabel,shareLabel;
 if(plan.classShare){
   app.standaloneClassChat(app.CLASS_PARENTS.maya[0]);
   const screen=document.querySelector('#phone>.jc-screen:last-of-type');
   const log=screen.querySelector('.jc-log'),host=log.parentElement,scope=host.shadowRoot;
   const layout=document.createElement('style');
   layout.textContent=css.textContent.replace(':not(form)','').replace('form,header','header,#chat');
   scope.append(layout);
   room=make(364);room.classList.add('history');room.append(host);screen.remove();
   const action=log.querySelector('.jc-action'),post=action.previousElementSibling;
   log.replaceChildren(post,action);
   post.querySelector('.jc-bubble').textContent='Hi everyone! We’re looking for a sitter for Saturday, 6:30–10 PM.';
   post.style.marginBottom='16px';
   chip=action.querySelector('button');
   chip.click();
   const sheet=document.querySelector('#overlays [data-mine]').closest('.bsheet');
   emptyLabel=sheet.querySelector('[data-go]').textContent;
   sheet.querySelector('[data-mine] [data-i="0"]').click();
   const focus=sheet.cloneNode(true);
   focus.classList.add('on');
   focus.style.cssText='position:relative;max-height:none;border-radius:20px';
   const body=focus.querySelector('.bbody'),mine=body.querySelector('[data-mine]');
   body.replaceChildren(body.querySelector('.bh'),mine);
   choose=mine.querySelector('[data-i="0"]');
   mine.querySelector('.sl').replaceChildren(choose.parentElement);
   choose.parentElement.replaceChildren(choose);
   const detail=choose.querySelector('small');
   detail.textContent=detail.textContent.split(' · ')[0];
   sendShare=focus.querySelector('[data-go]');
   shareLabel=sendShare.textContent;
   picker=make(320);picker.append(focus);
   // Complete the real local interaction while retaining the original button for frame seeks.
   const retained=chip.cloneNode(true);
   sheet.querySelector('[data-go]').click();
   await Promise.resolve();
   const confirmation=action.querySelector('.jc-shared');
   if(!confirmation?.textContent.includes(choose.querySelector('.sl-n').textContent))throw Error('Class sitter share failed');
   confirmation.replaceWith(retained);chip=retained;
   await Promise.all([...scope.querySelectorAll('header img')].map(im=>im.decode()));
 }
 const group=plan.classShare?null:chat(256,[['','Do you have a sitter you trust for Saturday night?'],['Priya','Try Taylor!'],['Aisha','Jordan is great.']]);
 const dana=chat(237,[['','Saturday. Dinner.'],['','Sitter’s handled.'],['Dana','Who is this??']]);
 const extend=chat(273,[['','Can you stay 30 more min?'],['Olivia','Yes, until 10:30!']]);
 await Promise.all([...root.querySelectorAll('img'),...shadow.querySelectorAll('header img,form img')].map(im=>im.decode()));
 const urls=new Set([...root.querySelectorAll('*')].flatMap(e=>Array.from(getComputedStyle(e).backgroundImage.matchAll(/url\("([^"]+)"\)/g),m=>m[1])));
 await Promise.all([...urls].map(async src=>{const im=new Image();im.src=src;await im.decode()}));
 await document.fonts.ready;
 const transcript=B.map((b,i)=>lines.filter(c=>c.b===i).flatMap(c=>c.text.split(' ')));
 // One line layout per spoken phrase. Reveal by phrase, accent by word, never reflow.
 function say(b,first,end,breakAt,y,F,shift=0,at=W(b,first)-.12){
   const cuts=[first,...breakAt,end];
   for(let j=0;j<cuts.length-1;j++){
     const k=cuts[j],text=transcript[b].slice(k,cuts[j+1]).join(' ');
     const start=at+j*.094,v=land(start,start+(plan.fullFocus?.435:.35));
     if(v<=0)continue;
     font(F,685);const f=Math.min(F,460*F/g.measureText(text).width);
     const cy=y+shift+j*F*1.02;
     crop(270,cy,530,F*1.27,0,()=>{
       const yy=cy+(1-v)*F*(plan.fullFocus?1.07:1.3);
       label(text,270,yy,f,685,j===cuts.length-2?green:ink,468);
       if(b===2&&first===5){
         font(f,685);let left=270-g.measureText(text).width/2;
         for(let index=k;index<cuts[j+1];index++){
           const word=transcript[b][index],span=g.measureText(word).width;
           const x=left+span/2;
           const a=W(b,index),next=W(b,index+1),z=ramp(a-.09,a+.05)*(1-ramp(next-.095,next+.03));
           if(z>0)fill(x,yy+f*.55,span*z,4,2,green);
           left+=g.measureText(word+' ').width
         }
       }
     })
   }
 }
 function place(h,y,width,dx=0){
   if(width<=0)return;
   h.style.visibility='visible';h.style.transform='translate('+(270+dx-width/2)+'px,'+y+'px) scale('+(width/h.offsetWidth)+')'
 }
 function tap(el,a){
   el.style.transform='scale('+(1-.07*pulse(a-.09,a+.13))+')'
 }
 function messages(h,start,steps,y,width,x=0){
   const open=land(start,start+.39);
   if(open<=0)return;
   const nodes=[...h.querySelectorAll('.jc-msg')];
   if(h.classList.contains('open-chat')&&plan.chat){
     nodes.forEach((node,i)=>{
       const u=land(steps[i]-.125,steps[i]+.2);
       node.style.transformOrigin=node.classList.contains('own')?'right bottom':'left bottom';
       node.style.opacity=ramp(steps[i]-.125,steps[i]+.01);
       node.style.transform='translateY('+(1-u)*17+'px) scale('+(.81+.19*u)+')'
     });
     const inset=h===extend?0:h===group?12:15;
     place(h,y+95*(1-open)+inset,408*(.89+.11*open),x);
     return
   }
   nodes.forEach((node,i)=>{
     const u=ramp(steps[i]-.18,steps[i]+.14);
     node.style.clipPath='inset(0 0 '+(100-100*u)+'% 0)';
     node.style.transform='translateY('+(1-u)*12+'px)'
   });
   const last=nodes.at(-1),content=h.firstChild;
  
   const bottom=last.offsetTop+last.offsetHeight;

   const extent=nodes.map(e=>h.offsetHeight-(bottom-e.offsetTop-e.offsetHeight));
   let height=extent[0];
   for(let i=1;i<nodes.length;i++)height+=(extent[i]-extent[i-1])*ramp(steps[i]-.24,steps[i]+.12);
   content.style.clipPath='inset(0 0 '+Math.max(0,h.offsetHeight-height)+'px 0 round '+getComputedStyle(content).borderRadius+')';
   place(h,y+95*(1-open),width*(.89+.11*open),x)
 }
 liveReply=({txt,words,three,five,fold,visible,complete,finish,origin,targetY})=>{
   if(!fold)return;
   const text=three||five?txt:complete>.02?txt:words[9];
   bubble.textContent=visible>.05?text:'•••';
   const z=(three?2.68:2.77)*fold,ww=answer.offsetWidth*z;
   if(plan.journey&&t>=S(1)-(plan.fullFocus?.28:.232)){openReply(targetY,origin,three?2.68:2.77);return}
   const y=targetY-52-(plan.journey?0:780*ramp(S(1)-.352,S(1)+.145));
   place(answer,y,ww,origin+ww/2-270);
   if(visible<=.05)bubble.style.letterSpacing='2px';else bubble.style.letterSpacing='';
   if(!three&&!five&&complete>0&&(!plan.floating||complete<1))bubble.style.clipPath='inset(0 '+(1-complete)*56+'% 0 0 round 13px)';
   else bubble.style.clipPath=''
 };
 function before(){
   const start=S(1),end=S(2),at=short?start:W(1,12)-.1;
   const travel=short?1:ramp(at-.34,at+.13);
   if(!short&&travel<1){
     const first=W(1,5),last=W(1,9),v=ramp(first-.48,first+.03),up=-850*travel;
     const intro=land(start-.14,start+.34);
     if(v<1){
       say(1,0,5,[2],206,61,up-796*v+536*(1-intro),start-.014);
       pic(2,270,521+470*(1-intro)-796*v+up,446,399,36,1.065-.065*ramp(start,start+1.44),.5,.05)
     }
     if(t>=first-.3){
       const arrive=640*(1-v);
       say(1,5,8,[],235,57,up+arrive,first-.24);
       say(1,8,9,[],297,55,up,W(1,8)-.21);
       say(1,9,12,[],359,54,up,last-.1);
       const reply=waiting.querySelectorAll('.jc-bubble')[1];
       if(plan.chat)emmaReply(reply,last-.21);
       else{
         reply.textContent=t<last-.21?'•••':'So sorry, can’t!';
         reply.style.letterSpacing=t<last-.21?'2px':''
       }
       messages(waiting,first-.31,[first-.25,first+.51,last+.12],arrive+320+58*ramp(first+.57,first+1.07)+43*ramp(last-.31,last+.06)+up,452)
     }
   }
   if(t<at-.35)return;
   const into=ramp(at-.25,at+.14),out=ramp(end-.36,end+.04);
   const shift=plan.chat?820*(1-into)-900*out-(short?0:64):712*(1-into)-720*out;
   if(!short){
     say(1,12,16,[],260,56,shift+97*(1-ramp(W(1,16)-.46,W(1,16)-.1)),at-.05);
     say(1,16,20,[18],325,56,shift,W(1,16)-.18)
   }
   const text='hey who’s our sitter again';
   const typed=.46*ramp(at+.023,at+.217)+.54*ramp(at+.226,at+.527);
   thread.message.value=text.slice(0,Math.ceil(text.length*typed*(1-ramp(end-.712,end-.494))));
   thread.message.dispatchEvent(new Event('input'));
   const draftY=short&&plan.chat?446-draft.offsetHeight*243/draft.offsetWidth:short?352:464;
   place(draft,draftY+shift,486)
 }
 function book(){
   const a=S(2),date=W(2,5),time=W(2,6),both=W(2,7),noteAt=W(2,8),done=W(2,11);
   const open=land(a-.23,a+.34),advance=ramp(date-.51,date-.045),exit=ramp(S(3)-.215,S(3)+.22);
   if(advance<1&&!plan.journey){
     say(2,0,5,[3],207,69,540*(1-open)-624*advance,a-.092);
     place(tile,389+474*(1-open)-799*advance,345*(1-.07*pulse(date-.68,date-.37)))
   }
   if(t<date-.45)return;
   const up=plan.journey?0:590*(1-advance)-922*exit;
   const finish=ramp(done-.285,done-.06);
   if(!plan.focusPilot){
   if(finish<1){
     say(2,5,8,[],129,53,up-186*finish,date-.32);
     say(2,8,11,[],184,50,up-186*finish,noteAt-.29)
   }
   if(plan.journey)cutType(270-539*pan(S(3)-.16,18),230,1,()=>say(2,11,12,[],158,67,0,done-.188));
   else say(2,11,12,[],158,67,up,done-.188);
   }
   const day=t>=date-.025?'Sat':'Fri';
   const active=day==='Sat'?sat:[...panel.querySelectorAll('.ua-day')].find(e=>e.textContent.includes('Fri'));
   if(!active.classList.contains('on'))active.click();
   const chip=t>=time?row:panel.querySelector('[data-start="1080"]');
   if(!chip.classList.contains('sel'))chip.click();
   let until=panel.querySelector('[data-end="1320"]');
   if(!until.classList.contains('sel'))until.click();
   if(child.classList.contains('on')!==(t>=both))child.click();
   for(const el of [row,until]){
     const strip=el.parentElement;
     strip.scrollLeft=el.offsetLeft-strip.offsetLeft-(strip.clientWidth-el.offsetWidth)*.5-(el===row?53:25)*(1-ramp(date-.02,time+.12))
   }
   tap(sat,date);tap(row,time);tap(child,both);
   const content='Bedtime at 8';note.value=content.slice(0,Math.ceil(content.length*ramp(noteAt-.11,done-.38)));
   if(plan.chat&&note.scrollHeight>note.clientHeight)throw Error('Sitter note overflows its field');
   const width=Math.min(488,524*361/form.offsetHeight);
   if(plan.focusPilot)return;
   if(plan.journey)showForm(width);else place(form,232+up,width)
 }
 function outreach(){
   const a=S(3),busy=W(3,8),next=W(3,13),yesAt=W(3,17),send=W(3,1)+.175;
   const start=ramp(a-.17,a+.24),out=ramp(S(4)-.18,S(4)+.24);
   const entry=plan.journey?543*(1-pan(a-.16,18)):0;
   const pull=plan.journey?pan(S(4)-(short?.363:.14),16):0;
   const up=plan.journey?0:764*(1-start)-847*out,focus=ramp(send+.04,send+.49);
   const move=ramp(W(3,6)-.24,W(3,6)+.08),switcher=ramp(W(3,9)-.29,W(3,9)+.08);
   const settle=111*focus*(1-ramp(next-.77,next-.16));
   const lift=up-112*focus+settle;
   if(move<1)layer(entry,0,1,0,()=>say(3,0,6,[3],236,60,lift-252*move,a-.14));
   if(move>0&&switcher<1)say(3,6,9,[],182,60,up+settle-310*switcher,W(3,6)-.21);
   if(switcher>0&&pull<1)cutType(270,230,1-pull,()=>{
     say(3,9,14,[],145,53,up+settle,W(3,9)-.19);
     say(3,14,18,[],207,49,up,W(3,14)-.15)
   });
   const btn=order.querySelector('.btn'),head=order.querySelector('.ctop');
   for(const el of [head,btn]){
     el.style.display='';el.style.maxHeight='';el.style.overflow='hidden';
     const h=el.offsetHeight;el.style.maxHeight=h*(1-focus)+'px';if(focus>=1)el.style.display='none'
   }
   tap(btn,send);
   const [r1,r2]=order.querySelectorAll('.sl-row'),ok=t>=yesAt-.36;
   const status=(r,label,sitter)=>r.querySelector('small').textContent=label+' · $'+sitter.rate+'/hr';
   status(r1,t<send?'Saved by Dana':t<busy-.14?'Texting…':'Can’t make it',emma);
   status(r2,t<next-.3?'Saved by Dana':ok?'Confirmed':'Texting…',olivia);
   r1.style.opacity=1-.46*ramp(busy-.12,busy+.17);
   r2.querySelector('.ck').innerHTML=ok?'<i class="ph-bold ph-check"></i>':'2';
   r2.style.transform='scale('+(1+.04*pulse(next-.49,next+.05)+.04*pulse(yesAt-.38,yesAt+.05))+')';
   place(order,365+lift,466+17*focus,entry);
   messages(yes,next-.39,[next-.23,yesAt-.44],513+up,448);
   if(pull>0){
     if(pull<1)zoomNode(order,270,412,1-pull);else order.style.visibility='hidden';
     releaseReply(pull);
     if(!short&&t>S(4)+.083)zoomNode(yes,270,475,1-pan(S(4)+.083,8));
   }
 }
 function referralsLive(){
   const a=S(4),post=W(4,3),reply=W(4,9),text=W(4,12);
   const arrived=ramp(a-.05,a+.28),show=ramp(post-.29,post+.18),swap=ramp(text-.44,text+.085),exit=ramp(S(5)-.25,S(5)+.16);
   const y=579*(1-arrived)-815*exit;
   if(show<1)say(4,0,3,[2],362,82,y-662*show,a-.012);
   if(show>0&&swap<1){
     say(4,3,9,[6],137,54,y+121*(1-ramp(post+.41,post+1.02))-866*swap,post-.22);
     say(4,9,11,[],248,48,y-866*swap,W(4,9)-.33);
     messages(group,post-.22,[post-.1,reply-.625,reply-.026],270+121*(1-ramp(post+.41,post+1.02))+42*ramp(reply-.7,reply-.26)-866*swap+y,470)
   }
   if(swap>0){
     say(4,11,17,[14],239,59,y+749*(1-swap),text-.36);
     place(shared,374+749*(1-swap)+y,479);
     const sent=ramp(text+.32,text+.57);
     tap(shared.querySelector('.btn'),text+.32);
     const headRow=shared.querySelector('.sl-row');
     headRow.querySelector('small').textContent=(sent>.25?'Texting…':'Shared by Priya')+' · $'+app.LEADS[0].rate+'/hr';
     headRow.style.transform='scale('+(1+.033*pulse(text+.32,text+.77))+')'
   }
 }
 function confirmedLive(){
   const a=S(5),b=S(6),send=a+1.07,reply=b-1.197;
   const u=land(a-.125,a+.36),shift=ramp(send-.28,send+.22),out=ramp(b-.21,b+.19);
   const y=566*(1-u)-842*out;
   say(5,0,2,[],328,61,y-176*shift,a-.088);
   say(5,2,4,[],214,57,y,W(5,2)-.245);
   place(push,411+y-126*shift,490-18*shift);
   messages(dana,send-.078,[send,send+.303,reply],441+y,453)
 }
 function dinnerLive(){
   const a=S(6),b=S(7),text=short?a+.87:W(6,8),pay=W(6,short?7:15);
   const inY=665*(1-ramp(a-.16,a+.29)),leaving=ramp(b-.34,b+.05);
   const rise=inY-912*leaving;
   const action=ramp(text-.4,text+.03),finish=ramp(pay-.27,pay+.145);
   if(action<1){
     say(6,0,2,[],short?248:190,65,rise-352*action+(short?0:116)*(1-ramp(a+.66,a+1.02)),a-.11);
     if(!short)say(6,2,8,[5],254,56,rise-352*action,W(6,2)-.19)
   }
   if(action>0&&finish<1){
     if(short)say(6,2,6,[],150,55,rise-250*finish,a+.85);
     else{
       say(6,8,10,[],112,53,rise-260*finish,text-.254);
       say(6,10,14,[],167,52,rise-260*finish,W(6,10)-.26)
     }
   }
   if(finish>0){
     say(6,short?6:14,short?12:21,short?[8]:[16,19],short?217:162,54,rise-127*(1-finish),pay-.147)
   }
   const y=(short?351:377)+rise-(short?144:160)*action+(short?144:160)*finish;
   const h=t<pay-.065?live:paid;
   place(h,y,478+9*pulse(a+.66,text-.25));
   tap(live.querySelector('[data-sms]'),text-.1);tap(paid.querySelector('[data-pay]'),pay+.18);
   if(action>0&&finish<1)messages(extend,text-.088,[text-.01,pay-(short?.91:1.0)],515+rise+510*finish,475);
   if(leaving>0)pic(3,270,430+552*(1-leaving),486,500,36,1.021,.5,.52)
 }
 window.paintLive=i=>{
   t=i/60;g.setTransform(scale,0,0,scale,0,0);g.fillStyle=sage;g.fillRect(0,0,540,960);
   for(const h of root.children)h.style.visibility='hidden';
   if(plan.fullFocus){focusFilm();return}
   if(plan.focusPilot){focusPilot();return}
   if(plan.journey){journey();return}
   if(t<S(1)+.146)conversation();
   if(t>=S(1)-.145&&t<S(2)+.04)before();
   if(t>=S(2)-.23&&t<S(3)+.22)book();
   if(t>=S(3)-.17&&t<S(4)+.24)outreach();
   if(!short&&t>=S(4)-.05&&t<S(5)+.16)referralsLive();
   if(t>=S(5)-.125&&t<S(6)+.19)confirmedLive();
   if(t>=S(6)-.16&&t<S(7)+.05)dinnerLive();
   if(t>=S(7))brand()
 };
 // Approved motion storyboard. All lengths use the original 60 fps voice clock.
 // Animate the live component itself and use a reveal when its contents change.
 const journeySteps=(v,start,frames)=>v(start,start+frames/60);
 const pan=(a,f)=>journeySteps(ramp,a,f);
 const rest=(a,f)=>journeySteps(land,a,f);
 const centerNode=(el,cx,cy,w)=>{
   if(w>0)place(el,cy-el.offsetHeight*w/el.offsetWidth/2,w,cx-270)
 };
 function zoomNode(el,x,y,k){
   if(k<=.002){el.style.visibility='hidden';return}
   const w=el.offsetWidth,k0=el.getBoundingClientRect().width/scale/w;
   const bounds=el.getBoundingClientRect();
   place(el,lerp(y,bounds.top/scale,k),k*k0*w,lerp(x,(bounds.left+bounds.width/2)/scale,k)-270)
 }
 function cutType(x,y,k,draw){
   if(k>0)layer(x,y,k,0,()=>{g.translate(-270,-230);draw()})
 }
 function cropNode(el,top,right,bottom,left,r=20){
   el.style.clipPath='inset('+[top,right,bottom,left].map(v=>Math.max(0,v)+'%').join(' ')+' round '+r+'px)'
 }
 function hideText(h,u){
   const nodes=h.querySelectorAll('.jc-msg');
   nodes.forEach((el,i)=>{
     const amt=smooth(clamp(u*1.32-.16*(nodes.length-i-1)));
     el.style.transformOrigin=el.classList.contains('own')?'right center':'left center';
     el.style.transform='scale('+(1-.99*amt)+')';
     el.style.opacity=1-amt
   })
 }
 // 01. Match the last bubble of every hook to the photo or the unsent draft.
 function openReply(targetY,origin,factor){
   const a=S(1),v=plan.fullFocus?pan(a-.28,29):pan(a-.232,20),remove=plan.fullFocus?pan(a-.28,9):pan(a-.232,5);
   const bw=bubble.offsetWidth*factor,bh=bubble.offsetHeight*factor;
   const cw=lerp(bw,short?486:446,v),h=lerp(bh,short?91:399,v);
   const x=lerp(origin+bw/2,270,v),y=lerp(targetY-52+bh/2,short?492:521,v);
   const r=lerp(36,short?21:36,v);
   if(!short){
     const reveal=plan.fullFocus?pan(a-.205,22):pan(a-.15,14);
     crop(x,y,cw,h,r,()=>{
       g.fillStyle=white;g.fillRect(0,0,540,960);
       if(reveal>0){
         // The photo stays undistorted inside an expanding, face-centered crop.
         const anchor=y+(1-v)*(plan.fullFocus?15:80);
         crop(x,y,cw*reveal,h,r,()=>pic(2,x,anchor,446,399,36,1.065,.5,.05))
       }
     })
   }else if(t<a-.083){
     if(plan.fullFocus&&t>=a-.18){
       // Match the reply directly into the cropped composer before revealing chat history.
       const emerge=pan(a-.18,6);
       const half=draft.offsetHeight*243/draft.offsetWidth;
       aperture(draft,lerp(x,270,emerge),lerp(y,492,emerge),lerp(cw,486,emerge),
         lerp(bh,half*.52,emerge),486/350,175,draft.offsetHeight*.87,24)
     }else fill(x,y,cw,h,r,white)
   }
   if(remove<1){
     place(answer,y-bh/2,answer.offsetWidth*factor,x-bw/2+answer.offsetWidth*factor/2-270);
     answer.style.opacity=1-remove
   }
 }
 function dateNight(){
   const a=S(1),planAt=S(2),at=short?a:W(1,12)-.102;
   const reverse=short?1:plan.fullFocus?pan(at-.263,31):pan(at-.19,18);
   if(!short&&reverse<1){
     const first=W(1,5),last=W(1,9),travel=plan.fullFocus?pan(first-.424,32):pan(first-.29,18);
     if(travel<1){
       layer(-535*travel,0,1,0,()=>say(1,0,5,[2],206,61,0,a-.015));
       if(t>=a+(plan.fullFocus?-.28+29/60:-.232+20/60))pic(2,270-535*travel,521-30*travel,446,399,36,1.065-(plan.fullFocus?.028:.065)*ramp(a+.204,a+1.44),.5,.05)
     }
     if(t>=first-(plan.fullFocus?.424:.29)){
       const x=536*(1-travel)+568*reverse;
       layer(x,0,1,0,()=>{
         say(1,5,8,[],235,57,0,first-.29);
         say(1,8,9,[],297,55,0,W(1,8)-.21);
         say(1,9,12,[],359,54,0,last-.1)
       });
       emmaReply(waiting.querySelectorAll('.jc-bubble')[1],last-.21);
       messages(waiting,first-.46,[first-.34,first+.51,last+.12],
         plan.fullFocus?407:320+58*ramp(first+.57,first+1.07)+43*ramp(last-.31,last+.06),452,x);
       if(reverse>0){
         const rows=waiting.querySelectorAll('.jc-msg');
         for(let i=0;i<2;i++)rows[i].style.transform='scale('+(1-reverse*.66)+')'
       }
     }
   }
   if(t<(short?a-.083:at-(plan.fullFocus?.263:.19)))return;
   const shrink=plan.fullFocus?0:pan(planAt-.245,10),squeeze=1-.825*shrink;
   if(shrink>=1)return;
   const text='hey who’s our sitter again';
   const typed=.46*ramp(at+.023,at+.217)+.54*ramp(at+.226,at+.527);
   thread.message.value=text.slice(0,Math.ceil(text.length*typed*(1-ramp(planAt-.712,planAt-.494))));
   thread.message.dispatchEvent(new Event('input'));
   if(short){
     const unfold=plan.fullFocus?pan(a-.076,25):pan(a-.076,16);
     cropNode(draft,74*(1-unfold),0,0,0,17);
     const half=draft.offsetHeight*243/draft.offsetWidth;
     centerNode(draft,270,lerp(lerp(492-half+46,446,unfold),483,shrink),486*squeeze)
   }else{
     const dx=-557*(1-reverse);
     cutType(270+dx,230+168*shrink,1-shrink,()=>{
       say(1,12,16,[],196,56,97*(1-ramp(W(1,16)-.46,W(1,16)-.1)),at-.08);
       say(1,16,20,[18],261,56,0,W(1,16)-.18)
     });
     centerNode(draft,270+dx,lerp(400+draft.offsetHeight*243/draft.offsetWidth,483,shrink),486*squeeze)
   }
 }
 // 04–06. Close the unsent thought. Grow the booking form out of its tile.
 function bookingMove(){
   const a=S(2),date=W(2,5),enter=rest(a-.245+10/60,12);
   const reveal=pan(date-.45,22);
   if(t>=a-.245+10/60&&reveal<1){
     const ty=lerp(483,389+tile.offsetHeight*345/354,enter);
     const z=(.24+.76*enter)*(1-.065*pulse(date-.626,date-.392));
     cutType(270,230-38*reveal,1-pan(date-.45,10),()=>say(2,0,5,[3],207,69,0,a-.092));
     if(reveal===0)centerNode(tile,270,ty,345*z);
     else{
       const width=Math.min(488,524*361/form.offsetHeight),ht=form.offsetHeight*width/361;
       const w=lerp(345*z,width,reveal),h=lerp(tile.offsetHeight*345*z/177,ht,reveal);
       const y=lerp(ty,232+ht/2,reveal);
       fill(270,y,w,h,lerp(37,25,reveal),white);
       if(reveal<.42)centerNode(tile,270,ty,345*z*(1-reveal/.42))
     }
   }
   if(t>=date-.45)book()
 }
 function showForm(width){
   const date=W(2,5),v=pan(date-.45,22),exit=pan(S(3)-.16,18);
   if(v<=.12||exit>=1)return;
   const ht=form.offsetHeight*width/361,visible=pan(date-.45+.085,16);
   const w=lerp(345,width,v);
   const y=lerp(389,232,v);
   place(form,y,width,-539*exit);
   cropNode(form,0,50*(1-w/width),100*(1-visible),50*(1-w/width),20)
 }
 // 07–10. Keep the two names steady for the rejection. Hold the same Yes
 // through the pullback and recall that reply after the optional class example.
 function releaseReply(u){
   const msg=yes.querySelectorAll('.jc-msg');
   msg[0].style.opacity=1-u;
   msg[0].style.transform='scale('+(1-.96*u)+')';
   const r=msg[1].getBoundingClientRect(),h=yes.getBoundingClientRect();
   const x=(h.left+h.width*.5)/scale,y=h.top/scale;
   const rect=msg[1].querySelector('.jc-bubble').getBoundingClientRect();
   const cx=(rect.left+rect.width/2)/scale,cy=(r.top+r.height/2)/scale;
   place(yes,lerp(y,475-(cy-y)*.88,u),408*(1-.12*u),lerp(x,270-(cx-x)*.88,u)-270)
 }
 function recall(z,dx=0){
   const msg=yes.querySelectorAll('.jc-msg');
   msg[0].style.opacity=0;msg[1].style.opacity=1;msg[1].style.transform='none';
   place(yes,0,408);
   const b=msg[1].querySelector('.jc-bubble').getBoundingClientRect(),r=msg[1].getBoundingClientRect();
   const cx=(b.left+b.width*.5)/scale,cy=(r.top+r.height/2)/scale;
   const k=.88*z;
   if(k>0)place(yes,475-cy*k,408*k,dx+(270-cx)*k);
   else yes.style.visibility='hidden'
 }
 function recommendationsMove(){
   const a=S(4),post=W(4,3),reply=W(4,9),text=W(4,12),back=S(5);
   const questionIn=rest(a+.132,14),ask=pan(post-.24,18);
   if(ask<1){
     const q=questionIn*(1-pan(post-.24,11));
     cutType(270,lerp(230,266,ask),q,()=>say(4,0,3,[2],362,82,0,a-.22))
   }
   if(t<post-.24)return;
   const regroup=pan(text-.34,20),leave=pan(back-.62,16);
   if(regroup<1){
     const y=121*(1-ramp(post+.41,post+1.02));
     cutType(270,230-67*regroup,1-regroup,()=>{
       say(4,3,9,[6],137,54,y,post-.113);
       say(4,9,11,[],248,48,0,W(4,9)-.33)
     });
     messages(group,post-.247,[post-.12,reply-.625,reply-.026],270+y+42*ramp(reply-.7,reply-.26),470);
     if(ask<1)zoomNode(group,270,434,ask)
   }
   if(regroup>0&&leave<1){
     const dx=552*leave;
     const sent=ramp(text+.32,text+.57);
     cutType(270+dx,230,rest(text-.245,18),()=>say(4,11,17,[14],239,59,0,text-.31));
     place(shared,374,479,dx);
     tap(shared.querySelector('.btn'),text+.32);
     const rows=shared.querySelectorAll('.sl-row');
     rows[0].querySelector('small').textContent=(sent>.25?'Texting…':'Shared by Priya')+' · $'+app.LEADS[0].rate+'/hr';
     rows[0].style.transform='scale('+(1+.033*pulse(text+.32,text+.77))+')';
     if(regroup<1){
       const old=group.querySelectorAll('.jc-msg');
       const u=pan(text-.34,13),cover=pan(text-.215,12);
       old[0].style.transform='scale('+(1-u)+')';
       // Match each spoken recommendation to its name in the real ordered list.
       for(let i=0;i<2;i++){
         const node=old[i+1],bubble=node.querySelector('.jc-bubble');
         const range=document.createRange(),name=app.LEADS[i].n,idx=bubble.textContent.indexOf(name);
         range.setStart(bubble.firstChild,idx);range.setEnd(bubble.firstChild,idx+name.length);
         const src=range.getBoundingClientRect(),dest=rows[i].querySelector('.sl-n').getBoundingClientRect();
         const x=(dest.left-src.left)/group.getBoundingClientRect().width*group.offsetWidth;
         const y=(dest.top-src.top)/group.getBoundingClientRect().width*group.offsetWidth;
         node.style.transform='translate('+x*u+'px,'+y*u+'px)';
         node.style.opacity=1-pan(text-.215,5)
       }
       cropNode(shared,54*(1-cover),42*(1-cover),46*(1-cover),58*(1-cover),19)
     }else shared.style.clipPath=''
   }
   if(leave>0)recall(1,-490*(1-leave))
 }
 // 10–11. The notification pin stays in sight while the clock unfolds.
 const appIcon=push.querySelector('.pn-av'),liveIcon=live.querySelector('.la-top img');
 function receiptMove(){
   const a=S(5),b=S(6),send=a+1.07,reply=b-1.197;
   const expand=pan(a-.096,16),shift=ramp(send-.28,send+.22);
   const collapse=pan(b-.292,11),clock=pan(b-.111,20);
   if(expand<1){
     if(short)recall(1-expand*.91);
     else if(expand>0)zoomNode(yes,270,475,1-.91*expand)
   }
   if(expand<=0)return;
   if(clock<1){
     cutType(270,230,1-clock,()=>{
       say(5,0,2,[],328,61,-176*shift,a-.088);
       say(5,2,4,[],214,57,0,W(5,2)-.245)
     });
     if(collapse<1){
       messages(dana,send-.078,[send,send+.303,reply],441,453);
       if(collapse>0)zoomNode(dana,270,367,1-collapse)
     }
     const w=490-18*shift,y=411-126*shift;
     appIcon.style.transform='';
     push.style.zIndex='';
     push.querySelector('.pn-tx').style.clipPath='';
     push.querySelector('.lnote.pn').style.cssText='';
     place(push,y,w);
     if(expand<1){
       const start=pan(a-.071,14);
       if(start>0)zoomNode(push,270,475,start);
       else push.style.visibility='hidden'
     }
     if(clock>0){
       const h=push.offsetHeight*w/push.offsetWidth;
       place(live,short?351:377,478);
       const dest=liveIcon.getBoundingClientRect(),rect=appIcon.getBoundingClientRect();
       const tx=(dest.left+dest.width/2-rect.left-rect.width/2)/scale;
       const ty=(dest.top+dest.height/2-rect.top-rect.height/2)/scale;
       const ratio=lerp(1,dest.width/rect.width,clock);
       appIcon.style.transform='scale('+ratio+')';
       push.querySelector('.pn-tx').style.clipPath='inset(0 '+100*clamp(clock*2)+'% 0 0)';
       place(push,y+ty*clock,w,tx*clock);
       liveIcon.style.visibility='hidden';
       // Only the original push icon is visible as the activity takes its place.
       if(clock>.45){
         push.style.zIndex=3;
         const note=push.querySelector('.lnote.pn');
         note.style.cssText='background:none!important;border-color:transparent!important;box-shadow:none!important';
         cropNode(live,0,0,100*(1-clamp((clock-.32)/.68)),0,22)
       }else live.style.visibility='hidden'
     }
   }
 }
 function activityMove(){
   const a=S(6),b=S(7),text=short?a+.87:W(6,8),pay=W(6,short?7:15);
   const clock=pan(a-.111,20),action=pan(text-.36,21),end=pan(pay-.253,14),toast=pan(b-.285,20);
   if(clock>=1){
     live.style.clipPath='';liveIcon.style.visibility='';
     if(toast===0&&action<1){
       cutType(270,230-110*action,1-action,()=>{
         say(6,0,2,[],short?248:190,65,(short?0:116)*(1-ramp(a+.66,a+1.02)),a-.065);
         if(!short)say(6,2,8,[5],254,56,0,W(6,2)-.19)
       })
     }
     if(action>0&&end<1){
       cutType(270,230,1-end,()=>{
         if(short)say(6,2,6,[],150,55,0,a+.85);
         else{
           say(6,8,10,[],112,53,0,text-.254);
           say(6,10,14,[],167,52,0,W(6,10)-.26)
         }
       })
     }
     if(end>0&&toast<1)cutType(270,230-75*toast,1-toast,()=>{
       say(6,short?6:14,short?12:21,short?[8]:[16,19],short?217:162,54,-95*(1-end),pay-.147)
     });
     const y=(short?351:377)-(short?144:160)*action+(short?144:160)*end;
     const h=end<.75?live:paid;
     paid.style.clipPath='';
     place(h,y,478+9*pulse(a+.66,text-.25));
     tap(live.querySelector('[data-sms]'),text-.1);tap(paid.querySelector('[data-pay]'),pay+.18);
     if(action>0&&end<1){
       messages(extend,text-.088,[text-.01,pay-(short?.91:1.0)],515,475);
       if(t>=text-.088){
         const k=rest(text-.088,11)*(1-end);
         zoomNode(extend,270,y+live.offsetHeight*478/live.offsetWidth-49,k)
       }
     }
     if(toast>0){
       const height=paid.offsetHeight*478/paid.offsetWidth;
       const w=lerp(478,486,toast),ht=lerp(height,500,toast),cy=lerp(y+height/2,430,toast);
       const reveal=pan(b-.285,13);
       // Keep the same rounded outline and uncover the toast from its center.
       const radius=lerp(33,36,toast);
       crop(270,cy,w,ht,radius,()=>pic(3,270,cy,w,ht,radius,1.021,.51,lerp(.245,.5,toast)));
       if(reveal>=1)paid.style.visibility='hidden';
       else paid.style.clipPath='inset(0 '+reveal*100+'% 0 0 round 22px)'
     }
   }
 }
 // 45s Assist, review window 12:00 to 24:00. All poses use the master word clock.
 // A single moving aperture keeps the prototype controls at their native proportions.
 function aperture(node,x,y,w,h,z,cx,cy,r){
   const k=100/node.offsetWidth,j=100/node.offsetHeight;
   const left=cx-w/(2*z),top=cy-h/(2*z);
   place(node,y-cy*z,node.offsetWidth*z,x-270+(node.offsetWidth/2-cx)*z);
   cropNode(node,top*j,100-(left+w/z)*k,100-(top+h/z)*j,left*k,r/z);
 }
 function frameSurface(x,y,w,h,r){
   rect(x,y,w,h,r);sheet(white,.62)
 }
 function focusIntro(){
   const a=S(2),date=W(2,5);
   const close=plan.fullFocus?pan(a-.36,30):pan(a-.33,23),turn=plan.fullFocus?pan(a-.21,24):pan(a-.17,16),lift=rest(a-.16,28);
   const tapIn=pulse(date-.72,date-.42),expand=plan.fullFocus?pan(date-.573,32):pan(date-.51,23);
   const size=lerp(486,342,close)+29*lift-13*tapIn;
   const w=lerp(size,488,expand),h=lerp(lerp(486*draft.offsetHeight/350,size*tile.offsetHeight/177,close),plan.fullFocus?366:275,expand);
   const y=lerp(lerp(short?446:400+draft.offsetHeight*243/350,536,close)-12*lift+6*tapIn,505,expand);
   const r=lerp(28,37,close)-8*expand;
   if(!short&&t<a+.11){
     const v=pan(a-.31,16);
     if(v<1)cutType(270,230-(plan.fullFocus?55:148)*v,1-(plan.fullFocus?.08:.24)*v,()=>{
       g.globalAlpha=1-v;
       say(1,12,16,[],196,56,0,a-2);say(1,16,20,[18],261,56,0,a-2)
     })
   }
   if(t>=a-.095&&expand<1){
     cutType(270,230-96*expand,1-.12*expand,()=>{
       g.globalAlpha=1-clamp(expand*1.5);
       say(2,0,5,[3],209,64,0,a-.095)
     })
   }
   if(close>0||expand>0)frameSurface(270,y,w,h,r);
   if(turn<1){
     const value='hey who’s our sitter again';
     thread.message.value=value.slice(0,Math.ceil(value.length*(1-ramp(a-.712,a-.494))));
     thread.message.dispatchEvent(new Event('input'));
     const z=lerp(486/350,1.095,close);
     aperture(draft,270,y,w,h,z,175,draft.offsetHeight/2,r);
     // Reveal the sitter tile inside the same outline while the unsent thread closes.
     draft.style.zIndex='2';
     const inset=100*(1-w/(350*z))/2,vertical=100*(1-h/(draft.offsetHeight*z))/2;
     cropNode(draft,vertical,inset+turn*(100-2*inset),vertical,inset,r/z)
   }
   if(turn>0&&expand<1){
     const art=tile.querySelector('.ut img'),title=tile.querySelector('.utx');
     const enter=rest(a-.115,24);
     const scaleTile=(size/177)*(1-.08*expand);
     centerNode(tile,270,y,177*scaleTile);
     if(art){
       art.style.transformOrigin='62% 80%';
       art.style.transform='translateY('+(22*(1-enter)-12*expand)+'px) rotate('+(-9*(1-enter))+'deg) scale('+(.76+.24*enter+.055*pulse(a+.01,a+.42))+')'
     }
     title.style.transform='translateY('+14*(1-rest(a-.044,19))+'px)';
     title.style.opacity=pan(a-.038,10);
     cropNode(tile,100*(plan.fullFocus?pan(date-.55,27):pan(date-.5,17)),0,0,0,17)
   }
 }
 function focusBooking(){
   const date=W(2,5),time=W(2,6),kidsAt=W(2,7),noteAt=W(2,8),done=W(2,11);
   const reveal=pan(date-.51,23),swap=pan(S(3)-.198,22);
   if(reveal<=0||swap===1)return;
   book(); // Select the real date, time, kids and note, with the v3 click timing.
   const action=pan(date-.28,14),toTime=pan(time-.253,17),toKids=pan(kidsAt-.312,20);
   const toNote=pan(noteAt-.28,22),back=pan(done-.255,23);
   const path=(a,b,c,d,e)=>a+(b-a)*toTime+(c-b)*toKids+(d-c)*toNote+(e-d)*back;
   const z=path(488/361,1.72,1.39,2.16,1.24);
   const cx=path(180.5,143,180.5,117,180.5);
   const cy=path(101.5,203,317,369,206.5);
   const h=path(275,229,255,190,413*1.24);
   const y=path(505,482,508,473,508);
   const close=pan(S(3)-.198,10),unfold=pan(S(3)-.198+10/60,12);
   const w=488-122*close+102*unfold;
   const height=lerp(h,112,close)+(249*468/320-112)*unfold;
   const center=lerp(y,565,close)-33*unfold;
   if(reveal>=1)frameSurface(270,center,w,height,29);
   const expose=pan(date-.47,20);
   const fz=z*(1+.055*(1-expose));
   if(expose>0&&close<1){
     // Keep the time rails anchored at their labels. Let chips move within the rails.
     for(const strip of [row.parentElement,panel.querySelector('[data-end="1320"]').parentElement]){
       strip.style.width=(331-79*toTime*(1-toKids))+'px'
     }
     const field=panel.querySelector('.fields');
     field.style.width=(331-127*toNote*(1-back))+'px';
     const prior=panel.querySelector('.ua-days');
     const untilLabel=panel.querySelector('[data-end="1320"]').parentElement.previousElementSibling;
     untilLabel.style.opacity=pan(time-.214,9)-pan(kidsAt-.254,11)+back;
     prior.style.opacity=1-pan(time-.207,9)+back;
     panel.querySelector('.ctop').style.opacity=1-pan(time-.235,8)+back;
     panel.querySelector('.pd-kids').style.opacity=1-pan(noteAt-.254,11)+back;
     const focusY=lerp(cy,299,close);
     const openingWidth=lerp(358,w,pan(date-.51,23));
     place(form,center-focusY*fz,361*fz,(180.5-cx)*fz);
     const top=(focusY-height/(2*fz))/form.offsetHeight;
     const left=(cx-openingWidth/(2*fz))/361,right=1-(cx+openingWidth/(2*fz))/361;
     cropNode(form,100*top,100*right,100*(1-top-height/(fz*form.offsetHeight)*expose),100*left,29/fz);
     form.style.opacity=1-pan(S(3)-.10,4)
   }
   // Only the active phrase and field move. The camera stops for the completed form.
   if(action>0&&back<1){
     cutType(270,230-62*back,1-.15*back,()=>{
       g.globalAlpha=1-pan(done-.258,10);
       say(2,5,8,[],213,59,-54*toNote,date-.28);
       say(2,8,11,[],222,54,0,noteAt-.17)
     })
   }
   if(back>0&&swap<1)cutType(270,230-75*swap,1-.15*swap,()=>{
     g.globalAlpha=1-pan(S(3)-.198,10);say(2,11,12,[],157,77,0,done-.119)
   });
   // The existing green gesture follows the value being set, in app coordinates.
   for(const [el,beat] of [[sat,date],[row,time],[child,kidsAt]]){
     if(t>beat-.09&&t<beat+.23){
       el.style.transform='scale('+(1-.07*pulse(beat-.09,beat+.095)+.046*pulse(beat+.095,beat+.23))+')';
       el.style.transformOrigin='center'
     }else el.style.transform=''
   }
 }
 function focusRoster(){
   const a=S(3),busy=W(3,8),next=W(3,13),yesAt=W(3,17);
   const send=W(3,1)+.13,sw=pan(a-.198,22),open=pan(a-.198+10/60,12);
   const compact=pan(send+.154,plan.fullFocus?34:23),question=pan(W(3,6)-(plan.fullFocus?.325:.232),plan.fullFocus?20:16);
   const move=pan(W(3,9)-.129,25),track=pan(W(3,10)-.023,27);
   const ask=plan.fullFocus?pan(next-.618,36):pan(next-.334,23),anticipate=plan.fullFocus?0:pan(yesAt-.456,24);
   const show=rest(yesAt-.071,14),check=pan(yesAt+.167,10);
   const [first,second]=order.querySelectorAll('.sl-row');
   const button=order.querySelector('.btn'),head=order.querySelector('.ctop');
   for(const el of [head,button]){
     el.style.display='';el.style.maxHeight='';el.style.overflow='hidden';
     const height=el.offsetHeight;
     el.style.maxHeight=height*(1-compact)+'px';el.style.opacity=1-clamp(2*compact);
     if(compact>=1)el.style.display='none'
   }
   tap(button,send);
   const status=(r,label,actor)=>r.querySelector('small').textContent=label+' · $'+actor.rate+'/hr';
   status(first,t<send?'Saved by Dana':t<busy-.034?'Texting…':'Can’t make it',emma);
   status(second,t<next-.19?'Saved by Dana':check>0?'Confirmed':'Texting…',olivia);
   const tick=second.querySelector('.ck');
   tick.innerHTML=check>0?'<i class="ph-bold ph-check"></i>':'2';
   tick.style.transform='scale('+(1+.19*pulse(yesAt+.166,yesAt+.398))+')';
   // The roster stays put. A single moving emphasis travels between the two sitters.
   const release=pan(busy+.186,21);
   first.style.opacity=1-.41*release;
   second.style.opacity=1-.36*compact*(1-track);
   first.style.transform='translateX('+(-4*pulse(busy-.04,busy+.17)+1.2*pulse(busy+.17,busy+.31))+'px)';
   second.style.transform='scale('+(1+.031*pulse(next-.28,next+.12))+')';
   const width=468-6*compact-16*anticipate;
   const y=plan.fullFocus?532-90*compact-53*ask:532-55*compact-93*ask-27*anticipate;
   const height=order.offsetHeight*width/320;
   if(open>0){
     if(open<1){
       aperture(order,270,565-33*open,366+102*open,lerp(112,height,open),width/320,160,order.offsetHeight/2,29);
       order.style.opacity=pan(a-.198+10/60,4)
     }else{
       order.style.clipPath='';order.style.opacity=1;
       centerNode(order,270,y,width)
     }
     if(sw>=1){
       const hide=short?pan(S(4)-.253,15):plan.fullFocus?pan(S(4)-.13,20):0;
       if(hide<1)frameSurface(270,y,width,height*(1-hide),29)
     }
     const cue=pan(send+.26,15)*(1-pan(next-.1,16));
     if(cue>0){
       const b1=first.getBoundingClientRect(),b2=second.getBoundingClientRect();
       const cy=lerp(b1.top+b1.height/2,b2.top+b2.height/2,track)/scale;
       dot(270-width/2-11,cy,(6.5+2*pulse(busy-.11,busy+.16))*cue)
     }
   }
   if(question<1)cutType(270,230-64*question,1-.16*question,()=>{
     g.globalAlpha=1-clamp(question*1.6);
     say(3,0,6,[3],191,60,0,a-.062)
   });
   if(question>0&&move<1)cutType(270,230-57*move,1-.12*move,()=>{
     g.globalAlpha=1-clamp(move*1.75);say(3,6,9,[],217,61,0,W(3,6)-.13)
   });
   if(move>0){
     const out=short?pan(S(4)-.36,16):plan.fullFocus?pan(S(4)-.1,16):0;
     cutType(270,230-36*out,1,()=>{
       g.globalAlpha=1-out;
       say(3,9,14,[],plan.fullFocus?146:202-61*ask,54,0,W(3,9)+.04);
       say(3,14,17,[],202,52,0,W(3,14)-.103)
     })
   }
   if(ask<=0)return;
   // The existing reply speaks the last word of the caption. The status follows it.
   const [sent,reply]=yes.querySelectorAll('.jc-msg');
   const answerBubble=reply.querySelector('.jc-bubble');
   const typing=rest(yesAt-.795,18);
   if(t<yesAt-.011)emmaReply(answerBubble,yesAt);
   else{
     answerBubble.textContent='Yes!';
     answerBubble.style.width='';
     answerBubble.style.whiteSpace='nowrap'
   }
   const sendIn=rest(next-.20,18);
   place(yes,524-34*anticipate+32*(1-ask),408);
   sent.style.transformOrigin='right center';
   sent.style.transform='translateY('+(-18*(1-sendIn))+'px) scale('+(.7+.3*sendIn-.076*anticipate)+')';
   sent.style.opacity=pan(next-.20,7);
   reply.style.transformOrigin='left center';
   reply.style.opacity=pan(yesAt-.795,8);
   reply.style.transform='translateY('+(8+12*(1-typing))+'px) scale('+(.78+.22*typing+(plan.fullFocus?.19:.31)*show+.045*pulse(yesAt,yesAt+.225))+')';
 }
 // Full cut. The camera tracks groups of actions, leaving the spoken details to the controls.
 function pairedBooking(){
   const date=W(2,5),kidsAt=W(2,7),noteAt=W(2,8),done=W(2,11),next=S(3);
   const expand=pan(date-.573,32),expose=pan(date-.521,29);
   const shift=pan(kidsAt-.485,43),back=pan(done-.322,30);
   const close=pan(next-.198,10),unfold=pan(next-.198+10/60,12);
   if(expand<=0||unfold>=1)return;
   book();
   // One vertical move between two holds. Keep both kids in frame while Dad types.
   const zoom=lerp(488/361,1.24,back),cx=180.5;
   const cy=lerp(lerp(135.5,273,shift),206.5,back);
   const center=lerp(lerp(505,565,close),532,unfold);
   const w=lerp(lerp(zoom*361,366,close),468,unfold);
   const height=lerp(lerp(lerp(366+10*shift,413*1.24,back),112,close),249*468/320,unfold);
   if(expand>=1)frameSurface(270,center,w,height,29);
   if(expose>0&&close<1){
     const top=lerp(cy,299,close)-height/zoom/2;
     // Reveal along the existing sitter tile's edge. Clip between complete rows on holds.
     const span=lerp(351,w,expand);
     aperture(form,270,center-height*(1-expose)/2,span,height*expose,zoom,cx,top+height*expose/(2*zoom),29);
     form.style.opacity=1-pan(next-.10,4);
   }
   if(back<1){
     const end=pan(done-.315,15);
     cutType(270,230-32*end,1,()=>{
       g.globalAlpha=1-end;
       say(2,5,8,[],157,57,0,date-.291);
       say(2,8,11,[],217,51,0,noteAt-.18)
     })
   }
   if(back>0&&close<1)cutType(270,230-34*close,1,()=>{
     g.globalAlpha=1-close;say(2,11,12,[],152,69,0,done-.147)
   })
 }
 // Give each proof one action. The earlier question shares the class thread's frame.
 // Show the selected state in the sheet and let the same row carry into the family list.
 function pacedShare(post,reply,text,back){
   const width=468,top=348,show=S(4)+.32;
   const enter=pan(show,24),open=pan(reply-.61,27);
   const change=text-.39,transfer=pan(change,26),leave=pan(back-.28,17);
   const question=pan(post-.4,17),caption=pan(text-.54,17),last=pan(back-.363,16);
   if(question<1)cutType(270,230-18*question,1,()=>{
     g.globalAlpha=1-question;
     say(4,0,3,[2],144,61,0,S(4)+.156)
   });
   if(t>=post-.115&&caption<1)cutType(270,230-18*caption,1,()=>{
     g.globalAlpha=1-caption;
     say(4,3,9,[6],144,53,0,post-.115);
     say(4,9,11,[],255,48,0,reply-.142)
   });
   if(caption>=1&&last<1)cutType(270,230-20*last,1,()=>{
     g.globalAlpha=1-last;
     say(4,11,17,[14],168,56,0,text-.246)
   });
   if(enter<=0||leave>=1)return;
   if(open<1){
     place(room,top+18*(1-enter),width);
     room.style.opacity=pan(show,15);
     chip.style.transform='scale('+(1-.09*pulse(reply-.814,reply-.49))+')';
   }
   if(open<=0)return;
   // Measure the live rows at render scale. Keep Taylor in one spot through the handoff.
   place(shared,top+20,width);
   const first=shared.querySelector('.sl-row');
   const mid=node=>{const r=node.getBoundingClientRect();return (r.top+r.height/2)/scale};
   const anchor=mid(first);
   if(transfer<1){
     place(picker,top,width);
     const endY=top+anchor-mid(choose);
     const roomH=room.offsetHeight*width/room.offsetWidth;
     const seam=lerp(top+roomH,endY,open);
     if(open<1)cropNode(room,0,0,100*clamp((top+roomH-seam)/roomH),0,20);
     place(picker,seam,width);
     cropNode(picker,0,0,100*(1-open),0,20);
     choose.querySelector('.ck').style.transform='scale('+rest(reply-.298,21)+')';
     sendShare.style.transform='scale('+(1-.06*pulse(change-.225,change+.075))+')';
     // Pull the picker to the single chosen row, with no second camera move.
     const close=pan(change,13);
     if(close>0){
       const edge=choose.getBoundingClientRect(),box=picker.getBoundingClientRect();
       cropNode(picker,100*(edge.top-box.top)/box.height*close,0,
         100*(box.bottom-edge.bottom)/box.height*close,0,20);
     }
   }
   const reveal=pan(change+13/60,13);
   if(reveal<=0){shared.style.visibility='hidden';return}
   if(transfer<1)picker.style.visibility='hidden';
   const bounds=shared.getBoundingClientRect(),row=first.getBoundingClientRect();
   cropNode(shared,100*(row.top-bounds.top)/bounds.height*(1-reveal)+27*leave,0,
     100*(bounds.bottom-row.bottom)/bounds.height*(1-reveal)+38*leave,0,19);
   const send=W(4,14);
   shared.querySelector('.btn').style.transform='scale('+(1-.05*pulse(send-.16,send+.15))+')';
   const lead=app.LEADS[0];
   first.querySelector('small').textContent=(t>send+.04?'Texting…':'Shared by '+lead.parent)+' · $'+lead.rate+'/hr';
   shared.style.opacity=1-pan(back-.144,9);
 }
 function classShare(post,reply,text,back){
   const enter=pan(post-.128,18),open=pan(reply-.36,17),select=reply+.112;
   const handoff=pan(text-.548,19),leave=pan(back-.794,29);
   const align=pan(text-.56,13),reveal=pan(text-.376,12);
   const width=468,z=width/320,top=348;
   const anchor=el=>el.querySelector('.sl-row').getBoundingClientRect().top-el.getBoundingClientRect().top;
   if(handoff<1){
     cutType(270,230-43*handoff,1,()=>{
       g.globalAlpha=1-clamp(handoff*1.62);
       say(4,3,9,[6],144,53,0,post-.187);
       say(4,9,11,[],255,48,0,reply-.248)
     });
   }
   if(enter>0&&open<1){
     const arrive=rest(post-.128,21);
     place(room,top+26*(1-arrive),width*(.94+.06*arrive));
     cropNode(room,0,0,38*(1-enter)+open*100,0,20);
     chip.style.transform='scale('+(1+.08*pulse(post+.35,post+.82)-.13*pulse(reply-.51,reply-.294))+')';
   }
   if(open>0&&reveal<1){
     const on=t>=select;
     for(const node of [choose,choose.parentElement])node.classList.toggle('on',on);
     choose.setAttribute('aria-pressed',on);
     sendShare.disabled=!on;
     sendShare.textContent=on?shareLabel:emptyLabel;
     tap(choose,select-.047);
     choose.querySelector('.ck').style.transform='scale('+(1+.19*pulse(select,select+.232))+')';
     tap(sendShare,text-.602);
     // The picker opens from the action. Anchor the selected row across the change of viewpoint.
     place(picker,top,width);place(shared,top,width);
     const dy=(anchor(shared)-anchor(picker))/scale;
     shared.style.visibility='hidden';
     const edge=lerp(room.offsetHeight*320/room.offsetWidth,picker.offsetHeight,open);
     place(picker,top+z*(edge-open*picker.offsetHeight)+dy*align,width);
     cropNode(picker,0,0,100*(1-open),0,20);
     // Trim both ends to the selected row before uncovering the recipient's list.
     const compact=pan(text-.52,9);
     if(compact>0){
       const item=choose.getBoundingClientRect();
       const bounds=picker.getBoundingClientRect();
       cropNode(picker,100*(item.top-bounds.top)/bounds.height*compact,0,
         100*(bounds.bottom-item.bottom)/bounds.height*compact,0,20);
     }
   }
   if(handoff>0&&leave<1){
     cutType(270,230-46*leave,1,()=>{
       g.globalAlpha=1-pan(back-.541,15);
       say(4,11,17,[14],188,56,0,text-.226)
     });
     place(shared,top,width);
     const rows=shared.querySelectorAll('.sl-row');
     tap(shared.querySelector('.btn'),text+.21);
     const lead=app.LEADS[0];
     rows[0].querySelector('small').textContent=(t>text+.245?'Texting…':'Shared by '+lead.parent)+' · $'+lead.rate+'/hr';
     const bounds=shared.getBoundingClientRect(),item=rows[0].getBoundingClientRect();
     cropNode(shared,100*(item.top-bounds.top)/bounds.height*(1-reveal)+35*leave,28*leave,
       100*(bounds.bottom-item.bottom)/bounds.height*(1-reveal)+58*leave,28*leave,19);
     if(reveal<=0)shared.style.visibility='hidden';
     else if(reveal<1)picker.style.visibility='hidden';
     shared.style.opacity=1-pan(back-.59,10);
   }
   if(leave>0){recall(1.16);yes.style.opacity=pan(back-.446,9)}
 }
 function classExample(a,post,reply,text,back){
   // Olivia remains visible as the alternative is introduced, and returns before her push.
   const out=short?pan(a-.253,15):pan(a-.13,20),question=short?1:pan(post-.317,18);
   if(out<1){
     order.style.opacity=1-clamp(1.75*out);
     cropNode(order,44*out,0,44*out,0,18);
     const [sent,answer]=yes.querySelectorAll('.jc-msg');
     sent.style.opacity=1-out;
     answer.style.opacity=short?1-pan(a-.128,16):1-pan(a+.005,19);
     yes.style.transform+=' translateY('+(-15*out)+'px)'
   }
   if(out>=1&&t<a+.405){
     order.style.visibility='hidden';
     const [sent,answer]=yes.querySelectorAll('.jc-msg');
     sent.style.opacity=0;answer.style.opacity=short?1-pan(a-.128,16):1-pan(a+.005,19);
     yes.style.transform+=' translateY(-15px)'
   }
   if(short)return;
   if(plan.paced)return pacedShare(post,reply,text,back);
   if(question<1)cutType(270,230-28*question,1,()=>{
     g.globalAlpha=1-question;
     say(4,0,3,[2],360,76,0,a+.156)
   });
   if(t<post-.234)return;
   if(plan.classShare)return classShare(post,reply,text,back);
   const regroup=pan(text-.526,34),leave=pan(back-.794,29);
   if(regroup<1){
     cutType(270,230-43*regroup,1,()=>{
       g.globalAlpha=1-clamp(regroup*1.62);
       say(4,3,9,[6],144,53,0,post-.187);
       say(4,9,11,[],255,48,0,reply-.248)
     });
     messages(group,post-.213,[post+.094,reply-.55,reply+.035],304,470);
   }
   if(regroup>0&&leave<1){
     const sent=ramp(text+.102,text+.397);
     cutType(270,230-46*leave,1,()=>{
       g.globalAlpha=1-pan(back-.541,15);
       say(4,11,17,[14],188,56,0,text-.226)
     });
     place(shared,348,468);
     tap(shared.querySelector('.btn'),text+.21);
     const rows=shared.querySelectorAll('.sl-row');
     rows[0].querySelector('small').textContent=(sent>.25?'Texting…':'Shared by Priya')+' · $'+app.LEADS[0].rate+'/hr';
     if(regroup<1){
       const old=group.querySelectorAll('.jc-msg');
       const u=pan(text-.526,21),cover=pan(text-.195,14);
       old[0].style.opacity=1-u;
       old[0].style.transform='translateY('+(-14*u)+'px)';
       for(let i=0;i<2;i++){
         const node=old[i+1],bubble=node.querySelector('.jc-bubble');
         const range=document.createRange(),name=app.LEADS[i].n,idx=bubble.textContent.indexOf(name);
         range.setStart(bubble.firstChild,idx);range.setEnd(bubble.firstChild,idx+name.length);
         const src=range.getBoundingClientRect(),dest=rows[i].querySelector('.sl-n').getBoundingClientRect();
         const ratio=group.offsetWidth/group.getBoundingClientRect().width;
         const align=pan(text-.49,18);
         const x=Math.max(-22,(dest.left-src.left)*ratio);
         node.style.transform='translate('+x*align+'px,'+(dest.top-src.top)*ratio*align*.55+'px)';
         node.style.opacity=1-pan(text-.222,6)
       }
       cropNode(shared,46*(1-cover),31*(1-cover),44*(1-cover),16*(1-cover),19);
       shared.style.opacity=cover>0?1:0
     }else{
       cropNode(shared,35*leave,28*leave,58*leave,28*leave,19);
       shared.style.opacity=1-pan(back-.59,10)
     }
   }
   if(leave>0){
     recall(1.16);
     yes.style.opacity=pan(back-.446,9)
   }
 }
 // Keep a fixed reading line for the confirmation and leave the punchline alone.
 function bookingPush(y,w,enter,open,a){
   // Move the entire tile on entry so the clover and timestamp stay visible.
   const card=push.querySelector('.lnote.pn'),lock=push.querySelector('.lock');
   const copy=card.querySelector('.pn-tx');
   if(plan.glass){
     const surface=push.querySelector('.shade');
     if(surface)surface.style.opacity=0
   }
   push.style.zIndex=3;
   push.style.opacity=pan(a+.006,7);
   appIcon.style.transform='';
   lock.style.background='';
   card.style.cssText='';
   copy.style.opacity=1-clamp(open*3);
   place(push,y,w*(.88+.12*enter));
   if(open<=0)return;
   place(live,324,w);
   const src=appIcon.getBoundingClientRect(),dst=liveIcon.getBoundingClientRect();
   const dx=dst.left+dst.width/2-src.left-src.width/2;
   const dy=dst.top+dst.height/2-src.top-src.height/2;
   const travel=smooth(clamp(open/.68)),unit=push.offsetWidth/(w*scale);
   const ratio=lerp(1,dst.width/src.width,travel);
   // The same mark lands in the Live Activity before its title becomes readable.
   appIcon.style.transform='translate('+dx*unit*travel+'px,'+dy*unit*travel+'px) scale('+ratio+')';
   liveIcon.style.visibility='hidden';
   if(open<.32){
     live.style.visibility='hidden';
     return
   }
   const fade=smooth(clamp((open-.32)/.34));
   if(plan.glass&&!push.querySelector('.shade')){
     const css=getComputedStyle(card),surface=document.createElement('div');
     surface.className='shade';
     Object.assign(surface.style,{position:'absolute',left:0,width:'100%',boxSizing:'border-box',
       background:css.backgroundColor,border:css.border,boxShadow:css.boxShadow,
       backdropFilter:css.backdropFilter,webkitBackdropFilter:css.backdropFilter});
     push.prepend(surface)
   }
   lock.style.background='transparent';
   card.style.cssText='background:none!important;border-color:transparent!important;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important';
   const k=clamp((open-.32)/.68),rim=16*w/push.offsetWidth;
   const height=lerp(push.offsetHeight*w/push.offsetWidth,live.offsetHeight*w/live.offsetWidth,k);
   cropNode(live,0,0,100*(1-height/(live.offsetHeight*w/live.offsetWidth)),0,22);
   // Keep one silhouette. Bring in the activity text after the clover clears it.
   live.style.opacity=smooth(clamp((open-.54)/.22));
   if(open<.76){
     const top=lerp(y,324,fade),r=lerp(rim,33,fade);
     if(plan.glass){
       // Keep the translucent surface through the handoff, with the icon above it.
       const unit=push.offsetWidth/w;
       const surface=push.querySelector('.shade');
       Object.assign(surface.style,{top:(top-y)*unit+'px',height:height*unit+'px',borderRadius:r*unit+'px',opacity:1-Number(live.style.opacity)})
     }else{
       fill(270,top+height/2,w,height,r,paper);
       g.save();g.globalAlpha=1-fade;
       fill(270,top+height/2,w,height,r,ink);
       g.restore()
     }
   }
 }
 function focusReceipt(){
   const a=S(5),b=S(6),send=a+1.157,reply=b-1.196;
   const enter=pan(a-.166,26),open=pan(b-.24,31);
   if(enter<1&&!plan.paced&&!short){
     yes.style.opacity=1-pan(a-.078,9);
     recall(1.16-.15*enter)
   }
   if(enter<=0||open>=1)return;
   cutType(270,230-38*open,1,()=>{
     g.globalAlpha=1-clamp(open*1.6);
     say(5,0,2,[],160,59,0,a-.077);
     say(5,2,4,[],222,56,0,W(5,2)-.18)
   });
   const retract=pan(b-.407,21);
   if(retract<1){
     messages(dana,send-.207,[send,send+.43,reply],431,453);
     dana.style.opacity=1-retract;
     dana.style.transform+=' translateY('+(-28*retract)+'px)'
   }
   const w=478,y=lerp(446,plan.nativePush?284:305,enter);
   if(plan.nativePush){
     bookingPush(y,w,enter,open,a);
     return
   }
   place(push,y,w);
   if(enter<1){
     push.style.opacity=pan(a+.006,7);
     cropNode(push,0,32*(1-enter),0,32*(1-enter),21)
   }else{
     push.style.clipPath='';push.style.opacity=1
   }
   if(open<=0)return;
   appIcon.style.transform='';place(live,324,w);
   const dest=liveIcon.getBoundingClientRect(),rect=appIcon.getBoundingClientRect();
   const tx=(dest.left+dest.width/2-rect.left-rect.width/2)/scale;
   const ty=(dest.top+dest.height/2-rect.top-rect.height/2)/scale;
   appIcon.style.transform='scale('+lerp(1,dest.width/rect.width,open)+')';
   push.querySelector('.pn-tx').style.opacity=1-clamp(open*2.9);
   place(push,y+ty*open,w,tx*open);
   liveIcon.style.visibility='hidden';
   if(open>.34){
     push.style.zIndex=3;
     push.querySelector('.lnote.pn').style.cssText='background:none!important;border-color:transparent!important;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important';
     push.style.clipPath='inset(0 81% 0 0)';
     cropNode(live,0,0,100*(1-clamp((open-.12)/.88)),0,22)
   }else live.style.visibility='hidden'
 }
 // The shorter narration has one extension request and one payment cue.
 // Hold the Live Activity in place while the exchange unfolds below it.
 function shortDinner(a,b,toast){
   const add=W(6,2),pay=W(6,7),send=a+.56;
   const clear=pan(pay-.49,18),switchToPay=pan(pay-.36,26);
   if(clear<1)cutType(270,230-22*clear,1,()=>{
     g.globalAlpha=1-clear;
     say(6,0,2,[],136,59,0,a+.025);
     say(6,2,6,[],199,53,0,add-.19);
   });
   if(clear>=1&&toast<1)cutType(270,230-24*toast,1,()=>{
     g.globalAlpha=1-clamp(toast*1.5);
     say(6,6,8,[],136,59,0,pay-.175);
     say(6,8,12,[],199,53,0,W(6,8)-.175);
   });
   const width=478,y=324;
   if(switchToPay<.55){
     place(live,y,width);
     tap(live.querySelector('[data-sms]'),send);
   }else{
     place(paid,y,width);
     tap(paid.querySelector('[data-pay]'),pay+.22);
   }
   if(t>send-.08&&switchToPay<1){
     const below=y+live.offsetHeight*width/live.offsetWidth+24;
     messages(extend,send-.082,[send+.062,add+.127],below,475);
     extend.style.opacity=1-switchToPay;
     extend.style.transform+=' translateY('+(-22*switchToPay)+'px)'
   }
   dinnerPhoto(toast,y,width,b)
 }
 function focusDinner(){
   const a=S(6),b=S(7),text=W(6,8),pay=W(6,short?7:15);
   const action=pan(text-.467,32),end=pan(pay-.435,32),toast=pan(b-.379,30);
   const open=pan(a-.24,31);
   if(open<1)return;
   live.style.clipPath='';liveIcon.style.visibility='';if(plan.nativePush)live.style.opacity=1;
   if(short)return shortDinner(a,b,toast);
   const clear=pan(text-.393,17),leave=pan(pay-.382,15);
   if(clear<1)cutType(270,230-42*clear,1,()=>{
     g.globalAlpha=1-clear;
     say(6,0,2,[],133,59,0,a+.025);
     say(6,2,8,[5],195,52,0,W(6,2)-.17)
   });
   if(clear>0&&leave<1)cutType(270,230-34*leave,1,()=>{
     g.globalAlpha=1-leave;
     say(6,8,10,[],129,56,0,text-.164);
     say(6,10,14,[],188,51,0,W(6,10)-.175)
   });
   if(leave>0&&toast<1)cutType(270,230-44*toast,1,()=>{
     g.globalAlpha=1-clamp(toast*1.5);
     say(6,14,21,[16,19],139,53,0,pay-.181)
   });
   const y=324-82*action+109*end,w=478;
   const h=end<.56?live:paid;
   place(h,y,w);
   tap(live.querySelector('[data-sms]'),text+.035);
   tap(paid.querySelector('[data-pay]'),pay+.188);
   if(t>=text-.05&&t<pay-.068){
     messages(extend,text-.082,[text+.067,pay-1.29],535,475);
     extend.style.opacity=1-pan(pay-.291,13);
     extend.style.transform+=' translateY('+(-31*leave)+'px)'
   }
   dinnerPhoto(toast,y,w,b)
 }
 function dinnerPhoto(toast,y,w,b){
   if(toast>0){
     const ht=paid.offsetHeight*w/paid.offsetWidth;
     const width=lerp(w,486,toast),height=lerp(ht,486,toast),cy=lerp(y+ht/2,421,toast);
     const radius=lerp(33,36,toast);
     crop(270,cy,width,height,radius,()=>pic(3,270,cy,width,height,radius,1.045,.51,lerp(.245,.5,toast)));
     cropNode(paid,0,100*pan(b-.379,23),0,0,22)
   }
 }
 function focusClose(){
   const a=S(7),finish=plan.duration-2.119;
   const reveal=pan(a+.771,30),settle=rest(a+.88,30);
   if(reveal<1){
     pic(3,270,421,486,486,36,1.045,.51,.5);
     title('Sitter, handled.',733,a+.076,54,ink,reveal)
   }
   if(reveal>0)crop(270,431,1230*reveal,1230*reveal,615*reveal,()=>{
     fill(270,480,1100,1920,0,paper);
     draw('clover',270,431-97*settle,241-69*settle);
     title('That’s',453,a+.996,30,ink);
     title('Sprout Assist.',517,a+1.048,74,green,0,469);
     title('joinsprout.co',593,finish-.196,43,ink,0,448)
   })
 }
 function focusFilm(){
   const a=S(1),b=S(2),c=S(3),d=S(4),e=S(5),f=S(6),end=S(7);
   if(t<a-.28+29/60)conversation();
   if(t>=a-.28&&t<b-.712)dateNight();
   if(t>=b-.712&&t<W(2,5)-.573+32/60)focusIntro();
   if(t>=W(2,5)-.573&&t<c+.17)pairedBooking();
   if(t>=c-.198&&t<d+.405)focusRoster();
   if(short){
     // This script goes straight from Olivia's yes to the booking push.
     if(t>=d-.253&&t<d+.405)classExample(d);
   }else if(t>=d-.045&&t<e)classExample(d,W(4,3),W(4,9),W(4,12),e);
   if(t>=e-.166&&t<f+.29)focusReceipt();
   if(t>=f+.27&&t<end+.121)focusDinner();
   if(t>=end+.121)focusClose()
 }
 function focusPilot(){
   if(t<W(2,5)-.51+23/60)focusIntro();
   if(t>=W(2,5)-.51&&t<S(3)+.18)focusBooking();
   if(t>=S(3)-.198)focusRoster()
 }
 function journey(){
   const a=S(1),b=S(2),c=S(3),d=S(4),e=S(5),f=S(6),end=S(7);
   if(t<a-.232+20/60)conversation();
   if(t>=a-.232&&t<b)dateNight();
   if(t>=b-.245&&t<c+.14)bookingMove();
   if(t>=c-.16&&t<d+(short?-.096:.24))outreach();
   if(!short&&t>=d-.02&&t<e+.18)recommendationsMove();
   if(t>=e-.096&&t<f+.223)receiptMove();
   if(t>=f-.111&&t<end+.0484)activityMove();
   if(t>=end+.048)brand()
 }
 if(plan.poses){
   const base=window.paintLive;
   window.paintLive=index=>{
     const [sec,pose]=plan.poses[index];
     for(const el of [form,live])el.style.clipPath='';
     shadow.querySelector('main').style.clipPath='';
     base(Math.round(sec*60));
     if(!pose)return;
     // Compose a static transition study from the same elements as the live edit.
     const clear=()=>{g.fillStyle=sage;g.fillRect(0,0,540,960)};
     const isolate=(...keep)=>{for(const h of root.children)if(!keep.includes(h))h.style.visibility='hidden'};
     const center=(el,y,w,x=270)=>place(el,y-el.offsetHeight*w/el.offsetWidth/2,w,x-270);
     const hide=(h,i)=>h.querySelectorAll('.jc-msg')[i].style.opacity=0;
     const caption=(words,y,f=51)=>label(words,270,y,f,685,green,456);
     if(pose==='compose'){
       clear();isolate(draft);center(draft,482,411);
       shadow.querySelector('main').style.clipPath='inset(72% 0 0 round 16px)';
     }else if(pose==='portrait'){
       clear();isolate();pic(2,270,473,371,205,53,1.02,.5,.025)
     }else if(pose==='pull'){
       clear();isolate(waiting);hide(waiting,1);hide(waiting,2);
       pic(2,8,469,349,325,34,1.02,.5,.06);
       place(waiting,418,398,44)
     }else if(pose==='switch'){
       clear();isolate(waiting);hide(waiting,1);hide(waiting,2);
       place(waiting,433,372,125);center(draft,480,379,103)
     }else if(pose==='pinch'){
       clear();isolate(draft);center(draft,465,181)
     }else if(pose==='open'){
       clear();isolate(form);caption('Sprout Assist.',245,61);
       const h=form.offsetHeight*435/361;
       form.style.clipPath='inset(0 0 33% 0 round 24px)';
       center(form,483+h*.165,435)
     }else if(pose==='roster'){
       clear();isolate(order);caption('Done.',177,64);
       center(order,485,459,382);center(form,485,457,-93)
     }else if(pose==='saved'){
       clear();isolate(yes);hide(yes,0);center(yes,475,306,338)
     }else if(pose==='focus'){
       clear();isolate(yes);
       for(const msg of yes.querySelectorAll('.jc-msg'))msg.style.opacity=1;
       hide(yes,0);center(yes,431,426,356)
     }else if(pose==='clock'){
       clear();isolate(live);caption('At dinner,',298,60);
       live.style.clipPath='inset(0 0 41% 0 round 22px)';
       place(live,395,467)
     }else if(pose==='window'){
       clear();isolate();pic(3,270,471,474,267,35,1.052,.5,.245)
     }else if(pose==='iris'){
       clear();isolate();pic(3,270,410,486,461,36,1.09,.51,.5);
       caption('Sitter, handled.',700,54);
       fill(270,415,232,232,116,paper);draw('clover',270,415,174)
     }else throw Error('Unknown study '+pose)
   }
 }
 return
}

function sample(sec){
 t=sec;g.setTransform(scale,0,0,scale,0,0);g.fillStyle=sage;g.fillRect(0,0,540,960);
 g.save(); if(t<S(7)){g.beginPath();g.rect(0,0,540,778);g.clip()}
 if(plan.booking)bookingStory();
 else{
 if(t<S(1)+.05)opening();
 if(t>=S(1)-.38&&t<S(2)+.21)oldway();
 if(t>=S(2)-.085&&t<S(3))request();
 if(t>=S(3)&&t<S(4)+.04)cascade();
 if(!short&&t>=S(4)-.22&&t<S(5)+.04)referrals();
 if(t>=S(5)-.235&&t<S(6)+.2)confirmed();
 if(t>=S(6)-.32&&t<S(7)+.05)dinner();
 }
 g.restore();if(t>=S(7)-.2)brand();
}
const fast=B.flatMap((b,i)=>[b.a,...(([2,3,5,6].includes(i)||(plan.ryan&&i===0))?b.words.filter((_,j)=>j%3===0):[])]);
window.paint=i=>{
 let tm=i/60;
 const n=fast.some(a=>tm>a-.215&&tm<a+.216)?3:1;
 for(let j=0;j<n;j++){
  sample(tm+(j-(n-1)*.5)*.44/(60*n));m.globalAlpha=1/(j+1);m.drawImage(stage,0,0)
 }
 m.globalAlpha=1;g.drawImage(C,0,0,540,960);t=tm;subtitles();
 return stage.toDataURL('image/png').split(',')[1]
}
}"""
def mount_sprout(pg):
 """Read-only instance of the local design prototype. Expose its constructors in memory."""
 from urllib.parse import urlsplit,unquote
 site=ROOT.parents[1]/'08 - Generated Screens/AI Assist/task-first-assist-todo/site'
 icons=ROOT.parent/'Video 22 - Sprout Introduction/A Spot for Us - The Blanket Cut/assets/events/static'
 def route(req):
  url=urlsplit(req.request.url)
  path=unquote(url.path)
  if url.hostname=='unpkg.com' and '/@phosphor-icons/' in path:
   f=icons/('src_'+'_'.join(path.split('/')[-2:]))
   if f.is_file():return req.fulfill(path=f,headers={'Access-Control-Allow-Origin':'*'})
  if url.hostname!='sprout.local':
   return req.fulfill(status=200,body='',content_type='text/css')
  f=(site/path.lstrip('/')).resolve()
  if f.is_dir():f=f/'index.html'
  if not f.is_relative_to(site) or not f.is_file():return req.fulfill(status=404,body='')
  if f.name=='navbar-motion.js':return req.fulfill(body='',content_type='application/javascript')  # navigation isn't in the edit
  if f.name in ['sitter-v3.js','app.js']:
   tag,code=('/* ======================= C1 · Book a sitter','window.captureSitter=()=>({whenCard,kidsCard,requestCard,whoCard,laHtml,KIDS,SAVED,LEADS,dayAt,classMessage,flowThread,standaloneClassChat,CLASS_PARENTS,tl});') if f.name=='sitter-v3.js' else ('const uGrid =','window.captureBook=()=>uTile(TILES.nights[0],"w");')
   src=f.read_text()
   assert tag in src
   return req.fulfill(body=src.replace(tag,code+'\n'+tag,1),content_type='application/javascript')
  return req.fulfill(path=f)
 pg.route('**/*',route)
 pg.goto('http://sprout.local/sitter-v3/',wait_until='domcontentloaded')
 pg.wait_for_function('window.captureSitter && window.captureBook && window.SproutPush',timeout=10000)
 fonts=ROOT.parent/'Video 5 - Launch/assets/fonts'
 pg.add_style_tag(content=''.join('@font-face{font-family:"'+name+'";font-weight:100 900;src:url("'+uri(fonts/(file+'-latin-wght-normal.woff2'))+'")}' for name,file in [('Playfair Display','playfair-display'),('Inter','inter')]))

def frames(plan,width,seq,put,finish=None):
 font=ROOT.parent/'Video 5 - Launch/assets/fonts/inter-latin-wght-normal.woff2'
 with sync_playwright() as pw:
  browser=pw.chromium.launch(channel='chrome',headless=True,args=['--force-color-profile=srgb'])
  pg=browser.new_page(viewport={'width':width,'height':width*16//9})
  if plan.get('liveui'):
   failures=[]
   pg.on('pageerror',lambda e:failures.append(e.stack[:220]))
   mount_sprout(pg)
   images={f.stem:uri(f) for f in (ROOT/'assets').iterdir() if f.name in ('family.png','clover.png','knit-mask.svg')}
   pg.evaluate(ART,dict(size=width,plan=plan,images=images,fontSrc=uri(font)))
   session=pg.context.new_cdp_session(pg)
   session.send('Emulation.setDeviceMetricsOverride',dict(width=width,height=width*16//9,deviceScaleFactor=1,mobile=False))
   for i in seq:
    if i%300==0:print('frame',i,flush=True)
    pg.evaluate('i=>paintLive(i)',i)
    if failures:raise RuntimeError(failures)
    # Only the completed film frame is rasterized. App controls stay in the DOM.
    frame=base64.b64decode(session.send('Page.captureScreenshot',dict(format='png',optimizeForSpeed=True,captureBeyondViewport=True,clip=dict(x=0,y=0,width=width,height=width*16//9,scale=1)))['data'])
    assert (int.from_bytes(frame[16:20],'big'),int.from_bytes(frame[20:24],'big'))==(width,width*16//9)
    put(i,frame)
   if finish:finish()
   pg.close()
   return
  pg.context.set_offline(True)
  pg.evaluate(ART,dict(size=width,plan=plan,images=bundle(),fontSrc=uri(font)))
  for i in seq:
   if i%300==0:print('frame',i,flush=True)
   put(i,base64.b64decode(pg.evaluate('i=>paint(i)',i)))
  if finish:finish()
  pg.close()
  # The Playwright context owns its local Chrome process and shuts it down on exit.
def chat_revision(n,proof=None,push=False,glass=False,class_chat=False,paced=False):
 """Reuse the approved LiveUI streams outside the edited keyframe interval."""
 import ryan,hooks
 plan=ryan.stacked(n)
 plan.update(booking=True,liveui=True,chat=True)
 class_chat=class_chat or paced
 glass=glass or class_chat
 push=push or glass
 if push:
  if n!=45:raise ValueError('The push revision uses the 45s V4 master')
  plan.update(fullFocus=True,focusPilot=True,floating=True,journey=True,nativePush=True,glass=glass)
  originals=[ROOT/'out/Sprout-Assist-Sitter-45s-Ryan-LiveUI-v4.mp4']
  if class_chat:
   plan['classShare']=True
   plan['paced']=paced
   originals=[originals[0].with_stem(originals[0].stem+('-class-chat' if paced else '-glass'))]
  # Select whole GOPs spanning the requested scene only.
  keys=json.loads(subprocess.check_output(['ffprobe','-v','error','-select_streams','v','-skip_frame','nokey','-show_entries','frame=pts_time','-of','json',originals[0]]))['frames']
  times=[round(float(row['pts_time'])*FPS) for row in keys]
  first=max(i for i in times if i/FPS<=plan['beats'][5]['a']-.166)
  stop=min(i for i in times if i/FPS>=plan['beats'][6]['a']+.29)
  if class_chat:
   start=plan['beats'][4]['a'] if paced else plan['beats'][4]['words'][3]-.128
   end=plan['beats'][5]['a']+(.08 if paced else -.31)
   first=max(i for i in times if i/FPS<=start)
   stop=min(i for i in times if i/FPS>=end)
  print('Class chat' if class_chat else 'Push','edit interval',first,stop,flush=True)
 else:
  first,stop=(420,1140) if n==45 else (240,780)
 if proof:
  proof.mkdir(exist_ok=True,parents=True)
  frames(plan,396,range(first,stop,12),lambda i,data:(proof/f'{i:04}.png').write_bytes(data))
  return
 if shutil.disk_usage(ROOT).free<15e9:raise RuntimeError('Less than 15 GB available')
 if not push:originals=[hooks.target(i,liveui=True) for i in (0,3,5)] if n==45 else [ROOT/'out/Sprout-Assist-Sitter-30s-Ryan-LiveUI.mp4']
 for original in originals:
  pts=json.loads(subprocess.check_output(['ffprobe','-v','error','-select_streams','v','-skip_frame','nokey','-show_entries','frame=pts_time','-of','json',original]))['frames']
  if not {first,stop}<={round(float(x['pts_time'])*FPS) for x in pts}:raise ValueError('LiveUI keyframes changed')
 with tempfile.TemporaryDirectory(dir=ROOT/'out') as tmp:
  work=Path(tmp)
  cmd=['ffmpeg','-nostdin','-loglevel','error','-f','image2pipe','-framerate','60','-c:v','png','-i','pipe:0','-an','-vf','scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-preset','fast','-crf','15','-g','120','-profile:v','high','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',work/'middle.mp4']
  with subprocess.Popen(cmd,stdin=subprocess.PIPE) as enc:
   def finish():
    enc.stdin.close()
    if enc.wait():raise RuntimeError('Encoding error')
    for index,original in enumerate(originals):
     dest=original.with_stem(original.stem+('-glass' if glass else '-push')) if push else original.with_name(original.name.replace('LiveUI','LiveUI-v2'))
     if paced:dest=original.with_stem(original.stem+'-paced')
     elif class_chat:dest=original.with_name(original.name.replace('-glass.mp4','-class-chat.mp4'))
     head,tail=work/f'head{index}.mp4',work/f'tail{index}.mp4'
     hooks.run('-i',original,'-map','0:v','-frames:v',str(first),'-c','copy',head)
     hooks.run('-ss',str(stop/FPS),'-i',original,'-map','0:v','-c','copy',tail)
     (work/'cut.txt').write_text(f'file {head.name}\nduration {first/FPS}\nfile middle.mp4\nduration {(stop-first)/FPS}\nfile {tail.name}\n')
     hooks.run('-f','concat','-i',work/'cut.txt','-i',original,'-map','0:v','-map','1:a','-c','copy','-movflags','+faststart',work/'finished.mp4')
     shutil.copyfile(original.with_suffix('.srt'),dest.with_suffix('.srt'))
     (work/'finished.mp4').replace(dest)
     print('Exported',dest,flush=True)
   frames(plan,1080,range(first,stop),lambda i,data:enc.stdin.write(data),finish)

def run(n,pilot=False,proof=None,revision=False,tempo=False,stack=False,booking=False,liveui=False,journey=False,full=False):
 if full and pilot:raise ValueError("Use --full-focus for the complete cut")
 journey=journey or full
 liveui=liveui or journey
 booking=booking or liveui
 stack=stack or booking
 revision=revision or tempo or stack
 plan=json.loads((ROOT/f'motion/{n}.json').read_text())
 if revision:
  import ryan
  plan=ryan.stacked(n) if stack else ryan.plan(n)
  if booking:plan['booking']=True
  if liveui:plan['liveui']=True
  if journey:plan.update(chat=True,floating=True,journey=True)
  if full:plan.update(focusPilot=True,fullFocus=True,nativePush=n==30,glass=n==30)
  if tempo:plan['tempo']=True
 if proof:
  proof.mkdir(exist_ok=True,parents=True)
  frames(plan,324,range(0,n*FPS,15),lambda i,data:(proof/f'{i:04}.png').write_bytes(data))
  return
 if shutil.disk_usage(ROOT).free<15e9:raise RuntimeError('Less than 15 GB available')
 stem=f'Sprout-Assist-Sitter-{n}s'
 if revision:stem+='-Ryan'
 if full:stem+='-LiveUI-v4'
 elif journey:stem+='-LiveUI-v3'
 elif liveui:stem+='-LiveUI'
 elif booking:stem+='-Booking'
 elif stack:stem+='-Stack'
 elif tempo:stem+='-Tempo'
 where=ROOT/('storyboard/pilot.mp4' if pilot else f'out/{stem}.mp4')
 first,stop,width=(round(plan['beats'][2]['a']*60),round(plan['beats'][4]['a']*60),540) if pilot else (0,n*60,1080)
 with tempfile.TemporaryDirectory(dir=ROOT/'out') as tmp:
  work=Path(tmp);clip=work/'render.mp4'
  if full:audio=ROOT/f'out/Sprout-Assist-Sitter-{n}s-Ryan-LiveUI-v3.mp4'
  elif journey:audio=ROOT/f'out/Sprout-Assist-Sitter-{n}s-Ryan-LiveUI-v2.mp4'
  elif liveui and not pilot:audio=ROOT/f'out/Sprout-Assist-Sitter-{n}s-Ryan-Booking.mp4'
  elif pilot:audio=ROOT/f'assets/dad-{n}.flac'
  else:
   from music import soundtrack
   audio=soundtrack(work,plan)
  cmd=['ffmpeg','-nostdin','-loglevel','error','-f','image2pipe','-framerate','60','-c:v','png','-i','pipe:0','-ss',str(first/60),'-t',str((stop-first)/60),'-i',audio,'-map','0:v','-map','1:a','-vf','scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-preset','fast','-crf','15','-g','120','-profile:v','high','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-ar','48000','-b:a','224k','-movflags','+faststart',clip]
  if liveui and not pilot:cmd[cmd.index('-c:a'):cmd.index('-movflags')]=['-c:a','copy']
  if revision:cmd[-1:-1]=['-force_key_frames','7' if stack else '6']
  with subprocess.Popen(cmd,stdin=subprocess.PIPE) as enc:
   def finish():
    enc.stdin.close()
    if enc.wait():raise RuntimeError('Encoding error')
    if stack and not pilot:ryan.write_cues(plan,where.with_suffix('.srt'))
    elif tempo and not pilot:
     where.with_suffix('.srt').write_bytes((ROOT/f'out/Sprout-Assist-Sitter-{n}s-Ryan.srt').read_bytes())
    clip.replace(where)
    print('Exported',where,flush=True)
   frames(plan,width,range(first,stop),lambda i,data:enc.stdin.write(data),finish)
def focus_pilot(proof=None):
 """Render only 12.000–24.000 from the original 45s voice clock, plus aligned review files."""
 import ryan
 from PIL import Image, ImageDraw, ImageFont
 plan=ryan.stacked(45)
 plan.update(booking=True,liveui=True,chat=True,floating=True,journey=True,focusPilot=True)
 start,stop=12,24
 seq=range(start*FPS,stop*FPS)
 if proof:
  proof.mkdir(parents=True,exist_ok=True)
  frames(plan,324,seq[::3],lambda i,png:(proof/f'{i:04}.png').write_bytes(png))
  return
 out=ROOT/'out'
 source=out/'Sprout-Assist-Sitter-45s-Ryan-LiveUI-v3.mp4'
 if not source.is_file():raise FileNotFoundError(source)
 if shutil.disk_usage(out).free<15e9:raise RuntimeError('Less than 15 GB available')
 cmd=['ffmpeg','-nostdin','-loglevel','error','-xerror']
 take=['-ss',str(start),'-t',str(stop-start),'-i',source]
 codec=['-c:v','libx264','-preset','fast','-crf','14','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','copy','-movflags','+faststart']
 with tempfile.TemporaryDirectory(dir=out) as tmp:
  d=Path(tmp)
  ref,new,both=[d/f'Sprout-Assist-Sitter-{name}-12-24s-60fps.mp4' for name in ('V3-Reference','V4-Pilot','V3-vs-V4')]
  # Seek the same source for both copies of the AAC stream. Decode video at the exact cut.
  subprocess.run(cmd+take+['-map','0:v','-map','0:a','-frames:v',str(len(seq))]+codec+[ref],check=True)
  pipe=['-f','image2pipe','-framerate',str(FPS),'-c:v','png','-i','pipe:0']
  with subprocess.Popen(cmd+pipe+take+['-map','0:v','-map','1:a','-vf','scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p']+codec+[new],stdin=subprocess.PIPE) as enc:
   def finish():
    enc.stdin.close()
    if enc.wait():raise RuntimeError('Pilot encoding failed')
    tag=Image.new('RGBA',(1440,108))
    draw=ImageDraw.Draw(tag)
    font=ImageFont.truetype(str(ROOT.parent/'Video 5 - Launch/assets/fonts/inter-latin-wght-normal.woff2'),32)
    for x,version in [(360,'V3'),(1080,'V4')]:
     draw.text((x,64),version,font=font,anchor='mm',fill='#186338',stroke_width=1)
    tag.save(d/'versions.png')
    comp='[0:v]scale=720:1280[l];[1:v]scale=720:1280[r];[l][r]hstack=inputs=2,drawbox=x=719:y=0:w=2:h=ih:c=0x186338@0.25:t=fill[pair];[pair][2:v]overlay=0:0:repeatlast=1[v]'
    subprocess.run(cmd+['-i',ref,'-i',new,'-i',d/'versions.png','-filter_complex',comp,'-map','[v]','-map','0:a']+codec+[both],check=True)
    hashes=set()
    for f in [new,ref,both]:
     streams=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-of','json',f]))['streams']
     v,a=streams
     assert (v['width'],v['height'])==((1440,1280) if f==both else (1080,1920))
     assert int(v['nb_frames'])==len(seq) and v['avg_frame_rate']=='60/1'
     assert all(abs(float(stream['duration'])-(stop-start))<.001 for stream in streams)
     hashes.add(subprocess.check_output(cmd+['-i',f,'-map','0:a','-c','copy','-f','hash','-hash','sha256','-']))
    if len(hashes)!=1:raise ValueError('Audio changed between review exports')
    for f in [new,ref,both]:
     f.replace(out/f.name)
     print('Exported',out/f.name,flush=True)
   frames(plan,1080,seq,lambda i,data:enc.stdin.write(data),finish)

if __name__=='__main__':
 ap=argparse.ArgumentParser()
 ap.add_argument('n',type=int,choices=[30,45]);ap.add_argument('--pilot',action='store_true');ap.add_argument('--proof',type=Path)
 ap.add_argument('--ryan',action='store_true')
 ap.add_argument('--tempo',action='store_true')
 ap.add_argument('--stack',action='store_true')
 ap.add_argument('--liveui',action='store_true')
 ap.add_argument('--booking',action='store_true')
 ap.add_argument('--journey',action='store_true')
 ap.add_argument('--paced',action='store_true',help='Give the class request, selected sitter and recipient list longer holds on the 45s V4 audio.')
 ap.add_argument('--class-chat',action='store_true',help='Use the local class sharing flow in the 45s V4 glass master.')
 ap.add_argument('--glass',action='store_true',help='Use a transparent blurred notification on the 45s V4 background.')
 ap.add_argument('--push-revision',action='store_true',help='Use the Sprout lock-screen confirmation in the 45s V4 master.')
 ap.add_argument('--full-focus',action='store_true',help='Render the complete 45s V4 against the unmodified V3 audio.')
 ap.add_argument('--focus-pilot',action='store_true',help='Render the 12–24s V4 comparison against the 45s V3 cut.')
 ap.add_argument('--chat',action='store_true',help='Revise the LiveUI conversation and note, including alternate 45s hooks.')
 opt=ap.parse_args()
 if opt.push_revision or opt.glass or opt.class_chat or opt.paced:chat_revision(opt.n,opt.proof,push=True,glass=opt.glass,class_chat=opt.class_chat,paced=opt.paced)
 elif opt.focus_pilot:
  if opt.n!=45:ap.error('--focus-pilot requires the 45s cut')
  focus_pilot(opt.proof)
 elif opt.chat:chat_revision(opt.n,opt.proof)
 else:run(opt.n,opt.pilot,opt.proof,opt.ryan,opt.tempo,opt.stack,opt.booking,opt.liveui,opt.journey,opt.full_focus)

