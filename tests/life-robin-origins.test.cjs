const {test}=require('node:test');
const assert=require('node:assert/strict');
const R=require('../life/robin-origins.js');

test('all seven-node paths and old three-choice saves remain valid',()=>{
 let old=0,complete=0;
 function visit(path){
   if(path.length===7){
     assert.ok(R.valid(path));assert.equal(R.history(path).length,7);
     complete++;if(path.every(i=>i<3))old++;return;
   }
   const choices=R.chapter(path)[2];
   assert.ok(choices.length>=4&&choices.length<=5);
   choices.forEach((_,i)=>visit([...path,i]));
 }
 visit([]);assert.equal(old,2187);assert.ok(complete>16384);
 assert.equal(R.valid([0,0,0,0,0,0,4]),false);
});

test('sports, studio and police followups require the relevant decisions',()=>{
 const sports=[0,3,1,2,3,3],studio=[2,1,2,0,0,3],police=[0,0,0,0,0,0];
 const labels=p=>R.chapter(p)[2].map(c=>c.label).join(' ');
 assert.match(labels(sports),/再带一季/);assert.doesNotMatch(labels(studio),/再带一季/);
 assert.match(labels(studio),/借一面墙/);assert.match(labels(police),/明确答复/);
 assert.match(R.difference([...sports,3],[...studio,3]),/训练日志/);
 assert.match(R.history([...police,0])[0].result,/11.7秒/);
});
