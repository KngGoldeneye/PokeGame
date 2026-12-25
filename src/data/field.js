// What each glim can do for you out in the world.
export const ABIL={
 fly:{name:'Fly',use:'Hold Jump in the air to rise, let go to glide'}, surf:{name:'Surf',use:'Walk into the water to ride'},
 blink:{name:'Blink',use:'Vanish and reappear ahead, even across gaps'}, leap:{name:'Double jump',use:'Press Jump again in mid-air'}, dash:{name:'Dash',use:'Charge forward in a burst'},
};
const L={fly:'larklet solark gloamlet noctreign bramblewing sootmoth pyralume solenne vesperoth rimewyrm',surf:'skiffle squallow maelutra pollywisp lanterneel finnow marlance jellume medusolace bogglet boghemoth pinchpot bastillobster',blink:'sandglum hourlorn nullkin umbrarch spindlet loomatron capling toadstoic',leap:'fernip bramblam verdauroch dandebun fawnfrost aurorelk thimbug shardling hailith',dash:'nubmole dolmole henjarl kilncub bearnace smeltle forgeheart slitherose briaraconda'};
export const FIELD={}; for(const k in L)for(const id of L[k].split(' '))FIELD[id]=k;
// strength by growth stage: young, grown, final
export const POWER={fly:[1.5,2.6,4],surf:[9,12,15],blink:[7,10,14],leap:[1,1,2],dash:[21,25,30]};
