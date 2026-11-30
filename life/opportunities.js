/* Objects, people and promises that can return later in the same playthrough. */
(function (root) {
'use strict';

// Each scene has two invitations. People who can convene a room hear the first.
// People who have developed an eye for detail notice the second.
const encounters = {
  ethan73: {
    opening:'Nora 留下的试镜地址', title:'候场室里少了一个人', media:'theatre',
    situation:'读本会快开始了，和新人搭戏的人还在路上。一摞角色页放在窗台上，Nora 在门边问谁愿意先试。',
    public:'交上自己的角色页，按顺序试读', practice:'坐后排记他们在哪儿停顿，走前留个地址。万一下回缺的是我呢？',
    social:['召集等候的演员，先轮流搭一遍戏','候场的人挪开了椅子。演对手戏的姑娘在你的角色页背面写了名字。','约上次的搭档再排双人戏。这回试试，等她说完我再接。'],
    insight:['找出两版台词的不同，给大家标好停顿','你把两份错开的页码排在一起。Nora 留下了那本有批注的剧本。','带着批注过的剧本，争取一次读剧助理的轮值']
  },
  chen01: {
    opening:'桌上放着一只样衣袋', title:'样衣上的两种签名', media:'design',
    situation:'客户送回一件样衣。设计图写着沈宁的名字，随货的小卡却只印了工厂名。样衣下午要交，你们还有一个上午。',
    public:'把改过的样衣按时送去，附上设计名单', practice:'先收好纸样，谈妥署名再投。袖口能拆了重缝，名字漏印可难补。',
    social:['请打版师和沈宁一起向买手介绍这件衣服','买手听完两个人的解释，把下次看样的邀请寄给了她们两个。','陪她们去看样，让打版师先讲袖口。今天我替她拎衣架。'],
    insight:['对照纸样与成衣，把改动标回原作者名下','你翻到被覆盖的那层纸样。沈宁认出了自己改过的袖口。','拿着那层纸样，把打版记录整理成册']
  },
  noah73: {
    opening:'空白磁带还剩一面', title:'录音红灯亮起之前', media:'studio',
    situation:'录音师把空白带穿过磁头。June 带来一张歌词纸，鼓手只能待到晚班开工。大家得决定把这段棚时用在哪里。',
    public:'录一遍完整的歌，交给制作人试听', practice:'抄谱回家，拿旧琴慢慢磨那两小节。鼓手要赶班，我这双手倒不用。',
    social:['请 June 领唱副歌，让乐队跟着她试一遍','副歌唱到第二遍时，鼓手换了节奏。June 把合唱那条带子留下了。','借回合唱带，和 June 编第二声部。她一开口，我那句也许得挪个窝。'],
    insight:['分别试听人声和底鼓，找到总被盖住的那句词','你在盒盖上标了走带位置。录音师交班时特地把这个记号指给下一位。','拿着那盒磁带，跟值班录音师学一次混音']
  },
  maya94: {
    opening:'裁缝铺门口的通告', title:'镜头外也有人在说话', media:'camera',
    situation:'试镜间只有一盏灯。试戏的片段写着母女争执，可对戏的人只负责念提示。Lucia 坐在角落，等你决定怎么演。',
    public:'按试镜流程把这段戏演完', practice:'把人物小传抄回剧团。她跟妈妈拌嘴时，真会把句子说这么完整？',
    social:['问对戏的人愿不愿意坐进光里，一起演完这场争执','她放下提示纸，第一次抬头看了你。收工时她问下次能不能再一起读戏。','约她回剧团排双人戏。上次她放下提示纸那一眼，我还想接一次。'],
    insight:['从台词里找出母亲没有说出口的事，再试一次','你停在那句答非所问的对白上。Lucia 在自己的台本里夹了一张签。','和 Lucia 重读夹签的那页，整理人物笔记']
  },
  yusuke91: {
    opening:'柜台上的第一台样机', title:'波形忽然断了一截', media:'electronics',
    situation:'演示桌上的传感器刚才还好好的，一接上长线就丢了一段信号。山本把下周的试用表留在桌上。',
    public:'交上现有的试用记录，写明故障', practice:'带样机回去重新接线。它刚才明明还好好的，这句话可交不了差。',
    social:['请操作员一起演示，让每个人说出手上那一步','大家轮流碰了碰接头，操作员终于说起自己平时怎样布线。他请你去现场看看。','去操作台边跟一个班。先把手揣兜里，看人家怎么走线。'],
    insight:['交换两根导线，留下能重复出现的故障波形','波形在同一处断开。山本借你一本记录簿，约好下次再接同一套线。','重搭记录簿里的电路，做一套对照试验']
  },
  jieun97: {
    opening:'预算会议旁的空位', title:'会议室最后一把椅子', media:'office',
    situation:'集团拨款会议快结束时，两家小承运商还在门外等。表上的到款日很整齐，司机说自己等的却是上个月那一笔。',
    public:'把承运商的说明随会议记录递交', practice:'明天跟仓库的车跑一趟。表上那句「已交接」，到底是谁在等谁？',
    social:['请司机和财务一起进来，各自讲完一次交接','司机说完，出纳也翻出了退回的单子。两人约你下次到仓库核对。','赴仓库的约，请司机和出纳当面走一遍。这回我坐旁边记。'],
    insight:['把同一票货的签收、开票和入账日期对在一起','三张单据说的是同一票货，却跨了两个月。韩秀珍把复印件交给你继续查。','循着那份复印件，把下一批运单核到末页']
  },
  lukas89: {
    opening:'印刷机旁的一叠来稿', title:'采访对象划掉了一行字', media:'school',
    situation:'独立书稿就要送印。受访者用铅笔删去了一句话，Felix 的照片却恰好拍到了那件事。Greta 在等最后一份校样。',
    public:'交一版删去引语和相关照片的校样', practice:'先压下这一页，重读采访记录。铅笔划得很轻，人家的意思倒很清楚。',
    social:['邀受访者和 Felix 坐下来，一起挑可刊出的照片','受访者指着窗边的一张说，这张才像我们的生活。Felix 留了一份联系印样。','带上印样，和受访者一起写图注。第一句请对方起，我的笔先搁着。'],
    insight:['把底片编号和逐字稿逐条核对，标出误配的图注','你在页边圈出了错位的两个编号。Greta 把下一份校样单独留给你。','拿着那张有圈记的校样，跟一回印厂夜班']
  },
  camille08: {
    opening:'泳道边的选拔名单', title:'最后半条泳道', media:'pool',
    situation:'闭馆前剩下半条可用泳道，选拔报名还缺一段训练记录。Alex 在池边拿着表，Lea 也正等这段水线。',
    public:'按报名要求游一组，请教练记时', practice:'今天让出水线，上岸比划转身，改天补测。脚一沾地，动作倒听话了。',
    social:['邀请 Lea 和候场的队友轮流领游、轮流记圈','原本各等各的队友凑成一组。离开泳池时，Lea 问你周末还组不组。','约 Lea 她们再练一次接力。我想听听，换我在岸上喊出发是什么感觉。'],
    insight:['把前后半程拆开记时，找出掉速的那个转身','转身附近的两次记录差得格外多。Alex 给你留了一张分段表。','用那张分段表，专门练容易掉速的转身']
  },
  lin01: {
    opening:'老师留着一张报名表', title:'公告栏上叠着两张通知', media:'school',
    situation:'县城公告栏刚贴出勤工与旁听安排，两张纸边缘卷在一起。林燕快要去上工，赵敏让你先看清楚再决定。',
    public:'在公开登记册上填下自己的可到时间', practice:'把旁听地址抄在作业本上，今晚先补功课。真坐进教室，总得跟得上。',
    social:['叫上同路的学徒，一起找值班老师商量轮换','几个人凑出了一张轮值表。老师让你们下周带着各自的班次再来。','揣着大家的班表找老师试排。谁少上一班工，都得先问问本人。'],
    insight:['对照两张表，圈出兼容零工和旁听的半天','原来两张纸上的时间指的是不同的教室。赵敏在你的抄件上签了名。','依照那份签过名的课表，去旁听第一节课']
  },
  sam73: {
    opening:'修理铺开门以前', title:'柜台上有一只退回来的零件', media:'electronics',
    situation:'修理铺的顾客说车修过还是有异响。Frank 正赶着下一单，柜台上放着换下来的零件和一张沾油的工单。',
    public:'把返修情况写上工单，排进当天的队', practice:'先跟师傅查一台没毛病的车。正常的声音，我还真没好好听过。',
    social:['请顾客再说一遍听见异响的时刻，约师傅一同听','顾客提到只有刚开出巷口才响。Frank 请你在下次交车时也到场。','交车前赶回铺里，请顾客自己听。扳手先放下，我一身家伙比车还响。'],
    insight:['对照两张工单上的型号，取回包装盒核实','包装盒和工单末尾的字母不一样。Frank 把两张单子钉进返修簿。','翻开返修簿，用旧件练一次逐项核对']
  },
  ruth73: {
    opening:'夜校的灯还亮着', title:'夜校门上的调课条', media:'school',
    situation:'教室门上贴了一张调课条。几位轮班学生站在那里，谁都不敢说自己下周一定能来。Mary 把点名册夹在臂弯里。',
    public:'把能到的晚上登记给 Mary', practice:'借讲义回家，等班表出来再答复。点名的时候，我希望自己真坐在那儿。',
    social:['让轮班同学各写一个能来的时段，带去和 Mary 商量','白纸上第一次排出了能坐满一桌的晚上。Mary 把钥匙借给那天最早到的人。','去开门最早的那桌轮着补课。我漏的那一页，说不定正好有人听懂了。'],
    insight:['并排抄下课表和车次，拼出能赶上的一组课','别人只看见撞班，你在纸上找出了两个能连上的时段。Mary 留下了你的抄本。','按那份抄本跑一趟，把最晚能赶上的车补进去']
  },
  aki91: {
    opening:'一张可以写清楚的工单', title:'控制板旁边缺了一行字', media:'electronics',
    situation:'招聘方把旧控制板摆上桌，只说可以试做。田中要等一份诊断，晴子带来纸笔，面板上两个按钮的字快磨没了。',
    public:'提交书面诊断，把无法确认的部分圈出', practice:'记下面板编号，回店翻手册。这两个磨秃的按钮，我可不想靠猜。',
    social:['请操作员用手势演一遍，同时用纸笔确认每一步','操作员拿笔画出了停机时的顺序。晴子把那张图留给你们共同修改。','带图回去，请晴子和操作员一起改工单。哪一步还得靠我解释，就再画一遍。'],
    insight:['沿指示灯的顺序排查，画出两个按钮的区别','你在表格上标出两条截然不同的回路。田中空出了一个下午让你复测。','在约好的下午，用两条回路验证书面诊断']
  },
  seo97: {
    opening:'仓库里借来的一支铅笔', title:'收货本上多了一笔', media:'office',
    situation:'临时仓库打烊前，收货本上留下一笔没人签名的退货。崔英正在交班，韩美记得货车回来过。',
    public:'把未签收的退货单列出，跟随正常流程交班', practice:'留下理空箱，把单据按时段排开。先弄清哪箱先回来，才好开口。',
    social:['请当班司机与收货员同桌，把退货经过说清','司机和收货员各补上了自己记得的一段。崔英邀你下次来做交班记录。','去赴崔英的约，替司机和收货员记交班。哪句没听清，我就空一行当面问。'],
    insight:['对照箱签和货号，找出被记了两次的箱子','两列看似相同的数字指向同一只箱子。崔英把那页账留给你作样本。','照着样本另做一页退货账，请崔英复核']
  },
  ana94: {
    opening:'去训练场的那班车', title:'教练手里多了一张报名表', media:'track',
    situation:'俱乐部把测试放在工作日下午。Teresa 手里还有一张未填的报名表，Beatriz 在算回家接弟妹需要留多久。',
    public:'登记能参加的本地测试，等正式通知', practice:'今天照常跑完训练。接弟妹那段路可没教练替我掐表。',
    social:['邀同班的跑者一起找教练，商量分组起跑','几位跑者不用再各自去请假。Teresa 请你下回提前带来大家的班表。','带班表去排分组，把赶着上工的人排在前面。起跑枪可叫不停车。'],
    insight:['对照通勤和分段记录，找出不用旷工的测试窗口','你圈出的那一栏原本没人填。Teresa 把窄窄的时间条夹在训练本里。','按训练本夹着的时间条，试跑同一段路']
  },
  zhixia01: {
    opening:'借来的录音机', title:'磁带里有一句不愿播的话', media:'studio',
    situation:'何岚等着试听节目。受访的阿姨喜欢故事开头，却不想让邻居听见后半句。叶舟停下画封面的手。',
    public:'剪去整段私人谈话，交一版试听', practice:'先缓缓投稿，给原带编目录。盒脊上写地点就好，那半句话留在盒子里。',
    social:['请阿姨亲手按下暂停键，陪她选出愿意留下的那段','她反复听了两遍，最后自己写下片名，还约你去听早市开门的声音。','赴阿姨的早市之约，让她挑人介绍。录音机先搁包里，我也想先认个人。'],
    insight:['把同日两轨录音对齐，单独取出她想保留的环境声','滚轴摩擦声过去，远处有一声车铃。何岚在盒脊上给这个剪点画了圈。','带上标着剪点的磁带，去编辑室做第二次剪辑']
  },
  robin05: {
    opening:'一把吉他，一本空白排练簿', title:'排练室只剩一个下午', media:'theatre',
    situation:'小剧场的排练快散了，制作助理需要一份能交出去的样本。顾言在收电线，陆川问你这一个下午想留下什么。',
    public:'完成一段个人样本，按约交给制作人', practice:'把今天卡住的地方记下来，回去再练。尤其那段，手忙着换和弦，嘴就忘了词。',
    social:['把乐手和演员请到同一张桌旁，商量合做一段开场','有人敲了四拍，有人顺着节拍念了第一句。散场前大家约好再来一次。','回排练室跟大家合开场。这回先跟上那四拍，再管自己站得帅不帅。'],
    insight:['对着排练记录寻找换场的空隙，写一页提示单','顾言按你的单子试了一遍，终于在熄灯前收到了提示。他把单子夹进剧本。','把夹在剧本里的提示单带到下一场排练']
  }
};

const openingThoughts = {
  ethan73: ["这张脸能付房租吗？今天倒可以试试。", "下夜班再背词，至少犯错时有人告诉我错在哪儿。", "Ben 掌镜，我出镜。明早照常上工，谁也别睡过头。", "妈坐第三排时，总比别人早半拍笑。"],
  chen01: ["明早跟一车货。布到了厂门口，才算我真的懂这张单子。", "面试带自己的样衣。要是问起我爸，先请他们看针脚。", "沈宁是朋友，正因如此，钱怎么分今天就写下来。", "我想看看别处的人怎么穿一件外套，把袖口磨成什么样。"],
  noah73: ["唱片店要是真放我的歌，我得装作只是恰巧路过。", "先弄明白，那晚明明唱对了，录出来怎么这么薄。", "鼓手也掏了钱，那八小节就得听听他的意思。", "酒馆老板记得我喝什么。下星期还有台可上，也挺好。"],
  maya94: ["对着镜头笑一整天，兴许够换几堂真想上的课。", "Lucia 上次只说了一句“听对面的人”。我还想试一次。", "先去敲第一扇门。要是厅里只有十把椅子，就演给十个人。", "周六谢幕，周一踩缝纫机。好在这两个踏板踩不混。"],
  yusuke91: ["草图边上还有三个问号，想找个能让我问到底的地方。", "顾客要是愿意掏钱，我才知道这个开关到底顺不顺手。", "能跟着师傅看一次机器停线，比猜一下午强。", "店里那台坏收音机还摊着。先让它响起来吧。"],
  jieun97: ["给我一本账和一支铅笔。开会时我想问数字是怎么算的。", "我喜欢他们的作品，但喜欢归喜欢，能亏多少得先写清。", "位置可以晚一点坐。下次有人递报表，我要看得懂第二页。", "想带相机出门一周，照片什么时候洗，最好也由我定。"],
  lukas89: ["这摞稿子遮住了我的姓。看我能从里面挑出什么。", "Felix 问第一句，我记对方停顿的地方。", "书架最上层那几本，到现在还有几页舍不得跳过去。", "换我站到镜头前？好，我也想知道等快门是什么滋味。"],
  camille08: ["入水前总想再看一眼隔壁道。算了，先游好自己的前五十米。", "泳镜和课本都装得下。难的是明早起床。", "小时候教练喊“放松”，我越听越紧张。我想换个教法。", "周日早上能慢慢吃一顿饭。光想想就值得留出来。"],
  lin01: ["把做过的题带上。表上写不下的，让老师翻翻本子。", "头一个月的工钱能不能先付床位？这句要当面问。", "借来的书周三得还。今晚先啃最难的那一章。", "堂姐那儿能借住几晚，我得问清楚，也好让奶奶放心。"],
  sam73: ["Frank 肯让我拆坏的那台？那我明早一定第一个到。", "先补上这星期的房租。那把套筒扳手再等一等。", "白天挣钱，晚上弄明白那声异响。慢一点我也认。", "Rose 的学费也要留着。我们摊开纸算一次，好过谁都说“我来”。"],
  ruth73: ["夜校那把椅子要是空着，我倒想坐上去一回。", "上星期改了三次班。再改，连挂钟都该领加班费了。", "洗衣机转完还有一刻钟，正好够我读两页。", "先问 Joan 哪天真有空。她也有想关上门歇一歇的时候。"],
  aki91: ["工单第三行写着故障怎么复现。师傅看到那里，自然会问我。", "把交班的事写清楚，我们两班人都少猜一次。", "那块旧电路板带回去。今晚接对一条线也算。", "我先写下最常漏掉的提示，再跟田中试一种改法。"],
  seo97: ["让我对一遍这几箱货吧。借来的铅笔也能把账记清楚。", "先有个准日子发工钱，晚饭时就能少猜一道题。", "柜台清静下来，我把今天没对上的两笔再算一遍。", "家里的账我愿意帮。可要是每一栏都写我，账本也会算错。"],
  ana94: ["跑表可没替我夸过一句。把那几页给教练看。", "下班还能跑到那棵树。今天先把这一段守住。", "我带孩子那天归她跑。轮到我，可不许她把上坡那段也跑了！", "不用先买车票就能测一次？那我把鞋带系紧点。"],
  zhixia01: ["想学会把两句话接好，还能听出说话的人刚刚犹豫过。", "周末去录菜场开门。晚五分钟，那扇铁门就响过了。", "叶舟做第一页，我找第一段声音。先做出一期给人听。", "今晚的饭桌也值得录。不过，得先问爸妈肯不肯。"],
  robin05: ["先留住饭碗。晚上关上门，那个和弦再按错也没人扣工资。", "真上台我会不会只顾看地板？去排一次就晓得了。", "先做一张能打开的网页。点一下就有反应，这事我挺想试。", "给自己空出一个晚上。到时候弹琴还是发呆，我自己定。"],
};

function apply(s, c, step, ch, scene) {
  const item = encounters[c.id];
  if (step===5 && (s.stress>=60 || s.health<72)) {
    scene={...scene,choices:[...scene.choices,ch('把密集课程推到下期，先把休息日排回去',{health:9,stress:-10,career:-2},'你空出了原先要赶路的那一天。等能睡个整觉，才重新翻开课程表。',{months:3,flag:{protectedRest:true}})]};
  }
  if (step === 0) {
    const thoughts = openingThoughts[c.id];
    return {...scene, title:item.opening, choices:scene.choices.map((choice, i) =>
      ({...choice, description:thoughts[i] || choice.description}))};
  }
  if (step === 3) {
    const choices = [
      ch(item.public,{skills:4,career:3},'你把手头能交付的部分做完，留下姓名，回去等消息。',{flag:{entry:'open'},chance:.48}),
      ch(item.practice,{skills:9,stress:-3},'你把没有弄明白的地方记了下来。再回到这里时，你知道该先问什么。',{flag:{entry:'practice'}}),
      ch('请'+c.mentor+'陪你准备，自己出面争取',{network:4,skills:3},c.mentor+'指出一个你没留意的细节。轮到你开口时，对方把时间留给了你。',{flag:{entry:'mentor'},bond:0,chance:.53}),
      ch('先把答复缓一缓，保住手头的安排',{freedom:6,stress:-5},'你说明这次能承担的范围，把原先约好的人和事排回日程。',{flag:{entry:'defer'}})
    ];
    for (const [key,available] of [['social',s.traits.social+(s.flags.path==='spotlight'?3:0)>=78],['insight',s.traits.intellect+(s.flags.trained?2:0)>=86]]) {
      if (!available) continue;
      const [label,result]=item[key];
      choices.push(ch(label,key==='social'?{network:8,family:2}:{skills:9,career:2},result,{flag:{invitation:key,entry:key}}));
    }
    return {...scene,title:item.title,text:item.situation,media:item.media,choices};
  }
  if(step===7&&s.flags.reflectionVersion==='1'&&scene.choices.filter(o=>!o.require||o.require(s)).length<6){
    const earlier=(s.probabilityLog||[]).find(r=>r.node<step&&['failure','loss','success','breakthrough'].includes(r.outcome));
    if(earlier){
      const failed=['failure','loss'].includes(earlier.outcome);
      const extra=failed
        ? ch('先拿上次没通过的材料，换一次同行复核',{skills:6,network:3,freedom:-3},'原本回绝你的人圈出一处外行看不见的要求。你放过了这一轮报名，把那张有批注的纸收进包里。',{flag:{learnedResponse:'verify'},months:3})
        : ch('用上次留下的好名声替新人作介绍，把话讲到担保之前',{network:6,family:2,stress:4},'介绍信送出去了。后来对方一遇到麻烦就先找你，你不得不说清哪些事自己也做不了主。',{flag:{learnedResponse:'introduce'},months:3});
      return {...scene,choices:[...scene.choices,extra]};
    }
  }
  const invitation=item[s.flags.invitation];
  if (step===5 && Array.isArray(invitation)) {
    const social=s.flags.invitation==='social';
    return {...scene,text:scene.text+'\n'+invitation[1],choices:[...scene.choices,ch(invitation[2],social?{network:9,skills:4}:{skills:12,career:3},social?'你按约出现。散场前，对方问你下一次愿不愿意带一个新人一起来。':'你把做过的步骤重新验证了一遍，留下了一份别人也能照着用的记录。',{flag:{keptInvitation:true,trained:true},months:6})]};
  }
  if (step===9 && s.flags.keptInvitation) {
    return {...scene,text:scene.text+'\n'+(s.flags.invitation==='social'?'上回约你带新人的伙伴又来了，身后跟着一个有些拘谨的年轻人。':'有人带着你留下的记录来请教，折过角的一页上写满了新问题。'),choices:[...scene.choices,ch('留一个下午，把那次经历教给后来的人',{family:4,network:5,freedom:-2},'临走时，对方用自己的话又讲了一遍。你第一次听见这段经历在别人口中是什么样子。',{flag:{passedOn:true}})]};
  }
  return scene;
}

function grow(s,c) {
  const e=c.effect||{};
  // Listening and collaboration build rapport. A demanding run of shifts can erode it.
  const rapport=(c.bond!==undefined||c.person!==undefined?2:0)+Math.round((e.network||0)/3)+Math.round((e.family||0)/6)-(e.stress>=5?2:0);
  const attention=Math.round((e.skills||0)/4)-(s.stress>75&&e.stress>0?2:0);
  const clamp=n=>Math.max(0,Math.min(100,n));
  s.traits.social=clamp(s.traits.social+rapport);
  s.traits.intellect=clamp(s.traits.intellect+attention);
  s.traits.health=s.health;
  s.traits.network=s.network;
}
const api={apply,grow};
root.LifeOpportunities=api;
if(typeof module!=='undefined')module.exports=api;
})(globalThis);
