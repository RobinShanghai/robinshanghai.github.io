/* A retrospective chapter branches from an immutable youth snapshot. */
(function(root){
'use strict';
const stories=typeof module==='undefined'?root.LifeLaterStories:require('./later-stories');
const friends=typeof module==='undefined'?root.LifeOldFriends:require('./old-friends');
const ages=[35,50,65];
const option=(id,label,result)=>({id,label,result});
function context(s){
 const rolls=s.probabilityLog||[], f=s.flags;
 const setback=rolls.find(r=>['failure','loss'].includes(r.outcome));
 const success=rolls.find(r=>['success','breakthrough'].includes(r.outcome));
 // A closed venue or a changed schedule is shared by all forks at this checkpoint.
 const disruption=((s.rngState>>>8)%3);
 return {setback,success,disruption,buffer:s.savings>=6*s.living||s.support>=s.living,
   qualified:!!(f.qualification||f.trained),contact:!!(f.learnedResponse==='introduce'||f.keptInvitation||f.eraReturned||s.relations.some(r=>r.closeness>=85)),
   exhausted:s.stress>=60||s.health<68,care:!!(s.partner||f.reconnected||s.family>=85)};
}
function scene(s,path=s.later||[]){
 const n=path.length,d=stories[s.characterId],k=context(s),year=s.birthYear+ages[n];
 if(!d||n>=3)return null;
 const age=ages[n];
 let title,text,options;
 if(n===0){
   title=d.place;text=d.mid;
   options=[option('public',d.publicWork,d.publicResult),option('small',d.smallWork,d.smallResult),option('care',d.care,d.careResult),option('withdraw',d.withdraw,d.withdrawResult)];
   const early=s.history.at(-2);
   if(early&&s.flags.eraChoice)text+='\n你记起「'+early.title+'」那次，自己曾经这样选：'+early.decision+'。';
   if(!k.buffer){
     options[0].result+=' 在第一笔款结清前，你还得接零活付日常开销。';
   }else if(s.support>=s.living){
     options[0].result+=' 家里能接住你这段空档。谈交付时，你没有被迫接受对方开的第一个期限。';
   }
   if(k.buffer&&k.qualified)options.push(option('trial','拿出一段生活储备，先做一个有期限的试验','你承担了这段时间的开销，换来决定何时收手的权利。试过的东西还在，备用的钱已经花了。'));
   if(k.setback)options.push(option('repair','把那次没有如愿的经历写进交接簿','在「'+(s.history[s.history.length-1-k.setback.node]?.title||'那次申请')+'」留下的问题，你这次一项项记了下来。后来接手的人知道该先问谁，也看见了你当时的窘迫。'));
   if(friends.available(s)){
     const visit=friends.visits[s.characterId];
     // Keep the personal invitation and both earned opportunities on crowded menus.
     if(options.length===6)options=options.filter(o=>o.id!=='withdraw');
     options.push(option('visit',visit.invitation,visit.firstVisit));
   }
 }else if(path[0]==='visit'&&friends.available(s)){
   const encounter=n===1?friends.meeting(s,k):friends.reunion(s,path[1]);
   return {age,year,...encounter};
 }else if(n===1){
   const first=scene(s,[]).options.find(o=>o.id===path[0]);
   title=d.object;text=d.late+'\n'+first.result;
   const shocks=['临到交接，原定的场地不能用了。名单上的人有人接得起电话，有人已经换了班。','接班的人换了工作时间。原本可以顺路做的事，现在得特意腾出一个下午。','这一季，原先出钱的一方只肯付材料费。谁来出工、谁能等到结款，都得重新商量。'];
   text+='\n'+shocks[k.disruption];
   const specialist=path[0]==='public', domestic=path[0]==='care';
   // The same interruption can be absorbed, negotiated, or turn into lost paid time.
   const runway=k.buffer&&path[0]!=='trial';
   const canShare=domestic||k.contact;
   const guarded=s.flags.learnedResponse==='verify'||(k.setback&&!k.success)||path[0]==='withdraw';
   if(k.care&&s.partner)text+='\n'+s.partner+'问你能不能先留一个两个人都在家的晚上。日历已经摊在桌上。';
   else if(domestic)text+='\n以前轮到家里有事，大家就先叫你。现在你有事，却一时想不起该先找谁。';
   if(path[0]==='trial')text+='\n上次自己垫付的那段时间已经用过了。这次你得先找到一份有工钱的安排。';
   else if(!runway)text+='\n忙完这件事，就赶不上那一班有报酬的活。你把两个时间又对了一遍。';
   if(guarded)text+='\n你没有像年轻时那样先答应。这次把回信留到第二天，等自己想清楚。';
   options=[
     option('teach','带一个愿意接手的人，从最难的一步做起','那个下午你只教完一件事。后来对方改了你的办法，第一次没再打电话请示。'),
     option('boundary',domestic?'约家里人轮换，把自己的半天也写进日历':'留下能做的时段，其余的事交还给邀请的人','你把能到的日期亲手圈出来。有一次碰头因此没有叫你；那天你照约出现在另一张饭桌旁。'),
     option('paid',specialist?'把名字从主办栏移到有明确工钱的那一栏':'只接写清工时和报酬的部分','你终于知道这一周的工钱何时到手。等对方再找搭档时，先打给了那个随时有空的人。'),
     option('leave','交出钥匙，留一段不排日程的时间','起初你还会在惯常出门的点醒来。过了一阵，有个普通的下午，你没有去看钟。')
   ];
   if(k.disruption===0&&canShare){
     options[2]=option('room','借用熟人空着的地方，自己负责通知每一个人','地方借到了。临到开门还有人去了旧地址；你在门边等到天暗，才算把欠下的人情还掉一半。');
   }else if(k.disruption===2&&runway){
     options[2]=option('guarantee','先给来做事的人付工钱，自己等结款','做事的人准时拿到了钱。等到款项终于到账，你本来要办的另一件事已经过了报名日期。');
   }
   if(!runway&&!canShare){
     options[0]=option('evening','保住白天的班，把交接拆成几个晚上','白天的工钱保住了，晚饭却凉了好几次。来学的人只碰上你两回，后来照着那两回的笔记接着做。');
   }else if(runway&&specialist){
     options[0]=option('releaseTime','自己承担空班的开销，腾出完整的一周带新人','你把工作放下了一周。新人学会了独立开门，你重新接活时，原先的一个位置已经有人坐了。');
   }
   if(path[0]==='repair'||path[0]==='small')options.push(option('adapt','翻出当年的试做记录，换个地方重做最小的一部分','照着当年走不通的地方逐个删减，新安排终于挤进一个下午。原先最想保留的那一段也被划掉了。'));
   // This local offer takes the place of an otherwise generic way out.
   if(d.lateAction)options[3]=option('local',d.lateAction,d.lateResult);
   if(guarded&&options.length<5)options.push(option('inspect','答应之前，先跟着接班的人走一趟','你发现承诺里少算了一趟往返。第二天你提出改时间，有人愿意等，也有人先走了。'));
   if(k.contact&&path[0]!=='withdraw')options.push(option('call','问问青年时那条旧联系，如今还有谁方便帮忙','回电话的人没法给你原来的位置，却介绍了一个有空档的伙伴。你欠下的是一次将来要兑现的换班。'));
   if(specialist&&k.success)text+='\n以前做成的那件事还写着你的名字。有人因此坚持让你到场，连家里那顿饭也想让你改日。';
   if(k.exhausted)text+='\n你已经吃过硬撑的亏。这次回信前，先把来回的路也算进了工时。';
 }else{
   const last=scene(s,path.slice(0,1)).options.find(o=>o.id===path[1]);
   title='给'+d.object+'留个去处';
   text=last.result+'\n'+(d.farewell||'')+'\n翻到与「'+d.place+'」有关的那一页，你认出了自己当年的字。现在还有一处空白，可以由你决定留下什么。';
   options=[
     option('private','留给自己，在背面写下当时没说的话','纸留在自己的抽屉里。那句当年说不出口的话，终于有了一个不用解释的去处。'),
     option('gift','送给一个愿意听完来龙去脉的人','你从头说起，对方却记住了另一个细节。东西离开了你的手，有了你管不到的下一段故事。'),
     option('archive','留下可公开的一页，让私人部分跟自己回家','你逐字核过能公开的部分。留下的那一页有人能读懂，没交出去的部分也仍然属于你。'),
     option('release','把旧事讲完，给今天留一张白纸','那天你讲到一半停下来，问对面的人最近过得怎样。剩下的一下午，谈的都是眼下的事。')
   ];
   if(['teach','evening','releaseTime','call','room'].includes(path[1]))options.push(option('reply','请当年接过这件事的人，替这一页写另一面','回来的信里有一处和你的记忆完全不同。你把两种说法都留下了。'));
 }
 return {age,year,title,text,options};
}
function eligible(s){return s?.version===2&&s.turns===12&&s.phase==='end'&&!s.ended&&Object.hasOwn(stories,s.characterId);}
function valid(s){
 if(s?.later===undefined)return true;
 if(!eligible(s)||!Array.isArray(s.later)||s.later.length>3)return false;
 return s.later.every((id,i)=>scene(s,s.later.slice(0,i)).options.some(o=>o.id===id));
}
function records(s){
 return (s.later||[]).map((id,i)=>{const sc=scene(s,s.later.slice(0,i)),o=sc.options.find(x=>x.id===id);return {age:sc.age,date:sc.year+'年',title:sc.title,decision:o.label,result:o.result,passed:sc.options.filter(x=>x.id!==id).map(x=>x.label)};});
}
const api={scene,valid,eligible,records};
root.LifeLater=api;if(typeof module!=='undefined')module.exports=api;
})(globalThis);
