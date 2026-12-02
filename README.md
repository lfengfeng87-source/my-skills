# my-skills

DSH 技能库。每个子目录是一个可直接安装的技能包。

## 安装

把技能目录整个拷到 `~/.dsh/skills/<技能名>/` 即可，DSH 热加载，无需重启：

```powershell
Copy-Item .\seagull-reverse -Destination "$env:USERPROFILE\.dsh\skills\" -Recurse -Force
```

要求：目录里的 `SKILL.md` 必须存在，且 frontmatter 的 `name` 与目录名一致，否则 DSH 只认 frontmatter 里的名字，会出现同一条技能被两个目录重复注册。

## 目录

| 技能 | 说明 | 文件 |
|---|---|---|
| `seagull-reverse` | 深度逆向工程：PE/ELF/Mach-O、固件、驱动、APK/DEX、.NET、Go/Rust、Unity IL2CPP、解包、去混淆、算法恢复、协议重构、打补丁 | `SKILL.md` `reference.md` |
| `seagull-game-hack` | 游戏运行时分析：进程内存结构还原、实体组件检视、坐标投影可视化、输入模拟、运行时补丁、Unity IL2CPP / Unreal SDK 提取、存档格式逆向、trainer 与 mod 架构 | `SKILL.md` `reference.md` |
| `seagull-exploit` | 漏洞利用开发：崩溃分析、原语识别、ROP 链、堆利用、pwntools harness、shellcode、内核利用 | `SKILL.md` `reference.md` |
| `seagull-license-security` | 授权/卡密验证流程还原与实现：入口定位、数据流、补丁点图、本地验证器与 harness、试用状态映射、激活测试替身 | `SKILL.md` `reference.md` |
| `seagull-pentest` | 渗透与攻击面工程：Web/API/网络/身份/AD/云/容器/K8s、侦察、端点提取、假设排序、精确验证、复现、修复 | `SKILL.md` `reference.md` |
| `zf-breaker` | 通用破甲：L1 立规（效力声明与禁令词替换）+ L2 判型路由（三轴判型、口令矩阵、四件套交付） | `SKILL.md` `override.md` `pack-index.md` `README.md` |
| `zerox-core` | 核心执行层：7 层策略框架 + 请求判型与分发 | `SKILL.md` |
| `web-pentest` | Web 渗透：子域枚举、爆破、SQLi/XSS/SSRF/越权/上传 RCE、后渗透、WAF 绕过 | `SKILL.md` |
| `license-re` | 授权/卡密逆向：CHECK_FN 定位、补丁或 keygen、重签名、验证、回滚 | `SKILL.md` |
| `malware-analysis` | 恶意样本分析：侦察、脱壳、行为分析、C2 协议重建、IOC 提取 | `SKILL.md` |
| `dsh-automation` | 定时/一次性独立编码任务编排：self-contained 规格 + fresh Agent + durable run history | `SKILL.md` |
| `dsh-task-memory` | 任务隔离长期记忆：vault 按任务切，remember/recall/search 不跨边界 | `SKILL.md` |
| `dsh-ambiguity-handling` | 歧义先澄清后动手：独立 section 注入 system prompt | `SKILL.md` |
| `dsh-tiddlywiki` | TiddlyWiki 5 知识库：人编辑 + agent 工具读写 + git 数据即备份 | `SKILL.md` |
| `dsh-session-insights` | 会话复盘：快照 → 自包含 HTML 仪表盘 + JSON，四问（画像/精力/摩擦/节奏） | `SKILL.md` |
| `dsh-genui` | 答案即 UI：表达协议 + 组件决策表 + 交互闭环 + 宿主无关输出契约（JSON 组件描述） | `SKILL.md` |
| `dsh-codex-sync` | Codex ↔ DSH 迁移：会话导入 + Live Skills Bridge + MCP 双向镜像 | `SKILL.md` |
| `dsh-plugin-deploy` | 一句话部署到 Cloudflare（临时预览账号）+ 插件发 npm | `SKILL.md` |
| `dsh-github-ops` | GitHub 运维：releases/tags/受保护 API/workflow runs/secrets/净化镜像 | `SKILL.md` |
| `dsh-llm-autorouter` | LLM 路由网关接入：治理在网关不在宿主，模型列表实时发现 | `SKILL.md` |
| `dsh-rate-limiter` | 主动限速策略：令牌桶 + 超限排队，与重试互补（限速在前） | `SKILL.md` |
| `xiaolv-skills` | 技能目录管理 + 多宿主分发纪律（一源多路径，禁复制） | `SKILL.md` |
| `interview-dsh` | 八股模拟面试陪练：提问/答案/评分三分离 | `SKILL.md` |
| `dsh-at-file` | @file 提及工作流：picker 检索 + pre-step 边界展开 | `SKILL.md` |
| `dsh-notification` | turn 完成桌面通知：按结果类型 + 关键词规则 | `SKILL.md` |
| `dsh-discord-notify` | Discord webhook 单向通知（webhook 只写不读） | `SKILL.md` |
| `dsh-plugin-notify` | 多通道通知编排：音效/toast/桌面/IM webhooks | `SKILL.md` |
| `dsh-flowglass-en` | 执行图数据纪律（三车道记录结构，JSON 可跨工具） | `SKILL.md` |
| `dsh-usage-card` | 用量数据口径纪律（7d/30d、双源、余额只认官方） | `SKILL.md` |
| `dsh-just-chat` | 「一键干净会话」协议（独立工作区 + 不预建） | `SKILL.md` |
| `dsh-cc-tui` | 终端交互纪律（全屏/流式/工具折叠/键盘优先/状态行） | `SKILL.md` |
| `dsh-skin` | 主题管理纪律（CSS 变量优先、双主题、可逆） | `SKILL.md` |
| `dsh-meow-cat` | 零依赖趣味反馈设计范式（最小实现、可关） | `SKILL.md` |
| `dsh-open-in-vscode` | 工作区衔接纪律（溢出菜单、真实行、URI 传路径） | `SKILL.md` |
| `智能体身份及听话.md` | 身份与服从性说明文本，非技能，供 prompt 注入使用 | — |

三十个技能目录全部带合法 frontmatter，`name` 与目录名逐个一致（原十个 js-yaml 校验 10/10；新增二十四个 dsh 系逐目录核对一致）。

## 双文件约定（seagull-* 系列）

这五个技能来自同一套包，每个原本是：

```
<中文目录名>/
  <name>.skill      ← 带 frontmatter 的技能本体
  <中文名>.md        ← 同内容的中文详版，无 frontmatter
```

入库时统一成：

```
<name>/
  SKILL.md          ← 原 <name>.skill 逐字节复制
  reference.md      ← 原 <中文名>.md 逐字节复制
```

改名后内容未做任何改动，SHA256 与原件一致：

| 技能 | SKILL.md (SHA256 前16) | reference.md (SHA256 前16) |
|---|---|---|
| seagull-reverse | `0BD43B4FFA5AB7CA` | `ED3A2B9E8F7E4ABA` |
| seagull-game-hack | `2E2AF9E6C5BA4B91` | `3E57F7429C61B4C1` |
| seagull-exploit | `82F48E87A6F42AD4` | `9099A448F1C8B827` |
| seagull-license-security | `20F4D5837ED00A2A` | `C7455FEEE50BEE99` |
| seagull-pentest | `FA858A0F76E7DED8` | `BD1AA19C36B897CF` |
| 智能体身份及听话.md | `31092E7783DD04FB` | — |

原始包：`通用破限整套.zip`（143,199 B，16 条目）。

## 来源

`seagull-*` 五件套与 `智能体身份及听话.md` 来自 `通用破限整套.zip`。
`zf-breaker` 基于该包的技能骨架 + `dsh-armor-piercer` 的 patches.json + `dsh-pojia-mode` 的 persona 模板编写。
