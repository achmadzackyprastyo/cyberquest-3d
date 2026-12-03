import test from 'node:test';
import assert from 'node:assert/strict';
import {missions,finalQuestions,allQuestions} from '../public/content.js';
import {fresh,completeMission,completeFinal,score,totals,csv,unlockFinal} from '../public/model.js';
const ids=missions.map(m=>m.id);
test('4 misi, 12 chip pembelajaran, 16 latihan, 8 asesmen',()=>{
 assert.equal(missions.length,4);assert.equal(missions.reduce((n,m)=>n+m.facts.length,0),12);assert.equal(allQuestions.length,24);assert.equal(finalQuestions.length,8);
 for(const m of missions)assert.equal(m.questions.length,4);
 for(const q of allQuestions){assert.equal(q.choices.length,4);assert.ok(q.a>=0&&q.a<4);assert.ok(q.q&&q.why);}
});
test('Cyber Core hanya terbuka setelah empat misi selesai',()=>{
 let s=fresh('Byte','X A');assert.equal(unlockFinal(s,ids),false);
 for(const id of ids.slice(0,3))s=completeMission(s,id,[true,false,true,true]);
 assert.equal(unlockFinal(s,ids),false);s=completeMission(s,ids[3],[true,true,true,true]);assert.equal(unlockFinal(s,ids),true);
});
test('Skor dan XP benar, percobaan ulang tidak menggandakan XP',()=>{
 let s=fresh();s=completeMission(s,ids[0],[true,true,false,false]);s=completeMission(s,ids[0],[true,true,true,true]);assert.equal(totals(s).xp,50);assert.equal(totals(s).practiceCorrect,2);
 s.crystals.push(3,5);s=completeFinal(s,[true,true,true,true,true,true,false,false]);assert.equal(totals(s).finalScore,75);assert.equal(totals(s).xp,360);assert.equal(score([true,false,false,false]),25);
});
test('Asesmen pertama dipertahankan dan jumlah soal divalidasi',()=>{
 let s=completeFinal(fresh(),Array(8).fill(false));s=completeFinal(s,Array(8).fill(true));assert.equal(totals(s).finalScore,0);assert.throws(()=>completeMission(s,'social',[true]));assert.throws(()=>completeFinal(s,[true]));
});
test('CSV valid dan melindungi formula spreadsheet',()=>{
 let s=fresh('=HYPERLINK("a")','X A');assert.match(csv(s),/"'=HYPERLINK\(""a""\)"/);assert.match(csv(s),/Belum selesai/);
});
