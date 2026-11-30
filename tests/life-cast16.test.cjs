const {test}=require('node:test'),a=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const E=require('../life/story-engine.js'),B=require('../life/character-engine.js'),S=require('../life/saves.js'),R=require('../life/robin.js');
const ids=['zhixia01','robin05'],copy=x=>JSON.parse(JSON.stringify(x));
function storage(){const data=new Map();return{getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v),data};}
function advance(s,i=0){const sc=E.getScene(s);if(sc.choices[i]?.require&&!sc.choices[i].require(s))i=sc.choices.findIndex(c=>!c.require||c.require(s));E.choose(s,i);a.equal(s.phase,'result');a.ok(E.validateCharacter(s));E.next(s);a.ok(E.validateCharacter(s));}
function reach(s,n,route=0){while(s.turns<n||s.storyActive)advance(s,s.storyActive?0:s.turns===2?route:1);return s;}
test('all sixteen characters are directly available with the usual category and trait filters',()=>{
 a.equal(E.characters.length,16);a.equal(new Set(E.characters.map(c=>c.id)).size,16);
 a.deepEqual(['优势人生','逆境人生','普通与特殊人生'].map(category=>E.filterCharacters({category}).length),[8,6,2]);
 a.equal(E.filterCharacters({category:'普通与特殊人生',country:'中国',gender:'男',decade:'1980',trait:'吉他'})[0].id,'robin05');
 a.equal(E.filterCharacters({category:'普通与特殊人生',country:'中国',gender:'女',decade:'1980',trait:'声音创作'})[0].id,'zhixia01');
});
test('new lives finish 12 major and four daily decisions; three dedicated major scenes, real route differences',()=>{
 const allTitles=new Set(),midScenes=new Set();
 for(const id of ids)for(let route=0;route<4;route++)for(let strategy=0;strategy<4;strategy++){
  const s=E.createCharacter(id,66731+route);let days=0,majors=0;
  while(s.phase!=='end'){
   const sc=E.getScene(s);a.doesNotMatch(sc.text,/undefined|NaN/);
   a.ok(sc.choices.filter(c=>!c.require||c.require(s)).length>=3,id+': '+sc.title);
   if(sc.daily){days++;a.equal(sc.choices.length,3);}else{majors++;a.ok(sc.choices.length>=4&&sc.choices.length<=6);if([2,6,9].includes(s.turns))allTitles.add(sc.title);if(s.turns===6)midScenes.add(sc.title+'|'+sc.choices[0].label);}
   const before=copy(s),n=sc.daily?strategy%3:s.turns===2?route:strategy,selected=sc.choices[n].require&&!sc.choices[n].require(s)?sc.choices.findIndex(c=>!c.require||c.require(s)):n;
   const restored=JSON.parse(JSON.stringify(before));E.choose(s,selected);E.choose(restored,selected);a.deepEqual(s,restored);a.ok(E.validateCharacter(s));if(sc.daily)a.equal(s.ageMonths,before.ageMonths);
   E.next(s);a.ok(E.validateCharacter(s));
  }
  a.equal(days,4);a.equal(majors,12);a.equal(E.journal(s).length,16);
  a.ok(s.flags.personalRoute&&s.flags.personalLater&&s.flags.personalClosing);
 }
 a.equal(allTitles.size,12);a.equal(midScenes.size,8);
});
test('early choices and resources gate optional late work; denied actions do not change state',()=>{
 const robin=reach(E.createCharacter('robin05',883),6,2);a.equal(E.getScene(robin).choices.length,5);a.ok(robin.flags.robinSmall);
 a.ok(E.getScene(robin).choices[4].require(robin));
 const denied=copy(robin);delete denied.flags.robinSmall;const before=copy(denied);E.choose(denied,4);a.deepEqual(denied,before);
 advance(robin,4);a.ok(robin.flags.boundedWork);reach(robin,9);a.match(E.getScene(robin).text,/有限报酬和边界/);
 const zhixia=reach(E.createCharacter('zhixia01',883),6,2);a.ok(E.getScene(zhixia).choices[4].require(zhixia));
 const alone=reach(E.createCharacter('zhixia01',883),6,3);a.equal(E.getScene(alone).choices.length,4);a.notEqual(E.getScene(alone).choices[0].label,E.getScene(zhixia).choices[0].label);
});
test('new daily effects and seeded outcomes survive save/load, independent forks and import',()=>{
 for(const id of ids){
  const s=E.createCharacter(id,66731),m=storage(),v=S.create(m,E.validateCharacter);advance(s);v.start(s);v.checkpoint('first daily','manual');const slot=v.view().slots[0].id,original=copy(v.view().branches[0]);
  const restored=v.load(slot);advance(restored,0);v.save(restored);a.deepEqual(v.view().branches[0],original);
  const another=v.load(slot);advance(another,2);v.save(another);a.notDeepEqual(restored.flags,another.flags);a.equal(v.view().branches.length,3);
  const w=S.create(storage(),E.validateCharacter);w.import(v.export());a.deepEqual(w.current(),another);
  const trial=reach(E.createCharacter(id,66731),6,0),clone=copy(trial);E.choose(trial,0);E.choose(clone,0);a.deepEqual(trial,clone);a.equal(trial.probabilityLog.at(-1).node,6);a.equal(trial.probabilityLog.at(-1).distribution.reduce((sum,x)=>sum+x.bp,0),10000);
  a.ok(E.validateCharacter(trial));
 }
});
test('existing pre-story saves keep their flow; existing story characters remain valid',()=>{
 for(const c of E.characters.filter(c=>!ids.includes(c.id))){
  const old=B.createCharacter(c.id,771),expected=copy(old);
  for(let i=0;i<12;i++){a.deepEqual(copy(E.getScene(old)),copy(B.getScene(expected)));E.choose(old,1);B.choose(expected,1);a.deepEqual(old,expected);a.ok(E.validateCharacter(old));E.next(old);B.next(expected);}
  const current=E.createCharacter(c.id,771);while(current.phase!=='end')advance(current,1);
 }
});
function browser(search='',m=storage()){
 const nodes=new Map(),node=id=>{if(!nodes.has(id))nodes.set(id,{innerHTML:'',style:{},open:false,listeners:{},addEventListener(k,f){this.listeners[k]=f;},appendChild(){},classList:{toggle(){}},close(){this.open=false;},showModal(){this.open=true;}});return nodes.get(id);};
 const document={getElementById:node,body:node('body'),addEventListener(){}};
 const window={localStorage:m,location:{search,assign(){}},addEventListener(){},scrollTo(){}};
 const ctx=vm.createContext({document,window,localStorage:m,URLSearchParams,crypto:{getRandomValues(a){a[0]=449;return a;}},setTimeout:()=>1,clearTimeout(){}});
 const html=fs.readFileSync(__dirname+'/../life/index.html','utf8');for(const x of html.matchAll(/<script src="([^"?]+)[^"]*"><\/script>/g))vm.runInContext(fs.readFileSync(__dirname+'/../life/'+x[1],'utf8'),ctx);
 const click=dataset=>node('app').listeners.click({target:{closest:()=>({dataset})}});
 return{ctx,node,click,storage:m};
}
test('a first visit can choose Robin by card, filter, all three random buttons and direct link',()=>{
 const b=browser(),html=()=>b.node('app').innerHTML;
 a.equal((html().match(/data-character=/g)||[]).length,16);
 a.doesNotMatch(html(),/解锁|隐藏人物|隐藏人生/);
 b.click({character:'robin05'});a.match(html(),/data-action="start-character"/);
 b.click({action:'browse'});
 for(const [id,value] of [['categoryFilter','普通与特殊人生'],['countryFilter','中国'],['genderFilter','男'],['decadeFilter','1980']]){
  b.node('app').listeners.change({target:{id,value}});
 }
 a.equal((html().match(/data-character=/g)||[]).length,1);a.match(html(),/data-character="robin05"/);
 vm.runInContext("Math.random=()=>0.999999",b.ctx);
 for(const action of ['random-all','random-category','random']){
  b.click({action});a.equal(vm.runInContext('selected',b.ctx),'robin05');b.click({action:'browse'});
 }
 const open=browser('?character=robin05',b.storage);a.match(open.node('app').innerHTML,/琴房和排练厅/);
 a.match(open.node('app').innerHTML,/portrait-robin-cover.webp/);
 a.match(open.node('app').innerHTML,/画室窗边，手持速写本的半身像/);
 a.match(open.node('app').innerHTML,/portrait-robin-age18.jpg/);a.match(open.node('app').innerHTML,/href="robin.html"/);
 open.click({action:'start-character'});a.equal(vm.runInContext('state.characterId',open.ctx),'robin05');a.match(open.node('app').innerHTML,/青年时期的角色封面/);
 open.click({choice:'0'});a.equal(vm.runInContext('state.phase',open.ctx),'result');open.node('exitBtn').onclick();a.match(open.node('app').innerHTML,/16 位人物/);
 open.click({action:'begin'});a.equal(vm.runInContext('state.turns',open.ctx),1);
 const resumed=browser('',b.storage);a.equal(vm.runInContext('state.characterId',resumed.ctx),'robin05');a.equal(vm.runInContext('state.turns',resumed.ctx),1);
});
test('new portrait is optimized JPEG, Robin uses his supplied age-18 portrait',()=>{
 const c=E.characters.find(c=>c.id==='zhixia01'),buf=fs.readFileSync(__dirname+'/../life/assets/'+c.image);a.equal(buf.readUInt16BE(0),0xffd8);a.ok(buf.length<120000);
 const photo=E.characters.find(c=>c.id==='robin05').image;
 a.equal(photo,'portrait-robin-age18.jpg');a.equal(fs.readFileSync(__dirname+'/../life/assets/'+photo).readUInt16BE(0),0xffd8);
 const html=fs.readFileSync(__dirname+'/../life/robin.html','utf8');a.match(html,/src="robin-origins\.js/);
});
test('completed legacy short saves return to the ordinary character page after saving',()=>{
 for(const blocked of [false,true]){
  const m=storage(),complete=R.replay([0,1,2,3]);m.setItem('life_robin_rehearsal_v1',JSON.stringify({current:complete,slots:[{name:'已有路线',state:complete}]}));
  const nodes=new Map(),node=id=>{if(!nodes.has(id))nodes.set(id,{innerHTML:'',listeners:{},addEventListener(k,f){this.listeners[k]=f;}});return nodes.get(id);};
  const context=vm.createContext({document:{getElementById:node},localStorage:m,location:{href:''}});
  vm.runInContext(fs.readFileSync(__dirname+'/../life/robin.js','utf8'),context);
  a.match(node('robinApp').innerHTML,/data-main/);
  if(blocked)m.setItem=()=>{throw Error('quota');};
  node('robinApp').listeners.click({target:{closest:()=>({dataset:{},hasAttribute:n=>n==='data-main'})}});
  a.equal(context.location.href,blocked?'':'./?character=robin05');
  a.equal(JSON.parse(m.getItem('life_robin_rehearsal_v1')).slots[0].name,'已有路线');
  if(blocked)a.match(node('robinApp').innerHTML,/保存失败/);
 }
});
test('normal page controls carry a youth save through all three later checkpoints',()=>{
 const game=browser('?character=chen01');
 const html=()=>game.node('app').innerHTML;
 game.click({action:'start-character'});
 let steps=0;
 while(!html().includes('data-action="later-start"')){
   a.ok(steps++<45);
   const choice=html().match(/data-choice="(\d+)"/);
   game.click(choice?{choice:choice[1]}:{action:'next'});
 }
 game.click({action:'later-start'});
 for(const id of ['small','adapt','gift']){
   a.ok(html().includes('data-later="'+id+'"'));
   game.click({later:id});
 }
 a.match(html(),/人生小传/);
 const resumed=browser('',game.storage);resumed.click({action:'begin'});
 a.match(resumed.node('app').innerHTML,/从十八岁起的全部经历/);
});

test('static scenes use originals across reloads without changing saved progress',()=>{
 const b=browser('?character=noah73');
 b.click({action:'start-character'});
 a.match(b.node('app').innerHTML,/src="assets\/scene-studio\.jpg"/);
 a.doesNotMatch(b.node('app').innerHTML,/\.gif|scene-motion|data-animation/);
 const turn=vm.runInContext('state.turns',b.ctx);
 const restored=browser('',b.storage);
 restored.click({action:'begin'});
 a.match(restored.node('app').innerHTML,/src="assets\/scene-studio\.jpg"/);
 a.equal(vm.runInContext('state.turns',restored.ctx),turn);
});

test('older Robin relationship records can still be imported and continued',()=>{
 const old=E.createCharacter('robin05',45);
 old.storyPeople[0]={name:'家人（平行设定）',role:'虚构家庭关系；希望Robin生活稳定，也愿意商量学习与独立空间',closeness:65};
 const m=S.create(storage(),E.validateCharacter);m.start(old);
 const v=S.create(storage(),E.validateCharacter);advance(v.import(m.export()));
});
