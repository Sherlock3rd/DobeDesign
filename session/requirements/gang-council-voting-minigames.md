# 帮派议会投票小游戏参考

## 需求

- 用户希望外部帮派议会流程更有趣，同时保留常规成员交流。
- 当前参考流程为：开场、主席连续阐述、玩家二选一、公布结果、宣读决议、领取任务包。
- 本轮只做参考研究与候选机制，不修改 DOBE 已确认议会配置或线上页面。

## 当前结论

- 当前断点不是缺投票，而是议题阐述与投票之间没有可读的两方票势，玩家也无法判断自己是否关键。
- 主参考：
  - 《冰汽时代2》：For / Hesitant / Against、会前协商、法律结果；承担系统骨架。
  - 《The King's Dilemma: Chronicles》：Aye / Nay 与有限投入；承担单次交互参考。
  - 《Twilight Imperium 4》议案阶段：For / Against、加权票、不可拆票与持续法律；承担结构校验。
- 交叉参考：
  - 《Surviving Mars: Relaunched》只证明议会结果必须接入经营规则。
  - 《King of the Castle》官方示例存在三个选项，只保留头像进入 voting buckets 的表现参考，不再视为两方同构。
- 《弹丸论破》和《Gnosia 古诺希亚》因投票对象与参与拓扑错误而淘汰。
- DOBE 候选改为 22 秒“两方站队”：A/B 后果同屏 → 两方代表各一句 → NPC 头像分站 → 玩家只表态一次 → 敲槌并接入现有任务结果。
- 不新增推理证据、多轮问答、四种交流动词、新资源或承诺任务链。
- 以上仍为候选研究；未获得设计确认前不得写入正式剧情或配置。

## 产出

- `docs/reference-briefings/gang-council-voting-minigames/index.html`
- 本地官方图片：`docs/reference-briefings/gang-council-voting-minigames/assets/`

## 验证状态

- 本地 HTTP `127.0.0.1:8788` 回读为 200。
- 桌面端与 390×844 移动端已通过真实浏览器目视检查；中文、导航、图片和响应式单列布局正常。
- 官方来源改用当前可访问的 Spike Chunsoft、PLAYISM 与 11 bit studios 页面；候选机制与官方事实分层标注。
- 未执行：修改议会配置、同步飞书、发布线上页面。

## 2026-09-14 反馈修订：改为两方议案投票

- 用户确认《冰汽时代2》方向正确，并指出《弹丸论破》《Gnosia》投票对象和结构错误，旧候选流程也过长。
- 本轮硬筛改为：议案投票、两方对垒、一次短干预、结果立即生效、可压缩至 20–30 秒。
- 新的主要参考为《冰汽时代2》《国王的困境 / The King's Dilemma: Chronicles》《King of the Castle》；《Surviving Mars: Relaunched》只作同方向交叉验证。
- 新建 `brief.md` 作为反馈修订源，提出 20 秒“两方站队”候选：两方案同屏 → 两方代表各一句 → 玩家一次站队/拉票 → 头像进入左右票池 → 敲槌结算。
- 《弹丸论破》《Gnosia》《Secret Hitler》《Suzerain》《Hidden Agenda》进入淘汰项，不再占据主参考位置。
- 按反馈修订门禁，`index.html` 暂未修改；等待用户确认 Markdown 方向后再同步 HTML。

## 2026-09-14 完整参考分析与 HTML 同步

- 用户确认继续并要求基于 `spec/core-design-thinking-spec.md` 给出完整分析。
- 每个核心参考已补齐一句话体验、Experience Proof、最小机制模型、3–5 个关键变量、双向校验与映射边界。
- 新增《Twilight Imperium 4》议案阶段作为 B+ 结构校验；《King of the Castle》因官方三选项证据降级为 C 级表现参考。
- `brief.md` 与 `index.html` 已同步；HTML 使用官方截图并完成桌面端真实浏览器目视检查，全部本地图片引用存在。
- 新增错误记录 `mistakes/2026-09-14-reference-shortlist-skipped-four-grid.md`，并将相应防呆写入 `spec/core-design-thinking-spec.md` v1.7。

## 2026-09-14 补充《太阁立志传Ⅴ DX》

- 用户补充关键体验：会议最后的选择应真实决定接下来的任务与走向。
- 官方资料确认：武士评定中，大名根据方针提出多个主命；玩家选择符合当前身份的一项，实际执行并按成果获得功勋。
- 严格术语为“选择主命”，不是多人票数竞争；因此列为 B+“终局落点参考”，不改变两方议案投票的主结构。
- DOBE 候选增加硬验收：A/B 结果必须立即绑定不同当前任务；若只更换决议台词后进入同一任务，则属于假选择。
- `brief.md` 与 `index.html` 已同步，并加入官方主命选择截图。
