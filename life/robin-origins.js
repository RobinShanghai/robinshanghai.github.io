/* Robin's autobiographical chapter. Actual and imagined paths use separate save formats. */
(function(){
'use strict';
const key='robin_origins_2012_v1';
const pick=(label,result)=>({label,result});
function chapter(path){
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
 pick(police?'留下来了解政审要求，等待进一步答复':'留在上海，把手上的工作做完',police?'你留在上海继续等消息。警校是否录取仍然没有答案。':art?'你续下画室的租期，把没画完的那组作品重新挂上墙。':'你决定再留一年。接下来的日子，要从已经答应别人的那件事开始。'),
 pick(police?(art?'放下警校申请，带作品回画室':'放下警校申请，回到原专业找工作'):'先做一个短期项目，再决定是否远行',police?'你把申请资料收好，重新联络大学时的同学。第一份机会还要自己去谈。':'你把出发的日期留空，先给手里的项目定下交付日。')]];
 }}
function history(p){let rows=[];for(let i=0;i<p.length;i++){let [title,,choices]=chapter(p.slice(0,i));rows.push({title,...choices[p[i]]});}return rows;}
const valid=p=>Array.isArray(p)&&p.length<=7&&p.every(i=>Number.isInteger(i)&&i>=0&&i<3);
const app=document.getElementById('robinApp');let path=[],slots=[],message='';
function restore(data){if(!valid(data.path)||!Array.isArray(data.slots)||!data.slots.every(valid))throw Error();path=data.path;slots=data.slots;}
try{let raw=localStorage.getItem(key);if(raw)restore(JSON.parse(raw));}catch{message='未能读取上次的进度。';}
function save(){try{localStorage.setItem(key,JSON.stringify({path,slots}));return true;}catch{message='设备未能保存，请先导出备份。';return false;}}
function keep(){if(!slots.some(p=>p.join()===path.join()))slots.push([...path]);}
function render(){
 let rows=history(path),real=path.every(i=>i===0),last=rows.at(-1),done=path.length===7;
 let [title,body,choices]=done?[real?'2012 · 从上海出发':'2012 · 另一种人生',last.result,[]]:chapter(path);
 app.innerHTML='<p role="status">'+message+'</p><small>'+(real?'Robin 亲述路线':'平行世界 · 虚构推演')+' · '+Math.min(7,path.length+1)+' / 7</small><h1>'+title+'</h1>'+(last&&!done?'<blockquote>'+last.result+'</blockquote>':'')+'<p>'+body+'</p>'+choices.map((c,i)=>'<button class="wide" data-pick="'+i+'">'+c.label+'</button>').join('')+(done?'<button class="primary" data-open>开启隐藏人物的虚构青年篇</button>':'')+'<details><summary>这条路上做过的选择</summary>'+rows.map(r=>'<p>'+r.title+' · '+r.label+'</p>').join('')+'</details><button class="wide" data-save>存下这个路口</button><button class="wide" data-new>从小学重新选择</button><details><summary>读取分支与备份</summary>'+slots.map((p,i)=>'<button class="wide" data-load="'+i+'">'+(p.length?history(p).at(-1).label:'小学起点')+' · '+p.length+'/7</button>').join('')+'<button class="wide" data-export>导出备份</button><label>导入备份 <input type="file" accept=".json"></label></details><p><a href="robin-legacy.html">打开旧版兴趣短篇及其存档</a></p>';
}
app.onclick=e=>{let b=e.target.closest('button');if(!b)return;let d=b.dataset;message='';
 if('pick' in d&&path.length<7){keep();path.push(Number(d.pick));}
 else if('load' in d){keep();path=[...slots[Number(d.load)]];}
 else if('save' in d){keep();message='已保存这个路口。';}
 else if('new' in d){keep();path=[];}
 else if('open' in d&&path.length===7){if(save()){try{localStorage.setItem(LifeHiddenCharacter.key,'1');location.href='./?character=robin05';}catch{message='无法保存解锁状态。';}}render();return;}
 else if('export' in d){let a=document.createElement('a'),u=URL.createObjectURL(new Blob([JSON.stringify({path,slots})],{type:'application/json'}));a.href=u;a.download='robin-origins.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);return;}
 save();render();window.scrollTo(0,0);};
app.onchange=async e=>{let f=e.target.files?.[0];if(!f)return;try{if(f.size>2000000)throw Error();let previous=[...slots,[...path]];restore(JSON.parse(await f.text()));for(let p of previous)if(!slots.some(q=>q.join()===p.join()))slots.push(p);save();}catch{message='备份格式不正确。';}render();};
document.getElementById('exitRobin').onclick=()=>{if(save())location.href='./';else render();};render();
})();