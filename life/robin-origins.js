/* Robin's autobiographical chapter. Actual and imagined paths use separate save formats. */
(function(){
'use strict';
const key='robin_origins_2012_v1';
const pick=(label,result)=>({label,result});
function baseChapter(path){
 const [track,primary,middle,high,college,grad]=path;
 const athlete=track===0,art=college===0,police=grad===0;
 switch(path.length){
 case 0:return ['小学 · 第三所学校','小学换过三所学校。又一次走进陌生教室，你开始想，下次选学校时，自己能不能多一点主动权？',[
 pick('把百米跑当成升学的一条路','你选择体育特长生这条路。普陀区百米比赛，你跑出11.7秒，拿到第一名和青年甲级运动员称号。'),
 pick('留在课桌前，靠文化课争取学校','这一次，你把原本留给训练的下午用来补上转学落下的课。'),
 pick('给新学校画一本速写册','你从教室后门画起。同学第一次来找你，是想看看自己在画上坐在哪里。')]];
 case 1:return ['小学 · 下一张课桌',athlete?'百米成绩有了一个赛道之外的用途。它能让你去争取普中心小学。':'又到了考虑去留的时候。这条路上，你得靠自己手里已有的东西决定下一步。',[
 pick(athlete?'用体育特长进入普中心小学':track===1?'带上成绩单争取转学':'带速写册去参加校际画画活动',athlete?'你进了普中心小学。刚认识的人先记住了你的百米成绩，后来才记住你的名字。':track===1?'你开始为转学准备功课，也第一次自己打听不同学校怎样上课。':'你认识了别校也爱画画的孩子，周末有了交换画本的地方。'),
 pick('留在熟悉的班里','你第一次把留下也当成一种选择。这一回不用重新认识整间教室的人。'),
 pick('先问清训练和上课怎样兼顾','你在纸上把课和训练排了一遍，决定给文化课留下完整的下午。')]];
 case 2:return ['小升初 · 进哪一种班',athlete?'到了小升初，百米成绩又一次派得上用场。兴陇中学一班是特设实验班。':'到了小升初。你带着这几年的作业和朋友的通信，重新考虑想过怎样的校园生活。',[
 pick(athlete?'凭体育特长进入兴陇中学一班':'参加文化课选拔，争取实验班',athlete?'你走进兴陇中学一班。从跑道争取到的机会，这次把你带进了特设实验班。':'你开始准备选拔。做完的第一套题让你看清自己最需要补哪一科。'),
 pick(athlete?'选择训练安排更集中的学校':'选离家近的中学','你把路上的时间省下来。'+(athlete?'放学后还能赶上完整的训练。':'放学后有了能自己安排的一小时。')),
 pick('选普通班，把课余时间留给画画','课本的空白渐渐不够用，你开始随身带一本小画册。')]];
 case 3:return ['高中 · 改考华山美校',middle===0&&athlete?'在兴陇中学一班读到升学关口，你面前出现了一所很不一样的学校。去华山美校，意味着重新练一种本领。':'升高中时，画室、普通高中的教室'+(athlete?'和田径场':'')+'，指向几种很不一样的日常。',[
 pick('报考华山美校','你选了华山美校。过去百米看秒表，现在一张画可以改上很久。'.replace('过去百米看秒表，现在',athlete?'过去百米看秒表，现在':'在画室里，')),
 pick('读普通高中，保留更宽的报考范围','你把主要精力放回文化课，画本仍然可以带回家。'),
 pick(athlete?'沿田径方向继续训练':'在普通高中办一份学生刊物',athlete?'成绩有时进步，有时停在原地。你开始留心教练怎样带不同的队员。':'从约稿到排版，你喜欢上了让别人的作品被看见的过程。')]];
 case 4:return ['2007 · 填志愿',high===0?'在华山美校积累的作品已经摆满桌面。填大学志愿时，你得决定这些年画下来的东西要带去哪里。':'到了2007年。你走过的高中路线，改变了这张志愿表上的选择。',[
 pick(high===0?'报考上海师范大学美术系':'转向美术，先准备作品和专业考试',high===0?'2007年，你考进上海师范大学美术系。':'你给自己留出准备专业考试的时间，后来进入美术方向学习。'),
 pick(athlete?'读体育方向，学着带年轻队员':'读教育方向，试着做老师',athlete?'你开始站在跑道旁记录别人的起跑，第一次从这一侧看终点。':'第一次试讲，你发现自己要学的是听懂台下的问题。'),
 pick(high===0?'走设计方向，把作品给真实客户用':'报考综合类专业，进学生刊物做编辑','你第一次要按别人的截稿时间交作品，也逐渐攒下一批能带走的样稿。')]];
 case 5:return ['大学毕业 · 再考一次',art?'大学毕业，你已经习惯了带着作品去见人。这一次，你却想报考警校，从头接受另一种训练。':'大学毕业，一条路沿着所学的方向走，另一条通向需要重新应考的警校。',[
 pick('报考警校','你参加了警校考试。接下来，一道政审关口让原先的打算变得不确定。'),
 pick(art?'留在画室，准备自己的第一组作品':college===1?'找学校试教，带自己的第一批学生':'带样稿应聘编辑或设计岗位',art?'你给工作室交了第一笔场地费，墙上还没有一张画卖出去。':college===1?'你在课表上看见了自己的名字，也要开始记住第一班学生的名字。':'你接到第一份试做任务，交稿之后还要自己争取下一份。'),
 pick('先工作，准备申请海外课程','白天工作，晚上整理材料。出国成了一个需要认真筹备的决定。')]];
 default:return ['2012 · '+(police?'政审遇到困难':'把日子安在哪里'),police?'警校政审遇到困难。结果还不明朗，你得决定，是继续等下去，还是接受从另一个国家重新开始的代价。':grad===2?'申请材料已经准备了一段时间。到了2012年，你终于要决定要不要把它变成一次出发。':'眼前的工作已经有了具体牵挂。2012年，如果这时有机会去澳洲读书，你愿意放下什么？',[
 pick('去澳洲留学','2012年，你选择去澳洲留学。故事先停在这次出发。'),
 pick(police?'留下来了解政审要求，等待进一步答复':'留在上海，把手上的工作做完',police?'你留在上海继续等消息。警校是否录取仍然没有答案。':art&&grad===1?'你续下画室的租期，把没画完的那组作品重新挂上墙。':'你决定再留一年。接下来的日子，要从已经答应别人的那件事开始。'),
 pick(police?(art?'放下警校申请，带作品回画室':'放下警校申请，回到原专业找工作'):'先做一个短期项目，再决定是否远行',police?'你把申请资料收好，重新联络大学时的同学。第一份机会还要自己去谈。':'你把出发的日期留空，先给手里的项目定下交付日。')]];
 }}
const facts=[
 '为争取更好的学校，你选择走体育特长生路线。百米跑出11.7秒，获普陀区第一和青年甲级运动员称号。',
 '凭体育特长，你进入普中心小学。','之后，你凭体育特长进入兴陇中学一班，也就是特设实验班。',
 '高中，你选择报考华山美校。','2007年，你考进上海师范大学美术系。','大学毕业后，你报考了警校。',
 '遇到政审困难后，你于2012年选择赴澳大利亚留学。'
];
const realPrompts=[
 '小学读过三所学校。下一次择校，你想靠什么给自己多争取一点余地？',
 '11.7秒让普中心小学成了可以争取的去处。用掉这次机会，还是把熟悉的班级留下？',
 '小升初时，百米成绩还能换来一次择校机会。这次关系到往后几年跟谁一起上课。',
 '你已经进了兴陇中学的特设实验班。升高中时，除了继续文化课，眼前还有华山美校。',
 '从华山美校走到2007年的志愿表前，这次要决定往后几年学什么。',
 '大学毕业。继续做与美术有关的事，还是重新考试，去做完全不同的工作？',
 '警校政审遇到困难。留在国内等，换一条工作路线，或去澳洲留学？'
];
const realPath=p=>p.every(i=>i===0);
function chapter(path){
 const scene=baseChapter(path), choices=scene[2];
 const [start,school,middle,high,major,job]=path;
 const runner=start===0, journal=start===3, sportsTerm=high===2&&runner;
 const keptDrawings=start===2||middle===2||high===0;
 const relay=start===0&&school===3;
 const logbook=sportsTerm&&major===3;
 const workshop=major===0&&job===3;
 if(realPath(path)){
   scene[1]=realPrompts[path.length];
   choices[0]=pick(choices[0].label,facts[path.length]);
 }
 switch(path.length){
 case 0:
   choices.push(pick('把换过几所学校的经历写进手抄报','你找同桌借来直尺，一格格抄清楚新班级的作息。第一位读者是下周也要转来的学生。'));
   break;
 case 1:
   if(runner)choices.push(pick('问接力队能否留下一个训练位置','你留下参加交接棒练习，错过了那次看新学校的安排。队友把交棒的记号画给你看。'));
   else choices.push(pick('参加两校的学生通讯小组','午休时你们交换手写稿。认识的人多了，数学卷子却得带回家做。'));
   break;
 case 2:
   if(relay)choices.push(pick('跟队友一起去试训，把实验班留作未选的路','队友替你问到了试训时间，场上还要各跑各的。你放弃了这次实验班的入学安排。'));
   else if(keptDrawings||journal||school===3)choices.push(pick('拿手里的稿子去找校刊编辑','你得从抄版开始，封面还轮不到你画。第一次留下来的，是一个转学生写的短句。'));
   else choices.push(pick('约同学合用一套练习册，按各自进度读普通班','你们分单双日交换练习册，碰上两个人都不会的题，就在页角打个问号。'));
   break;
 case 3:
   if(runner)choices.push(pick('读普通高中，只为校队保留一项比赛','训练缩到每周几个下午。你失去了跟整队远行的机会，文化课的作业终于能按时交。'));
   else choices.push(pick('优先文化课，周末替校刊画插图','印错的一行字得重画一页。那些周末留下了能给别人看的稿子，也挤掉了几次聚会。'));
   break;
 case 4:
   if(sportsTerm)choices.push(pick('把训练日志带去学体育教学','以前写的是自己今天跑得怎样，现在试着让别的孩子也能看懂。备课吃掉了自己的训练时间。'));
   else if(keptDrawings||high===3)choices.push(pick('尝试美术教育，先带一次小组临摹','你画得顺手的东西，有人听三遍还是不会。你擦掉示范稿，试着用对方听得懂的话重新讲。'));
   else choices.push(pick('去读文字编辑，把校刊经验换成一次见习','交稿那天，署名很小，截稿时间却一点没放宽。你第一次要为别人的错别字多留一个晚上。'));
   break;
 case 5:
   if(logbook)choices.push(pick('先接一季青少年训练，保留以后再考的可能','报酬只按到场的课时算。队里一个迟迟进不了接力名单的孩子，把跑完的每一趟都记了下来。'));
   else if(major===0||major===3&&keptDrawings)choices.push(pick('借用周末教室，把工作和自己的作品分开','周末课能付一部分日常开销。学生们散场后，你才拿出自己的画纸，灯常常已经要关了。'));
   else choices.push(pick('接一份限期的试用，约好到期再谈','你多拿到了几个月的工资，也把原本能专心准备考试的时间拆成了几个晚上。'));
   break;
 case 6:
   if(job===0){
     choices.push(pick('约定等到下一次明确答复，同时接一份临时工作','你在日历上给等待划了边界。临时工作让日子能过下去；若这次仍无答复，就要重新决定。警校录取仍未确定。'));
     if(runner&&high!==0)choices.push(pick('等消息的空档，替旧队友带一段基础训练','你得在两份时间表间挪动。孩子们练完回家时，你能叫出所有人的名字，警校的答复却依旧没有到。'));
   } else if(logbook&&job===3){
     choices.push(pick('把名额留给没有入选接力队的孩子，在国内再带一季','你翻出自己的旧训练日志，将按名次排人的那一栏折了过去。这一季仍要自己凑课时，出国的事也得往后放。'));
   } else if(workshop||job===3&&major===3&&keptDrawings){
     choices.push(pick('和学生借一面墙办展，作品卖不卖出去以后再说','学生先把自己的画挂了上去。你的画只剩一个小位置，这一季却有人和你一起收拾教室。'));
   } else if(job===2){
     choices.push(pick('把延期的成本写下来，先在国内走一次面试','申请材料仍在抽屉里。你多了一个能比较的岗位，却可能赶不上原来打算报名的那一期。'));
   } else choices.push(pick('把新工作谈成一段有截止日的合作，再留半年','暂时不用切断眼前的关系；半年后，对方还需不需要你，得从头再谈。'));
   break;
 }
 return scene;
}
function opportunitiesMissed(p){
 const i=p.length-1;
 return chapter(p.slice(0,i))[2].filter((_,j)=>j!==p[i]).map(x=>x.label);
}
function difference(p,q){
 const first=p.findIndex((choice,i)=>choice!==q[i]);
 if(first<0)return '';
 const a=history(p),b=history(q);
 const onlyThis=chapter(p.slice(0,-1))[2].filter(x=>!chapter(q.slice(0,-1))[2].some(y=>y.label===x.label));
 const differentDoor=onlyThis.length?'<p>这一次到了2012年，还能选择「'+onlyThis[0].label+'」。</p>':'';
 return '<article><h3>'+a[first].title+'</h3><p>这一次，你选择「'+a[first].label+'」。'+(first<6?a[first].result+' ':'')+a.at(-1).result+'</p><p>另一条路从「'+b[first].label+'」分开。'+(first<6?b[first].result+' ':'')+b.at(-1).result+'</p>'+differentDoor+'</article>';
}

function history(p){let rows=[];for(let i=0;i<p.length;i++){let [title,,choices]=chapter(p.slice(0,i));rows.push({title,...choices[p[i]]});}return rows;}
const valid=p=>Array.isArray(p)&&p.length<=7&&p.every((n,i)=>Number.isInteger(n)&&n>=0&&n<chapter(p.slice(0,i))[2].length);
if(typeof module!=='undefined')module.exports={chapter,history,valid,difference};
if(typeof document==='undefined')return;
const app=document.getElementById('robinApp');let path=[],slots=[],message='',comparison=null;
function restore(data){if(!valid(data.path)||!Array.isArray(data.slots)||!data.slots.every(valid))throw Error();path=data.path;slots=data.slots;}
try{let raw=localStorage.getItem(key);if(raw)restore(JSON.parse(raw));}catch{message='未能读取上次的进度。';}
function save(){try{localStorage.setItem(key,JSON.stringify({path,slots}));return true;}catch{message='设备未能保存，请先导出备份。';return false;}}
function keep(){if(!slots.some(p=>p.join()===path.join()))slots.push([...path]);}
function render(){
 let rows=history(path),real=realPath(path),last=rows.at(-1),done=path.length===7;
 let [title,body,choices]=done?[real?'2012 · 从上海出发':'2012 · 另一种人生',last.result,[]]:chapter(path);
 const other=slots.map((p,i)=>({p,i})).filter(({p})=>p.length===7&&p.join()!==path.join());
 const compare=done&&other.length?'<details open><summary>对照走完的另一条路</summary>'+other.map(({p,i})=>'<button class="wide" data-compare="'+i+'">'+history(p).at(-1).label+' · '+history(p)[3].label+'</button>').join('')+(other.some(x=>x.i===comparison)?difference(path,slots[comparison]):'')+'</details>':'';
 const retrospective=done?'<h2>在这次出发以前</h2><p>'+rows[3].result+' '+rows[4].result+' '+rows[5].result+'</p><details><summary>当时还可以怎样选</summary><p>'+opportunitiesMissed(path).join(' ／ ')+'</p></details>'+compare:'';
 app.innerHTML='<p role="status">'+message+'</p><small>'+(real?'真实节点 · 据 Robin 自述':'平行世界 · 虚构推演')+' · '+Math.min(7,path.length+1)+' / 7</small><h1>'+title+'</h1>'+(path.length===0?'<figure class="archive-photo"><img '+LifeMotion.attributes("assets/portrait-robin-age18.jpg")+' width="400" height="300" alt="Robin 18岁时的照片"><figcaption>人物档案 · Robin，18岁 · 本人提供</figcaption></figure><p>已发生的节点据 Robin 自述。改选后的场景、人物与结果均为虚构。</p>':'')+(last&&!done?'<blockquote>'+last.result+'</blockquote>':'')+'<p>'+body+'</p>'+choices.map((c,i)=>'<button class="wide" data-pick="'+i+'">'+c.label+'</button>').join('')+retrospective+(done?'<button class="primary" data-open>开启隐藏人物的虚构青年篇</button>':'')+'<details><summary>这条路上做过的选择</summary>'+rows.map(r=>'<p>'+r.title+' · '+r.label+'</p>').join('')+'</details><button class="wide" data-save>存下这个路口</button><button class="wide" data-new>从小学重新选择</button><details><summary>读取分支与备份</summary>'+slots.map((p,i)=>'<button class="wide" data-load="'+i+'">'+(p.length?history(p).at(-1).label:'小学起点')+' · '+p.length+'/7</button>').join('')+'<button class="wide" data-export>导出备份</button><label>导入备份 <input type="file" accept=".json"></label></details><p><a href="robin-legacy.html">打开旧版兴趣短篇及其存档</a></p>';
}
app.onclick=e=>{let b=e.target.closest('button');if(!b)return;let d=b.dataset;message='';
 if('compare' in d){comparison=Number(d.compare);render();return;}
 comparison=null;
 if('pick' in d&&path.length<7){const next=[...path,Number(d.pick)];if(!valid(next))return;keep();path=next;if(path.length===7)keep();}
 else if('load' in d){keep();path=[...slots[Number(d.load)]];}
 else if('save' in d){keep();message='已保存这个路口。';}
 else if('new' in d){keep();path=[];}
 else if('open' in d&&path.length===7){if(save()){try{localStorage.setItem(LifeHiddenCharacter.key,'1');location.href='./?character=robin05';}catch{message='无法保存解锁状态。';}}render();return;}
 else if('export' in d){let a=document.createElement('a'),u=URL.createObjectURL(new Blob([JSON.stringify({path,slots})],{type:'application/json'}));a.href=u;a.download='robin-origins.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);return;}
 save();render();window.scrollTo(0,0);};
app.onchange=async e=>{let f=e.target.files?.[0];if(!f)return;try{if(f.size>2000000)throw Error();let previous=[...slots,[...path]];restore(JSON.parse(await f.text()));for(let p of previous)if(!slots.some(q=>q.join()===p.join()))slots.push(p);save();}catch{message='备份格式不正确。';}render();};
document.getElementById('exitRobin').onclick=()=>{if(save())location.href='./';else render();};render();
})();
