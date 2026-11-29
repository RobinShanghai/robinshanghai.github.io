# 人生的变量 V3.0 · 青年篇
## 发布与恢复
开发基线 bebcd143b601d8229c0777fd919396346ffb6fb8。首个远端断点 0f6ba520e1245c607a3c5f8678fe5539cb533606。以 main 中标题为「Publish narrative youth chapter for all sixteen lives」的提交为本次游戏稳定版，后续部署记录见本页末尾。
## 已完成
- 15位公开人物和隐藏Robin。每人12个重大节点及原有日常。后台资源、健康、关系、魅力、判断、家庭与经历影响行动。日常和重大行为均可改变后续邀约。前台只呈现当前能采取的行动。新局标记 narrativeVersion:1，既有分支继续原有节点。
- 全员时代抉择，每人4个常规行动与1个条件行动，共80个具体行动，每个行动都有独立回访。时代史料随事件展示。
- 16个专属机会场景，各有沟通、观察两条条件邀约及后续履约行动。修正逆境人物工作、关怀、进修的结果错配，去除合并人物的重复关系条目。
- 核查15张公开档案照、90张成长照和原场景图，新增圣保罗跑道，更新图注和主题映射。25岁照片需同时符合年龄与在做的工作；中晚年相册为可能人生。Robin保留身份卡。
- 游戏、短篇及个人站的入口同步。旧版和新版均隐藏人物数值，检查点、手动存档、多分支、导入导出保留。
## 文件入口
剧情规则见 life/era-crossroads.js、opportunities.js、character-engine.js、story-engine.js。早期内容修正在 adversity-events.js、cast-{daily,depth}.js、continued-dialogue.js、new-lives-stories.js、personal-followups.js、relationship-events.js、story-events.js。
界面见 life/app.js、style.css、robin.{html,js}、life/index.html 与根 index.html。图像对应关系见 scene-art.js、stage-albums.js、assets/SCENE_ASSET_MANIFEST.json 和 scene-track-sampa.jpg。
## 验证
82项自动化测试全部通过。包括16人各6条路径完成整章、每次重大选择至少3项、分支存读、邀约出现与履约、旧档兼容、媒体加载和界面入口。本轮新增 tests/life-narrative.test.cjs，更新已有剧情和媒体测试。浏览器实测周知夏选角、开局、图片和选择反馈，390像素框架内可用内容宽375像素，无横向溢出。未使用实体iPhone。
## 后续
本轮需求已实现；若继续扩展中晚年，从现有分支编号另开章节。请先读最新 main 和本页，避免重复生成成长照片。发布状态在下方补记。

- 稳定版 6ce8ce0412ec568046443d55e9d7fdeb0d7dc351 已发布到 main。GitHub Pages 运行 46148066755 完成并成功；同期的个人站家庭手记已保留。线上入口 https://robinshanghai.github.io/life/ 。

## Robin 自述篇
robin.html 新开七个路口，止于2012年。真实路线按本人自述；其他分支虚构。全部2187条选择序列已验证可生成七步记录。旧兴趣模拟及原浏览器存档从 robin-legacy.html 进入。


## V3.1 开发节点
35、50、65岁续篇规则已保存至 later-life.js。选项依青年存档、早年申请结果、储备、关系和既有决定重建，同一检查点的外部变动保持一致。
- 中晚年存档共用现有分支系统，读档保留青年状态。传记可查看全时间线、错过的可行选择，并对比同一起点的真实存档。Robin 自述篇增加带条件的路线与复盘，旧选项索引不变；已验证原有2187条路径。
- 完成16份中晚年个人场景、50岁专属行动及65岁落款，复用已有分龄相册。新开局的青年申请结果可触发核验或引荐，形成后续信任和行为变化。家庭支持、可动用储备、可轮班的关系与外部变动共同改变50岁能接下的事和失去的机会。
- Robin 新增实际可选路线、代价、同起点复盘；不新增真实个人经历。功能入口为 life/robin.html，测试为 tests/life-robin-origins.test.cjs。
- 验收：89项测试通过。覆盖16人的每条中晚年组合、连续三个检查点、35岁→50岁→65岁→人生小传的正常界面入口、重载恢复、旧青年流程与Robin旧短篇。后续从 life/later-stories.js、later-life.js、app.js 和 tests/life-later.test.cjs 继续。公网站点的本次发布提交标题为 Add branching midlife, retirement biographies and Robin route comparisons。

- 游戏提交 227d7c56bf37f8617afd0505bbd45ca10833b151，Pages 46211242363 成功。公开浏览器实测陈晓雨从选角、12次青年抉择和日常，经35岁小批量修补、50岁追索打版署名、65岁留存公开页，生成完整小传；Robin 新版七节点入口已核对。

## V3.2 · 旧人重逢
- 接续 main 的 347afe528ec91b8a9f89a3e8c68f24923e85fb27。16 位既有人物各自沿用青年篇的一位亲友。青年期实际增进交情后，35 岁多一个见面的选择；接下后，50 岁有四种回应，65 岁按回应开放不同的回顾行动，选择及错过的机会写入人生小传。
- 规则在 life/old-friends.js、life/later-life.js，新进入中晚年时由 life/app.js 开启。已经进入中晚年的旧档继续使用原选项。入口更新在 life/index.html 与根 index.html。沿用现有图片。Robin 的老友剧情属于虚构平行人生，自述短篇另行保留。
- 验证：tests/life-old-friends.test.cjs、life-later.test.cjs、life-cast16.test.cjs 合计 15 项通过。16 人均由正常青年选项达到邀约条件，覆盖 320 种新路线组合、旧中晚年存档、读档分支与传记。发布提交按标题查找 Add returning friends and branching reunions in later life；公开部署状态见对应 Pages 运行。
- 发布提交 9902cc7ebe23d060d03d5e91175be967fc5e0297，GitHub Pages 46243831922 成功。公开浏览器已从陈晓雨选角走到青年合伙、35岁探访、50岁婉拒、65岁谈起缺席并生成人生小传。本轮未做实体手机测试。重逢模块已完成；若继续此线，从 old-friends.js 和对应测试续作。

## V3.2.1 · 未能到场的人
从 b6be923 继续。在 life/old-friends.js 为陈晓雨、Ethan、Ruth、隐藏 Robin 新增四种由对方提出的异地参与方式。50岁选择会留下具体物件，并解锁65岁独有行动。life/app.js 仅在新进入中晚年时设置版本标记；life/index.html 更新脚本缓存。两组定向测试共12项通过，新增用例在 tests/life-old-friends.test.cjs，覆盖老档、读档重建与选项互斥。发布提交标题为 Add private exchanges across distance for four returning friends。其他人物沿用原有重逢路线。

## V3.2.2 · 场景动图
从 319ab330 续作。录音室、泳池与剧场沿用原照片，以网页动画呈现转动的带盘、水面反光和灯下浮尘。三个场景在 Noah、Camille 与 Maya 开局可见。动图独立于存档，可暂停并记住偏好；系统减少动态时展示原图。入口在 life/scene-art.js、style.css、app.js 与 index.html。媒体和界面测试共14项通过，另核对三个实际开局映射。提交标题 Animate tape reels, pool reflections and theatre light in scene photos。

## V3.2.3 · 全员动态开场
接续 7aa2022。新增摄影、打版、维修、办公室、教室、餐桌与跑道七类照片的局部循环。复用原场景图与暂停偏好，全部16人开场（含隐藏Robin平行人生）可触发。修改 life/scene-art.js、style.css、index.html 与 tests/life-media.test.cjs。媒体与界面测试15项通过。提交标题 Animate scene photos across all character openings。

## V3.2.4 · 选项图标
接续 61e775c。life/scene-art.js、app.js、style.css 将行动图标接入青年事件、日常和中晚年选择，画出声波、翻页笔画、信封折线等局部动效，保留整行文字和原选择条件。支持减少动态和暂停。life/index.html 更新缓存。验收入口 tests/life-media.test.cjs 与 life-cast16.test.cjs。
18项媒体、界面与叙事测试通过。发布提交标题 Animate action icons on story choices。

## V3.2.5 · Robin 的18岁档案照
接续 549d26c。本人授权公开的 400×300 原照已接入 Robin 自述篇首页、解锁后的人物档案与游戏头像。JPEG 像素逐一比对一致，发布副本移除 EXIF 与文件备注。中晚年显示档案照时另标拍摄年龄。修改 life/assets/portrait-robin-age18.jpg、cast-additions.js、app.js、index.html、robin.html、robin-origins.js 及两项测试文件。人物、旧档、解锁及自述篇测试共14项通过。提交标题 Publish Robin's supplied age-18 archive portrait。

## V3.2.6 · Robin 角色封面
以 Robin 本人提供的18岁照片为形象参考，生成独立高清方形角色封面并转换为 WebP。选角卡、人物封面使用创作肖像；自述篇和人生档案仍使用原照。修改 life/assets/portrait-robin-cover.webp、cast-additions.js、app.js、index.html 及 tests/life-cast16.test.cjs。人物与肖像测试已通过。发布提交标题 Add Robin's cinematic character cover。

## V3.2.7 · Robin 真人封面
从 7f8f599 续作。选角页及人物详情换用本人新提供的戴耳机照片，960×960 方形裁剪，轻调亮度与颜色，沿用 portrait-robin-cover.webp 并更新缓存标识。本人未说明新照片的拍摄年龄，封面仅标「本人提供」。原18岁档案照和自述篇继续使用此前提供的照片。变更在 life/app.js、index.html、assets/portrait-robin-cover.webp 及 tests/life-cast16.test.cjs。人物与肖像测试12项通过。

## V3.2.8 · Robin 封面换景
接续 5fbb76a。以戴耳机的真人封面为底图，更换为暖光画室背景并增强细节，输出1254×1254 WebP。封面说明注明 AI 修整；自述篇及18岁档案原照沿用上一版。修改 life/assets/portrait-robin-cover.webp、life/app.js、life/index.html 与 tests/life-cast16.test.cjs。人物与肖像测试12项通过。

## V3.2.9 · Robin 画室半身像
Robin 选定 A 版「画室窗边」。选角卡与人物详情共用 1254×1254 WebP 半身像，图注标明据本人照片 AI 创作。更新 life/assets/portrait-robin-cover.webp、life/app.js、life/index.html 及 tests/life-cast16.test.cjs。人物与肖像定向测试 12 项通过。提交标题为 Publish Robin's selected waist-up art studio portrait；对应 Pages 运行可核对部署状态。

## V3.2.10 · 机会场景里的心声
Robin 的 A 版封面已于 9d533f8 发布，Pages 运行 46273278502 成功。16 位人物各改写一条青年机会选择和一条答应邀约后的履约选择，共 32 条。改动在 life/opportunities.js、life/index.html。对照执行新旧机会模块 480 组，验证全部人物在不同属性、邀约和节点下的行动顺序、效果、条件及回访结果。未重跑整站套件。发布提交标题 Give each character a voice in opportunity choices。

## V3.3 · 游戏图片改为循环 GIF
基线 12788146。清点 life/assets 下 137 张 JPEG 和 1 张 WebP，每张均有同名 GIF。普通人物照、分龄照与群像使用原图缓慢推近后拉回；泳道使用 16 帧水面位移；录音室的两个卷盘沿各自轴心转动。剧场、镜头、工作台等使用局部光影。另有 11 个行动图标 GIF，16 张选角缩图。源图用于暂停和减少动态模式。
主要入口为 life/motion-images.js、scene-art.js、app.js、index.html、robin.html、robin-origins.js、style.css 和个人站 index.html。生成时逐个解码全部 GIF 的每一帧，检查循环元数据及画面变化；泳道 560×560，每两帧至少 41098 个像素变化。测试文件为 tests/life-media.test.cjs 和 life-cast16.test.cjs。本轮运行的是游戏脚本及资源定向验证，未在实体手机验收。断点以 main 上 Publish animated GIFs for every game photograph and action icon 及其 Pages 运行为准。
