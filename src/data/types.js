// The eight Lights. Values: what each one is strong / weak against when attacking.
export const TYPES = {
  ember:{name:'Ember',color:'#ff6b3d',dark:'#a32b12',strong:['bloom','frost'],weak:['tide','stone','ember']},
  tide:{name:'Tide',color:'#3aa0f0',dark:'#15508f',strong:['ember','stone'],weak:['bloom','tide','frost']},
  bloom:{name:'Bloom',color:'#5fbf4a',dark:'#276a24',strong:['stone','tide'],weak:['ember','bloom','frost']},
  storm:{name:'Storm',color:'#f2b90f',dark:'#8a5a00',strong:['bloom','tide'],weak:['stone','storm']},
  stone:{name:'Stone',color:'#b58a5e',dark:'#63431f',strong:['storm','ember'],weak:['bloom','tide']},
  frost:{name:'Frost',color:'#6fd6e4',dark:'#1d7585',strong:['bloom','storm'],weak:['ember','frost']},
  shade:{name:'Shade',color:'#8a63c9',dark:'#42246f',strong:['dawn','storm'],weak:['shade','ember']},
  dawn:{name:'Dawn',color:'#ff9ec4',dark:'#a43a6b',strong:['shade','frost'],weak:['dawn','stone']},
};
export const STRONG=1.6, WEAK=0.625;
export function effectiveness(att, defTypes){
  let m=1; for(const d of defTypes){ if(TYPES[att].strong.includes(d)) m*=STRONG; else if(TYPES[att].weak.includes(d)) m*=WEAK; }
  return m;
}
