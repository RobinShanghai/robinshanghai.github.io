## 当前版本 · 16 位人物均可直接选择（2026-11-30）

Robin 随其他角色一起展示、筛选和随机抽取。画室封面与十八岁原照分别标明用途。《从跑道到远方》从角色详情进入，独立短篇和主游戏各自保留存档。两个首页和分享描述已同步。下列条目为先前版本的开发记录。

# 《人生的变量》开发进度

## 2026-11-30 接管核查

基线 `1204540292a4c5969dc74fef1f06e1badbb2002d`。从当前游戏入口和资源反查，游戏现有 16 人（15 位公开、1 位隐藏）。基线测试 96/96 通过。

| 状态 | 范围及位置 |
| --- | --- |
| 已接入，继续使用 | `life/assets/portrait-*-card.gif` 等 47 张人物封面、选角缩图、档案图已在 `12045402` 更新。Robin A 版原图为 `life/assets/portrait-robin-cover.webp`，18 岁档案另存。 |
| 已生成但未上传 | 未发现比仓库更晚、已经验收的阶段动画批次。Robin 跑道候选封面未被选中。 |
| 已上传但未正确调用 | 待按入口核验。 |
| 需要修复 | `life/assets/stages/portraits/<角色>/*.gif` 共 90 张，15 位人物各 6 张，沿用全图推拉。 |
| 已接入，需复验 | `life/assets/scene-*.gif` 共 13 张（12 个场景键）；泳道 16 帧有局部水面运动。11 类行动图标在 `life/assets/actions/`。 |
| 文案 | `12788146` 已改写 16 人的 32 条青年机会选项。检查开局、后续及实际渲染。 |
| 待完成 | 阶段局部动作、低可见度场景、交互与公开桌面和移动视口验收。Robin 自述篇与平行篇分别保留已确认的真人素材。 |

历史提交可按上述 SHA 查看。后续批次在本页追加具体路径、核验结果及断点。
### 第一批 · 18 张成长动画

核查记录提交 `14c763d`。替换 `life/assets/stages/portraits/{aki91,ana94,camille08}/*.gif`，三个角色各 6 张。按每张原图的脸和眼睑位置制作轻微抬头、眨眼，背景固定。逐帧核验 18/18；每张 12 帧，循环，总计 4,358,353 字节。保留静态原图。剩余 72 张。提交标题：Animate the first 18 stage portraits with localized eyelid and head motion。

### 第二批 · 36 张成长动画

第一批已提交 `7b38407`。替换 `life/assets/stages/portraits/{chen01,ethan73,jieun97,lin01,lukas89,maya94}/*.gif`，每人 6 张。多人镜头逐张核对主角定位。36/36 解码通过，逐帧均有局部差异。累计 54/90，剩余 36 张。提交标题：Animate six more character albums using their original stage portraits。

### 第三批 · 余下 36 张成长动画

第二批已提交 `20cb28c`。替换 `life/assets/stages/portraits/{noah73,ruth73,sam73,seo97,yusuke91,zhixia01}/*.gif`。累计 90/90 张均为 12 帧；相册、青年和中晚年对应页面直接复用原路径。90 张合计 20,305,230 字节。Robin 原本另用本人 18 岁档案照与所选画室 A 版；两种图片均已有局部头脸运动。提交标题：Finish localized motion for the remaining 36 stage photographs。

### 第四批 · 场景与群像

成长图收尾提交 `da06670`。逐帧检查 13 张场景：泳道分道线与水面、录音室卷盘保留。其余 11 张 `life/assets/scene-{cafe,camera,design,electronics,home,office,school,street,theatre,track,track-sampa}.gif` 改为局部运动，包括碗上蒸汽、窗帘、风扇叶影、表针、书页、布料和舞台灯光。选角和网站入口共用的 `life/assets/life-ensemble-v2{,-small}.gif` 替换整幅推拉，8 人错时眨眼，桌面 439,605 字节、移动版 217,792 字节。旧 v1 海报仅归档。提交标题：Animate scene details and give the ensemble individual blinks。

### 第五批 · 选项插图和人物心声，V3.4

场景与群像提交 `34b4ca9`。16 人开局的 64 个决定各有一句角色内心话，保留原行动、条件和结果。机会场景原有 32 条改写和中晚年人物专属台词继续使用。修改 `life/opportunities.js`。之前 `choiceMedia` 有映射和模板，但实际选项只调用 `choiceMark`。现在 `life/app.js` 和 `life/scene-art.js` 每组最多展示一张动态照片，其余使用原动作图标；12 张选项配图为 `life/assets/choices/*.gif`，每张小于 100 KiB。修复系统减少动态时新渲染的场景按钮状态。新增实际开局文案和缩图覆盖测试；游戏回归 97/97 通过。

Robin 的成长相册沿用此前「全部人物除了 Robin 外」的范围；本人选定的 A 版与 18 岁档案仍单独接入。待核对本次 Pages 部署和公开端验收。提交标题：Bring illustrated choices and 64 individual thoughts into the playable game。
