// Orrowmere: seven regions, six dark beacons and one spire.
export const REGIONS=[
 {id:'meadow',name:'Dewmeadow',a:[0,115],g:'#86c05a',g2:'#a9d06a',cliff:'#a58f6c',fog:'#cfe6df',lv:[2,6],spawn:{larklet:4,thimbug:4,pollywisp:2,dandebun:2,gloamlet:1},bg:'#ffd27a',tune:0},
 {id:'thicket',name:'Whisperwood',a:[-130,80],g:'#4f8f55',g2:'#6fa35a',cliff:'#6d6457',fog:'#a9cfbd',lv:[9,13],spawn:{fernip:.35,capling:4,spindlet:4,gloamlet:3,thimbug:1,bramblewing:.5,dandebun:1},bg:'#9be07f',tune:1},
 {id:'coast',name:'Saltglass Coast',a:[130,80],g:'#e3d199',g2:'#c9cf83',cliff:'#c9a274',fog:'#cdeaf2',lv:[15,19],spawn:{skiffle:.35,pinchpot:4,finnow:4,jellume:3,pollywisp:1,solark:.4},bg:'#7fdcff',tune:2},
 {id:'fen',name:'Lullaby Fen',a:[-135,-50],g:'#6f8a5a',g2:'#8a8f5c',cliff:'#5d5a4d',fog:'#b3c2bd',lv:[21,25],spawn:{bogglet:4,slitherose:4,sandglum:3,lanterneel:1,noctreign:.5},bg:'#c7a5ff',tune:3},
 {id:'cinder',name:'Cinder Reach',a:[135,-50],g:'#7a5a52',g2:'#94685a',cliff:'#4a3c40',fog:'#e2b79e',lv:[27,31],spawn:{nubmole:.35,kilncub:4,smeltle:4,sootmoth:4,hourlorn:.6},bg:'#ff9d5c',tune:4},
 {id:'frost',name:'Frostcrown',a:[0,-150],g:'#eef5fb',g2:'#d5e6f2',cliff:'#8fa3b8',fog:'#dcecf6',lv:[33,37],spawn:{fawnfrost:4,shardling:4,rimewyrm:.8,pyralume:.5},bg:'#a8ecff',tune:5},
 {id:'hollow',name:'The Hollow',a:[0,-20],g:'#6b6187',g2:'#7d7299',cliff:'#3f3757',fog:'#8f86b0',lv:[38,42],spawn:{nullkin:5,noctreign:1,hourlorn:1,umbrarch:.6},bg:'#b9a2ff',tune:6},
];
export const BEACONS=[
 {r:0,x:14,z:64,name:'Meadow Beacon',c:'#ffd27a'},{r:1,x:-152,z:74,name:'Whisper Beacon',c:'#8ff07a'},{r:2,x:168,z:56,name:'Saltglass Beacon',c:'#6fd8ff'},
 {r:3,x:-152,z:-62,name:'Lullaby Beacon',c:'#c79bff'},{r:4,x:132,z:-52,name:'Cinder Beacon',c:'#ff8a4d'},{r:5,x:26,z:-172,name:'Crown Beacon',c:'#b5f2ff'}];
export const SPIRE={x:0,z:-24};
export const ARENA={x:-64,z:146}; // the Lantern Arena
export const PADS=[{x:-64,z:146,r:17,h:4.5},{x:0,z:132,r:30,h:4},{x:122,z:98,r:22,h:3},{x:-14,z:-128,r:17,h:12},{x:0,z:-24,r:24,h:7},...BEACONS.map((b,i)=>({x:b.x,z:b.z,r:13,h:[6,7,5,3.5,12,20][i]}))];
export const PATHS=[
 [[0,132],[4,100],[14,72]],[[14,64],[30,30],[6,8],[0,-10]],[[-60,112],[-63,122],[-64,136]],[[-6,130],[-60,112],[-105,96],[-146,78]],[[6,130],[60,116],[100,104],[122,98],[150,76],[165,60]],
 [[-152,74],[-140,30],[-150,-10],[-150,-54]],[[-150,-62],[-105,-95],[-55,-118],[-14,-128],[8,-150],[26,-166]],[[168,56],[158,15],[136,-15],[132,-46]],[[132,-56],[95,-95],[45,-122],[-10,-128]]];
export const SPRINGS=[{x:10,z:128},{x:-142,z:84},{x:112,z:90},{x:-140,z:-66},{x:124,z:-62},{x:-22,z:-124},{x:12,z:-6}];
export const HOUSES=[[-14,142,.6,'#d9634a'],[-20,124,1.4,'#3f8f8a'],[16,146,-.5,'#e0a03c'],[24,128,-1.6,'#6b7fc4'],[2,152,0,'#c65a7c'],[110,106,.9,'#3f8fc0'],[134,106,-.8,'#f0f0ea'],[128,86,-2.6,'#e2703f'],[-26,-134,.8,'#7a4a3a'],[-4,-138,-.4,'#4a5a7a']];
export const STALLS=[[-9,120,.5,'#ffd166'],[116,108,1.8,'#7fdcff'],[-8,-120,-2.4,'#ff9d8a'],[-158,86,1.2,'#a8e08a'],[142,-62,-1.2,'#ff9d5c'],[-160,-54,1.4,'#c7a5ff']];
const h=(body,hair,hc,skin,outfit,o={})=>({npc:true,body,hair,hairColor:hc,skin,outfit,...o});
const F='feminine',M='masculine',S=['#fbe0cc','#f3c9a5','#dfa679','#c1845a','#8f5a3c','#5d3a2a'];
const hush={npc:true,outfit:'storm',palette:['#3a3150','#b9a2ff','#1d1730'],nohat:true,hood:true,mask:true,gear:'acolyte',scale:1.16};
export const NPCS=[
 {id:'maren',name:'Elder Maren',x:3,z:124,kind:'elder',look:h(F,'bun','#e8e2dc',S[3],'scholar',{glasses:true,nohat:true,gear:'maren'})},
 {id:'pell',name:'Pell',x:-15,z:131,kind:'talk',look:h(M,'curls','#2a2028',S[4],'orchard',{nohat:true,gear:'pell'}),lines:['Moves cost Glow, those little lamps under a glim’s name. You get one back every turn.','Bracing gives an extra one and halves the damage. Brace first, then hit them with something enormous.']},
 {id:'tansy',name:'Tansy',x:17,z:136,kind:'quest',q:'petals',look:h(F,'braids','#a35a2c',S[1],'festival',{nohat:true,gear:'tansy'})},
 {id:'orrin',name:'Orrin',x:-6,z:143,kind:'quest',q:'guide',look:h(M,'swept','#e8e2dc',S[0],'harbour',{beard:true,glasses:true,nohat:true,gear:'orrin'})},
 {id:'juno',name:'Juno',x:14,z:112,kind:'talk',look:h(F,'pixie','#e985ab',S[2],'trail',{palette:['#5f9f4a','#fbe8b0','#4a3a2a'],nohat:true,gear:'juno'}),lines:['Walk up behind a wild glim and you’ll start the fight with extra Glow.','They come out differently at night, too. The owls especially.']},
 {id:'vesna',name:'Arena Keeper Vesna',x:-60.5,z:128.5,kind:'arena',look:{...h(F,'ponytail','#c8453f',S[3],'festival'),npc:false}},
 {id:'bram',name:'Skipper Bram',x:126,z:104,kind:'quest',q:'finnow',look:h(M,'buzz','#5a3524',S[5],'storm',{beard:true,nohat:true,gear:'bram'})},
 {id:'isolde',name:'Isolde',x:112,z:100,kind:'talk',look:h(F,'long','#3f7fb8',S[0],'harbour',{nohat:true,gear:'isolde'}),lines:['When the Hush came the gulls stopped first. Then the bell-buoys. Then the talking.','If you light our beacon I’m going to sing so badly.']},
 {id:'hale',name:'Hale',x:-18,z:-134,kind:'quest',q:'hush',look:h(M,'long','#2a2028',S[2],'frost',{nohat:true,gear:'hale'})},
 {id:'yrsa',name:'Yrsa',x:-9,z:-131,kind:'talk',look:h(F,'braids','#e2b45a',S[1],'frost',{nohat:true,gear:'yrsa'}),lines:['Six beacons and the Hollow opens. Nobody up here is sure that’s good news.','Bring something with Dawn in it. Bring two.']},
];
export const WARDENS=[
 {id:'w0',aura:'#ffcf4d',b:0,name:'Warden Clover',title:'of Dewmeadow',look:h(F,'curls','#a35a2c',S[2],'orchard',{nohat:true,gear:'w0',scale:1.24}),smart:.55,balms:0,team:[['thimbug',7],['dandebun',8],['larklet',10]],intro:'Oh! A keeper with a lit lantern! I’d hand you the beacon, honestly, but the flame only trusts someone who’s been tested.',win:'Ha! Look at it go! I’d forgotten how warm it was.',prize:{brasslantern:3},pay:400},
 {id:'w1',aura:'#9ff5d2',b:1,name:'Warden Thackeray',title:'of Whisperwood',look:h(M,'long','#4f9e74',S[4],'scholar',{glasses:true,gear:'w1',scale:1.24}),smart:.55,balms:0,team:[['gloamlet',13],['spindlet',14],['capling',17]],intro:'Shh. The trees are deciding about you. …They say loud, but kind. Let’s find out about brave.',win:'The trees are applauding. It sounds like wind to most people.',prize:{bigbalm:3},pay:700},
 {id:'w2',aura:'#6fe3ee',b:2,name:'Warden Marisol',title:'of Saltglass',look:h(F,'ponytail','#2a2028',S[3],'harbour',{gear:'w2',scale:1.24}),smart:.7,balms:1,team:[['finnow',23],['pinchpot',24],['jellume',24],['lanterneel',26]],intro:'I’ve kept this rock through nine hurricanes and one very bad marriage. You’ll need to blow harder than both.',win:'There she is. Ships will see that for forty miles.',prize:{emberwick:2},pay:1000},
 {id:'w3',aura:'#d9b8ff',b:3,name:'Warden Ode',title:'of the Fen',look:h(M,'bob','#7d5bb5',S[0],'festival',{palette:['#5b4a94','#a8f0dc','#2a2140'],gear:'w3',scale:1.24}),smart:.78,balms:1,team:[['bogglet',27],['slitherose',28],['sandglum',28],['toadstoic',29],['boghemoth',30]],intro:'I used to sing the marsh to sleep. The Hush has been doing it for me. I hate how good it is.',win:'Ah. I’d missed the frogs.',prize:{starlantern:3},pay:1400},
 {id:'w4',aura:'#ff8a2a',b:4,name:'Warden Bruna',title:'of Cinder Reach',look:h(F,'short','#c8453f',S[4],'storm',{nohat:true,palette:['#b5452c','#ffcf5c','#2b2430'],gear:'w4',scale:1.24}),smart:.85,balms:2,team:[['sootmoth',33],['smeltle',34],['hourlorn',35],['bearnace',36],['forgeheart',37]],intro:'My beacon’s sat cold on top of a volcano. Do you know how embarrassing that is? Come on. Hit me.',win:'THAT’S a fire! Somebody put the kettle on!',prize:{fullbalm:3},pay:1900},
 {id:'w5',aura:'#aef0ff',b:5,name:'Warden Sten',title:'of Frostcrown',look:h(M,'buzz','#e8e2dc',S[1],'frost',{beard:true,nohat:true,gear:'w5',scale:1.24}),smart:.85,balms:1,team:[['shardling',36],['rimewyrm',38],['aurorelk',38],['hailith',38],['henjarl',40]],intro:'Five fires behind you. I watched each one catch. This is the last, and after it there’s only the dark itself. Be sure.',win:'Then I’m sure too. Go and wake it up.',prize:{starlantern:5,sunseed:1},pay:2600},
];
const T=(id,name,x,z,look,smart,team,intro,win,pay,o={})=>({id,name,x,z,look,smart,team,intro,win,pay,...o});
export const TRAINERS=[
 T('rook1','Rook',10,96,'rook',.5,'rook:6','There you are! Maren gave me a lantern too. Race you to the first beacon? Winner buys buns.','Okay, okay! Buns are on me. Best of… several.',150,{rival:1}),
 T('t1','Forager Dill',-58,111,h(M,'curls','#5a3524',S[2],'orchard',{nohat:true,gear:'t1',scale:1.17}),.4,[['larklet',8],['thimbug',9]],'I’ve been picking mushrooms all day and one of them bit me. Fight?','You’ve got good hands.',140,{title:'Forager of the west road',aura:'#a8d670'}),
 T('t2','Weaver Lisk',-108,97,h(F,'bun','#2a2028',S[5],'festival',{nohat:true,gear:'t2',scale:1.17}),.5,[['spindlet',11],['capling',12]],'My spindlets made this scarf. It has opinions.','The scarf respects you now.',220,{title:'Weaver of living cloth',aura:'#48e0b0'}),
 T('h1','Hush Acolyte',-141,34,hush,.55,[['gloamlet',18],['spindlet',18]],'…so loud. Your little flame is so loud. Let us help it be quiet.','…I can hear my own name again. How odd.',300,{hush:1}),
 T('rook2','Rook',62,117,'rook',.65,'rook:17','I took a shortcut through a hedge and it did not go well. Quick battle before anybody sees my hair?','You’re getting properly good. I’m only a bit furious.',450,{rival:1}),
 T('t3','Deckhand Wim',98,103,h(M,'short','#e2b45a',S[0],'harbour',{nohat:true,gear:'t3',scale:1.17}),.55,[['finnow',16],['pinchpot',17]],'Low tide, nothing to do. You’ll do!','Swept clean off the deck.',320,{title:'Fastest knots in Tidewick',aura:'#ff7a5c'}),
 T('t4','Diver Coralie',151,74,h(F,'pixie','#3f7fb8',S[4],'harbour',{palette:['#ffd166','#c8453f','#2c3650'],nohat:true,gear:'t4',scale:1.17}),.6,[['jellume',18],['finnow',19],['pollywisp',17]],'I can hold my breath for five minutes. Can you hold a lead?','…Three minutes. I can do three minutes.',400,{title:'Queen of the deep reef',aura:'#8ff0ff'}),
 T('h2','Hush Acolyte',-150,-10,hush,.65,[['sandglum',24],['noctreign',24]],'The fen was the first place to thank us. Listen. Not one sound.','…was that a frog? Oh. Oh, I love frogs.',560,{hush:1}),
 T('rook3','Rook',-139,-40,'rook',.75,'rook:26','I met one of the hooded ones. They used to teach at my school. I don’t want to race any more. I want to be ready.','Good. If one of us goes in there, it should be you. I’ll hold the door.',800,{rival:1}),
 T('h3','Hush Acolyte',150,10,hush,.7,[['nullkin',28],['hourlorn',29],['umbrarch',30]],'Fire is only light being noisy.','It’s… warm out here, isn’t it? When did it get warm?',700,{hush:1}),
 T('t5','Smith Garrow',128,-30,h(M,'buzz','#2a2028',S[3],'orchard',{beard:true,nohat:true,gear:'t5',scale:1.17}),.7,[['smeltle',30],['kilncub',31],['bearnace',34]],'Need something hammered? No? Then I’ll hammer you.','Tempered, that’s what you are.',800,{title:'Smith with the iron arm',aura:'#ff9a3d'}),
 T('h4','Hush Acolyte',94,-95,hush,.8,[['umbrarch',35],['noctreign',35],['rimewyrm',36]],'Vesperoth does not want to hurt anyone. It just wants the day to stop leaving.','…Please be kind to it.',1100,{hush:1}),
 T('t6','Guide Solvei',-58,-117,h(F,'long','#e2b45a',S[0],'frost',{nohat:true,gear:'t6',scale:1.17}),.8,[['fawnfrost',35],['aurorelk',38],['shardling',36]],'Test yourself here, not up on the ridge. The ridge doesn’t do second chances.','You’ll be all right.',1000,{title:'Guide of the high pass',aura:'#ffd9a0'}),
 T('rook4','Rook',7,8,'rook',.92,'rook:42','Last one before the end. Don’t you dare go easy. I need to know you’re coming back out.','Go on, then. I’ll have buns waiting.',2500,{rival:1}),
];
export const HUSH_LOOK={...hush,gear:'hush',scale:1.62};
export const QUESTS={
 petals:{name:'Fallen Petals',ask:'Starpetals came down all over the island the night the beacons died. Would you bring me five? I’m making something for whoever fixes this.',need:'Five Starpetals, please. They glitter, you can’t miss them.',done:'Five! Here, sunseeds from my own garden. Your glims will love them.',prize:{sunseed:3},pay:300,goal:s=>s.bag.starpetal||0,n:5,take:'starpetal'},
 guide:{name:'Field Notes',ask:'I’m writing the great Field Guide to Glims and I’m scared of nearly all of them. Befriend twelve kinds for me?',need:'Twelve different kinds. I’ll be here. Indoors, ideally.',done:'Twelve! With drawings! Take these, I was saving them for someone braver than me.',prize:{starlantern:4},pay:600,goal:s=>Object.values(s.dex).filter(v=>v===2).length,n:12},
 finnow:{name:'The One That Got Away',ask:'There’s a Finnow stuck on every roof in Tidewick. Befriend one and show it to me so I know I’m not going mad.',need:'A Finnow. Blue, pointy, no sense of direction.',done:'HA! I told them! I TOLD them. Here, for my good name.',prize:{bigbalm:4,glowberry:3},pay:500,goal:s=>s.dex.finnow===2||s.dex.marlance===2?1:0,n:1},
 hush:{name:'Unhooded',ask:'My brother put on a grey hood last winter. They’re not wicked, just… muffled. Beat them and they wake up. Would you wake four?',need:'Four of the hooded ones. Fen, forest, fire and the high road.',done:'He came home this morning. He won’t stop talking. It’s wonderful.',prize:{fullbalm:3,emberwick:2},pay:1500,goal:s=>['h1','h2','h3','h4'].filter(k=>s.beat[k]).length,n:4},
};
const C=(x,z,...i)=>({x,z,i});
export const PICKUPS=[C(-32,150,'starpetal'),C(45,88,'starpetal'),C(-85,66,'starpetal'),C(-118,122,'starpetal'),C(92,62,'starpetal'),C(155,112,'starpetal'),C(-110,-20,'starpetal'),
 C(30,150,'lantern',3),C(-40,92,'balm',2),C(42,54,'glowberry',2),C(-100,44,'brasslantern',2),C(-172,98,'bigbalm',2),C(-75,130,'clarity',2),C(70,72,'brasslantern',3),C(178,84,'emberwick',1),C(112,48,'glowberry',3),C(-172,-30,'starlantern',1),C(-100,-62,'bigbalm',3),C(-176,-84,'sunseed',1),
 C(172,-24,'fullbalm',1),C(108,-26,'starlantern',2),C(110,-112,'sunseed',1),C(60,-150,'starlantern',2),C(-60,-160,'fullbalm',2),C(-30,-176,'sunseed',1),C(-34,-22,'starlantern',3),C(36,-34,'fullbalm',2),
 // over the water (surf, fly or a good blink)
 C(16,237,'brasslantern',4),C(198,108,'sunseed',1),C(143,202,'starlantern',2),C(-181,153,'emberwick',2),C(-203,-57,'sunseed',1),C(204,-140,'fullbalm',2),C(-46,-235,'sunseed',2),
 // up in the air (fly)
 {...C(30,110,'glowberry',3),y:20},{...C(-120,66,'starlantern',2),y:24},{...C(150,96,'emberwick',2),y:19},{...C(-128,-34,'sunseed',1),y:20},{...C(108,-66,'starlantern',3),y:32},{...C(-30,-140,'sunseed',1),y:36}];
export const ROOK_STARTER={fernip:'nubmole',nubmole:'skiffle',skiffle:'fernip'}; // the one yours is strong against
// foe = damage you take, me = damage you deal
export const EASE={story:{name:'Relaxed',foe:.5,me:1.2},normal:{name:'Normal',foe:.82,me:1.04},hard:{name:'Tough',foe:1.2,me:.96}};
// wild glims are gentler until the first beacon is lit
export const easeFor=(S,wild)=>{const e=EASE[S.ease]||EASE.normal;return wild&&!S.beacons&&S.ease!=='hard'?{...e,foe:e.foe*.72,me:e.me*1.08}:e;};
