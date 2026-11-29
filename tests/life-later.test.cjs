const test=require('node:test'), assert=require('node:assert/strict');
const E=require('../life/story-engine'), L=require('../life/later-life'), S=require('../life/saves');
function youth(id,seed){
 const s=E.createCharacter(id,seed);s.narrativeVersion=1;
 while(s.phase!=='end'){
   const choices=E.getScene(s).choices;
   E.choose(s,choices.findIndex(o=>!o.require||o.require(s)));E.next(s);
 }
 return s;
}
test('all sixteen lives can finish each available midlife and retirement branch',()=>{
 for(const c of E.characters){
   const s=youth(c.id,41);assert.ok(L.eligible(s));
   function play(p){
     s.later=p;assert.ok(L.valid(s));const sc=L.scene(s);
     if(!sc){assert.equal(L.records(s).length,3);return;}
     assert.ok(sc.options.length>=4&&sc.options.length<=6,sc.title);
     assert.equal(sc.year,c.birth+sc.age);
     assert.doesNotMatch(sc.text,/undefined|\[object Object\]/);
     for(const o of sc.options)play([...p,o.id]);
   }
   play([]);s.later=['invalid'];assert.equal(L.valid(s),false);
 }
});
test('late checkpoints restore lived choices and the same external event',()=>{
 const s=youth('chen01',95);s.later=[];
 const map=new Map(),db=S.create({getItem:k=>map.get(k),setItem:(k,v)=>map.set(k,v)},x=>E.validateCharacter(x)&&L.valid(x));
 db.start(s,'一生');db.checkpoint('35岁','auto');
 s.later=['small'];db.save(s);db.checkpoint('50岁','auto');db.checkpoint('50岁','auto');
 s.later.push('adapt');db.save(s);db.checkpoint('65岁','auto');
 assert.equal(db.view().slots.length,3);
 const branch=db.load(db.view().slots[1].id);
 assert.deepEqual(branch.later,['small']);assert.deepEqual(L.scene(branch),L.scene(s,['small']));
 assert.ok(!L.scene(s,['withdraw']).options.some(o=>o.id==='adapt'||o.id==='call'));
});
test('runway, setbacks and a contact open distinct opportunities',()=>{
 const s=youth('aki91',912);s.savings=0;s.support=0;s.flags={};s.relations.forEach(r=>r.closeness=10);
 s.probabilityLog=[{outcome:'failure',node:3}];assert.ok(L.scene(s,[]).options.some(o=>o.id==='repair'));
 const limited=L.scene(s,['public']).options.map(o=>o.id);assert.ok(limited.includes('evening'));
 s.savings=s.living*7;s.flags.qualification=true;s.flags.keptInvitation=true;
 assert.ok(L.scene(s,[]).options.some(o=>o.id==='trial'));
 const funded=L.scene(s,['public']).options.map(o=>o.id);
 assert.ok(funded.includes('call')&&funded.includes('releaseTime')&&!funded.includes('evening'));
});
test('learning from a youth outcome changes the later social options',()=>{
 const O=require('../life/opportunities'),s=youth('chen01',10),c=E.profile(s);
 const build=(label,effect,result,extra)=>({label,effect,result,...extra});
 const base={choices:[{label:'保留工作'}]};
 for(const [outcome,response] of [['failure','verify'],['success','introduce']]){
   s.flags.reflectionVersion='1';s.probabilityLog=[{node:3,outcome}];
   const pick=O.apply(s,c,7,build,base).choices.at(-1);
   assert.equal(pick.flag.learnedResponse,response);
   delete s.flags.reflectionVersion;assert.deepEqual(O.apply(s,c,7,build,base),base);
 }
});
