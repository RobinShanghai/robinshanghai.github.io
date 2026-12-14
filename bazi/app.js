'use strict';

const columns = [['Year','年柱'],['Month','月柱'],['Day','日柱'],['Time','时柱']];
const $ = id => document.getElementById(id);
const date = $('date'), time = $('time');
const elements = '木火土金水';

function makeChart(parts, seconds, withHour, sect) {
  const h = Math.floor(seconds / 3600), m = Math.floor(seconds % 3600 / 60);
  const b = Solar.fromYmdHms(...parts, h, m, seconds % 60).getLunar().getEightChar();
  b.setSect(sect);
  return columns.slice(0, withHour ? 4 : 3).map(([key,label]) => {
    const [stem, branch] = b['get' + key]();
    const [upper, lower] = b['get' + key + 'WuXing']();
    const face = key === 'Day' ? '日元' : b['get' + key + 'ShiShenGan']();
    const hidden=b['get'+key+'HideGan'](), roles=b['get'+key+'ShiShenZhi']();
    return {label,stem,branch,upper,lower,face,inner:roles[0],hidden,roles,nayin:b['get'+key+'NaYin']()};
  });
}
function clock(seconds) {
  return [Math.floor(seconds/3600), Math.floor(seconds%3600/60), seconds%60].map(n => String(n).padStart(2,'0')).join(':');
}
function possibleCharts(iso, hm) {
  const parts = iso.split('-').map(Number);
  const [hour,minute] = (hm || '00:00').split(':').map(Number);
  const start = hm ? hour*3600+minute*60 : 0, end = hm ? start+60 : 86400;
  const day = Solar.fromYmdHms(...parts,12,0,0).getLunar();
  const cuts = new Set([start,end]);
  const insert = t => { if (t > start && t < end) cuts.add(t); };
  insert(23*3600);
  const terms = day.getJieQiTable();
  for (const key of LunarUtil.JIE_QI_IN_USE.filter((_, i) => i % 2 === 0)) {
    const term = terms[key];
    if (term.toYmd() === iso) insert(term.getHour()*3600+term.getMinute()*60+term.getSecond());
  }
  const edges = [...cuts].sort((a,b) => a-b), options = new Map();
  for (let i=0;i<edges.length-1;i++) {
    const from = edges[i], until = edges[i+1], late = from >= 23*3600;
    for (const sect of late ? [2,1] : [2]) {
      const chart = makeChart(parts,from,Boolean(hm),sect);
      const key = chart.map(p=>p.stem+p.branch).join(' ');
      const period = clock(from)+'–'+clock(until-1)+(late ? (sect===2?'（算作当天）':'（算作第二天）') : '');
      if (!options.has(key)) options.set(key,{chart,periods:[]});
      options.get(key).periods.push(period);
    }
  }
  return [...options.values()];
}
const photoDescriptions = [
  '踩着滑板往前溜的水豚','系紧头带冲刺的水豚','兴致勃勃玩发条陀螺的水豚','拿着地图另画路线的水豚',
  '往小猪存钱罐投硬币的水豚','用望远镜寻找机会的水豚','拿着夹板核对名单的水豚','伸手稳稳接住纸箱的水豚',
  '窝在扶手椅里捧书的水豚','在台灯下研究拼图的水豚侦探','夹起小笼包的水豚','拍着铃鼓唱歌跳舞的水豚'
];
function portrait(person) {
  const i=person.picture;
  return '<span class="moment" role="img" aria-label="'+photoDescriptions[i]+'" style="background-position:'+(i%4*100/3)+'% '+Math.floor(i/4)*50+'%"></span>';
}
function panel(label, person, text) {
  return '<div class="panel">'+portrait(person)+'<div><span class="caption">'+label+'</span><h3>'+person.title+'</h3><p>'+text+'</p></div></div>';
}
function read(chart,sign,star) {
  const [,month,day]=chart;
  const core=getCharacter(month.inner,month.lower), voice=getCharacter(day.inner,day.lower);
  const outer=chart.filter((_,i)=>i!==2);
  // Lead with a visible trait that has support below. Keep the other distinct
  // visible traits as short asides, instead of counting repeated stems as votes.
  const hasRoot=p=>chart.some(q=>q.lower===p.upper);
  const lead=outer.find(p=>p.upper===month.lower) || outer.find(hasRoot) || outer[0];
  const publicSide=getCharacter(lead.face,lead.upper);
  const others=[...new Set(outer.map(p=>getCharacter(p.face,p.upper)))].filter(p=>p!==publicSide);
  const difference=(elements.indexOf(day.lower)-elements.indexOf(month.lower)+5)%5;
  const visible=outer.some(p=>p.upper===month.lower);
  const seen=visible?'你下意识会做的事，平时也容易表现出来。朋友看完这张照片，可能会说“这不就是你嘛！”':chart.length===4?'要跟你熟一点，才容易撞见你下意识的这一面。':'光凭记得的生日，你的第一反应可能还没全露出来。';
  const main='<article class="photo"><div class="lead">'+printPhoto(sign)+'<div class="lead-copy"><p class="caption">生肖'+sign+'　·　'+star+'座　·　'+day.stem+day.upper+'日主</p><h2 id="result-title" tabindex="-1">'+core.title+'</h2><p class="quote">“'+core.quote+'”</p><p>'+core.scene+'</p></div></div>';
  const strip=voice.picture===publicSide.picture
    ? '<div class="strip together"><div class="panel">'+portrait(voice)+'<div><h3>'+voice.title+(voice.title===publicSide.title?'':' · '+publicSide.title)+'</h3><p><b class="caption">你自己说　</b>'+voice.wish+'</p><p><b class="caption">朋友眼里　</b>'+publicSide.first+'</p></div></div></div>'
    : '<div class="strip">'+panel('你自己说',voice,voice.wish)+panel('朋友眼里',publicSide,publicSide.first)+'</div>';
  const notes='<div class="tails"><p>'+seen+'</p></div></section>';
  const extra=others.length?'<details class="invite"><summary>再听朋友补两句</summary>'+others.map(p=>'<p>'+p.first+'</p>').join('')+'</details>':'';
  return main+'</article>'+profile(chart,star,sign)+'<section class="faces"><h3>你眼中的自己，朋友眼中的你</h3>'+strip+notes+scenes(month,day,core,difference)+extra;
}
// Calendar signs use the same fixed civil dates as Solar.getXingZuo().
const stars={
  白羊:['火','开创','看到没试过的东西，先把袖子卷起来。'],
  金牛:['土','固定','认准了好吃的店，会带着喜欢的人再去一次。'],
  双子:['风','变动','听到一句有趣的话，能顺手打开三个新话题。'],
  巨蟹:['水','开创','朋友随口提过的小事，可能早被你记在了心里。'],
  狮子:['火','固定','聚光灯亮起的时候，还会拉上朋友一起入镜。'],
  处女:['土','变动','合照之前，总能发现谁的衣领还没翻好。'],
  天秤:['风','开创','挑照片时，想让每个人都喜欢镜头里的自己。'],
  天蝎:['水','固定','别人在看合照，你已经注意到角落里那个眼神。'],
  射手:['火','变动','出门拍张照片，回家时多了一条旅行路线。'],
  摩羯:['土','开创','想了很久的事，会被你悄悄写进下周的日历。'],
  水瓶:['风','固定','大家都站好时，你正想试试从镜子里拍。'],
  双鱼:['水','变动','翻到一张旧照片，连那天的背景音乐也想起来了。']
};
const stemNames='甲乙丙丁戊己庚辛壬癸';
const images=['参天大树','藤蔓花草','晴日暖阳','一盏灯火','山岩厚土','田园沃土','淬炼之金','精巧珠玉','江河大海','细雨晨露'];
function profile(chart,star,sign) {
  const day=chart[2], n=chart.length, stemIndex=stemNames.indexOf(day.stem);
  const [group,mode,story]=stars[star];
  const natal=animals['子丑寅卯辰巳午未申酉戌亥'.indexOf(chart[0].branch)];
  const row=(name,fn)=>'<tr><th scope="row">'+name+'</th>'+chart.map(p=>'<td>'+fn(p)+'</td>').join('')+'</tr>';
  const cell=(letter,el)=>'<span class="pair" data-el="'+el+'"><b>'+letter+'</b>'+el+'</span>';
  const hist=[...elements].map(el=>{
    const count=chart.reduce((sum,p)=>sum+Number(p.upper===el)+Number(p.lower===el),0);
    return '<span data-el="'+el+'">'+el+' <strong>'+count+'</strong></span>';
  }).join('');
  return `<section class="identity">
    <div class="traits">
      <div><span class="caption">星座 · ${group}象 / ${mode}宫</span><h3>${star}座</h3><p>${story}</p></div>
      <div><span class="caption">日主 · ${stemIndex%2?'阴':'阳'}${day.upper}</span><h3>${day.stem}${day.upper}</h3><p>日柱的天干是「${day.stem}」，传统取象为${images[stemIndex]}。</p></div>
    </div>
    <div class="chart"><h3>${n===3?'三柱六字':'四柱八字'}</h3>
    <table aria-label="干支与五行"><thead><tr><td></td>${chart.map(p=>'<th scope="col">'+p.label+'</th>').join('')}</tr></thead>
    <tbody>${row('十神',p=>p.face)}${row('天干',p=>cell(p.stem,p.upper))}${row('地支',p=>cell(p.branch,p.lower))}${row('主气',p=>p.inner)}</tbody></table>
    <div class="hist" aria-label="五行字数">${hist}</div>
    <p class="note">${n===3?'未填出生时间，未计时柱。':''}五行只统计上表的${n*2}个字，不含藏干，字数不代表旺衰。</p>
    ${sign!==natal?'<p class="note">生肖照按春节算，属'+sign+'。年柱按立春算，地支对应'+natal+'。两个换年日不同。</p>':''}
    <details class="extra"><summary>看藏干、十神与纳音</summary>
    <table aria-label="各柱藏干及纳音"><thead><tr><td></td>${chart.map(p=>'<th scope="col">'+p.label+'</th>').join('')}</tr></thead><tbody>
    ${row('藏干',p=>p.hidden.map((s,i)=>s+'·'+p.roles[i]).join('<br>'))}${row('纳音',p=>p.nayin)}</tbody></table>
    <p class="note">十神以日干「${day.stem}」为参照。上表的「主气」取地支第一个藏干对应的十神。这张性格照用月支的「${chart[1].inner}」写第一反应，用日支的「${day.inner}」写内心愿望。</p>
    </details></div>
  </section>`;
}
function syncTime(){
  $('clear').hidden=!time.value;
  $('hint').textContent=time.value?'将按北京时间排出四柱八字。':'只填生日看三柱六字，加上时间看四柱八字。';
}
function openStudio(){
  $('result').hidden=true;
  $('studio').hidden=false;
  syncTime();
  window.scrollTo(0,0);
  date.focus({preventScroll:true});
}
time.addEventListener('input',syncTime);
$('clear').onclick=()=>{ time.value='';syncTime();time.focus(); };
$('again').onclick=$('retake').onclick=openStudio;
function showPhoto(iso,hm,isSample=false){
  const solar=Solar.fromYmd(...iso.split('-').map(Number));
  const lunar=solar.getLunar(), sign=lunar.getYearShengXiao(),star=solar.getXingZuo();
  const options=possibleCharts(iso,hm);
  $('stamp').textContent=(isSample?'样片 · ':'')+iso+(hm?' '+hm:'')+'　农历'+lunar.getMonthInChinese()+'月'+lunar.getDayInChinese();
  const choices=$('choices');choices.replaceChildren();
  const show=i=>{$('reading').innerHTML=read(options[i].chart,sign,star);};
  if(options.length>1){
    const lateOnly=!hm && options.length===2 && options[0].periods[0]==='00:00:00–22:59:59';
    const box=document.createElement(lateOnly?'details':'div');
    box.className='variant';
    if(lateOnly)box.innerHTML='<summary>晚上 11 点后出生？可选择换日规则</summary>';
    const label=document.createElement('label');
    label.textContent=lateOnly?'默认午夜换日。':hm?'出生时间在分界附近，请选择对应时段。':'当天有节气交接，请按出生时段查看可能的排盘。';
    const select=document.createElement('select');
    options.forEach((o,i)=>select.add(new Option(lateOnly?(i?'23 点换日，日柱按次日算':'午夜换日，日柱按当天算'):o.periods.join(' / '),String(i))));
    select.addEventListener('change',()=>show(Number(select.value)));
    label.append(select);box.append(label);choices.append(box);
  }
  show(0);
  $('studio').hidden=true;$('result').hidden=false;
  $('result-title').focus({preventScroll:true});
  window.scrollTo(0,0);
}
$('form').addEventListener('submit',event=>{
  event.preventDefault();
  if(birthdayPicker.normalize())showPhoto(date.value,time.value);
});
$('sample').onclick=()=>showPhoto('2000-04-08','12:00',true);
syncTime();
