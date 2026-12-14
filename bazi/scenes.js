'use strict';
const animals = '鼠牛虎兔龙蛇马羊猴鸡狗猪';
const props = ['随身相机','小雏菊','红领巾','写生簿','一朵云','袖珍读本','格子围巾','毛线球','香蕉','小闹钟','一封信','幸运币'];
function sticker(sign) {
  const i = animals.indexOf(sign);
  return '<span class="animal" role="img" aria-label="生肖'+sign+'，道具是'+props[i]+'" style="background-position:'+
    (i%4*100/3)+'% '+Math.floor(i/4)*50+'%"></span>';
}
function printPhoto(sign) {
  const i = animals.indexOf(sign);
  return '<figure class="print">'+sticker(sign)+'<figcaption>生肖'+sign+'　/　'+props[i]+'</figcaption></figure>';
}
const album=document.getElementById('previews'),viewer=document.getElementById('viewer');
album.innerHTML=[...animals].map((sign,i)=>'<button type="button" data-animal="'+i+'" aria-label="查看生肖'+sign+'">'+sticker(sign)+'<span>'+sign+'</span></button>').join('');
let currentPhoto=0;
function viewPhoto(n){
  currentPhoto=(n+12)%12;
  document.getElementById('bigPhoto').innerHTML=printPhoto(animals[currentPhoto]);
}
album.addEventListener('click',event=>{
  const button=event.target.closest('button');
  if(!button)return;
  viewPhoto(Number(button.dataset.animal));
  viewer.showModal();
});
document.getElementById('prev').onclick=()=>viewPhoto(currentPhoto-1);
document.getElementById('next').onclick=()=>viewPhoto(currentPhoto+1);
document.getElementById('close').onclick=()=>viewer.close();
viewer.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft')viewPhoto(currentPhoto-1);
  if(e.key==='ArrowRight')viewPhoto(currentPhoto+1);
});

// The month supplies the first impulse. The day supplies the desired outcome.
const reactions = {
  比肩:['我先去旁边走走，想来的跟上。','能一起逛，也能各自消失半小时。碰头时，你带了热栗子，对方带了两杯豆浆。','我自己挑条路'],
  劫财:['隔壁那桌也没订到？看谁先找到新地方！','你说今天只散步，对方忽然指着桥头说“最后到的请客”。你嘴上抗议，脚已经迈出去了。','来场小比赛'],
  食神:['先别散！街角那个小摊看着挺好玩。','对方能陪你把一件小事玩上半天。两个人给路过的小狗起名字，回家路上还在续集。','把今天玩尽兴'],
  伤官:['谁说聚会非得进店？整条街都能当餐厅。','你提个怪点子，对方没急着问靠不靠谱，先接了一句“那我带张野餐垫”。','试个没人试过的办法'],
  正财:['先把订金退了。别笑，够咱们加道菜。','上次随口提过想吃的点心，隔了两周，对方真给你带回来了。袋子还是温的。','让这趟有点实在的收获'],
  偏财:['来都来了，要不去看看那条刚开张的夜市？','两个人都愿意给意外留位置。路过旧货铺，进去十分钟，竟淘到找了半年的绝版书。','碰个意想不到的大惊喜'],
  正官:['先在群里说一声！还有人正往这儿赶呢。','说好七点在二号口见，六点五十九分你就看到了那把熟悉的伞。','把大家安排妥当'],
  七杀:['我找下一家，你们先去屋檐下躲雨。','你忙得腾不出手时，有人说“车叫好了，剩下的我来”。这回你终于能坐下喘口气。','赶紧把眼前这关过了'],
  正印:['你们先坐会儿，我问问来过的朋友。','你讲了半天一件小事，对方还记得开头那个细节。临走又认真说了一句“这事你处理得挺好”。','听个让人踏实的建议'],
  偏印:['等会儿，昨天还在接预约，怎么今天就歇业了？','你忽然抛出一个冷门问题，对方安静了两分钟。你以为聊死了，手机一响，收到三张考据截图。','把事情的来龙去脉弄明白']
};
const mood = {
  木:['换个角度','计划拐了个弯，你倒有机会看看沿路有什么新鲜事。','留一条岔路','把一件搁浅的爱好缩到五分钟。比如只画一只杯子，画歪了也算今天开了张。'],
  火:['招呼全场','你一开口，刚才还各自低头刷手机的人都抬起了头。','让人听见','今天遇见欣赏的人，直接说出一个具体细节。比如“你刚才把最后到的人也介绍了一遍，真周到”。'],
  土:['先稳住场面','你更惦记大家有没有地方坐，饿着肚子很难商量出好主意。','兑现一件小事','找出一句自己说过的“下次吧”，今天给它定个具体日子，顺手告诉对方。'],
  金:['划掉多余选项','远的、要排队的、已经打烊的，划掉三轮，选择题终于好做了。','做一次减法','翻开备忘录里最长的那份清单，只圈出今天真要做的一件事，给它留出十分钟。'],
  水:['悄悄换条路','你先听了听每个人的意思，心里已经绕出了另一条路。','换个人问问','挑一件卡住的事，找个跟你做法相反的朋友，问问他会从哪一步开始。先听完，别急着解释。']
};
function scenes(month,day,core,difference) {
  const impulse=reactions[month.inner], wish=reactions[day.inner], color=mood[month.lower];
  const verdict=[
    '两边节奏接近，第一反应通常就能带你往想去的方向走。',
    '顺着第一个念头试下去，反倒容易碰到你想要的结果。',
    '当心第一件事太有吸引力，忙完一圈才想起自己本来要做什么。',
    '有时你会为了心里的目标，硬把第一反应按回去。先给自己留五分钟再拍板。',
    '事情一有了着落，你反倒更有余裕去做本来就喜欢的事。'
  ][difference];
  const twist=month.inner==='偏印' && day.inner==='偏财'
    ? '你想去夜市捡个漏，手却在查老店停业的原因。给侦探十分钟，闹钟一响就出发。'
    : month.inner===day.inner ? '这次你的第一反应和愿望站在同一边。就照第一句话去做吧。'
    : '可你心里还惦记着“'+wish[2]+'”。'+verdict;
  return '<section class="stories"><h3>加洗三张花絮</h3>'+
    '<details class="invite" open><summary>01　约好的店，到了才发现歇业</summary><p class="quote">“'+impulse[0]+'”</p><p>'+color[1]+'</p><p>'+twist+'</p></details>'+
    '<details class="invite"><summary>02　什么样的搭子最对味？</summary><p>'+wish[1]+'</p><div class="outing">'+portrait(core)+'<p><b>周末约你的小窍门</b><br>'+core.invitation+'</p></div></details>'+
    '<details class="invite"><summary>03　今天想练哪一招？</summary><p>先从你顺手的「'+color[0]+'」开始，也可以换一招试试。</p><div class="tasks">'+
    Object.entries(mood).map(([key,v])=>'<button type="button" data-task="'+key+'" aria-pressed="'+(key===month.lower)+'">'+v[2]+'</button>').join('')+
    '</div><p id="task-note" aria-live="polite">'+color[3]+'</p></details></section>';
}
document.getElementById('reading').addEventListener('click',event=>{
  const button=event.target.closest('[data-task]');
  if (!button) return;
  button.parentElement.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===button));
  document.getElementById('task-note').textContent=mood[button.dataset.task][3];
});
