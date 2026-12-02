# 本地与云端 Git 同步检查（2026-12-02）

范围：D:/charlie/Dobe 内 9 个 Git 入口；GitHub 远端已 fetch。未执行 pull、commit、push 或修改业务文件。未逐项比较飞书文档、表格或线上部署内容。

| 本地 publish 子目录 | 结果 |
| --- | --- |
| dobe-demo-photo-wall-fix | 当前 codex/plan-c-v3 与远端一致，工作区干净；所有本地分支无远端完全缺失的提交 |
| dobe-demo-photo-wall-pages-fix-7a725c5 | gh-pages 落后 origin/gh-pages 3 个提交；差异涉及 index.html 和 4 个打包 JS/CSS 路径 |
| dobe-story-blueprint-ab-release | main 比 origin/main 多 1 个、少 123 个提交；85 个文件差异；独有提交 4ccfee1 |
| dobe-story-blueprint-pages | main 比 origin/main 多 3 个、少 144 个提交；85 个文件差异；独有提交 f482e9e、a297035、86a945a；未设 upstream |
| dobe-story-blueprint-memorypoints-wt | 用 Cygwin Git 成功读取；HEAD 67427a2 与最新 origin/main 一致；未跟踪文件 assets/clue-scenes/push-hud-unlock.svg |
| meeting-game | HEAD 0f46b13 与 origin/main 一致；38 个 100755 → 100644 属性变化；忽略 filemode 后工作区干净，无内容差异 |
| dobe-demo-plan-c-pages | .git 指向缺失工作树元数据，无法正常比对 |
| dobe-story-blueprint-release | .git 指向缺失工作树元数据，无法正常比对 |
| dobe-story-blueprint-feishu-test | 本地 e7a9451、工作区干净；与缓存远端引用一致，但本次妙搭 fetch 未返回，实时状态未确认 |

Dobe 根目录本身无 .git，docs、rules、session 等顶层文件不能据此确认已云端备份。旧副本的独有提交不代表应直接推送；需先评估与最新主线的内容重叠。
