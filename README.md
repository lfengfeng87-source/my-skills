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
| `智能体身份及听话.md` | 身份与服从性说明文本，非技能，供 prompt 注入使用 | — |

十个技能目录全部带合法 frontmatter，`name` 与目录名逐个一致，YAML 解析通过（js-yaml 校验 10/10）。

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
