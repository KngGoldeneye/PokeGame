// One signature attack and one way of moving for every glim.
// id | attack | type | m(ight)/s(pirit) | effect | body action | prop | pattern | description | how it moves | freq hop roll pitch yaw sway squash | trick | pace
const ROWS=`
fernip|Mossball Tumble|bloom|m|snare|roll|leaf|crown|Curls into its fleece and bowls the foe over.|Trots with a springy, woolly bounce|1.1 .1 .05 .06 0 0 .06|none|steady
bramblam|Orchard Buck|bloom|m|def-|charge|petal|fan|Butts so hard that blossom falls.|Prances, tossing its horns at every step|1 .13 .03 .14 .06 0 .03|rear|steady
verdauroch|Hillfall|stone|m|snare|stomp|slab|giant|Lifts a piece of the hill it carries. Then lets go.|Lumbers slowly, like a hill going for a walk|.45 .02 .07 .03 0 .05 .03|none|creep
skiffle|Raincloud Belly-flop|storm|m|jolt|leap|cloud|rain|Jumps on a passing cloud until it goes off.|Skips along and sometimes turns a somersault|1.4 .16 .1 0 .1 0 .07|tumble|hops
squallow|Stormsurf|storm|s|spd+|glide|cloud|line|Rides its own squall straight through the foe.|Leans and carves as if surfing the ground|.7 .04 .22 0 .22 .16 0|none|surge
maelutra|Eye of the Maelstrom|storm|s|jolt|spin|cloud|spiral|Stands in the calm. Everything else does not.|Rolls its shoulders and prowls like weather coming in|.6 .03 .12 .04 .14 .06 .02|none|steady
nubmole|Pebble Pile-up|stone|m|def+|rear|stone|chain|Its best stones, thrown in order of preference.|Shuffles along, stopping to sniff|1.3 .02 .12 .08 0 0 .02|stalk|stopgo
dolmole|Gate Slam|stone|m|spd-|burrow|slab|wall|Pops up behind you and shuts the gate.|Marches with heavy, even stomps|.8 .06 .1 .1 0 0 .08|none|steady
henjarl|Solstice Ring|stone|m|chill|stomp|slab|crown|The stones line up. So does the sun.|Takes slow giant steps that shake the ground|.42 .09 .09 .05 0 0 .1|none|creep
larklet|Dawn Hiccup|dawn|s|none|hop|feather|fan|One very loud, very early note.|Hops about in quick little pairs|2 .2 0 .12 .05 0 .09|none|hops
solark|Sunrise Stoop|dawn|m|scorch|dive|feather|column|Drops out of the sun at breakfast time.|Struts proudly with its chest out|.9 .04 .06 -.06 .16 0 .02|twirl|steady
thimbug|Helmet Headbutt|bloom|m|def+|charge|petal|wall|The flower is tougher than it looks.|Inches forward, bunching up and stretching out|.8 .03 0 .04 0 0 .24|none|creep
bramblewing|Petal Gale|bloom|s|drowse|hover|petal|spiral|A whole spring at once, at speed.|Flutters in loose figure eights|.6 .16 .16 .05 .3 .32 0|none|surge
pollywisp|Lamp Bump|tide|m|dread|charge|bubble|orbit|Bonks you with the bright bit.|Wobbles along nose first, always about to tip over|1.5 .05 .22 .14 0 .08 .05|none|steady
dandebun|Fluff Bomb|bloom|m|drowse|leap|seed|column|Sheds its whole tail in your face.|Bounds in long, high leaps|.9 .42 0 .2 0 0 .12|none|burst
capling|Spore Stomp|bloom|s|drowse|hop|orb|crown|Jumps once. The ground sneezes.|Tiptoes, freezing whenever it is looked at|1.8 .03 .05 0 .08 0 .02|shiver|stopgo
toadstoic|Old Grudge Bloom|shade|s|dread|rear|orb|giant|A single spore it has been saving since last winter.|Sways from foot to foot like a grumpy uncle|.55 0 .18 0 .05 .06 .02|none|creep
gloamlet|Moon Blink|shade|s|dread|blink|moon|orbit|Closes both eyes. The lights go out.|Bobs and tilts its head right round to look|1.1 .1 .2 0 .24 0 .03|none|hops
noctreign|Royal Decree|shade|s|jolt|hover|feather|rain|The court has reached its verdict.|Stalks low with its wings half open|.65 .03 .04 .12 .1 0 -.04|stalk|steady
spindlet|Hammock Trap|shade|m|snare|coil|thread|wall|You looked tired. Lie down.|Scuttles in sudden darts|2.4 .02 .05 0 .16 .05 0|none|burst
loomatron|Final Thread|shade|m|snare|leap|needle|crown|Finishes the pattern with you in it.|Creeps high on its legs, tapping as it goes|.7 .07 .04 .05 .08 .1 .05|stalk|creep
pinchpot|Teapot Tantrum|tide|s|scorch|spin|drop|fan|It was still hot.|Sidles sideways like it owes you money|1.8 .03 .08 0 0 .06 0|sidle|zig
bastillobster|Siege Pincer|stone|m|def-|charge|brick|wall|Lowers the drawbridge on you.|Trundles sideways like a siege tower|.7 .02 .05 0 0 .1 .03|sidle|creep
finnow|Rooftop Skip|tide|m|spd+|leap|drop|chain|Skips off the air like a thrown stone.|Darts, stops, then darts again|2.2 .04 .06 .05 .28 .12 0|none|burst
marlance|Lighthouse Duel|tide|m|crit|glide|needle|line|En garde.|Swims loops and barrel rolls at full speed|1.2 .08 .1 .1 .1 .06 0|loop|surge
jellume|Hum of Comfort|dawn|s|drowse|hover|bubble|column|You feel much better, and also very sleepy.|Pulses upward and drifts back down|.75 .3 .04 0 .06 .05 .16|none|surge
medusolace|Chandelier Fall|tide|s|dread|rear|gem|rain|Beautiful. Heavy.|Waltzes, turning slowly as it floats|.5 .14 .08 0 .1 .26 .08|twirl|steady
lanterneel|Harbour Lights|storm|s|jolt|coil|orb|line|Little lamps lead you somewhere very electric.|Ripples along like a ribbon in a current|1.1 .05 .08 .05 .1 .3 0|none|steady
bogglet|Puddle Ambush|tide|m|spd-|burrow|drop|column|That was not a puddle.|Squelches flat, then springs back up|1 .12 0 0 .04 0 .3|none|hops
boghemoth|Marsh Gets Up|tide|m|spd-|leap|reed|line|The whole marsh stands, then sits.|Wades as if always knee-deep in mud|.4 .03 .14 .09 0 .08 .06|none|creep
slitherose|Compliment Snap|bloom|m|crit|coil|petal|chain|It heard what you did not say.|Weaves in tight, showy curves|1.7 .02 .06 0 .14 .18 0|none|steady
briaraconda|Labelled Grudges|bloom|m|snare|charge|needle|spiral|One thorn for every slight. There are many.|Sidewinds with its head held perfectly still|.8 .03 .03 0 .5 .42 0|none|zig
sandglum|Late Again|ember|s|spd-|blink|grain|rain|Everything it is late for lands at once.|Teeters forward and catches itself each time|1 .03 .26 .12 0 .05 0|blink|stopgo
hourlorn|Stolen Hour|ember|s|dread|spin|hand|orbit|You will not be getting it back.|Turns itself over like clockwork|.5 .1 0 0 .05 .06 0|flip|steady
kilncub|Bun in the Oven|ember|s|scorch|rear|brick|fan|Freshly baked and thrown.|Romps along with its bottom in the air|1.3 .12 .1 .2 .05 0 .06|none|burst
bearnace|Chimney Fire|ember|m|scorch|stomp|flame|column|Someone forgot to sweep.|Barrels forward, head down and huffing|.75 .05 .11 .15 0 .03 .05|none|surge
smeltle|Slag Spit|ember|s|scorch|hop|flame|chain|Horseshoes, mostly.|Clanks along, a beat late on every step|.95 .05 .15 .03 .1 0 0|none|stopgo
forgeheart|The Overdue Sword|ember|m|def-|rear|sword|giant|Four hundred years late. Worth the wait.|Swings its arms like hammers at each step|.5 .04 .06 .13 .16 0 .04|none|creep
sootmoth|Smoke Ring Waltz|ember|s|dread|spin|ring|chain|Blows rings. The rings are on fire.|Circles dizzily as if around a lamp|1 .12 .2 0 .2 .4 0|none|zig
pyralume|Laundry Day|ember|s|scorch|hover|flame|wall|One wingbeat. Everything is dry now.|Glides in long, slow swoops|.42 .34 .12 .14 .08 .16 0|none|surge
fawnfrost|Unmelting Step|frost|s|chill|leap|gem|line|Every hoofprint is a small winter.|Picks its way along on nervous, high steps|1.6 .14 .02 .05 .05 0 .02|none|burst
aurorelk|Aurora Crown|frost|s|chill|rear|veil|crown|Shakes the northern lights loose.|Paces with slow, regal bows of the head|.55 .07 .02 .09 .03 0 .01|rear|steady
shardling|Icicle Hop|frost|m|chill|leap|gem|giant|Remembers how it fell. Does it again.|Hops stiffly without bending anything|1.2 .24 .03 0 .03 0 0|none|hops
hailith|One Metre a Year|frost|m|def+|stomp|gem|wall|This year’s metre, all at once.|Grinds forward in heavy jerks|.6 .02 .03 .05 0 0 .02|shiver|stopgo
rimewyrm|Late for the Blizzard|frost|s|chill|glide|cloud|spiral|It was rushing somewhere. You were in the way.|Surges in great coiling waves|.7 .22 .1 .16 .12 .24 0|none|surge
nullkin|Borrowed Light|shade|s|drain|blink|orb|fan|It only wants to remember what it felt like.|Flickers out and reappears a step ahead|1.2 .02 .06 .06 .05 .05 0|blink|burst
umbrarch|Every Name It Swallowed|shade|m|dread|blink|sword|orbit|It says them all, very quietly.|Glides upright without moving its feet|.35 .06 .02 .1 .04 .04 0|none|steady
vesperoth|The Last Evening|shade|s|dread|coil|moon|giant|The sun goes down on you personally.|Pours itself along like nightfall|.4 .14 .08 .08 .2 .34 0|none|surge
solenne|Every Morning Since|dawn|s|heal|hover|sun|column|All of them. Every single one.|Canters on the air just above the ground|.8 .26 .02 .12 .02 0 .02|none|steady`;
const FX={snare:{status:{id:'snare',ch:.35}},jolt:{status:{id:'jolt',ch:.35}},scorch:{status:{id:'scorch',ch:.35}},chill:{status:{id:'chill',ch:.4}},dread:{status:{id:'dread',ch:.4}},drowse:{status:{id:'drowse',ch:.22}},'def-':{foe:{def:-1},foeCh:.6},'spd-':{foe:{spd:-1},foeCh:.7},'def+':{self:{def:1}},'spd+':{self:{spd:1}},crit:{crit:.25},drain:{drain:.35},heal:{heal:.12},none:{}};
export const SIG={};
for(const r of ROWS.trim().split('\n')){const[id,name,type,cat,fx,act,prop,pat,desc,gait,n,trick,pace]=r.split('|');const[f,h,rl,p,y,x,s]=n.split(' ').map(Number);
  SIG[id]={name,type,cat:cat==='m'?'might':'spirit',fx:FX[fx],act,prop,pat,desc,gait,g:{f,h,r:rl,p,y,x,s,trick,pace}};}
export const sigId=id=>'sig_'+id;
// speed multiplier for a wild glim's stroll, so each covers ground in its own rhythm
export const PACE={steady:()=>1,creep:t=>.62+.25*Math.max(0,Math.sin(t*2.6)),surge:t=>1+.6*Math.sin(t*1.8),burst:t=>Math.sin(t*2.1)>.1?1.8:.2,stopgo:t=>Math.sin(t*1.5)>-.2?1.15:.02,hops:t=>.35+1.3*Math.abs(Math.sin(t*3.4)),zig:()=>1};
