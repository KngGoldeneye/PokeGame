import {MOVES,TYPE_MOVES,EXTRA} from './moves.js';
import {SIG,sigId} from './signatures.js';
// look: consumed by models/creature.js
// learn: [level, move]
const list=[]; 
const S=(id,name,types,plan,look,base,trait,learn,o={})=>list.push({no:list.length+1,id,name,types,look:{plan,...look},base:{hp:base[0],atk:base[1],def:base[2],spi:base[3],res:base[4],spd:base[5]},trait,learn,catch:.45,mood:'calm',...o});
// ---- starters
S('fernip','Fernip',['bloom'],'quad',{main:'#f4ecd2',belly:'#fff9e8',accent:'#5da84a',dark:'#54442f',horns:'curl',tail:'puff',back:'wool',ears:'flop',size:.75},[58,58,55,48,52,49],'thorny',
 [[1,'leaflick'],[1,'nudge'],[6,'thornlash'],[10,'hunker'],[15,'rubble']],{evolve:['bramblam',15],desc:'Its fleece is really moss. On warm mornings it steams gently and smells of rain.'});
S('bramblam','Bramblam',['bloom'],'quad',{main:'#e6dfbd',belly:'#f8f2da',accent:'#3f8f45',dark:'#4a3a28',horns:'curl',tail:'puff',back:'wool',ears:'flop',flower:'#ff8fb0',size:1},[72,74,72,56,64,60],'thorny',
 [[1,'leaflick'],[1,'nudge'],[6,'thornlash'],[10,'hunker'],[15,'rubble'],[20,'lullspore'],[26,'burrow']],{evolve:['verdauroch',32],desc:'Knocks its horns against old trees to hear how they are feeling.',catch:.2});
S('verdauroch','Verdauroch',['bloom','stone'],'quad',{main:'#cfc79b',belly:'#efe6c4',accent:'#2f7a3e',dark:'#3a3024',horns:'great',tail:'puff',back:'garden',ears:'flop',flower:'#ffd34d',size:1.4,bulk:1.2},[95,102,98,64,80,66],'thorny',
 [[1,'leaflick'],[1,'nudge'],[6,'thornlash'],[10,'hunker'],[15,'rubble'],[20,'lullspore'],[26,'burrow'],[34,'rootrise'],[42,'monolith']],{desc:'A walking hillside. Whole families of birds ride along for generations.',catch:.1});
S('skiffle','Skiffle',['storm'],'biped',{main:'#4d6fb3',belly:'#fdf1cf',accent:'#ffd23e',dark:'#26365f',ears:'round',tail:'paddle',snout:'short',mark:'bolt',size:.7},[50,52,44,60,48,66],'swiftwake',
 [[1,'static'],[1,'spritz'],[6,'forkbolt'],[10,'quickspark'],[15,'brinejet']],{evolve:['squallow',15],desc:'A river otter that naps on rainclouds. Wakes up somewhere else and is delighted.'});
S('squallow','Squallow',['storm'],'biped',{main:'#3f5fa6',belly:'#fdf1cf',accent:'#ffc21f',dark:'#1f2d54',ears:'round',tail:'paddle',snout:'short',mark:'bolt',scarf:'#ff7a59',size:.95},[64,64,56,78,60,82],'swiftwake',
 [[1,'static'],[1,'spritz'],[6,'forkbolt'],[10,'quickspark'],[15,'brinejet'],[20,'tailwind'],[26,'galeclaw']],{evolve:['maelutra',32],desc:'Surfs the leading edge of storms, whooping.',catch:.2});
S('maelutra','Maelutra',['storm','tide'],'biped',{main:'#304c91',belly:'#f6ecd0',accent:'#ffb400',dark:'#172343',ears:'round',tail:'paddle',snout:'short',mark:'bolt',mane:'cloud',size:1.4},[80,82,70,104,78,102],'swiftwake',
 [[1,'static'],[1,'spritz'],[6,'forkbolt'],[10,'quickspark'],[15,'brinejet'],[20,'tailwind'],[26,'galeclaw'],[34,'thunderhead'],[42,'kingtide']],{desc:'Sailors leave out dried fish for it, and the weather is usually fair.',catch:.1});
S('nubmole','Nubmole',['stone'],'biped',{main:'#8d6a55',belly:'#d9b99a',accent:'#9aa7ad',dark:'#46332a',snout:'star',claws:true,back:'pebbles',tail:'nub',size:.7,bulk:1.2,squint:true},[62,62,62,40,48,40],'thickhide',
 [[1,'nudge'],[1,'nip'],[6,'rubble'],[10,'hunker'],[15,'coldsnap']],{evolve:['dolmole',15],desc:'Collects flat stones and stacks them. Will not explain why.'});
S('dolmole','Dolmole',['stone'],'biped',{main:'#7b5b4a',belly:'#cfae8e',accent:'#8b9aa2',dark:'#3b2b24',snout:'star',claws:true,back:'slabs',tail:'nub',size:1,bulk:1.25,squint:true},[78,78,82,48,60,46],'thickhide',
 [[1,'nudge'],[1,'nip'],[6,'rubble'],[10,'hunker'],[15,'coldsnap'],[20,'burrow'],[26,'gritwave']],{evolve:['henjarl',32],desc:'Builds little stone gates in fields. Walking through one is said to be lucky.',catch:.2});
S('henjarl','Henjarl',['stone','frost'],'biped',{main:'#665049',belly:'#bfa693',accent:'#7f97a5',dark:'#2f2422',snout:'star',claws:true,back:'henge',tail:'nub',size:1.45,bulk:1.35,squint:true},[102,104,108,58,82,48],'thickhide',
 [[1,'nudge'],[1,'nip'],[6,'rubble'],[10,'hunker'],[15,'coldsnap'],[20,'burrow'],[26,'gritwave'],[34,'glacierhorn'],[42,'monolith']],{desc:'The ring on its back tells the season to the hour.',catch:.1});
// ---- meadow
S('larklet','Larklet',['dawn'],'bird',{main:'#ffd9a0',belly:'#fff6e0',accent:'#ff8f7a',dark:'#7a4a35',beak:'#f29b2e',crest:'tuft',tailf:'fan',size:.6},[44,48,42,50,46,62],'keen',
 [[1,'glint'],[4,'sunpeck'],[9,'chorus'],[14,'daybeam']],{evolve:['solark',16],desc:'Sings one minute before sunrise. Clocks are set by it.',catch:.7,mood:'shy'});
S('solark','Solark',['dawn'],'bird',{main:'#ffb765',belly:'#fff1d2',accent:'#ff6f7d',dark:'#6d3b2b',beak:'#e8842a',crest:'sun',tailf:'long',size:1},[66,70,60,84,70,92],'keen',
 [[1,'glint'],[4,'sunpeck'],[9,'chorus'],[14,'daybeam'],[24,'halo'],[36,'firstlight']],{desc:'Carries a spare scrap of sunrise in its crest for emergencies.',catch:.25});
S('thimbug','Thimbug',['bloom'],'bug',{main:'#b6d957',belly:'#eef7c0',accent:'#ff7fa5',dark:'#41542a',shell:'thimble',size:.55},[48,48,58,42,46,38],'hearty',
 [[1,'leaflick'],[4,'pollenpop'],[9,'hunker'],[14,'sapsip']],{evolve:['bramblewing',14],desc:'Wears a fallen flower as a helmet and takes it very seriously.',catch:.75});
S('bramblewing','Bramblewing',['bloom','dawn'],'bug',{main:'#8fc24a',belly:'#f3f7c8',accent:'#ff6f9f',dark:'#36482a',shell:'petal',wings:'#ffd1e2',fly:true,size:.9},[66,58,66,82,76,74],'hearty',
 [[1,'leaflick'],[4,'pollenpop'],[9,'hunker'],[14,'sapsip'],[20,'daybeam'],[28,'lullspore'],[36,'firstlight']],{desc:'Meadows it naps in bloom twice the following spring.',catch:.3});
S('pollywisp','Pollywisp',['tide'],'fish',{main:'#5bb8d8',belly:'#d7f5f2',accent:'#ffe27a',dark:'#205a75',lure:true,fins:'soft',size:.55},[52,42,44,56,52,48],'kindled',
 [[1,'spritz'],[7,'brinejet'],[11,'moonpool'],[14,'glint']],{evolve:['lanterneel',18],desc:'Its tail-light flickers when it is thinking. It flickers rarely.',catch:.7});
S('dandebun','Dandebun',['bloom','storm'],'quad',{main:'#f2d06b',belly:'#fff5cf',accent:'#7bb04b',dark:'#6b4c1e',ears:'long',tail:'dandelion',back:'none',size:.6},[50,56,44,50,46,72],'swiftwake',
 [[1,'leaflick'],[5,'quickspark'],[10,'tailwind'],[16,'thornlash'],[24,'galeclaw'],[34,'rootrise']],{desc:'Loses its tail in a stiff breeze and grows forty more bunnies’ worth of rumours.',catch:.6,mood:'shy'});
// ---- thicket
S('capling','Capling',['bloom','shade'],'biped',{main:'#efe0c8',belly:'#fff6e4',accent:'#c8553d',dark:'#5a3d3d',cap:'round',tail:'none',size:.65},[56,48,54,56,56,34],'clearhead',
 [[1,'leaflick'],[5,'gloom'],[9,'lullspore'],[14,'sapsip']],{evolve:['toadstoic',20],desc:'Stands perfectly still when frightened, which works better than you would think.',catch:.6});
S('toadstoic','Toadstoic',['bloom','shade'],'biped',{main:'#e2cfb2',belly:'#fdf0d8',accent:'#a83c3c',dark:'#452f35',cap:'wide',tail:'none',size:1.2,bulk:1.2},[88,72,82,86,82,40],'clearhead',
 [[1,'leaflick'],[5,'gloom'],[9,'lullspore'],[14,'sapsip'],[22,'dreadgaze'],[30,'eclipse'],[38,'rootrise']],{desc:'Has seen worse winters than this one, and will tell you so.',catch:.25});
S('gloamlet','Gloamlet',['shade'],'bird',{main:'#6c5a9c',belly:'#d8cdf0',accent:'#ffd166',dark:'#2c2349',beak:'#e9b44c',crest:'horns',tailf:'short',bigeyes:true,size:.65},[50,52,46,60,54,60],'keen',
 [[1,'gloom'],[6,'dreadgaze'],[11,'nightbite'],[16,'siphon']],{evolve:['noctreign',22],desc:'Its eyes are two small moons. They wax and wane.',catch:.55,night:true});
S('noctreign','Noctreign',['shade','storm'],'bird',{main:'#4b3b7d',belly:'#c5b6ea',accent:'#ffc64a',dark:'#1d1636',beak:'#d99a30',crest:'crown',tailf:'long',bigeyes:true,size:1.15},[76,82,66,92,74,88],'keen',
 [[1,'gloom'],[6,'dreadgaze'],[11,'nightbite'],[16,'siphon'],[24,'forkbolt'],[32,'umbralrush'],[40,'eclipse']],{desc:'Holds court on dead branches. Attendance is mandatory.',catch:.2,night:true});
S('spindlet','Spindlet',['shade'],'bug',{main:'#7a5c86',belly:'#e3cfe6',accent:'#67d6b0',dark:'#33243c',legs:'long',shell:'spool',size:.6},[46,58,50,44,46,58],'keen',
 [[1,'gloom'],[5,'thornlash'],[10,'nightbite'],[15,'tailwind']],{evolve:['loomatron',21],desc:'Knits tiny hammocks and gets furious if nobody uses them.',catch:.6});
S('loomatron','Loomatron',['shade','bloom'],'bug',{main:'#5b4170',belly:'#d9bfe0',accent:'#48c79c',dark:'#241733',legs:'long',shell:'spool',crown:true,size:1.1},[74,92,76,64,70,76],'keen',
 [[1,'gloom'],[5,'thornlash'],[10,'nightbite'],[15,'tailwind'],[24,'dreadgaze'],[30,'umbralrush'],[38,'rootrise']],{desc:'Weaves fog into curtains. The Thicket is mostly her work.',catch:.25,mood:'fierce'});
// ---- coast
S('pinchpot','Pinchpot',['tide','stone'],'bug',{main:'#e8764f',belly:'#ffe0bd',accent:'#6fb7a8',dark:'#6a2c1c',shell:'pot',pincers:true,size:.7},[54,62,72,38,46,34],'thickhide',
 [[1,'spritz'],[1,'nudge'],[8,'rubble'],[14,'hunker'],[19,'undertow']],{evolve:['bastillobster',26],desc:'Lives in lost crockery. Judges you by your teapot.',catch:.55});
S('bastillobster','Bastillobster',['tide','stone'],'bug',{main:'#cf5136',belly:'#ffd3a6',accent:'#4e8f8a',dark:'#4c1c14',shell:'castle',pincers:true,size:1.25},[82,96,112,52,72,38],'thickhide',
 [[1,'spritz'],[1,'nudge'],[8,'rubble'],[14,'hunker'],[19,'undertow'],[28,'riptooth'],[38,'monolith']],{desc:'A sandcastle that refused to be washed away.',catch:.2,mood:'fierce'});
S('finnow','Finnow',['tide'],'fish',{main:'#4f8fe0',belly:'#eaf4ff',accent:'#ff9d5c',dark:'#1e3f77',fins:'sharp',size:.6},[46,60,44,48,44,74],'swiftwake',
 [[1,'spritz'],[7,'quickspark'],[13,'undertow'],[18,'tailwind']],{evolve:['marlance',25],desc:'Swims through sea spray as easily as sea. Frequently ends up on roofs.',catch:.6,mood:'shy'});
S('marlance','Marlance',['tide','storm'],'fish',{main:'#2f62b8',belly:'#dcecff',accent:'#ffb03b',dark:'#142a57',fins:'sharp',lance:true,size:1.25},[72,98,66,70,64,108],'swiftwake',
 [[1,'spritz'],[7,'quickspark'],[13,'undertow'],[18,'tailwind'],[26,'galeclaw'],[33,'riptooth'],[42,'thunderhead']],{desc:'Duels lighthouses. The lighthouses are ahead.',catch:.2,mood:'fierce'});
S('jellume','Jellume',['tide','dawn'],'float',{main:'#ff9fc6',belly:'#fff0f7',accent:'#8fe3ff',dark:'#8a3e67',bell:true,size:.7},[56,34,48,68,70,46],'warded',
 [[1,'glint'],[1,'spritz'],[9,'brinejet'],[15,'moonpool'],[20,'daybeam']],{evolve:['medusolace',27],desc:'Drifts toward sad people and hums at them until they feel silly.',catch:.5});
S('medusolace','Medusolace',['tide','dawn'],'float',{main:'#f57fb4',belly:'#ffe6f2',accent:'#6fd8ff',dark:'#6e2852',bell:true,crown:true,size:1.25},[86,46,70,100,104,60],'warded',
 [[1,'glint'],[1,'spritz'],[9,'brinejet'],[15,'moonpool'],[20,'daybeam'],[29,'halo'],[37,'kingtide'],[44,'firstlight']],{desc:'A chandelier for the seabed.',catch:.2});
S('lanterneel','Lanterneel',['tide','storm'],'serpent',{main:'#2f8fb0',belly:'#c9f2ea',accent:'#ffe066',dark:'#143f54',lure:true,frill:'fin',size:1},[78,62,64,90,72,72],'kindled',
 [[1,'spritz'],[4,'brinejet'],[9,'moonpool'],[14,'glint'],[20,'forkbolt'],[30,'kingtide'],[38,'thunderhead']],{desc:'Guides lost boats home, or at least somewhere interesting.',catch:.25});
// ---- fen
S('bogglet','Bogglet',['tide','shade'],'biped',{main:'#6f8f5a',belly:'#d5dfa6',accent:'#b28ad6',dark:'#2f3f2c',eyestalk:true,tail:'none',size:.7,bulk:1.2},[66,58,56,52,52,38],'hearty',
 [[1,'spritz'],[1,'gloom'],[12,'undertow'],[17,'nightbite'],[21,'moonpool']],{evolve:['boghemoth',30],desc:'Pretends to be a puddle. Extremely committed to the bit.',catch:.5});
S('boghemoth','Boghemoth',['tide','shade'],'biped',{main:'#4f7048',belly:'#bccb8d',accent:'#9a6cc9',dark:'#1f2d20',eyestalk:true,back:'reeds',tail:'none',size:1.45,bulk:1.4},[120,92,86,72,74,40],'hearty',
 [[1,'spritz'],[1,'gloom'],[12,'undertow'],[17,'nightbite'],[21,'moonpool'],[32,'riptooth'],[41,'eclipse']],{desc:'The marsh gets up and goes for a walk.',catch:.18,mood:'fierce'});
S('slitherose','Slitherose',['bloom','shade'],'serpent',{main:'#4f9a5f',belly:'#e2efc0',accent:'#e8446a',dark:'#1f4530',frill:'petal',size:.75},[52,66,50,60,50,68],'thorny',
 [[1,'leaflick'],[1,'gloom'],[12,'thornlash'],[18,'nightbite'],[22,'sapsip']],{evolve:['briaraconda',31],desc:'Coils in flowerpots and waits to be complimented.',catch:.5});
S('briaraconda','Briaraconda',['bloom','shade'],'serpent',{main:'#2f7349',belly:'#cfe2a4',accent:'#c9254f',dark:'#123021',frill:'petal',thorns:true,size:1.35},[80,102,76,80,68,84],'thorny',
 [[1,'leaflick'],[1,'gloom'],[12,'thornlash'],[18,'nightbite'],[22,'sapsip'],[33,'umbralrush'],[40,'rootrise']],{desc:'Every thorn is a grudge, carefully labelled.',catch:.18,mood:'fierce'});
S('sandglum','Sandglum',['shade','ember'],'float',{main:'#5a4a86',belly:'#efe6ff',accent:'#ff9a4a',dark:'#2b2140',glass:true,size:.65},[44,36,48,74,62,60],'kindled',
 [[1,'gloom'],[1,'singe'],[12,'siphon'],[18,'kilnbreath'],[23,'dreadgaze']],{evolve:['hourlorn',29],desc:'An hourglass lost in the marsh. It is fairly sure it is late.',catch:.45,night:true});
S('hourlorn','Hourlorn',['shade','ember'],'float',{main:'#43336e',belly:'#e6dbff',accent:'#ff8426',dark:'#1d1433',glass:true,arms:true,size:1.25},[70,48,72,110,88,76],'kindled',
 [[1,'gloom'],[1,'singe'],[12,'siphon'],[18,'kilnbreath'],[23,'dreadgaze'],[31,'eclipse'],[40,'meteorkiln']],{desc:'Turns itself over at midnight and lives the day again, slightly better.',catch:.18,night:true});
// ---- cinder
S('kilncub','Kilncub',['ember'],'quad',{main:'#a8503a',belly:'#ffcf8a',accent:'#ff8a2a',dark:'#4a1d18',ears:'round',tail:'nub',back:'vents',size:.8,bulk:1.2},[64,66,62,52,50,42],'underdog',
 [[1,'singe'],[1,'nudge'],[14,'cinderpounce'],[20,'stoke'],[24,'rubble']],{evolve:['bearnace',34],desc:'Warm enough to bake on. Hikers do.',catch:.45});
S('bearnace','Bearnace',['ember','stone'],'quad',{main:'#7f3529',belly:'#ffb765',accent:'#ff7414',dark:'#331212',ears:'round',tail:'nub',back:'chimneys',size:1.45,bulk:1.35},[98,108,92,70,68,54],'underdog',
 [[1,'singe'],[1,'nudge'],[14,'cinderpounce'],[20,'stoke'],[24,'rubble'],[35,'flarecharge'],[43,'meteorkiln']],{desc:'Hibernates inside volcanoes. The snoring is geological.',catch:.15,mood:'fierce'});
S('smeltle','Smeltle',['ember','stone'],'golem',{main:'#5d5a66',belly:'#8b8795',accent:'#ff9430',dark:'#2c2a33',size:.75},[56,64,78,54,48,32],'thickhide',
 [[1,'nudge'],[1,'singe'],[15,'rubble'],[21,'kilnbreath'],[25,'hunker']],{evolve:['forgeheart',35],desc:'Eats horseshoes. Regrets nothing.',catch:.45});
S('forgeheart','Forgeheart',['ember','stone'],'golem',{main:'#44414f',belly:'#75707f',accent:'#ff7a1a',dark:'#1d1b24',hammer:true,size:1.45},[90,104,118,80,70,36],'thickhide',
 [[1,'nudge'],[1,'singe'],[15,'rubble'],[21,'kilnbreath'],[25,'hunker'],[37,'flarecharge'],[45,'monolith']],{desc:'Still finishing a sword someone ordered four hundred years ago.',catch:.15,mood:'fierce'});
S('sootmoth','Sootmoth',['ember'],'bug',{main:'#6d6470',belly:'#e8ddd2',accent:'#ff7b3a',dark:'#2d2630',fuzzy:true,wings:'#d98a5a',fly:true,size:.7},[50,40,46,72,60,66],'clearhead',
 [[1,'singe'],[14,'kilnbreath'],[20,'tailwind'],[24,'siphon']],{evolve:['pyralume',33],desc:'Is the flame that other moths are drawn to. Finds this exhausting.',catch:.45});
S('pyralume','Pyralume',['ember','dawn'],'bug',{main:'#f2d7b5',belly:'#fff6e6',accent:'#ff4f3a',dark:'#5a2230',fuzzy:true,wings:'#ff8a4d',fly:true,crown:true,size:1.2},[74,54,68,112,88,94],'clearhead',
 [[1,'singe'],[14,'kilnbreath'],[20,'tailwind'],[24,'siphon'],[34,'daybeam'],[42,'meteorkiln'],[46,'firstlight']],{desc:'One wingbeat dries a week of laundry.',catch:.15});
// ---- frost
S('fawnfrost','Fawnfrost',['frost'],'quad',{main:'#bfe0ee',belly:'#ffffff',accent:'#7fb4ff',dark:'#3b5a78',ears:'leaf',horns:'stub',tail:'puff',back:'spots',lanky:true,size:.85},[56,54,50,64,60,72],'warded',
 [[1,'nip'],[1,'glint'],[16,'coldsnap'],[22,'rimecoat'],[28,'daybeam']],{evolve:['aurorelk',38],desc:'Leaves hoofprints that do not melt until it has forgiven the ground.',catch:.4,mood:'shy'});
S('aurorelk','Aurorelk',['frost','dawn'],'quad',{main:'#9ccbe6',belly:'#f7fdff',accent:'#7dffcf',dark:'#28415f',ears:'leaf',horns:'antler',tail:'puff',back:'spots',lanky:true,size:1.5},[84,86,74,104,94,96],'warded',
 [[1,'nip'],[1,'glint'],[16,'coldsnap'],[22,'rimecoat'],[28,'daybeam'],[39,'glacierhorn'],[45,'whiteout'],[50,'firstlight']],{desc:'The northern lights snag on its antlers and it has given up removing them.',catch:.12});
S('shardling','Shardling',['frost','stone'],'golem',{main:'#a9dcec',belly:'#e8fbff',accent:'#4fc3e8',dark:'#2d6078',crystal:true,size:.7},[52,68,84,50,50,38],'thickhide',
 [[1,'nip'],[1,'nudge'],[16,'icicle'],[22,'rimecoat'],[27,'rubble']],{evolve:['hailith',37],desc:'An icicle that fell and decided to make the best of it.',catch:.4});
S('hailith','Hailith',['frost','stone'],'golem',{main:'#7cc4de',belly:'#d6f5ff',accent:'#2fa6d8',dark:'#1c4359',crystal:true,hammer:true,size:1.45},[86,112,122,66,72,44],'thickhide',
 [[1,'nip'],[1,'nudge'],[16,'icicle'],[22,'rimecoat'],[27,'rubble'],[38,'glacierhorn'],[46,'monolith']],{desc:'Moves one metre a year unless provoked. Do not provoke it.',catch:.12,mood:'fierce'});
S('rimewyrm','Rimewyrm',['frost','storm'],'serpent',{main:'#dfeefa',belly:'#ffffff',accent:'#5b8cff',dark:'#2f4470',frill:'ice',whiskers:true,size:1.45},[88,90,82,98,84,88],'gloweater',
 [[1,'nip'],[1,'static'],[18,'coldsnap'],[24,'forkbolt'],[36,'glacierhorn'],[42,'whiteout'],[46,'thunderhead']],{desc:'Blizzards are what it leaves behind when it is late for something.',catch:.14,mood:'fierce'});
// ---- hollow
S('nullkin','Nullkin',['shade'],'biped',{main:'#2b2438',belly:'#4c4163',accent:'#b9f2ff',dark:'#120d1c',hollow:true,ears:'horn',tail:'wisp',size:.8},[60,74,58,74,58,78],'gloweater',
 [[1,'gloom'],[20,'nightbite'],[28,'siphon'],[32,'dreadgaze']],{evolve:['umbrarch',40],desc:'What is left when a glim forgets its own light. It can be reminded.',catch:.35,mood:'fierce'});
S('umbrarch','Umbrarch',['shade','frost'],'biped',{main:'#1f1a2e',belly:'#3d3457',accent:'#8fe9ff',dark:'#0b0813',hollow:true,ears:'horn',tail:'wisp',mane:'shadow',size:1.4},[86,108,80,108,80,98],'gloweater',
 [[1,'gloom'],[20,'nightbite'],[28,'siphon'],[32,'dreadgaze'],[41,'umbralrush'],[45,'eclipse'],[48,'whiteout']],{desc:'Remembers everything the dark ever swallowed, by name.',catch:.12,mood:'fierce'});
S('vesperoth','Vesperoth',['shade','storm'],'serpent',{main:'#2a1c47',belly:'#7a5bb0',accent:'#ff5fa8',dark:'#0f0820',frill:'crown',whiskers:true,thorns:true,hollow:true,size:2},[125,108,100,118,100,92],'warded',
 [[1,'gloom'],[1,'nightbite'],[1,'forkbolt'],[30,'dreadgaze'],[40,'eclipse'],[45,'thunderhead']],{desc:'The last evening of the old world. It only wanted to stay a little longer.',catch:.05,mood:'fierce',legend:true});
S('solenne','Solenne',['dawn','ember'],'quad',{main:'#fff2cf',belly:'#ffffff',accent:'#ffb52e',dark:'#7a4a1c',ears:'leaf',horns:'sun',tail:'flame',back:'spots',lanky:true,wingsb:true,size:1.7},[112,98,96,126,110,106],'hearty',
 [[1,'glint'],[1,'daybeam'],[1,'cinderpounce'],[30,'halo'],[40,'firstlight'],[45,'meteorkiln']],{desc:'The first morning, and every one since.',catch:.08,legend:true});
const grown=new Set(list.filter(s=>s.evolve).map(s=>s.evolve[0]));
for(const s of list){ const g=SIG[s.id],lv=s.legend?3:!s.evolve&&(grown.has(s.id)||s.look.size>1.2)?2:grown.has(s.id)?1:0; // signature: stronger at each stage
  MOVES[sigId(s.id)]={id:sigId(s.id),name:g.name,type:g.type,cat:g.cat,pow:[52,72,96,122][lv],acc:[98,96,94,92][lv],cost:[2,3,4,5][lv],vfx:'sig',desc:g.desc,sig:s.id,...g.fx}; s.learn.push([lv?1:4,sigId(s.id)]);
  const add=(l,m)=>{if(m&&!s.learn.some(x=>x[1]===m))s.learn.push([l,m]);};
  s.types.forEach((t,i)=>{const[a,b,c]=TYPE_MOVES[t];add(8+i*4,a);add(19+i*4,b);add(26+i*4,EXTRA[t]);add(38+i*4,c);});
  if(['fernip','skiffle','nubmole'].includes(s.id))s.learn.find(x=>x[0]===6)[0]=4; // starters open with a real attack
  s.learn.sort((x,y)=>x[0]-y[0]); }
export const SPECIES=Object.fromEntries(list.map(s=>[s.id,s]));
export const SPECIES_LIST=list;
export const STARTERS=['fernip','skiffle','nubmole'];
