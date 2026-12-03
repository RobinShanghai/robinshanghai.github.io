'use strict';

const meanings = {
  比肩: ['按自己的判断做事', '做选择时，容易先问自己认不认同，也会留意同伴怎样选择。'],
  劫财: ['愿意竞争，主动争取', '遇到大家都想要的机会，倾向于加入竞争，为自己争一份。'],
  食神: ['在兴趣里投入和创造', '碰到好玩的题目，愿意花时间琢磨做法，享受把自己的点子做出来。'],
  伤官: ['追问规则，尝试新办法', '遇到一句“一向如此”，容易接着问为什么，也愿意提出不同的做法。'],
  正财: ['看重稳定、可积累的回报', '更容易认同一分耕耘一分收获，愿意把事情一件件做实。'],
  偏财: ['寻找有弹性的回报', '面对按部就班的收入和一次更大的机会，后者更容易引起兴趣。'],
  正官: ['在意规矩与责任', '接手一件事时，会留意自己的职责，也关心怎样把事情办得合乎规矩。'],
  七杀: ['迎着压力作决断', '局面需要有人拿主意时，倾向于尽快作出选择、扛起眼前的任务。'],
  正印: ['重视学习与理解', '遇到问题，愿意先读一读、想一想，把道理弄明白再行动。'],
  偏印: ['喜欢钻研，愿意独自深想', '一个少有人问的问题，也可能让自己琢磨很久，想一直追到根上。']
};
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
      const period = clock(from)+'–'+clock(until-1)+(late ? (sect===2?'（零点换日）':'（子初换日）') : '');
      if (!options.has(key)) options.set(key,{chart,periods:[]});
      options.get(key).periods.push(period);
    }
  }
  return [...options.values()];
}
function relation(month,day) {
  const a=elements.indexOf(month.lower), b=elements.indexOf(day.lower);
  if (a===b) return '两处都属'+month.lower+'，底层兴趣和自己说得清的想法，在这层读法里方向相近。';
  const diff=(b-a+5)%5, generates=diff===1||diff===4, forward=diff===1||diff===2;
  const first=forward?month:day, second=forward?day:month;
  if (generates) return first.lower+'生'+second.lower+'。'+(forward?'月令生日支，底层兴趣容易支持自己想做的事。':'日支生月令，自己有意去做的事，也容易滋养原本的兴趣。');
  return first.lower+'克'+second.lower+'。两种动机可能互相牵制。按本课的轻重次序，遇到取舍时，先观察月令所指的倾向。';
}
function read(chart) {
  const [,month,day]=chart;
  const face=chart.filter((_,i)=>i!==2), known=chart.length===4;
  const table='<table aria-label="四柱与十神"><thead><tr><th scope="col">位置</th>'+columns.map(c=>'<th scope="col">'+c[1]+'</th>').join('')+'</tr></thead><tbody>'+
    [['天干','stem','face'],['地支','branch','inner']].map(([title,key,role])=>'<tr><th scope="row">'+title+'</th>'+columns.map((_,i)=>chart[i]?'<td><strong>'+chart[i][key]+'</strong><small>'+chart[i][role]+'</small></td>':'<td>未定</td>').join('')+'</tr>').join('')+'</tbody></table>';
  const point=(label,p)=>'<div class="point"><div class="eyebrow">'+label+' · '+p.branch+'（'+p.inner+'）</div><h3>'+meanings[p.inner][0]+'</h3><p>'+meanings[p.inner][1]+'</p></div>';
  const faceNotes=face.map(p=>{
    const roots=chart.filter(c=>c.lower===p.upper).map(c=>c.label[0]+'支'+c.branch);
    const basis=roots.length?'地支的'+roots.join('、')+'也属'+p.upper+'，这份外在表现有内在呼应。':
      known?'四支本气都没有同属'+p.upper+'的字，这一点在外表上更容易看到。':'已知三支本气暂未见同属'+p.upper+'的字，是否另有呼应要看时柱。';
    return '<li><b>'+p.label[0]+'干'+p.stem+' · '+p.face+'</b>　'+meanings[p.face][0]+'。'+basis+'</li>';
  });
  const surface=p=>{
    const matches=face.filter(c=>c.upper===p.lower).map(c=>c.label[0]+'干'+c.stem);
    if(matches.length) return matches.join('、')+'与它同属'+p.lower+'，别人也较容易看到这一面。';
    if(day.upper===p.lower) return '它与日元同属'+p.lower+'，读作对自身的呼应；其余已知天干未见同类。';
    return known?'三处外显天干均未见同类，这一面可能要相处久了才看得到。':'已知外显天干未见同类，时干是否透出仍待确认。';
  };
  const branches=chart.map(c=>c.branch);
  const signals=['申子辰','亥卯未','寅午戌','巳酉丑','辰戌','丑未'].filter(group=>[...group].every(b=>branches.includes(b)));
  return table+'<div class="points">'+point('月令 / 潜在驱动力',month)+point('日支 / 能察觉的想法',day)+'</div>'+
    '<div class="notes"><h3>这两种动机合不合拍？</h3><p>'+relation(month,day)+'</p></div>'+
    '<div class="notes"><h3>别人容易看到哪一面？</h3><p>以日干'+day.stem+'为“我”，来看其余天干。</p><ul>'+faceNotes.join('')+'</ul><p><b>月令'+month.branch+' · '+month.inner+'　</b>'+surface(month)+'</p><p><b>日支'+day.branch+' · '+day.inner+'　</b>'+surface(day)+'</p></div>'+
    (signals.length?'<p class="caution">盘中同时出现'+signals.join('、')+'。课堂提醒，地支组合可能改变原来的读法。以上保留本气直读，合化或冲库是否成立需另看全盘。</p>':'');
}
function reset() {
  time.disabled=unknown.checked; time.required=!unknown.checked;
  $('result').hidden=true; $('status').textContent='';
}
$('form').addEventListener('input',reset);
$('form').addEventListener('submit',event=>{
  event.preventDefault();
  const options=possibleCharts(date.value,unknown.checked?'':time.value);
  const choices=$('choices');choices.replaceChildren();
  $('stamp').textContent=date.value+' · '+(unknown.checked?'时辰未知，仅看三柱':time.value+' 北京时间');
  const show=i=>{$('reading').innerHTML=read(options[i].chart);};
  if(options.length>1){
    const label=document.createElement('label');
    label.textContent='时刻或换日口径会影响结果，选择要查看的排盘';
    const select=document.createElement('select');
    options.forEach((o,i)=>select.add(new Option(o.periods.join(' / '),String(i))));
    select.addEventListener('change',()=>show(Number(select.value)));
    label.append(select);choices.append(label);
  }
  show(0);$('result').hidden=false;$('status').textContent='';
  $('result-title').focus();
});
$('sample').addEventListener('click',()=>{
  date.value='2000-01-07';time.value='09:30';unknown.checked=false;reset();
  $('form').requestSubmit();
});
