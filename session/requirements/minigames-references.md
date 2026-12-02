# 小游戏参考补充

## 2026-09-07 每类补齐三个参考（当前有效）

- 用户认可纠错版并要求每个小游戏3个参考。按改车、拆车、射击三类，保留原4项，新增5项，共9项。
- 改车：Biker Garage摩托引擎拆装、My Summer Car汽车氮气安装、Car Mechanic Simulator 2021汽车整机置换。
- 拆车：Car Disassembly 3D四轮Hot Rod分层拆解、Motorcycle Mechanic Simulator 2021摩托前轮拆卸、My Garage四轮拆件与车壳切割。
- 射击：GTA V停放车枪击击毁、Disassembly 3D静止车连续掉件、Mafia II废车场红色停放车枪击后原地爆炸。最后一项已核对实际被击毁的是红色车，不是近景人物或桶。
- 新增视频：YouTube 26f6PQ0pqkM、xO1OSUIWsbY、OvjWlQ5dHMc、ZTX050N0bkQ、uDOsFprPNcQ；下载实际录像后检查阶段及相关动作连续性，再提取30帧组成5图。连同原21帧，合计9组51帧。
- 源文件：docs/minigames-add-{nos,cms,mms,garage,mafia}.xml；图片：exports/add-{nos,cms,mms,garage,mafia}-keyframes.jpg；时间戳脚本：scripts/build-additional-minigame-frames.ps1。
- 飞书写入前实读revision173，发现用户已删除旧结论段，未恢复；仅新增35个文本块、5图，调整4个原标题、导航及2处交叉引用。原4项分析及图片保留。
- 写入脚本：scripts/add-minigame-references.ps1，预检通过后执行；无删除操作。最终revision200，35个新增标题/段落及其内联链接与本地XML逐项一致；原块除7处批准范围内的导航文字调整外完整保持，设计正文范围逐字一致。
- 边界：新增氮气参考为汽车，不宣称已找到摩托氮气安装实录；CMS片为异款引擎置换，不证明性能提升；MMS只展示前轮部位拆卸；My Garage未核验回收奖励；Mafia II初始即废车、自由瞄准而非QTE。以上均在正文明确。
- 采用游戏参考技能的实证、图源标注与scope适配方法，按用户指定继续交付飞书而非另建HTML。全部新关键帧本地目视核对；没有线上浏览器排版验收，没有亲手试玩。未修改原设计定案或新增完整模拟系统。

## 2026-09-07 纠错重做（当前有效，取代下方初版结论）

- 用户授权重新找并直接改原文档。硬条件：摩托/四轮车；车外枪击停放车辆，原地击毁。
- 已精确移除“四、参考”下47个旧块，保留原h1锚点；先暂存新内容并确认旧块未被并发修改，再删除旧块。最终 revision169。
- 当前4项：Biker Garage摩托引擎拆出/装回；Car Disassembly 3D四轮Hot Rod拆解；GTA V停放车枪击后原地爆炸；Disassembly 3D静止汽车连续受击掉件。
- 源文件：docs/minigames-corrected-00.xml至05.xml。图片：exports/correct-{bike,car,shooting,damage}-keyframes.jpg，4组21帧。
- 回读验收：37个标题/段落与本地XML逐项一致，9个href一致，4张新图，旧5个图片token残留0；原4个视频token及总览sheet token/页签保持。
- 本地图片均已目视验收；没有线上浏览器排版验收，没有亲手试玩。氮气安装实录仍缺失，正文明确标注。
- 边界：摩托片为修复装回，不等于性能升级；GTA车已受损、人物会调整站位和退开，但车辆不行驶；Disassembly片无最终爆炸，只作受击过程补充。
- PowerShell XML的.Name被图片name属性遮蔽，首次验收误将4图计为空文本；修正为.LocalName后只读复核通过，没有重复写入。

## 初版记录（选型不合格，已被上方结果取代）

- 日期：2026-09-07。
- 用户授权：在现有设计文档增加“参考”part，包含关键帧图、视频链接、体验、优缺点，按DOBE题材与scope分析。
- 目标：https://t6bdpf8yjg.feishu.cn/docx/G16BdQz1uo4FYcx3NCdcBQQln4f#doxcnUN8UP9Mjfus93b9nyytt1c
- 新增“四、参考”，5款游戏、5组图片共15帧、6个小节；正文43个标题/段落与本地XML逐项回读一致。原有4个视频和1个表格保留。最终回读revision 154。
- 文字源：docs/minigames-references-00.xml 至05.xml。全部内容由主Agent串行写入。
- 视频源均为各游戏Steam官方商店API实际返回的官方视频：1078760/256858639、1190000/257129486、747910/256790634、305380/2038300、234140/2038914。
- 视频已获取并抽帧，选取的15帧在本地逐图目视确认；未亲手试玩，未声称完成线上浏览器排版验收。
- 图片与视频存于exports/ref-*；最终图：ref-1078760-keyframes.jpg、ref-1190000-keyframes.jpg、ref-747910-final.jpg、ref-305380-delivery.jpg、ref-234140-selected.jpg。
- 官方来源：https://store.steampowered.com/app/1078760/、https://store.steampowered.com/app/1190000/、https://store.steampowered.com/app/747910/、https://store.steampowered.com/app/305380/、https://store.steampowered.com/app/234140/。
- 补充官方解读：https://blog.playstation.com/2014/06/24/blue-estate-out-today-on-ps4-watch-the-launch-trailer/、https://avalanchestudios.com/stories/mad-max-gameplay-overview-trailer-premieres。
- 参考视频入口为Steam顶部播放器，注明准确片名和时间段；Mad Max商店可能出现年龄确认。
- 采用游戏参考技能的官方来源、事实/策划判断区分、图片归属与核验流程；产出格式按用户明确要求写入飞书，未另建HTML展示页。
- 分析结论：改车优先借摩托题材与局部装配反馈；拆车借车辆结构及逐层分离并考虑循环变化；射击分为输入节奏与车辆破坏表现的部分映射。未把参考的完整模拟经营、开放世界、自由物理或轨道射击系统加入已确认scope。
