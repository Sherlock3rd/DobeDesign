# dobe 知识库设计

## 背景

`dobe` 后续会持续输入飞书链接文档、会议结论和策划讨论信息。为了让一日版 X 部分的设计有可追溯依据，需要建立一套本地知识库：既保留原始资料快照，也沉淀分类提炼、设计依据和 core pillar。

## 目标

- 留存飞书文档和会议结论的原始信息，避免设计依据散落在对话里。
- 将原始信息按设计主题分类提炼，便于后续查询。
- 建立 `brain` 文档记录 `dobe` 的 core pillar。
- 所有设计结论都能反查到原始来源。
- 整理资料时同步维护 `docs/dobe_glossary.md`。

## 非目标

- 不替代飞书作为协作源文档。
- 不在导入阶段擅自改写原始文档观点。
- 不把未经确认的会议信息直接升级为最终设计结论。
- 不展开 3日、7日、正式版或完整 SLG 细节，除非资料明确要求记录。

## 目录结构

```text
knowledge/
  index.md
  design-evidence.md
  sources/
    README.md
    feishu/
    meetings/
  categories/
    README.md
    world.md
    core-gameplay.md
    x-module.md
    slg-interface.md
    version-plan.md
    economy-resource.md
    role-unit.md
    open-questions.md
brain/
  core_pillars.md
```

## 文档职责

### `knowledge/index.md`

知识库总索引。记录每份来源的标题、类型、原链接、快照路径、导入时间、主题分类和当前状态。

状态枚举：

- `raw`：仅保存原文快照，尚未提炼。
- `summarized`：已完成分类摘要。
- `evidence-linked`：已关联到设计依据。
- `needs-confirmation`：存在冲突或需要用户确认。

### `knowledge/sources/`

原始资料快照区。每份飞书文档或会议结论生成一份 Markdown 快照。

快照必须包含：

- 来源标题。
- 来源类型：飞书文档、飞书 wiki、会议结论、用户口述、其他。
- 原链接或来源说明。
- 获取或记录时间。
- 原文内容或尽量完整的文本快照。
- 整理备注。

### `knowledge/categories/`

分类提炼区。每个主题文档只写“从来源中提炼出的可复用信息”，并用来源编号或链接标注依据。

初始分类：

- 世界观：题材、背景、叙事、情绪基调。
- 核心玩法：玩家行为、目标、反馈、失败条件。
- X 模块：一日版 X 部分的具体设定、循环、体验目标。
- SLG 接口：X 与 SLG 的资源、状态、地图、战斗、成长或事件连接。
- 版本规划：1日、3日、7日、正式版的范围差异。
- 经济与资源：资源、产出、消耗、奖励和结算。
- 角色与单位：玩家、敌人、友军、单位、阵营和身份。
- 待确认：冲突信息、缺失信息、需要用户判断的设计问题。

### `knowledge/design-evidence.md`

设计依据总表。用于把“设计结论”反向链接到资料来源。

每条记录包含：

- 设计结论。
- 适用范围。
- 来源资料。
- 证据强度：明确结论、强暗示、弱暗示、待确认。
- 影响模块。
- 备注。

### `brain/core_pillars.md`

`dobe` 的 core pillar 文档。只记录对项目方向有长期约束力的核心支柱。

每个 pillar 包含：

- 名称。
- 一句话定义。
- 玩家体验承诺。
- 支撑证据。
- 反例或边界。
- 当前可信度。
- 待验证点。

## 导入流程

1. 用户提供飞书链接、会议结论或口述信息。
2. 若是飞书链接，先读取 `spec/feishu-cli-deployment-and-doc-ops-spec.md` 和 `spec/feishu-document-writing-special-flow-spec.md`，再用飞书工具获取内容。
3. 将原始内容写入 `knowledge/sources/`，保留原链接和导入时间。
4. 更新 `knowledge/index.md`。
5. 按主题写入或更新 `knowledge/categories/`。
6. 若资料支持设计结论，更新 `knowledge/design-evidence.md`。
7. 若资料影响项目核心方向，更新 `brain/core_pillars.md`。
8. 新增术语、别名、系统名、资源名或版本名时，更新 `docs/dobe_glossary.md`。
9. 在 `session/session.md` 记录本次导入和整理动作。

## 信息处理规则

- 原文快照只做格式整理，不改变含义。
- 分类提炼必须带来源，不写无依据判断。
- 冲突信息进入 `open-questions.md`，等待用户确认。
- 会议结论如果没有链接，也必须记录来源时间和提供者。
- 用户口述信息可以进入知识库，但证据强度默认为 `待确认`，除非用户明确表示这是定稿结论。
- 设计依据优先服务一日版 X 部分；其他版本信息只做索引和范围记录。

## 命名规则

飞书文档快照：

```text
knowledge/sources/feishu/YYYY-MM-DD-<short-title>.md
```

会议结论快照：

```text
knowledge/sources/meetings/YYYY-MM-DD-<meeting-topic>.md
```

短标题使用英文小写、数字和连字符；中文标题保留在文档正文的 `来源标题` 字段。

## 模板

### 来源快照模板

```markdown
# 来源标题

## 元信息

- 来源类型：
- 原链接：
- 获取时间：
- 关联分类：
- 当前状态：

## 原文快照

<!-- 保留原始内容或尽量完整的文本内容 -->

## 整理备注

- 
```

### 分类提炼模板

```markdown
# 分类名称

## 当前结论

- 结论：  
  来源：

## 可用设计依据

- 依据：  
  适用范围：  
  来源：

## 待确认

- 问题：  
  原因：  
  来源：
```

### Core Pillar 模板

```markdown
# dobe Core Pillars

## Pillar 1：

- 一句话定义：
- 玩家体验承诺：
- 支撑证据：
- 反例或边界：
- 当前可信度：
- 待验证点：
```

## 验收标准

- 可以保存飞书文档和会议结论的原文快照。
- 可以按主题快速找到分类提炼。
- 任一设计结论都能追溯到来源资料。
- `brain/core_pillars.md` 能记录并维护 dobe 的核心支柱。
- 整理资料时同步更新术语库和会话总账。
