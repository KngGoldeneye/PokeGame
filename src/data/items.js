export const ITEMS={
  lantern:{name:'Tin Lantern',kind:'lantern',mult:1,price:60,desc:'Offers a wild glim a place to rest.'},
  brasslantern:{name:'Brass Lantern',kind:'lantern',mult:1.6,price:160,desc:'A brighter wick. 1.6 times as inviting.',tier:1},
  starlantern:{name:'Star Lantern',kind:'lantern',mult:2.4,price:420,desc:'Burns with a splinter of real star. 2.4 times as inviting.',tier:3},
  // specialists: superb with the right glim, plain otherwise
  mosslantern:{name:'Moss Lantern',kind:'lantern',mult:1.3,best:2.6,types:['bloom','stone'],price:200,desc:'Smells of rain. 2.6 times for Bloom and Stone, 1.3 for the rest.',tier:1},
  shelllantern:{name:'Shell Lantern',kind:'lantern',mult:1.4,best:2.9,types:['tide','frost'],price:280,desc:'Hums like the sea. 2.9 times for Tide and Frost, 1.4 for the rest.',tier:2},
  mothlantern:{name:'Moth Lantern',kind:'lantern',mult:1.5,best:3.1,types:['shade','dawn'],night:1,price:360,desc:'Made for the dark. 3.1 times at night or for Shade and Dawn, 1.5 otherwise.',tier:3},
  stormlantern:{name:'Tempest Lantern',kind:'lantern',mult:1.6,best:3.3,types:['storm','ember'],price:460,desc:'Lightning in a jar. 3.3 times for Storm and Ember, 1.6 for the rest.',tier:4},
  sunlantern:{name:'Sunrise Lantern',kind:'lantern',mult:3.5,price:950,desc:'A morning you can carry. 3.5 times as inviting.',tier:5},
  crownlantern:{name:'Crown Lantern',kind:'lantern',mult:5.5,price:2400,desc:'Lit from all six beacons. 5.5 times as inviting, even to legends.',tier:6},
  balm:{name:'Dew Balm',kind:'heal',heal:35,price:50,desc:'Restores 35 health.'},
  bigbalm:{name:'Honey Balm',kind:'heal',heal:90,price:140,desc:'Restores 90 health.',tier:2},
  fullbalm:{name:'Royal Balm',kind:'heal',heal:999,price:380,desc:'Restores all health.',tier:4},
  clarity:{name:'Clarity Drop',kind:'cure',price:60,desc:'Clears any ailment.'},
  emberwick:{name:'Emberwick',kind:'revive',price:300,desc:'Rekindles a fainted glim at half health.',tier:2},
  glowberry:{name:'Glowberry',kind:'glow',glow:3,price:90,desc:'Gives 3 Glow in battle.'},
  sunseed:{name:'Sunseed',kind:'level',price:1500,desc:'Raises a glim by one level.',tier:5},
  starpetal:{name:'Starpetal',kind:'quest',desc:'A petal that fell from very high up.'},
};
export const LANTERNS=Object.keys(ITEMS).filter(k=>ITEMS[k].kind==='lantern').sort((a,b)=>ITEMS[a].price-ITEMS[b].price);
// how inviting a lantern is to a glim of these types, by day or night
export const lanternPower=(id,types,night)=>{const i=ITEMS[id];return i.best&&(types.some(t=>i.types.includes(t))||(i.night&&night))?i.best:i.mult;};
export const LANTERN_LOOK={lantern:['#9aa5ad','#ffd97a',0],brasslantern:['#d9a441','#ffc04d',0],starlantern:['#7a5cc8','#d9c2ff',1],mosslantern:['#5f8a45','#c9f27a',2],shelllantern:['#e8a58f','#8ff0ee',3],mothlantern:['#3d3560','#f3c4ff',4],stormlantern:['#38435e','#8ff0ff',5],sunlantern:['#f08a3c','#fff0a8',6],crownlantern:['#fff3d6','#ffcf5c',7]};
