// The score. Melodies are written by a small composer from each piece's own seed, scale, chords and rhythm bank,
// around one recurring idea: the lantern motif. Everything here is original to Lanternwild.
const MAJ=[0,2,4,5,7,9,11],MIN=[0,2,3,5,7,8,10],LYD=[0,2,4,6,7,9,11],DOR=[0,2,3,5,7,9,10],MIX=[0,2,4,5,7,9,10],HAR=[0,2,3,5,7,8,11],PHR=[0,1,3,5,7,8,10];
export const MOTIF=[[0,3,0],[3,3,4],[6,2,3],[8,8,6]]; // [sixteenth, length, scale degree]
const CALM=[[6,2,8],[4,4,6,2],[3,3,2,8],[8,4,4],[2,2,4,8],[6,6,4]],DRIVE=[[3,3,2,4,4],[2,2,4,3,3,2],[4,2,2,6,2],[6,2,4,2,2],[3,3,3,3,4],[2,2,2,2,4,4]];
const s=(key,scale,bpm,chords,seed,o)=>({key,scale,bpm,chords,seed,...o});
export const SONGS=[
 s(62,MAJ,100,[0,4,5,3,0,2,3,4],11,{lead:'flute',arp:'pluck',kit:'folk',motif:1}),           // Dewmeadow
 s(57,DOR,84,[0,3,0,6,2,3,6,0],23,{lead:'ocarina',arp:'marimba',kit:'wood',pad:.8}),           // Whisperwood
 s(65,LYD,108,[0,1,4,0,5,1,3,4],37,{lead:'whistle',arp:'pluck',kit:'shanty',swing:.14}),        // Saltglass Coast
 s(55,MIN,72,[0,5,2,6,3,0,5,4],41,{lead:'bell',arp:'harp',kit:'drip',pad:1}),                   // Lullaby Fen
 s(52,PHR,104,[0,1,0,6,0,5,1,0],59,{lead:'reed',arp:'marimba',kit:'forge',low:1}),               // Cinder Reach
 s(64,LYD,76,[0,4,1,5,3,0,1,4],67,{lead:'bell',arp:'harp',kit:'sleigh',pad:1}),                  // Frostcrown
 s(50,HAR,66,[0,5,3,4,0,1,5,4],73,{lead:'choir',arp:'glass',kit:'pulse',pad:1.1,low:1}),         // The Hollow
 s(57,MIN,150,[0,5,6,4,0,3,6,4],83,{lead:'brass',arp:'pluck',kit:'battle',fight:1}),             // wild battle
 s(55,DOR,158,[0,6,3,4,0,2,3,4],97,{lead:'saw',arp:'pulse',kit:'battle',fight:1}),               // trainer battle
 s(50,HAR,168,[0,1,5,6,0,3,5,4],101,{lead:'brass',arp:'pulse',kit:'epic',fight:1}),              // finals
 s(60,MAJ,82,[0,3,4,5,3,0,1,4],7,{lead:'flute',arp:'harp',kit:'soft',motif:1,pad:.9}),            // home and title
 // one for each boss
 s(62,MIX,156,[0,6,3,0,4,3,6,0],211,{lead:'whistle',arp:'pluck',kit:'battle',fight:1,swing:.12,motif:1}), // 11 Clover
 s(54,DOR,146,[0,3,0,6,2,3,5,4],223,{lead:'ocarina',arp:'marimba',kit:'tribal',fight:1,pad:1}),            // 12 Thackeray
 s(57,DOR,162,[0,6,0,3,2,6,3,4],227,{lead:'reed',arp:'pluck',kit:'shantyfight',fight:1,swing:.16}),       // 13 Marisol
 s(59,HAR,138,[0,3,4,0,5,3,1,4],229,{lead:'harp',arp:'harp',kit:'waltzish',fight:1,pad:1.1}),              // 14 Ode
 s(50,PHR,152,[0,1,0,6,0,1,5,4],233,{lead:'brass',arp:'pulse',kit:'forgefight',fight:1,low:1}),            // 15 Bruna
 s(52,MIN,144,[0,5,2,6,3,5,4,4],239,{lead:'choir',arp:'glass',kit:'epic',fight:1,pad:1.1}),               // 16 Sten
 s(57,MIN,172,[0,6,5,4,0,2,6,4],241,{lead:'saw',arp:'pulse',kit:'battle',fight:1}),                       // 17 Rook
 s(48,HAR,132,[0,5,1,4,0,3,5,4],251,{lead:'choir',arp:'glass',kit:'epic',fight:1,pad:1.3,low:1}),          // 18 The Hush
 s(49,HAR,176,[0,1,5,4,3,6,5,4],257,{lead:'brass',arp:'pulse',kit:'epic',fight:1,pad:1.2,motif:1}),        // 19 Vesperoth
];
export const BOSS_SONG={w0:11,w1:12,w2:13,w3:14,w4:15,w5:16,rook:17,hush:18,vesper:19};
const R=q=>()=>{q|=0;q=q+0x6D2B79F5|0;let t=Math.imul(q^q>>>15,1|q);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
export const pitch=(g,d)=>g.key+g.scale[((d%7)+7)%7]+12*Math.floor(d/7);
// 16 bars, A A' B A'': returns bar -> [[sixteenth, length, degree]]
export function compose(i){ const g=SONGS[i],r=R(g.seed*7919),bank=g.fight?DRIVE:CALM,rh=[0,1,2,3].map(()=>bank[Math.floor(r()*bank.length)]),contour=Array.from({length:14},()=>[-2,-1,-1,1,1,2,3,-3][Math.floor(r()*8)]);
  const near=(d,c)=>{let b=d,m=9;for(let k=-3;k<=3;k++)for(const t of[0,2,4]){const x=c+t+7*Math.floor((d+k-c-t)/7+.5);if(Math.abs(x-d)<m){m=Math.abs(x-d);b=x;}}return b;};
  const phrase=(kind,at)=>{const out=[];let d=kind==='B'?6:3,c=kind==='B'?5:0;for(let b=0;b<4;b++){const ch=g.chords[(at+b)%8];let bar=[],p=0;if(g.motif&&kind!=='B'&&b===0){bar=MOTIF.map(([a,l,q])=>[a,l,q+(ch%7)-(ch>3?7:0)]);d=bar.at(-1)[2];}
      else{const cad=b===3,rr=cad?(g.fight?[4,4,8]:[4,12]):rh[kind==='B'?(b%2?3:2):(b%2)];rr.forEach((l,n)=>{const strong=p%8===0;let nd=d+contour[(c++)%14];if(nd>9)nd-=4;if(nd<-2)nd+=4;if(strong||cad&&n===rr.length-1)nd=near(nd,ch);if(!(n&&!strong&&!g.fight&&((n*7+b)%5===0)))bar.push([p,l,nd]);d=nd;p+=l;});}
      out.push(bar);}return out;};
  const A=phrase('A',0),A2=phrase('A',4),B=phrase('B',0),A3=phrase('A',4);A2[0]=A[0];A3[0]=A[0].map(n=>[n[0],n[1],n[2]+(g.fight?0:0)]);return[...A,...A2,...B,...A3]; }
