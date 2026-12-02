# Dobe 妙搭 HTML 应用部署流程规范

版本：v1.1  
生效日期：2026-09-07  
适用项目：Dobe 一日渐进规划及同类妙搭创意模式 HTML 应用

## 1. 目标

本规范用于把本地 HTML 页面安全、可追溯地部署到飞书妙搭，并交付可分享的线上页面。它覆盖：

- 已有应用的本地迭代与首次接手。
- Git 同步、提交、推送和妙搭 Release。
- 图片等应用资源的处理。
- 案件板等复杂交互的本地与线上验收。
- 分享范围、回滚、故障排查和发布记录。

本规范不负责修改剧情、玩法或视觉设计本身；这些内容仍受项目现有设计规则约束。

## 2. 当前实例

| 项目 | 当前值 |
|---|---|
| 应用名称 | Dobe一日渐进规划（测试） |
| 应用类型 | `html` 创意模式 |
| App ID | `app_17dnk4jmbqx` |
| Meta Token | `X30EmE9vSd7Y1pa2fIhc5qo3nHg` |
| 本地仓库 | `D:\charlie\Dobe\publish\dobe-story-blueprint-feishu-test` |
| 开发/发布分支 | `sprint/default` |
| 线上页面 | `https://t6bdpf8yjg.feishu.cn/page/X30EmE9vSd7Y1pa2fIhc5qo3nHg` |
| 最近验证提交 | `6009200dd1b0f62a7430ded4a8492675b0d7aebc` |
| 最近验证 Release | `7682747928422763465` |

上述具体值仅适用于当前测试应用。复制本规范到其他项目时，必须替换为目标应用的实时值，不得沿用本表中的 App ID、仓库或链接。

## 3. 核心原则

1. **远端当前状态优先。** 每次修改前和推送前都执行 `git fetch`，不得假设本地就是最新版本。
2. **只发布已推送代码。** `release-create` 部署的是远端 `sprint/default`，不是本地工作区。
3. **禁止强推。** 遇到 non-fast-forward 必须 rebase 并解决冲突，绝不使用 `--force`。
4. **只提交本次相关文件。** 不用 `git add .` 吞入未知的妙搭自动生成文件或用户改动。
5. **发布完成不等于可分享。** Release 成功只说明代码上线；访问范围还需单独核对。
6. **文本检查不等于交互验收。** 复杂页面必须在真实浏览器里点击、滚动、拖动和查看图片。
7. **不泄露凭证。** 不把 SSO Token、用户授权信息、PAT、临时凭证写入源码、命令日志或分享文档。

## 4. 环境与身份

### 4.1 必需工具

```powershell
git --version
lark-cli --version
py -3 --version
```

### 4.2 飞书身份

妙搭应用属于用户资产，所有妙搭命令默认使用用户身份：

```powershell
lark-cli auth status
```

仅在 CLI 明确提示未登录或缺少 Apps 域权限时执行：

```powershell
lark-cli auth login --domain apps
```

不要为了“预防问题”重复登录，以免中断已有授权。

## 5. 第一次接手已有应用

### 5.1 确认应用

如果已知 App ID：

```powershell
lark-cli apps +get --app-id app_xxx --as user
```

如果只有应用名称：

```powershell
lark-cli apps +list --keyword "应用名称" --as user
```

如果只有 `/page/<meta_token>` 链接，也可把 Meta Token 传给 `+get`，从返回结果读取真正的 `app_id`。

### 5.2 初始化本地仓库

目标目录必须为空或不存在：

```powershell
lark-cli apps +init --app-id app_xxx --dir ./dobe-miaoda-page --as user
Set-Location ./dobe-miaoda-page
```

初始化后确认：

```powershell
git rev-parse --abbrev-ref HEAD
git remote -v
git status --short
```

工作分支必须是 `sprint/default`。如仓库内存在 `.agents/skills/plugin-guide/SKILL.md`，首次开发前必须完整阅读。

## 6. 每次修改前的同步门禁

在应用仓库根目录执行：

```powershell
git status --short
git fetch origin sprint/default
git rev-list --left-right --count HEAD...origin/sprint/default
git log --oneline --decorate --graph --max-count=12 --all
```

判定方式：

- 工作区有不属于本次任务的改动：保留并避开，不得覆盖。
- 本地落后远端：先执行 `git rebase origin/sprint/default`。
- 本地和远端同时前进：先查看双方提交和文件差异，再 rebase；发生冲突时逐处合并，保留两边有效修改。
- 远端提交可能来自妙搭网页编辑器或平台自动生成，不得直接丢弃。

## 7. 本地开发与预览

### 7.1 文件边界

- 主入口是仓库根目录的 `index.html`。
- 路由由 `routes.json` 管理；当前项目 `/` 指向 `index.html`。
- 已有应用应在现有结构上迭代，不新建平行入口替代线上页面。
- 妙搭创意模式可能在远端生成 `.agent/`、`routes.json`、`thumbnail.png` 等文件；除非任务要求，不主动修改或删除。

### 7.2 启动本地 HTTP 预览

禁止直接用 `file://` 作为验收方式。嵌套 iframe、相对路径、CSP 和资源加载在 `file://` 下可能表现错误。

```powershell
$dobePreviewRoot = 'D:\charlie\Dobe\publish\dobe-story-blueprint-feishu-test'
$dobePreviewPort = 8767
$dobePreviewProcess = Start-Process -FilePath 'py' `
  -ArgumentList '-3','-m','http.server',"$dobePreviewPort",'--bind','127.0.0.1' `
  -WorkingDirectory $dobePreviewRoot -WindowStyle Hidden -PassThru
```

浏览器打开：

```text
http://127.0.0.1:8767/
```

启动后必须先回读，不要仅凭命令无报错就宣称服务可用：

```powershell
$dobePreviewUrl = "http://127.0.0.1:$dobePreviewPort/index.html"
$dobePreviewResponse = Invoke-WebRequest -UseBasicParsing -Uri $dobePreviewUrl -TimeoutSec 5
$dobePreviewResponse.StatusCode
$dobePreviewProcess.Id
```

必须同时记录本次实际端口、访问 URL 和进程 ID。关闭终端、Codex 任务结束、系统重启或主动停止进程后，本地 URL 都会失效；再次查看时要重新启动服务并回读。若临时改用其他端口，必须把新 URL 明确交付给用户，不能继续引用旧端口。

验收结束后可用本次记录的精确进程 ID 关闭服务，不长期占用端口：

```powershell
Stop-Process -Id $dobePreviewProcess.Id
```

如果用户需要持续本地查看，不要在交付前关闭服务；下次接手时先检查 URL，失败后再启动新服务，避免同时运行多个端口不同的预览实例。

### 7.3 基础静态检查

```powershell
git diff --check
git status --short
```

同时检查：

- HTML 标签与脚本没有明显截断。
- 页面引用的本地文件真实存在。
- 浏览器控制台没有新的 JavaScript、CSP 或资源加载错误。
- 关键链接、图片、折叠按钮和方案入口可操作。

## 8. 图片与资源

### 8.1 标准方式

图片、字体、音视频属于应用资源，不应以本地绝对路径、`file://` 或 Base64 写进页面。上传命令必须在资源所在目录执行，并使用相对路径：

```powershell
lark-cli apps +file-upload --app-id app_xxx --file ./scene.webp --as user
```

代码引用上传后返回的应用资源地址。不同妙搭应用的资源相互隔离，迁移到新应用时必须重新上传。

所有承担正文信息的剧情图、人物图和卡片插图必须使用真实 `<img src="...">` 节点；CSS `background-image` 只允许用于纹理、渐变等装饰背景。妙搭聊天预览可能会抓取 CSS 背景图，但分享者实际打开应用时不一定把动态背景资源识别为页面图片，因此不能用“聊天预览有图”代替正文图片验收。

图片验收至少同时满足：

- DOM 中能查询到预期数量的 `img` 节点。
- `img.complete === true` 且 `img.naturalWidth > 0`。
- 创建者预览和线上分享页面均完成回读；条件允许时再用目标分享账号复验。
- 使用图集裁切时，`img` 仍是真实节点，裁切只通过容器溢出与定位完成。

### 8.2 临时签名链接

`file-sign` 只适用于测试或临时分享，最长有效期 30 天：

```powershell
lark-cli apps +file-sign --app-id app_xxx --path /remote-file.webp --expires-in 2592000 --as user
```

临时签名链接不是长期生产方案。当前 Dobe 测试应用的部分图片采用 30 天签名 CDN 地址，正式长期分享前必须迁移到持久资源方案或重新签名。

### 8.3 CSP 检查

资源请求返回 200 但页面仍不显示时，继续检查 CSP。`Content-Security-Policy` 的 `img-src` 必须包含实际图片域名。只放开精确必要域名，不使用无边界的通配符。

## 9. iframe 与复杂交互兼容

妙搭宿主可能对嵌套页面施加额外权限和策略：

- 原文件使用 `srcdoc` 时，内联脚本在妙搭嵌套环境中可能不执行。当前项目已拆为 `index.html` 外壳与同源 `content.html` 内容页。
- 即使 iframe 声明 `allowfullscreen`，宿主仍可能通过 Permissions Policy 禁止原生 `requestFullscreen()`。
- 案件板全屏应使用页面级全屏状态：外层 iframe 固定覆盖视口，内部案件板使用状态类覆盖页面；不得只依赖浏览器原生 Fullscreen API。
- 非全屏状态下，案件板滚轮不得截断页面正常滚动；全屏状态下才接管滚轮缩放和左键拖动。
- Esc 必须能退出全屏并恢复按钮、缩放与页面滚动状态。

出现交互无响应时，第一步读取浏览器控制台，而不是反复改 CSS。已知原生全屏失败错误为：

```text
TypeError: Disallowed by permissions policy
```

## 10. 提交与推送

### 10.1 提交前

```powershell
git status --short
git diff --check
git diff -- index.html content.html routes.json
```

只暂存本次文件：

```powershell
git add index.html
git commit -m "fix: describe the verified change"
```

### 10.2 推送前再次同步

妙搭网页端可能在本地开发期间产生新提交，因此提交后仍要再次同步：

```powershell
git fetch origin sprint/default
git rebase origin/sprint/default
git push origin sprint/default
```

如果 push 返回 `fetch first` 或 non-fast-forward：

1. 执行 `git fetch origin sprint/default`。
2. 用 `git log --graph --all` 和 `git diff` 查看双方变化。
3. 执行 `git rebase origin/sprint/default`。
4. 手工解决冲突并保留双方有效修改。
5. `git add <已解决文件>` 后执行 `git rebase --continue`。
6. 再次运行本地检查和交互验收，然后正常 push。

禁止使用 `git push --force`。

### 10.3 Git 凭证失败

遇到 401、403、凭证过期或 credential helper 错误时：

```powershell
lark-cli apps +git-credential-init --app-id app_xxx --as user
git push origin sprint/default
```

刷新凭证仍失败就停止并报告原始错误。不得把 Token 拼进 remote URL，也不得改用旧版 `html-publish` 绕过当前发布链路。

## 11. 发起发布并轮询

### 11.1 创建 Release

```powershell
lark-cli apps +release-create `
  --app-id app_xxx `
  --branch sprint/default `
  --as user
```

记录返回的 `release_id` 和初始 `status`。

### 11.2 查询 Release

```powershell
lark-cli apps +release-get `
  --app-id app_xxx `
  --release-id release_xxx `
  --as user
```

状态处理：

- `publishing`：每 20 秒继续查询，整体最多约 5 分钟。
- `finished`：发布成功；读取本次返回的 `commit_id` 与 `online_url`。
- `failed`：根据 `error_logs` 报告具体失败步骤；日志为空时不得编造原因。
- 超时：记录 `release_id` 和当前状态，停止高频轮询，稍后继续查询同一 Release。

只有同一个 `release_id` 返回 `finished`，才能宣布本轮最新版本已发布。

## 12. 线上验收

发布状态完成后，必须重新加载 `online_url`，不能复用发布前已经打开的旧 DOM 状态。

### 12.1 通用检查

- 页面能打开，没有登录死循环或空白页。
- 标题、目录、幕结构和关键文本与本轮修改一致。
- 首屏与抽样后段图片真实显示，不是只检查图片 URL。
- 外部文档超链接可以点击并跳转。
- 展开/收起、全部展开/全部收起、方案切换等控件可用。
- 至少检查一次窄窗口或分屏状态，确认操作按钮没有被遮挡。
- 浏览器控制台无新增阻塞错误。

### 12.2 案件板专项检查

1. 点击“全屏查看案件板”，确认案件板覆盖应用视口，按钮变为“Esc 退出全屏”。
2. 在案件板内滚轮，确认画布缩放值和视觉尺寸发生变化。
3. 按住左键拖动，确认画布位置发生变化。
4. 点击节点“展开剧情”，确认卡片显示完整事件概括。
5. 点击“全部展开”和“全部收起”，确认所有节点状态统一变化。
6. 按 Esc，确认退出全屏、按钮恢复、页面滚动恢复。

### 12.3 验收证据

发布记录至少保存：

- 本地提交 SHA。
- Release ID、`finished` 状态和错误日志是否为空。
- 线上 URL。
- 实际操作过的交互项。
- 若通过程序读取交互状态，记录关键前后值；例如缩放值或画布坐标变化。

## 13. 分享与可见范围

妙搭 `html` 创意模式的开发态和发布态使用同一个 `/page/<meta_token>` 链接。把该链接发给别人前，还需确认访问范围。

当前平台对创意模式应用调用 `apps +access-scope-get` 会返回“创意模式应用不支持查询可用范围，请前往妙搭后台操作”。因此当前项目必须在妙搭页面右上角“分享”中人工核对：

- 仅自己可见。
- 指定成员、部门或群可见。
- 企业内可见。
- 是否允许外部访问或要求登录。

访问范围是运行时访问权限，不等于开发协作者权限。分享前应使用一个不具备开发权限的目标账号实际打开一次；能生成 URL 不能证明接收者有权限。

## 14. 回滚

发现线上严重问题时，优先用可审计的 Revert，不执行 `reset --hard`，不强推：

```powershell
git fetch origin sprint/default
git rebase origin/sprint/default
git revert <bad_commit_sha>
git push origin sprint/default
```

随后重新执行 `release-create` 和 `release-get`，直到新 Release 为 `finished`，再进行线上验收。仅回退本地文件而不创建新 Release，不会改变线上版本。

## 15. 常见故障表

| 现象 | 优先检查 | 处理 |
|---|---|---|
| push 被拒绝 `fetch first` | 远端是否有网页端/平台提交 | fetch、对比、rebase、解决冲突，禁止强推 |
| 发布后仍是旧内容 | 本次提交是否已 push；Release 是否对应正确 commit | 核对 `commit_id`，重新发布已推送的分支 |
| 案件板空白 | `srcdoc` 内脚本是否被宿主阻断 | 改为同源 `content.html`，检查控制台 |
| 图片请求 401/403 | 是否使用需运行时鉴权的下载地址 | 上传到应用存储，使用合适的资源地址 |
| 图片请求 200 但不显示 | CSP 是否允许图片域名 | 精确补充 `img-src` 并在线复验 |
| 图片刷新后失效 | 是否使用到期的 `file-sign` 地址 | 重新签名仅作临时修复；正式改持久资源方案 |
| 全屏按钮无响应 | 控制台是否报 Permissions Policy | 使用页面级全屏兼容方案 |
| 本地 `file://` 与线上不同 | iframe、相对路径、CSP、安全策略 | 用本地 HTTP 服务预览 |
| 本地 HTTP 地址突然打不开 | 原预览进程已退出，或实际服务端口与保存的 URL 不一致 | 检查原端口是否监听；重新启动服务，回读 HTTP 200，并交付本次实际 URL 与进程 ID |
| 聊天预览有图、分享者打开无图 | 正文图片由 CSS 背景或动态背景实现，分享态未识别为图片节点 | 改为真实 `<img>`，线上回读 `naturalWidth > 0`，不要只验聊天卡片预览 |
| 在线按钮仍像旧版 | 浏览器/嵌套 iframe 缓存 | 确认 Release commit 后强制刷新并重建预览 |
| 其他人打不开 | Release 与访问范围混淆 | 在妙搭后台设置分享范围，并用目标账号实测 |

## 16. 发布完成定义（Definition of Done）

以下条件全部满足才算部署完成：

- [ ] 修改前已读取远端最新状态。
- [ ] 本次相关文件已通过静态检查与本地浏览器验收。
- [ ] 本次相关文件已 commit 并 push 到 `sprint/default`。
- [ ] 推送前发生的远端自动提交已被保留，没有强推。
- [ ] `release-get` 对本轮 Release 返回 `finished`。
- [ ] Release 的 `commit_id` 是预期提交。
- [ ] 线上页面重新加载后完成真实交互验收。
- [ ] 图片、超链接、展开收起和案件板交互均正常。
- [ ] 分享范围已按接收者需求设置并实测。
- [ ] `session/session.md` 已记录提交、Release、链接和验收证据。
- [ ] 若发生新类型错误，`mistakes/` 已补充根因和防呆规则。

## 17. 发布记录模板

```markdown
## YYYY-MM-DD 妙搭发布

- 应用：<name> (`<app_id>`)
- 本地仓库：<absolute path>
- 分支：`sprint/default`
- 变更范围：<files and purpose>
- 提交：`<commit_sha>`
- Release ID：`<release_id>`
- Release 状态：`finished | failed | publishing`
- 错误日志：<empty or summary>
- 线上地址：<online_url>
- 本地验收：<checks and evidence>
- 线上验收：<clicked controls and visual checks>
- 分享范围：<self / specific / tenant / public; how verified>
- 已知临时项：<signed URLs, expiry, follow-up>
```

## 18. 当前项目一键参考序列

以下命令仅供当前测试应用逐条执行，不应制作成隐藏错误的包装脚本：

```powershell
Set-Location D:\charlie\Dobe\publish\dobe-story-blueprint-feishu-test

git status --short
git fetch origin sprint/default
git rebase origin/sprint/default
git diff --check

git add <本次修改文件>
git commit -m "fix: <本次变更>"

git fetch origin sprint/default
git rebase origin/sprint/default
git push origin sprint/default

lark-cli apps +release-create `
  --app-id app_17dnk4jmbqx `
  --branch sprint/default `
  --as user

lark-cli apps +release-get `
  --app-id app_17dnk4jmbqx `
  --release-id <上一步返回的 release_id> `
  --as user
```

发布后打开：

```text
https://t6bdpf8yjg.feishu.cn/page/X30EmE9vSd7Y1pa2fIhc5qo3nHg
```

完成第 12 节在线验收后，再向他人发送链接。
