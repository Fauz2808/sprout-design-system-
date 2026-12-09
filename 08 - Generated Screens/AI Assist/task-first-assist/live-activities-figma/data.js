// Apple HIG Live Activities specs, 393 pt iPhone: Lock Screen 371 x 84-160, expanded 371 x 84-160, compact 52.33 x 36.67 per side, minimal 36.67-45 x 36.67.
const W_CARD = 371;
const ES = await figma.getLocalEffectStylesAsync(); const E = n => ES.find(x => x.name === n).id;
const ART = { Babysitter:'a1f143f1c75a4eca65f15d9e7f0a68ffbb7ce4d1', Carpool:'a00e23f83dd9b487cf742bd9c3194b0b0ba82924', Playdate:'4409c96692a09b1e1074e3fcc7cef067ba66467a', 'Date night':'5fbc5b1606fccf9a300a155b0a47993feb88ccba', Event:'7cbf3f74484348608db34a43e32d88bb73829ffc' };
// One card, two skins: Lock Screen (light) and Dynamic Island expanded (dark). Same parts, same positions.
const CARD = {
  light: { pt:12, pb:12, px:14, bg:'color/background/default', r:'radius/2xl', shadow:true, ink:'color/background/brand/pressed', trackPt:10 },
  dark:  { pt:12, pb:14, px:20, bg:'color/neutral/black', r:'radius/3xl', shadow:false, ink:'color/text/stable/white', trackPt:9 },
};
async function card(c, feature, th, name) {
  const K = CARD[th];
  const k = AL(name, 'VERTICAL', {pt:K.pt, pb:K.pb, pl:K.px, pr:K.px, justify:'SPACE_BETWEEN'});
  fill(k, K.bg); radius(k, K.r); k.clipsContent = true; if (K.shadow) await k.setEffectStyleIdAsync(E('Shadow L'));
  const head = AL('Header', 'HORIZONTAL', {gap:7, align:'CENTER'}); k.appendChild(head); head.layoutSizingHorizontal = 'FILL';
  head.appendChild(appIcon());
  const ht = await T('Sprout ' + feature, 'Subhead/3', K.ink, head); ht.name = 'Sprout ' + feature; await ht.setRangeTextStyleIdAsync(0, 6, S('Heading/4'));
  const tw = AL('Title', 'VERTICAL', {pt:4}); k.appendChild(tw); tw.layoutSizingHorizontal = 'FILL';
  const t = await T(c.title, 'Heading/3', K.ink, tw); t.name = 'Title'; t.textAutoResize = 'HEIGHT'; t.resize(255, t.height); t.textTruncation = 'ENDING'; t.maxLines = 1;
  const trw = AL('Track', 'VERTICAL', {pt:K.trackPt}); k.appendChild(trw); trw.layoutSizingHorizontal = 'FILL';
  trw.appendChild(await lineTrack({ p:c.p, stops:c.stops, car:c.car }, W_CARD - 2 * K.px, th));
  const bw = AL('Actions', 'HORIZONTAL', {gap:8, pt:8}); k.appendChild(bw); bw.layoutSizingHorizontal = 'FILL';
  for (const b of c.buttons) { const el = await button(b, th); bw.appendChild(el); el.layoutSizingHorizontal = 'FILL'; }
  k.resize(W_CARD, 160);
  const art = imgFrame('Art · ' + feature, 67, 67, ART[feature]); k.appendChild(art); art.layoutPositioning = 'ABSOLUTE'; art.x = W_CARD - 88; art.y = 9;
  return k;
}
const st2 = (a, b) => [{label:a, at:0}, {label:b, at:1}];
const when = s => s.time + ' · ' + s.trig + (s.alert ? ' · Alert' : '');
const B = (label, icon, kind) => ({ label, icon, kind });
const BS = st2('Sam 6 PM', 'Home 10 PM'), PD = st2('Drop-off 3 PM', 'Pick-up 5 PM'), DN = st3('Alex 6:45', 'Dinner 7:15', 'Home 10:15');
const TONY = st3('Priya', 'Home 9:30', 'Soccer'), DRV = st3('Home', 'Jake 9:30', 'Soccer'), EVs = st2('Now', 'Softball arena, Texas');
// Compact time format: under an hour "N min", longer "Nh" or "Nh Mm"; words only for Done, Pay, Now.
const DATA = [
  { frame:'16839:78180', feature:'Babysitter', groups:[
    { code:'BS', side:"Tony's and Dana's phones", stops:BS, states:[
      { alert:true, time:'5:30 PM', trig:'30 min before Sam arrives', title:'Sam arrives in 30 min', compact:'30 min', p:0, buttons:[B('Text Sam','chat')] },
      { time:'7:00 PM', trig:'Sam is with Jake', title:'3 hours left', compact:'3h', p:0.25, buttons:[B('Text Sam','chat')] },
      { alert:true, time:'9:30 PM', trig:'30 min before Sam leaves', title:'Home by 10 PM', compact:'30 min', p:0.875, buttons:[B('Text Sam','chat'), B('30 more min','more')] },
      { alert:true, time:'10:00 PM', trig:"Sam's time is up", title:'Hope it was a lovely night', compact:'Pay', p:1, buttons:[B('Pay Sam $112','dollar','primary'), B('Text Sam','chat')] } ] },
    // 30 more min (proposal for Tony, 9 Dec): one tap, Sprout asks the sitter in the booking's group text, reads the reply, moves the end time and the pay.
    { code:'BX', ext:true, side:'Tap 30 more min, Sam says yes', stops:st2('Sam 6 PM', 'Home 10:30 PM'), states:[
      { time:'9:31 PM', trig:'You tapped 30 more min', title:'Asked Sam for 30 more min', compact:'29 min', p:0.88, stops:BS, buttons:[B('Text Sam','chat')] },
      { alert:true, time:'9:34 PM', trig:'Sam said yes', title:'Sam can stay till 10:30', compact:'56 min', p:0.79, buttons:[B('Text Sam','chat'), B('30 more min','more')] },
      { alert:true, time:'10:30 PM', trig:"Sam's time is up", title:'Hope it was a lovely night', compact:'Pay', p:1, buttons:[B('Pay Sam $126','dollar','primary'), B('Text Sam','chat')] } ] },
    { code:'BY', ext:true, side:"Tap 30 more min, Sam can't stay", stops:BS, states:[
      { alert:true, time:'9:36 PM', trig:'Sam said no', title:"Sam can't stay later", compact:'24 min', p:0.9, buttons:[B('Text Sam','chat')] } ] } ],
    texts:{ name:'14 · Babysitter 30 more min · group text', title:'Group text when you tap 30 more min', avatar:'6a953b6683d2f41010149ca96679360eff5a3bdb', who:'Sam',
      note:"Sprout asks in the booking's group text (Sprout, Tony and Sam), so Sam sees the parent is on it. Sprout reads Sam's reply and updates the Live Activity, with no push. No reply in 10 minutes: the card goes back to Home by 10 PM. If Sam says no, Sprout answers \"No problem, thanks Sam!\"",
      msgs:[
        { label:'9:31 PM · Sprout asks', from:'Sprout', body:"Hi Sam, Tony is running a bit late. Can you stay 30 more minutes, until 10:30 PM? That's $14 more, $126 in total." },
        { label:'9:34 PM · Sam replies', from:'Sam', body:'Sure, no problem!' },
        { label:'9:34 PM · Sprout confirms', from:'Sprout', body:"Thanks Sam! You're booked until 10:30 PM now. Your pay is $126." } ] } },
  { frame:'16839:78190', feature:'Carpool', groups:[
    { code:'CP', side:"Tony's phone · Jake's parent", stops:TONY, states:[
      { alert:true, time:'9:00 AM', trig:'30 min before pickup', title:'Priya arrives in 30 min', compact:'30 min', p:0, buttons:[B('Text Priya','chat')] },
      { alert:true, time:'9:29 AM', trig:'Priya is 1 min away', title:'Priya arrives in 1 min', compact:'1 min', p:0.475, buttons:[B('Text Priya','chat')] },
      { time:'9:35 AM', trig:'Jake is in the car', title:'Jake is on the way', compact:'7 min', p:0.71, buttons:[B('Text Priya','chat')] },
      { time:'9:42 AM', trig:'At soccer', title:'Jake was dropped off', compact:'Done', p:1, buttons:[B('Text Priya','chat')] } ] },
    { code:'CD', side:"Priya's phone · the driver", stops:DRV, states:[
      { alert:true, time:'9:00 AM', trig:'30 min before pickup', title:'Pick up Jake in 30 min', compact:'30 min', p:0, buttons:[B("I'm on my way",'nav','primary'), B('Directions','pin')] },
      { time:'9:25 AM', trig:'Driving to Jake', title:'Pick up Jake in 5 min', compact:'5 min', p:0.375, buttons:[B('Directions','pin'), B('Text Tony','chat')] },
      { time:'9:31 AM', trig:'Jake is in the car', title:'Soccer in 11 min', compact:'11 min', p:0.54, buttons:[B('Directions','pin'), B('Text Tony','chat')] } ] } ] },
  { frame:'16839:78200', feature:'Playdate', groups:[
    { code:'PD', side:"Tony's phone · host, Lily comes to Maya's", stops:PD, states:[
      { alert:true, time:'2:30 PM', trig:'30 min before drop-off', title:'Lily arrives in 30 min', compact:'30 min', p:0, buttons:[B('Text Ana','chat')] },
      { time:'4:00 PM', trig:'Playdate on', title:'Maya and Lily are playing', compact:'1h', p:0.5, buttons:[B('Add photos','camera'), B('Text Ana','chat')] },
      { time:'5:00 PM', trig:'Pick-up time', title:'Playdate finished', compact:'Done', p:1, buttons:[B('Add photos','camera'), B('Text Ana','chat')] } ] },
    { code:'PA', side:"Ana's phone · drops off and picks up Lily", stops:PD, states:[
      { alert:true, time:'2:30 PM', trig:'30 min before drop-off', title:'Drop off Lily in 30 min', compact:'30 min', p:0, buttons:[B('Directions','pin'), B('Text Tony','chat')] },
      { time:'4:00 PM', trig:'Playdate on', title:"Lily is at Maya's", compact:'1h', p:0.5, buttons:[B('Text Tony','chat')] },
      { alert:true, time:'4:30 PM', trig:'30 min before pick-up', title:'Pick up Lily in 30 min', compact:'30 min', p:0.75, buttons:[B('Directions','pin'), B('Text Tony','chat')] },
      { time:'5:00 PM', trig:'Pick-up time', title:'Time to pick up Lily', compact:'Now', p:1, buttons:[B('Directions','pin'), B('Text Tony','chat')] } ] } ] },
  { frame:'16849:241', feature:'Date night', groups:[
    { code:'DN', side:"Tony's and Dana's phones", stops:DN, states:[
      { alert:true, time:'6:15 PM', trig:'30 min before Alex arrives', title:'Alex arrives in 30 min', compact:'30 min', p:0, buttons:[B('Text Alex','chat'), B('Directions','pin')] },
      { alert:true, time:'6:45 PM', trig:'Alex arrives', title:'Alex is here, leave by 6:55', compact:'10 min', p:0.01, buttons:[B('Text Alex','chat'), B('Directions','pin')] },
      { time:'7:00 PM', trig:'Leaving for dinner', title:'On your way to dinner', compact:'15 min', p:0.25, buttons:[B('Directions','pin'), B('Call Olive & Ember','phone')] },
      { time:'7:30 PM', trig:'At dinner', title:'Enjoy your dinner', compact:'2h 45m', p:0.54, buttons:[B('Text Alex','chat')] },
      { alert:true, time:'10:00 PM', trig:'15 min before Alex leaves', title:'Home by 10:15 PM', compact:'15 min', p:0.96, buttons:[B('Text Alex','chat'), B('30 more min','more')] },
      { alert:true, time:'10:15 PM', trig:"Alex's time is up", title:'Hope it was a lovely night', compact:'Pay', p:1, buttons:[B('Pay Alex $98','dollar','primary'), B('Text Alex','chat')] } ] },
    { code:'DX', ext:true, side:'Tap 30 more min, Alex says yes', stops:st3('Alex 6:45', 'Dinner 7:15', 'Home 10:45'), states:[
      { time:'10:01 PM', trig:'You tapped 30 more min', title:'Asked Alex for 30 more min', compact:'14 min', p:0.96, stops:DN, buttons:[B('Text Alex','chat')] },
      { alert:true, time:'10:04 PM', trig:'Alex said yes', title:'Alex can stay till 10:45', compact:'41 min', p:0.9, buttons:[B('Text Alex','chat'), B('30 more min','more')] },
      { alert:true, time:'10:45 PM', trig:"Alex's time is up", title:'Hope it was a lovely night', compact:'Pay', p:1, buttons:[B('Pay Alex $112','dollar','primary'), B('Text Alex','chat')] } ] },
    { code:'DY', ext:true, side:"Tap 30 more min, Alex can't stay", stops:DN, states:[
      { alert:true, time:'10:06 PM', trig:'Alex said no', title:"Alex can't stay later", compact:'9 min', p:0.97, buttons:[B('Text Alex','chat')] } ] } ],
    texts:{ name:'15 · Date night 30 more min · group text', title:'Group text when you tap 30 more min', avatar:'0e76718cb1ffa73a5626ca37fc665926397f0660', who:'Alex',
      note:"Same as Babysitter: Sprout asks in the booking's group text (Sprout, Tony and Alex), reads the reply and updates the Live Activity, with no push. No reply in 10 minutes: the card goes back to Home by 10:15 PM.",
      msgs:[
        { label:'10:01 PM · Sprout asks', from:'Sprout', body:"Hi Alex, Tony and Dana are still out. Can you stay 30 more minutes, until 10:45 PM? That's $14 more, $112 in total." },
        { label:'10:04 PM · Alex replies', from:'Alex', body:"Yes, that's fine!" },
        { label:'10:04 PM · Sprout confirms', from:'Sprout', body:"Thanks Alex! You're booked until 10:45 PM now. Your pay is $112." } ] } },
  { frame:'16849:202', feature:'Event', groups:[
    { code:'EV', side:"Tony's and Dana's phones", stops:EVs, states:[
      { alert:true, time:'30 min before', trig:'the game starts', title:'Softball in 30 min', compact:'30 min', p:0, buttons:[B('Chat','chat'), B('Directions','pin')] } ] } ] },
];
