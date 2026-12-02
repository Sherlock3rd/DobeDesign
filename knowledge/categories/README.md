# 分类提炼规则

## 用途

`knowledge/categories/` 用于保存从原始资料中提炼出的可复用信息。每条提炼都必须标注来源，不能把无依据判断写成设计结论。

## 分类文件

- `world.md`：世界观、题材、叙事和情绪基调。
- `core-gameplay.md`：核心玩法、玩家目标、反馈和失败条件。
- `x-module.md`：一日版 X 部分的具体设定、循环和体验目标。
- `slg-interface.md`：X 与 SLG 的资源、状态、地图、战斗、成长或事件连接。
- `version-plan.md`：1日、3日、7日和正式版的范围差异。
- `economy-resource.md`：资源、产出、消耗、奖励和结算。
- `role-unit.md`：玩家、敌人、友军、单位、阵营和身份。
- `open-questions.md`：冲突信息、缺失信息和需要用户判断的问题。

## 提炼规则

- 原始资料先进入 `knowledge/sources/`，再进入分类文件。
- 分类结论必须引用 `knowledge/index.md` 中的来源 ID 或快照路径。
- 设计影响明确的结论同步写入 `knowledge/design-evidence.md`。
- 新术语同步写入 `docs/dobe_glossary.md`。
- 不能确认的信息写入 `open-questions.md`。
