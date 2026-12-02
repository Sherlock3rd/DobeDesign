# 会议设计三步讨论与一日范围

- 来源 ID：SRC-2026-11-14-002
- 来源类型：用户口述 / 当前设计会话
- 记录时间：2026-11-14
- 状态：讨论结构、范围与组件需求已明确；CP、具体位置与形式未定稿。

## 用户原文

> 这个论述应该是分为三步，第一步是论述设计目的，给玩家的体验是一个渐进参加会议，带来身份变化，还是常驻系统给予玩家选择。第二步是确认一日版本的scope，目前一日版本完成了前三个章节，后续的第四章、第五章为填充章节，那么要标记一下目前的会议出现节点，从序章到第五章拉一个时间轴，把目前确定的核心事件点标记一下，然后插入可能可以添加的位置，放一个pin的活动组件便于我们开会的时候移动示意。在锚定插入位置之后，我们再讨论实现形式的体验，目前预期是在序章到第一章之间的节点去插入，章节事件可以从这两个文档去取https\://t6bdpf8yjg.feishu.cn/wiki/Lt9Mwl5G5il5jIkORxAcwqRInlw?sheet=0KlfTi https\://t6bdpf8yjg.feishu.cn/sheets/K8TNs4hfUhg3iCtow2ec2gsdngc?sheet=9d6b76

## 提炼

- 文档顺序固定为设计目的、scope/节点位置、实现体验。原 CP 完整资料可保留，但不在时间轴之前展开实现细节。
- 第一至第三章按用户本轮口径标已完成；第四、第五章按填充章节。此处未进行运行时验收。
- 当前预期是序章到第一章之间；不是已批准新增节点或会议脚本。
- pin 可移动并用于会议示意；本地锚定只记录讨论位置，不写台本、不改变固定事件。
- 具体节点与会议分类必须读取用户提供的实时表格，不能用旧 demo 补全或覆盖。

## 关联

- 实时资料快照：`knowledge/sources/feishu/2026-11-14-council-scope-chapter-timeline.md`。
- 现有主文档：`docs/reference-briefings/gang-council-voting-minigames/brief.md`。
- 数据：同目录 `meeting-timeline.json`；UI：`playtest/scope-timeline.js`。
