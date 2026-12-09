'use strict';

const columns = [['Year','年柱'],['Month','月柱'],['Day','日柱'],['Time','时柱']];
const $ = id => document.getElementById(id);
const date = $('date'), time = $('time'), unknown = $('unknown');
const elements = '木火土金水';

function makeChart(parts, seconds, withHour, sect) {
  const h = Math.floor(seconds / 3600), m = Math.floor(seconds % 3600 / 60);
  const b = Solar.fromYmdHms(...parts, h, m, seconds % 60).getLunar().getEightChar();
  b.setSect(sect);
  return columns.slice(0, withHour ? 4 : 3).map(([key,label]) => {
    const [stem, branch] = b['get' + key]();
    const [upper, lower] = b['get' + key + 'WuXing']();
    const face = key === 'Day' ? '日元' : b['get' + key + 'ShiShenGan']();
    return {label,stem,branch,upper,lower,face,inner:b['get' + key + 'ShiShenZhi']()[0]};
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
  '往小猪存钱罐投硬币的水豚','用望远镜寻找机会的水豚摊主','拿着夹板核对名单的水豚','伸手稳稳接住纸箱的水豚',
  '窝在扶手椅里捧书的水豚','在台灯下研究拼图的水豚侦探','守着小笼包、茶壶和汤面的水豚','拍着铃鼓唱歌跳舞的水豚'
];
function portrait(person) {
  return '<img width="362" height="362" src="art/role-'+String(person.picture).padStart(2,'0')+'.webp" alt="'+photoDescriptions[person.picture]+'">';
}
function panel(label, person, text) {
  return '<div class="panel">'+portrait(person)+'<div><span class="caption">'+label+'</span><h3>'+person.title+'</h3><p>'+text+'</p></div></div>';
}
function read(chart,sign) {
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
  const main='<article class="photo"><div class="lead">'+printPhoto(sign)+'<div class="lead-copy"><p class="caption">你的第一反应 · 属'+sign+'</p><h2 id="result-title" tabindex="-1">'+core.title+'</h2><p class="quote">“'+core.quote+'”</p><p>'+core.scene+'</p></div></div>';
  const strip=voice.picture===publicSide.picture
    ? '<div class="strip together"><div class="panel">'+portrait(voice)+'<div><h3>'+voice.title+(voice.title===publicSide.title?'':' · '+publicSide.title)+'</h3><p><b class="caption">你自己说　</b>'+voice.wish+'</p><p><b class="caption">朋友眼里　</b>'+publicSide.first+'</p></div></div></div>'
    : '<div class="strip">'+panel('你自己说',voice,voice.wish)+panel('朋友眼里',publicSide,publicSide.first)+'</div>';
  const notes='<div class="tails"><p>'+seen+'</p></div></article>';
  const extra=others.length?'<details class="invite"><summary>再听朋友补两句</summary>'+others.map(p=>'<p>'+p.first+'</p>').join('')+'</details>':'';
  return main+strip+notes+scenes(month,day,core,difference)+extra;
}
function syncTime(){
  time.disabled=unknown.checked;
  time.required=!unknown.checked;
}
function openStudio(){
  $('result').hidden=true;
  $('studio').hidden=false;
  date.focus();
}
$('unknown').addEventListener('change',syncTime);
$('again').addEventListener('click',openStudio);
function showPhoto(isSample) {
  const sign=Solar.fromYmd(...date.value.split("-").map(Number)).getLunar().getYearShengXiao();
  const options=possibleCharts(date.value,unknown.checked?'':time.value);
  $('stamp').textContent=(isSample?'照相馆样片':'你的生日底片')+' · '+date.value+(unknown.checked?' · 时间不详':' · '+time.value);
  const choices=$('choices');choices.replaceChildren();
  const show=i=>{$('reading').innerHTML=read(options[i].chart,sign);};
  if(options.length>1){
    const label=document.createElement('label');
    label.className='variant';
    label.textContent=unknown.checked?'这天出生早晚可能拍出不同的你。选个时间段看看。':'这个时间刚好在分界附近，可以看看两种照片。';
    const select=document.createElement('select');
    options.forEach((o,i)=>select.add(new Option(o.periods.join(' / '),String(i))));
    select.addEventListener('change',()=>show(Number(select.value)));
    label.append(select);choices.append(label);
  }
  show(0);
  $('studio').hidden=true;$('result').hidden=false;
  $('result-title').focus({preventScroll:true});
  window.scrollTo(0,0);
}
$('form').addEventListener('submit',event=>{event.preventDefault();
  if (birthdayPicker.normalize()) showPhoto(false);});
$('sample').addEventListener('click',()=>{
  const saved=[date.value,time.value,unknown.checked];
  date.value='2000-04-08';time.value='12:00';unknown.checked=false;
  showPhoto(true);
  [date.value,time.value,unknown.checked]=saved;
  syncTime();
});
syncTime();
