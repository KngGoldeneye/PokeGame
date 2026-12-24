// cost = Glow spent. cat: might (atk/def), spirit (spi/res), or aid.
// fx: status{id,ch}, foe/self stage changes, heal, drain, recoil, first (priority), sky, crit, hits, brace, glow, foeGlow
const M=(id,name,type,cat,pow,acc,cost,vfx,desc,fx={})=>[id,{id,name,type,cat,pow,acc,cost,vfx,desc,...fx}];
export const MOVES=Object.fromEntries([
 // free basics – every glim has at least one
 M('nudge','Nudge','stone','might',32,100,0,'strike','A sturdy shove.'),
 M('singe','Singe','ember','spirit',32,100,0,'bolt','A lick of heat.'),
 M('spritz','Spritz','tide','spirit',32,100,0,'bolt','A quick squirt.'),
 M('leaflick','Leaflick','bloom','might',32,100,0,'slash','A whipping leaf.'),
 M('static','Static Snap','storm','spirit',32,100,0,'zap','A crackling snap.'),
 M('nip','Frostnip','frost','might',32,100,0,'strike','A chilly bite.'),
 M('gloom','Gloomtap','shade','spirit',32,100,0,'bolt','A tap from nowhere.'),
 M('glint','Glint','dawn','spirit',32,100,0,'beam','A flash of morning.'),
 // ember
 M('cinderpounce','Cinder Pounce','ember','might',58,95,2,'strike','A blazing leap that may scorch.',{status:{id:'scorch',ch:.2}}),
 M('kilnbreath','Kiln Breath','ember','spirit',62,95,2,'spray','Oven-hot breath. May scorch.',{status:{id:'scorch',ch:.25}}),
 M('stoke','Stoke','ember','aid',0,100,1,'aura','Raises Might and Spirit.',{self:{atk:1,spi:1}}),
 M('meteorkiln','Falling Kiln','ember','spirit',98,88,4,'rain','Molten bricks tumble from above.',{status:{id:'scorch',ch:.2}}),
 M('flarecharge','Flare Charge','ember','might',92,92,3,'strike','Reckless and burning. Hurts the user too.',{recoil:.2}),
 // tide
 M('undertow','Undertow','tide','might',58,95,2,'wave','Drags the foe off balance, lowering Speed.',{foe:{spd:-1},foeCh:.4}),
 M('brinejet','Brine Jet','tide','spirit',62,95,2,'spray','A salty pressure jet.'),
 M('moonpool','Moonpool','tide','aid',0,100,2,'aura','Restores 40% of the user’s health.',{heal:.4}),
 M('kingtide','King Tide','tide','spirit',96,90,4,'wave','The whole sea stands up.'),
 M('riptooth','Riptooth','tide','might',86,95,3,'slash','A tearing bite with a high critical rate.',{crit:.25}),
 // bloom
 M('thornlash','Thorn Lash','bloom','might',58,95,2,'slash','Barbed vines. May snare.',{status:{id:'snare',ch:.25}}),
 M('pollenpop','Pollen Pop','bloom','spirit',54,95,2,'burst','A sneezy blast. May cause drowse.',{status:{id:'drowse',ch:.15}}),
 M('sapsip','Sap Sip','bloom','spirit',48,100,2,'drain','Drinks vitality, healing the user.',{drain:.5}),
 M('lullspore','Lull Spore','bloom','aid',0,72,2,'burst','Sends the foe into a drowse.',{status:{id:'drowse',ch:1}}),
 M('rootrise','Rootrise','bloom','might',94,90,4,'quake','Ancient roots heave through the ground.',{status:{id:'snare',ch:.3}}),
 // storm
 M('quickspark','Quickspark','storm','might',40,100,1,'strike','Always strikes first.',{first:1}),
 M('forkbolt','Forkbolt','storm','spirit',62,95,2,'zap','Forked lightning. May jolt.',{status:{id:'jolt',ch:.25}}),
 M('tailwind','Tailwind','storm','aid',0,100,1,'aura','Sharply raises Speed.',{self:{spd:2}}),
 M('thunderhead','Thunderhead','storm','spirit',98,85,4,'zapstorm','A towering cloud lets go.',{status:{id:'jolt',ch:.3}}),
 M('galeclaw','Gale Claw','storm','might',84,95,3,'slash','Wind-sharp claws. Often critical.',{crit:.25}),
 // stone
 M('rubble','Rubble Toss','stone','might',58,95,2,'throw','Lobs a boulder.'),
 M('burrow','Burrow Bash','stone','might',64,92,2,'quake','Erupts from under the foe.'),
 M('hunker','Hunker','stone','aid',0,100,1,'aura','Sharply raises Guard.',{self:{def:2}}),
 M('gritwave','Grit Wave','stone','spirit',72,95,3,'spray','A storm of sand that lowers accuracy of thought — and Spirit.',{foe:{spi:-1},foeCh:.5}),
 M('monolith','Monolith','stone','might',102,85,4,'throw','Drops a standing stone. It stops standing.'),
 // frost
 M('icicle','Icicle Volley','frost','might',22,95,2,'shards','Hits two to four times.',{hits:[2,4]}),
 M('coldsnap','Cold Snap','frost','spirit',60,95,2,'spray','Freezing air. May chill.',{status:{id:'chill',ch:.3}}),
 M('rimecoat','Rime Coat','frost','aid',0,100,1,'aura','Raises Guard and Ward.',{self:{def:1,res:1}}),
 M('whiteout','Whiteout','frost','spirit',96,88,4,'rain','Everything goes quiet and white.',{status:{id:'chill',ch:.4}}),
 M('glacierhorn','Glacier Horn','frost','might',88,94,3,'strike','A charge like a calving iceberg.'),
 // shade
 M('dreadgaze','Dread Gaze','shade','aid',0,90,1,'eyes','Fills the foe with dread.',{status:{id:'dread',ch:1}}),
 M('nightbite','Nightbite','shade','might',60,95,2,'slash','Teeth out of the dark.',{status:{id:'dread',ch:.2}}),
 M('siphon','Glow Siphon','shade','spirit',46,100,1,'drain','Steals one Glow from the foe.',{foeGlow:-1,glow:1}),
 M('eclipse','Little Eclipse','shade','spirit',94,90,4,'implode','Swallows the light around the foe.',{status:{id:'dread',ch:.3}}),
 M('umbralrush','Umbral Rush','shade','might',80,100,3,'strike','Slips through shadow to strike first.',{first:1}),
 // dawn
 M('daybeam','Daybeam','dawn','spirit',62,96,2,'beam','A clean line of sunrise.'),
 M('halo','Halo','dawn','aid',0,100,2,'aura','Heals a little and clears ailments.',{heal:.25,cleanse:true}),
 M('sunpeck','Sunpeck','dawn','might',58,96,2,'strike','A bright, precise jab.',{crit:.15}),
 M('chorus','Morning Chorus','dawn','aid',0,100,1,'aura','Raises Spirit and Speed.',{self:{spi:1,spd:1}}),
 M('firstlight','First Light','dawn','spirit',100,90,4,'beamstorm','The very first morning, briefly returned.'),
 // volleys, showpieces and five-Glow finishers
 M('sparkler','Sparkler Volley','ember','spirit',21,96,2,'barrage','A fizzing handful, two to four hits.',{hits:[2,4]}),
 M('emberwheel','Ember Wheel','ember','might',78,95,3,'tornado','A spinning column of fire. May scorch.',{status:{id:'scorch',ch:.3}}),
 M('sunforge','Sunforge','ember','spirit',120,88,5,'meteor','Hammers a small sun flat.',{status:{id:'scorch',ch:.4}}),
 M('bubblebarrage','Bubble Barrage','tide','spirit',21,96,2,'barrage','Hard little bubbles, two to four hits.',{hits:[2,4]}),
 M('whirlspout','Whirlspout','tide','spirit',78,95,3,'tornado','Spins the foe dizzy, lowering Speed.',{foe:{spd:-1},foeCh:.6}),
 M('abysscall','Abyss Call','tide','spirit',118,88,5,'blackhole','Something very deep answers.'),
 M('seedstorm','Seed Storm','bloom','might',21,96,2,'barrage','Two to four stinging seeds.',{hits:[2,4]}),
 M('brambleburst','Bramble Burst','bloom','might',78,95,3,'spikes','Thorns leap from the soil. May snare.',{status:{id:'snare',ch:.3}}),
 M('heartwood','Heartwood','bloom','spirit',112,90,5,'pillar','A whole tree’s life at once. Heals the user a little.',{drain:.25}),
 M('arcdash','Arc Dash','storm','might',72,98,3,'dash','Three strikes in one blink. Goes first.',{first:1}),
 M('stormcage','Storm Cage','storm','spirit',78,95,3,'cage','Bars of lightning. May jolt.',{status:{id:'jolt',ch:.4}}),
 M('skysplitter','Skysplitter','storm','spirit',120,86,5,'zapstorm','The sky comes apart at the seam.',{status:{id:'jolt',ch:.3}}),
 M('pebblespray','Pebble Spray','stone','might',21,96,2,'barrage','Two to four sharp stones.',{hits:[2,4]}),
 M('fangrock','Standing Fangs','stone','might',80,94,3,'spikes','A jaw of rock snaps shut.',{crit:.15}),
 M('landslide','Long Landslide','stone','might',120,86,5,'meteor','Most of a hill, delivered by air.'),
 M('sleetspin','Sleetspin','frost','might',78,95,3,'tornado','A whirl of ice. May chill.',{status:{id:'chill',ch:.35}}),
 M('frostbloom','Frostbloom','frost','spirit',78,95,3,'spikes','Ice flowers open all at once.',{status:{id:'chill',ch:.3}}),
 M('stillwinter','Still Winter','frost','spirit',118,88,5,'pillar','A silence you can see.',{status:{id:'chill',ch:.6}}),
 M('duskneedles','Dusk Needles','shade','spirit',21,96,2,'barrage','Two to four slivers of dark.',{hits:[2,4]}),
 M('gravewell','Gravewell','shade','spirit',78,95,3,'blackhole','Pulls the foe inward. May cause dread.',{status:{id:'dread',ch:.35}}),
 M('longnight','The Long Night','shade','spirit',120,88,5,'blackhole','No stars. No edges.',{status:{id:'dread',ch:.6}}),
 M('nineray','Nine Rays','dawn','spirit',21,96,2,'barrage','Two to four darts of light.',{hits:[2,4]}),
 M('sunlance','Sunlance','dawn','might',78,96,3,'dash','A charge along a sunbeam.',{crit:.15}),
 M('daybreak','Daybreak','dawn','spirit',120,88,5,'pillar','Morning, all of it, right here.'),
]);
// every glim picks these up from its own types as it grows
export const TYPE_MOVES={ember:['sparkler','emberwheel','sunforge'],tide:['bubblebarrage','whirlspout','abysscall'],bloom:['seedstorm','brambleburst','heartwood'],storm:['quickspark','stormcage','skysplitter'],stone:['pebblespray','fangrock','landslide'],frost:['icicle','frostbloom','stillwinter'],shade:['duskneedles','gravewell','longnight'],dawn:['nineray','sunlance','daybreak']};
export const EXTRA={storm:'arcdash',frost:'sleetspin'};
export const STATUS={
  scorch:{name:'Scorched',color:'#ff6b3d',line:'is scorched!'},
  snare:{name:'Snared',color:'#5fbf4a',line:'is snared by roots!'},
  jolt:{name:'Jolted',color:'#e0a800',line:'is jolted!'},
  chill:{name:'Chilled',color:'#49bccc',line:'is chilled to the core!'},
  dread:{name:'Dreading',color:'#8a63c9',line:'is filled with dread!'},
  drowse:{name:'Drowsing',color:'#8895ad',line:'nods off…'},
};
export const TRAITS={
  hearty:{name:'Hearty',desc:'Recovers a little health each turn.'},
  kindled:{name:'Kindled',desc:'Starts battle with 1 extra Glow.'},
  thickhide:{name:'Thick Hide',desc:'Takes 12% less Might damage.'},
  warded:{name:'Warded',desc:'Takes 12% less Spirit damage.'},
  keen:{name:'Keen',desc:'Critical hits land more often.'},
  clearhead:{name:'Clear Head',desc:'Shrugs off ailments half the time.'},
  underdog:{name:'Underdog',desc:'Hits 30% harder below a third of its health.'},
  thorny:{name:'Thorny',desc:'Attackers that strike with Might take damage.'},
  swiftwake:{name:'Swift Wake',desc:'Speed rises when it enters battle.'},
  gloweater:{name:'Glow Eater',desc:'Gains 1 Glow after knocking out a foe.'},
};
