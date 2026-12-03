export const VERSION=1;
export function fresh(name='',kelas=''){return {version:VERSION,name,kelas,practice:{},final:null,crystals:[],sound:true};}
export function completeMission(s,id,answers){ if(!Array.isArray(answers)||answers.length!==4)throw Error('Misi belum selesai'); return {...s,practice:{...s.practice,[id]:s.practice[id]??answers.map(Boolean)}};}
export function unlockFinal(s,ids){return ids.every(id=>s.practice[id]?.length===4);}
export function completeFinal(s,answers){if(!Array.isArray(answers)||answers.length!==8)throw Error('Asesmen belum selesai');return {...s,final:s.final??answers.map(Boolean)};}
export function score(xs){return xs?.length?Math.round(xs.filter(Boolean).length/xs.length*100):0;}
export function totals(s){const practice=Object.values(s.practice).flat();return {practiceCorrect:practice.filter(Boolean).length,practiceCount:practice.length,completed:Object.keys(s.practice).length,finalCorrect:s.final?.filter(Boolean).length??0,finalScore:score(s.final),xp:practice.filter(Boolean).length*25+(s.final?.filter(Boolean).length??0)*50+s.crystals.length*5};}
export function csv(s){const t=totals(s);const safe=x=>{let v=String(x??'');if(/^[\s]*[=+\-@]/.test(v)||/^[\t\r\n]/.test(v))v="'"+v;return '"'+v.replaceAll('"','""')+'"';};return [['Nama','Kelas','Misi selesai','Latihan benar','Total latihan','Asesmen benar','Total asesmen','Nilai akhir','XP','Kristal'],[s.name,s.kelas,t.completed,t.practiceCorrect,t.practiceCount,t.finalCorrect,8,s.final?t.finalScore:'Belum selesai',t.xp,s.crystals.length]].map(row=>row.map(safe).join(',')).join('\r\n');}
