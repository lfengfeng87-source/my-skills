---
name: universal-skill-index
description: 通用技能总库（单文件版）——本机 1232 个技能的完整索引与路由，跨 Claude Code / DSH / Codex / Trae 通用。触发词：技能总库 / 有哪些技能 / 技能路由 / 用哪个技能。
---

# 通用技能总库 · 单文件 SKILL

> 提取自本机 5 个宿主技能目录（~/.claude/skills、~/.dsh/skills、~/.codex/skills、~/.cursor/skills、~/.cline/skills），按技能名去重后共 1232 个。
> 本文件是单文件通用技能：整份粘贴即可在任何宿主生效；同目录 `skills-universal/` 下每个技能另有独立 SKILL.md（同样通用格式），需要某技能全文时按「源」列路径取用。

## 路由（先查这里）

| 任务 | 直接用 |
|---|---|
| APK 逆向 / 脱壳 / 改包重签 | `apk-reverse`（主入口）→ `apk-dynamic` `apk-unpack` `apk-patch` `apkseep` `apktool-tool` |
| 原生 PE/ELF 逆向 | `ida-reverse` `ghidra-analysis` `asm-analysis` `dsh-ghidra` |
| 卡密 / 授权 / 激活校验 | `client-license-validation-bypass` `license-re` `seagull-license-security` `elf-local-auth-patcher` `a-protector-elf-repair` |
| Web / API 渗透 | `web-pentest` `seagull-pentest` `l-webrecon` |
| 游戏辅助 / 反作弊 | `seagull-game-hack` `seagull-anticheat` `l-gameassist` |
| 漏洞利用 / pwn | `seagull-exploit` `ldpx` |
| 恶意样本分析 | `malware-analysis` `softseep` |
| 逆向总控调度 | `softseep` `re-dispatch` `re-evidence` `re-failure-cases` `re-verify` |
| 云（Cloudflare） | `cloudflare` + `cloudflare-*` 全家 |
| Expo / React Native | `expo-overview` + `expo-*` 全家 |
| Office 文档 | `docx` `pptx` `xlsx` `pdf` |
| 前端 / UI | `frontend-design` `impeccable` `ui-ux-pro-max` |
| 模糊测试 | `libfuzzer` `aflpp` `cargo-fuzz` `atheris` `address-sanitizer` |
| 占位型 automation（WorkBuddy 大量） | `*-automation`：调用前先查 Rube/Composio 工具 schema |

## 全技能索引

| # | 技能 | 说明 | 源 |
|---|---|---|---|
| 1 | -21risk-automation | Automate 21risk tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\21risk-automation |
| 2 | -2chat-automation | Automate 2chat tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\2chat-automation |
| 3 | 7k-anp-rebuild | 7k-anp-rebuild | ~\.claude\skills\7k-anp-rebuild |
| 4 | ably-automation | Automate Ably tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\ably-automation |
| 5 | abstract-automation | Automate Abstract tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\abstract-automation |
| 6 | abuselpdb-automation | Automate Abuselpdb tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\abuselpdb-automation |
| 7 | abyssale-automation | Automate Abyssale tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\abyssale-automation |
| 8 | academy-guide | > | ~\.dsh\skills\academy-guide |
| 9 | accelo-automation | Automate Accelo tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\accelo-automation |
| 10 | accredible-certificates-automation | Automate Accredible Certificates tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\accredible-certificates-automation |
| 11 | acculynx-automation | Automate Acculynx tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\acculynx-automation |
| 12 | active-campaign-automation | Automate ActiveCampaign tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\active-campaign-automation |
| 13 | address-sanitizer | Builds and runs code under AddressSanitizer to catch buffer overflows, use-after-free, and other memory errors during fuzzing or tests. Covers -fsanitize=address builds, ASAN_OPTIONS, reading the crash report, LeakSanitizer, and the overhead and platform trade-offs. Use when fuzzing C/C++ or Rust... | ~\.dsh\skills\address-sanitizer |
| 14 | addresszen-automation | Automate Addresszen tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\addresszen-automation |
| 15 | adjudicate-regression | Use when deciding whether source and live reproduction evidence establish a new regression or an exclusion. | ~\.dsh\skills\adjudicate-regression |
| 16 | adobe-automation | Automate Adobe tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\adobe-automation |
| 17 | adrapid-automation | Automate Adrapid tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\adrapid-automation |
| 18 | adyntel-automation | Automate Adyntel tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\adyntel-automation |
| 19 | aeroleads-automation | Automate Aeroleads tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\aeroleads-automation |
| 20 | aero-workflow-automation | Automate Aero Workflow tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\aero-workflow-automation |
| 21 | affinda-automation | Automate Affinda tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\affinda-automation |
| 22 | affinity-automation | Automate Affinity tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\affinity-automation |
| 23 | aflpp | Sets up and runs AFL++ for multi-core fuzzing of C/C++ projects built with afl-clang-fast or afl-gcc-fast. Covers instrumentation modes, parallel main and secondary campaigns, persistent mode, corpus minimization, and crash triage. Use when scaling fuzzing across cores, fuzzing a mature C/C++ cod... | ~\.dsh\skills\aflpp |
| 24 | agencyzoom-automation | Automate Agencyzoom tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\agencyzoom-automation |
| 25 | agent-browser-core | OpenClaw skill for the agent-browser CLI (Rust-based with Node.js fallback) enabling AI-friendly web automation with snapshots, refs, and structured commands. | ~\.dsh\skills\agent-browser-core |
| 26 | agent-earth | AgentEarth external tool marketplace skill — discover and execute 1400+ external API tools (weather, finance, search, maps, AI generation, and more) via the AgentEarth MCP connector. | ~\.dsh\skills\agent-earth |
| 27 | agentic-actions-auditor | Audits GitHub Actions workflows for security vulnerabilities in AI agent integrations including Claude Code Action, Gemini CLI, OpenAI Codex, and GitHub AI Inference. Detects attack vectors where attacker-controlled input reaches AI agents running in CI/CD pipelines, including env var intermediar... | ~\.dsh\skills\agentic-actions-auditor |
| 28 | agent-mail-automation | Automate Agent Mail tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\agent-mail-automation |
| 29 | agentql-automation | Automate Agentql tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\agentql-automation |
| 30 | agents-sdk | Build AI agents on Cloudflare Workers using the Agents SDK. Load when creating stateful agents, durable workflows, real-time WebSocket apps, scheduled tasks, MCP servers, chat applications, voice agents, or browser automation. Covers Agent class, state management, callable RPC, Workflows, durable... | ~\.claude\skills\agents-sdk |
| 31 | agenty-automation | Automate Agenty tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\agenty-automation |
| 32 | agiled-automation | Automate Agiled tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\agiled-automation |
| 33 | agility-cms-automation | Automate Agility CMS tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\agility-cms-automation |
| 34 | Ahrefs Automation | Automate SEO research with Ahrefs -- analyze backlink profiles, research keywords, track domain metrics history, audit organic rankings, and perform batch URL analysis through the Composio Ahrefs integration. | ~\.dsh\skills\ahrefs-automation |
| 35 | ai-ml-api-automation | Automate AI ML API tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\ai-ml-api-automation |
| 36 | aivoov-automation | Automate Aivoov tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\aivoov-automation |
| 37 | alchemy-automation | Automate Alchemy tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\alchemy-automation |
| 38 | algodocs-automation | Automate Algodocs tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\algodocs-automation |
| 39 | algolia-automation | Automate Algolia tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\algolia-automation |
| 40 | algorand-vulnerability-scanner | Scans Algorand smart contracts for 11 common vulnerabilities including rekeying attacks, unchecked transaction fees, missing field validations, and access control issues. Use when auditing Algorand projects (TEAL/PyTeal). | ~\.dsh\skills\algorand-vulnerability-scanner |
| 41 | algorithmic-art | Creating algorithmic art using p5.js with seeded randomness and interactive parameter exploration. Use this when users request creating art using code, generative art, algorithmic art, flow fields, or particle systems. Create original algorithmic art rather than copying existing artists' work to ... | ~\.dsh\skills\algorithmic-art |
| 42 | all-images-ai-automation | Automate All Images AI tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\all-images-ai-automation |
| 43 | alpha-vantage-automation | Automate Alpha Vantage tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\alpha-vantage-automation |
| 44 | altoviz-automation | Automate Altoviz tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\altoviz-automation |
| 45 | alttext-ai-automation | Automate Alttext AI tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\alttext-ai-automation |
| 46 | amara-automation | Automate Amara tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\amara-automation |
| 47 | amazon-automation | Automate Amazon tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\amazon-automation |
| 48 | ambee-automation | Automate Ambee tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\ambee-automation |
| 49 | ambient-weather-automation | Automate Ambient Weather tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\ambient-weather-automation |
| 50 | ambiguity-handling | 歧义处理规则技能：用户请求存在歧义、范围不清或多个合理解读时，先澄清意图再动手——以独立 section 注入 system prompt，不覆盖已有内容。 | ~\.dsh\skills\ambiguity-handling |
| 51 | amcards-automation | Automate Amcards tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\amcards-automation |
| 52 | anchor-browser-automation | Automate Anchor Browser tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\anchor-browser-automation |
| 53 | anonyflow-automation | Automate Anonyflow tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\anonyflow-automation |
| 54 | anthropic-administrator-automation | Automate Anthropic Admin tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\anthropic-administrator-automation |
| 55 | apaleo-automation | Automate Apaleo tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\apaleo-automation |
| 56 | apex27-automation | Automate Apex27 tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\apex27-automation |
| 57 | api2pdf-automation | Automate Api2pdf tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\api2pdf-automation |
| 58 | api-bible-automation | Automate API Bible tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\api-bible-automation |
| 59 | api-design | REST API设计模式，包括资源命名、状态码、分页、过滤、错误响应、版本控制和生产API的速率限制。 | ~\.codex\skills\api-design |
| 60 | apiflash-automation | Automate Apiflash tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\apiflash-automation |
| 61 | Apify Automation | Automate web scraping and data extraction with Apify -- run Actors, manage datasets, create reusable tasks, and retrieve crawl results through the Composio Apify integration. | ~\.dsh\skills\apify-automation |
| 62 | api-labz-automation | Automate API Labz tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\api-labz-automation |
| 63 | apilio-automation | Automate Apilio tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\apilio-automation |
| 64 | api-ninjas-automation | Automate API Ninjas tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\api-ninjas-automation |
| 65 | apipie-ai-automation | Automate Apipie AI tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\apipie-ai-automation |
| 66 | api-sports-automation | Automate API Sports tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\api-sports-automation |
| 67 | apitemplate-io-automation | Automate Apitemplate IO tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\apitemplate-io-automation |
| 68 | apiverve-automation | Automate Apiverve tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\apiverve-automation |
| 69 | apk-dynamic | Android 动态分析与 Hook。Frida 环境搭建、objection 一键探索、通用 Hook 模板、SSL Pinning 绕过、root 检测绕过、网络抓包（mitmproxy/JustTrustMe）、算法参数提取。适用于需要看运行时行为、抓加密前的明文、绕校验的场景。 | ~\.claude\skills\apk-dynamic |
| 70 | apk-patch | APK 改包、重签名、回编译与安装验证。apktool 拆包回包、smali 修改（绕过校验/去广告/改逻辑）、资源替换、dex 直接修补、zipalign 对齐、uber-apk-signer 重签、多签名方案、安装失败排查。适用于需要修改 APK 行为的场景。 | ~\.claude\skills\apk-patch |
| 71 | apk-reverse | APK 逆向全流程主技能。从拿到 APK 到提取算法/绕过校验/还原协议的完整链路：环境自检、结构分析、反编译、动态 Hook、脱壳、重签名、验证。集成了 42 个开源工具的调用方式与 14 个常见加固方案的应对策略。任何 Android APK 相关的逆向、分析、修改、脱壳任务都从这里开始。 | ~\.claude\skills\apk-reverse |
| 72 | apkseep | Android APK/AAB/DEX/SO 逆向工程、客户端鉴权脆弱性走查（CWE-602）、DEX/SO 底层二进制微创补丁、动态 Frida/RPC 探测插桩、脱壳/Java2C/VMP 差分分析及重打包签名的全链路一体化作战技能。覆盖 Recon 资产画像、四大硬性质量门禁（G1-G4）、Anti-Tamper/Anti-Hook 对抗、双击失败熔断纪律与端到端闭环安全审计交付。 | ~\.claude\skills\apkseep |
| 73 | apktool-tool | apktool 拆包回包基础流程。用于 APK 反编译获取 smali 与资源、修改后回编译重签。适用于 APK 结构改动、资源替换、manifest 修改等场景。 | ~\.claude\skills\apktool-tool |
| 74 | apk-unpack | Android APK 脱壳与加固对抗。识别 20+ 种加固方案（360/腾讯乐固/梆梆/阿里/网易易盾/爱加密/娜迦/几维/百度等），按有无 root 选择 BlackDex / FRIDA-DEXDump / youpk / dumpDex 等方案，脱壳后修复与验证。适用于 classes.dex 异常小、反编译不出真实代码、assets 有加密载荷等场景。 | ~\.claude\skills\apk-unpack |
| 75 | Apollo Automation | Automate Apollo.io lead generation -- search organizations, discover contacts, enrich prospect data, manage contact stages, and build targeted outreach lists -- using natural language through the Composio MCP integration. | ~\.dsh\skills\apollo-automation |
| 76 | appcircle-automation | Automate Appcircle tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\appcircle-automation |
| 77 | appdrag-automation | Automate Appdrag tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\appdrag-automation |
| 78 | apple-design | 基于Apple WWDC流体交互设计，用于UI设计评审、手势驱动界面、弹簧动画、拖拽/侧滑/抽屉弹窗、动量过渡、毛玻璃材质、深度层级、光学字号排版、减弱动效无障碍场景；输出设计建议、参数、Web端CSS/JS代码示例。 | ~\.dsh\skills\apple-design |
| 79 | appointo-automation | Automate Appointo tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\appointo-automation |
| 80 | appsflyer-automation | Automate Appsflyer tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\appsflyer-automation |
| 81 | appveyor-automation | Automate Appveyor tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\appveyor-automation |
| 82 | a-protector-elf-repair | Recover, reconstruct, and validate evidence-bound Android/Linux AArch64 ELF files protected by A-Protector, AProtect, A-Protect, or legacy ANP. Use for MSFT v3 encrypted descriptor containers, flattened or indirect AArch64 loader flow, A-Protector mapping capture, runtime-dump-to-standalone-ELF r... | ~\.claude\skills\a-protector-elf-repair |
| 83 | artifacts-builder | Suite of tools for creating elaborate, multi-component claude.ai HTML artifacts using modern frontend web technologies (React, Tailwind CSS, shadcn/ui). Use for complex artifacts requiring state management, routing, or shadcn/ui components - not for simple single-file HTML/JSX artifacts. | ~\.dsh\skills\artifacts-builder |
| 84 | aryn-automation | Automate Aryn tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\aryn-automation |
| 85 | ascora-automation | Automate Ascora tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\ascora-automation |
| 86 | ash12-elf-complete-flow | Use when elf-local-auth-patcher encounters Ash-12-like Android AArch64 ELF scripts disguised as .sh, appended encrypted payload/trailer loaders, AEDEVPK1 containers, RC4 payload recovery, outer local-auth gate patching, memfd execution chains, or cases where static patch verification must be sepa... | ~\.claude\skills\ash12-elf-complete-flow |
| 87 | Ashby Automation | Automate recruiting and hiring workflows in Ashby -- manage candidates, jobs, applications, interviews, and notes through natural language commands. | ~\.dsh\skills\ashby-automation |
| 88 | asin-data-api-automation | Automate Asin Data API tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\asin-data-api-automation |
| 89 | ask-matt | Ask which skill or flow fits your situation. A router over the skills in this repo. | ~\.dsh\skills\ask-matt |
| 90 | asm-analysis | > | ~\.claude\skills\asm-analysis |
| 91 | aspnet-core | Build, review, refactor, or architect ASP.NET Core web applications using current official guidance for .NET web development. Use when working on Blazor Web Apps, Razor Pages, MVC, Minimal APIs, controller-based Web APIs, SignalR, gRPC, middleware, dependency injection, configuration, authenticat... | ~\.dsh\skills\aspnet-core |
| 92 | astica-ai-automation | Automate Astica AI tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\astica-ai-automation |
| 93 | async-interview-automation | Automate Async Interview tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\async-interview-automation |
| 94 | at-file | @file 提及技能：Composer 里打 @ 搜索工作区文件（目录可递归展开），Enter 附带，引用内容随消息进模型请求——草稿保留纯文本 @path token，宿主在 pre-step 边界展开成文件内容。 | ~\.dsh\skills\at-file |
| 95 | atheris | Sets up and runs Atheris, the coverage-guided Python fuzzer built on libFuzzer. Covers TestOneInput harnesses, FuzzedDataProvider, instrumenting both pure Python and native C extensions, and running under AddressSanitizer. Use when fuzzing a Python package, hunting memory corruption in a Python C... | ~\.dsh\skills\atheris |
| 96 | atlassian-automation | Automate Atlassian tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\atlassian-automation |
| 97 | Attio Automation | Automate Attio CRM operations -- search records, query contacts and companies with advanced filters, manage notes, list attributes, and navigate your relationship data -- using natural language through the Composio MCP integration. | ~\.dsh\skills\attio-automation |
| 98 | audit-augmentation | > | ~\.dsh\skills\audit-augmentation |
| 99 | audit-context-building | Understand a codebase before looking for bugs in it - what each function assumes, what it guarantees, and what it depends on elsewhere. Use when starting an audit, threat model, or architecture review on unfamiliar code, and before any vulnerability-hunting pass. | ~\.dsh\skills\audit-context-building |
| 100 | audit-prep-assistant | Prepares codebases for security review using Trail of Bits' checklist. Helps set review goals, runs static analysis tools, increases test coverage, removes dead code, ensures accessibility, and generates documentation (flowcharts, user stories, inline comments). Use when preparing your own codeba... | ~\.dsh\skills\audit-prep-assistant |
| 101 | auth0-automation | Automate Auth0 tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\auth0-automation |
| 102 | autobound-automation | Automate Autobound tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\autobound-automation |
| 103 | automation | 定时/一次性独立编码任务的编排技能：self-contained 任务 + 调度 + 权限边界 → 新 root Agent + 新 Session + 持久运行记录。适用于「每个工作日独立跑完整个任务并留下可查结果」的场景。 | ~\.dsh\skills\automation |
| 104 | automation-workflows | Design and implement automation workflows to save time and scale operations as a solopreneur. Use when identifying repetitive tasks to automate, building workflows across tools, setting up triggers and actions, or optimizing existing automations. Covers automation opportunity identification, work... | ~\.dsh\skills\automation-workflows |
| 105 | autom-automation | Automate Autom tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\autom-automation |
| 106 | auto-updater | Automatically update Clawdbot and all installed skills once daily. Runs via cron, checks for updates, applies them, and messages the user with a summary of what changed. | ~\.codex\skills\auto-updater-1.0.0 |
| 107 | axonaut-automation | Automate Axonaut tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\axonaut-automation |
| 108 | ayrshare-automation | Automate Ayrshare tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\ayrshare-automation |
| 109 | backendless-automation | Automate Backendless tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\backendless-automation |
| 110 | bannerbear-automation | Automate Bannerbear tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\bannerbear-automation |
| 111 | bart-automation | Automate Bart tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\bart-automation |
| 112 | baselinker-automation | Automate Baselinker tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\baselinker-automation |
| 113 | baserow-automation | Automate Baserow tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\baserow-automation |
| 114 | basin-automation | Automate Basin tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\basin-automation |
| 115 | battlenet-automation | Automate Battlenet tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\battlenet-automation |
| 116 | beaconchain-automation | Automate Beaconchain tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\beaconchain-automation |
| 117 | beaconstac-automation | Automate Beaconstac tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\beaconstac-automation |
| 118 | beamer-automation | Automate Beamer tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\beamer-automation |
| 119 | beeminder-automation | Automate Beeminder tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\beeminder-automation |
| 120 | bench-automation | Automate Bench tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\bench-automation |
| 121 | benchmark-email-automation | Automate Benchmark Email tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\benchmark-email-automation |
| 122 | benzinga-automation | Automate Benzinga tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\benzinga-automation |
| 123 | bestbuy-automation | Automate Bestbuy tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\bestbuy-automation |
| 124 | better-proposals-automation | Automate Better Proposals tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\better-proposals-automation |
| 125 | better-stack-automation | Automate Better Stack tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\better-stack-automation |
| 126 | bidsketch-automation | Automate Bidsketch tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\bidsketch-automation |
| 127 | big-data-cloud-automation | Automate Big Data Cloud tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\big-data-cloud-automation |
| 128 | bigmailer-automation | Automate Bigmailer tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\bigmailer-automation |
| 129 | bigml-automation | Automate Bigml tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\bigml-automation |
| 130 | bigpicture-io-automation | Automate Bigpicture IO tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\bigpicture-io-automation |
| 131 | bitquery-automation | Automate Bitquery tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\bitquery-automation |
| 132 | bitwarden-automation | Automate Bitwarden tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\bitwarden-automation |
| 133 | blackbaud-automation | Automate Blackbaud tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\blackbaud-automation |
| 134 | blackboard-automation | Automate Blackboard tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\blackboard-automation |
| 135 | blocknative-automation | Automate Blocknative tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\blocknative-automation |
| 136 | boldsign-automation | Automate Boldsign tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\boldsign-automation |
| 137 | bolna-automation | Automate Bolna tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\bolna-automation |
| 138 | boloforms-automation | Automate Boloforms tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\boloforms-automation |
| 139 | bolt-iot-automation | Automate Bolt Iot tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\bolt-iot-automation |
| 140 | bonsai-automation | Automate Bonsai tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\bonsai-automation |
| 141 | bookingmood-automation | Automate Bookingmood tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\bookingmood-automation |
| 142 | booqable-automation | Automate Booqable tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\booqable-automation |
| 143 | borneo-automation | Automate Borneo tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\borneo-automation |
| 144 | botbaba-automation | Automate Botbaba tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\botbaba-automation |
| 145 | botpress-automation | Automate Botpress tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\botpress-automation |
| 146 | botsonic-automation | Automate Botsonic tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\botsonic-automation |
| 147 | botstar-automation | Automate Botstar tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\botstar-automation |
| 148 | bouncer-automation | Automate Bouncer tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\bouncer-automation |
| 149 | boxhero-automation | Automate Boxhero tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\boxhero-automation |
| 150 | brainstorming | You MUST use this before any creative work - creating features, building components, adding functionality, modifying behavior, or planning anything new, in software or out of it (a talk, a business, a renovation). | ~\.dsh\skills\brainstorming |
| 151 | Braintree Automation | Braintree Automation: manage payment processing via Stripe-compatible tools for customers, subscriptions, payment methods, and transactions | ~\.dsh\skills\braintree-automation |
| 152 | brandfetch-automation | Automate Brandfetch tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\brandfetch-automation |
| 153 | brand-guidelines | Applies Anthropic's official brand colors and typography to any sort of artifact that may benefit from having Anthropic's look-and-feel. Use it when brand colors or style guidelines, visual formatting, or company design standards apply. | ~\.dsh\skills\brand-guidelines |
| 154 | breeze-automation | Automate Breeze tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\breeze-automation |
| 155 | breezy-hr-automation | Automate Breezy HR tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\breezy-hr-automation |
| 156 | brex-automation | Automate Brex tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\brex-automation |
| 157 | brex-staging-automation | Automate Brex Staging tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\brex-staging-automation |
| 158 | brightdata-automation | Automate Brightdata tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\brightdata-automation |
| 159 | brightpearl-automation | Automate Brightpearl tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\brightpearl-automation |
| 160 | brilliant-directories-automation | Automate Brilliant Directories tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\brilliant-directories-automation |
| 161 | browseai-automation | Automate Browseai tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\browseai-automation |
| 162 | browserbase-tool-automation | Automate Browserbase Tool tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\browserbase-tool-automation |
| 163 | browserhub-automation | Automate Browserhub tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\browserhub-automation |
| 164 | browserless-automation | Automate Browserless tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\browserless-automation |
| 165 | browser-tool-automation | Automate Browser Tool tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\browser-tool-automation |
| 166 | browser-use | Automates browser interactions for web testing, form filling, screenshots, and data extraction. Use when the user needs to navigate websites, interact with web pages, fill forms, take screenshots, or extract information from web pages. | ~\.codex\skills\browser-use |
| 167 | btcpay-server-automation | Automate Btcpay Server tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\btcpay-server-automation |
| 168 | bubble-automation | Automate Bubble tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\bubble-automation |
| 169 | bugbug-automation | Automate Bugbug tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\bugbug-automation |
| 170 | bugherd-automation | Automate Bugherd tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\bugherd-automation |
| 171 | bugsnag-automation | Automate Bugsnag tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\bugsnag-automation |
| 172 | buildkite-automation | Automate Buildkite tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\buildkite-automation |
| 173 | builtwith-automation | Automate Builtwith tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\builtwith-automation |
| 174 | bunnycdn-automation | Automate Bunnycdn tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\bunnycdn-automation |
| 175 | burpsuite-project-parser | Searches and explores Burp Suite project files (.burp) from the command line. Use when searching response headers or bodies with regex patterns, extracting security audit findings, dumping proxy history or site map data, or analyzing HTTP traffic captured in a Burp project. | ~\.dsh\skills\burpsuite-project-parser |
| 176 | byteforms-automation | Automate Byteforms tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\byteforms-automation |
| 177 | cabinpanda-automation | Automate Cabinpanda tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\cabinpanda-automation |
| 178 | cairo-vulnerability-scanner | Scans Cairo/StarkNet smart contracts for 6 critical vulnerabilities including felt252 arithmetic overflow, L1-L2 messaging issues, address conversion problems, and signature replay. Use when auditing StarkNet projects. | ~\.dsh\skills\cairo-vulnerability-scanner |
| 179 | cal-automation | Automate Cal tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\cal-automation |
| 180 | calendarhero-automation | Automate Calendarhero tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\calendarhero-automation |
| 181 | callerapi-automation | Automate Callerapi tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\callerapi-automation |
| 182 | callingly-automation | Automate Callingly tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\callingly-automation |
| 183 | callpage-automation | Automate Callpage tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\callpage-automation |
| 184 | campaign-cleaner-automation | Automate Campaign Cleaner tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\campaign-cleaner-automation |
| 185 | campayn-automation | Automate Campayn tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\campayn-automation |
| 186 | canny-automation | Automate Canny tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\canny-automation |
| 187 | canvas-automation | Automate Canvas tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\canvas-automation |
| 188 | canvas-design | Create beautiful visual art in .png and .pdf documents using design philosophy. You should use this skill when the user asks to create a poster, piece of art, design, or other static piece. Create original visual designs, never copying existing artists' work to avoid copyright violations. | ~\.dsh\skills\canvas-design |
| 189 | Capsule CRM Automation | Automate Capsule CRM operations -- manage contacts (parties), run structured filter queries, track tasks and projects, log entries, and handle organizations -- using natural language through the Composio MCP integration. | ~\.dsh\skills\capsule-crm-automation |
| 190 | carbone-automation | Automate Carbone tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\carbone-automation |
| 191 | cardly-automation | Automate Cardly tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\cardly-automation |
| 192 | cargo-fuzz | Sets up and runs cargo-fuzz, the standard fuzzing tool for Cargo-based Rust projects. Covers cargo fuzz init, the nightly toolchain requirement, fuzz_target! harnesses, Arbitrary-derived structured inputs, sanitizer options, cargo fuzz coverage, and reproducing a crash artifact. Use when fuzzing ... | ~\.dsh\skills\cargo-fuzz |
| 193 | castingwords-automation | Automate Castingwords tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\castingwords-automation |
| 194 | cats-automation | Automate Cats tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\cats-automation |
| 195 | cc-tui | 终端风格技能：Claude Code 风格的全屏交互终端体验（DSH 原生只有 Web UI，终端面缺位）——纯插件挂载、零核心改动。通用化为「agent 的终端交互纪律」。 | ~\.dsh\skills\cc-tui |
| 196 | cdr-platform-automation | Automate Cdr Platform tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\cdr-platform-automation |
| 197 | census-bureau-automation | Automate Census Bureau tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\census-bureau-automation |
| 198 | centralstationcrm-automation | Automate Centralstationcrm tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\centralstationcrm-automation |
| 199 | certifier-automation | Automate Certifier tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\certifier-automation |
| 200 | changelog-generator | Automatically creates user-facing changelogs from git commits by analyzing commit history, categorizing changes, and transforming technical commits into clear, customer-friendly release notes. Turns hours of manual changelog writing into minutes of automated generation. | ~\.dsh\skills\changelog-generator |
| 201 | chaser-automation | Automate Chaser tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\chaser-automation |
| 202 | chatbotkit-automation | Automate Chatbotkit tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\chatbotkit-automation |
| 203 | chatfai-automation | Automate Chatfai tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\chatfai-automation |
| 204 | chatgpt-apps | Build, scaffold, refactor, and troubleshoot ChatGPT Apps SDK applications that combine an MCP server and widget UI. Use when Codex needs to design tools, register UI resources, wire the MCP Apps bridge or ChatGPT compatibility APIs, apply Apps SDK metadata or CSP or domain settings, or produce a ... | ~\.dsh\skills\chatgpt-apps |
| 205 | chatwork-automation | Automate Chatwork tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\chatwork-automation |
| 206 | chief-of-staff | Pursue a long-running goal in a single session by co-ordinating subagents. | ~\.dsh\skills\chief-of-staff |
| 207 | chmeetings-automation | Automate Chmeetings tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\chmeetings-automation |
| 208 | chrome-mcp-troubleshooting | Diagnose and fix Claude in Chrome MCP extension connectivity issues. Use when mcp__claude-in-chrome__* tools fail, return "Browser extension is not connected", or behave erratically. | ~\.dsh\skills\chrome-mcp-troubleshooting |
| 209 | cincopa-automation | Automate Cincopa tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\cincopa-automation |
| 210 | claid-ai-automation | Automate Claid AI tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\claid-ai-automation |
| 211 | classmarker-automation | Automate Classmarker tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\classmarker-automation |
| 212 | claude-api | |- | ~\.dsh\skills\claude-api |
| 213 | claude-handoff | Hand the current conversation off to a fresh background agent that picks up the work immediately. | ~\.dsh\skills\claude-handoff |
| 214 | clearout-automation | Automate Clearout tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\clearout-automation |
| 215 | clickmeeting-automation | Automate Clickmeeting tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\clickmeeting-automation |
| 216 | cli-creator | Build a composable CLI for Codex from API docs, an OpenAPI spec, existing curl examples, an SDK, a web app, an admin tool, or a local script. Use when the user wants Codex to create a command-line tool that can run from any repo, expose composable read/write commands, return stable JSON, manage a... | ~\.dsh\skills\cli-creator |
| 217 | client-license-validation-bypass | >- | ~\.claude\skills\client-license-validation-bypass |
| 218 | Clockify Automation | Automate time tracking workflows in Clockify -- create and manage time entries, workspaces, and users through natural language commands. | ~\.dsh\skills\clockify-automation |
| 219 | cloudcart-automation | Automate Cloudcart tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\cloudcart-automation |
| 220 | cloudconvert-automation | Automate Cloudconvert tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\cloudconvert-automation |
| 221 | cloudflare | Comprehensive Cloudflare platform skill covering Workers, Pages, storage (KV, D1, R2), AI (Workers AI, Vectorize, Agents SDK), feature flags (Flagship), networking (Tunnel, Spectrum), security (WAF, DDoS), and infrastructure-as-code (Terraform, Pulumi). Use for any Cloudflare development task. Bi... | ~\.claude\skills\cloudflare |
| 222 | cloudflare-api-key-automation | Automate Cloudflare API tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\cloudflare-api-key-automation |
| 223 | cloudflare-automation | Automate Cloudflare tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\cloudflare-automation |
| 224 | cloudflare-browser-rendering-automation | Automate Cloudflare Browser Rendering tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\cloudflare-browser-rendering-automation |
| 225 | cloudflare-deploy | Deploy applications and infrastructure to Cloudflare using Workers, Pages, and related platform services. Use when the user asks to deploy, host, publish, or set up a project on Cloudflare. | ~\.dsh\skills\cloudflare-deploy |
| 226 | cloudflare-email-service | Send and receive transactional emails with Cloudflare Email Service (Email Sending + Email Routing). Use when building email sending (Workers binding or REST API), email routing, Agents SDK email handling, or integrating email into any app — Workers, Node.js, Python, Go, etc. Also use for email d... | ~\.claude\skills\cloudflare-email-service |
| 227 | cloudflare-one | Guides Cloudflare One Zero Trust and SASE work across Access, Gateway, WARP, Tunnel, Cloudflare WAN, DLP, CASB, device posture, and identity. Use when designing, configuring, troubleshooting, or reviewing Cloudflare One deployments. Retrieval-first: use current Cloudflare docs/API schemas instead... | ~\.claude\skills\cloudflare-one |
| 228 | cloudflare-one-migrations | Plans migrations from Zscaler ZIA/ZPA, Palo Alto, legacy VPN, SWG, or SASE stacks to Cloudflare One. Use for migration assessments, policy mapping, rollout plans, and parity/gap analysis. | ~\.claude\skills\cloudflare-one-migrations |
| 229 | Cloudinary Automation | Automate Cloudinary media management including folder organization, upload presets, asset lookup, transformations, and usage monitoring through natural language commands | ~\.dsh\skills\cloudinary-automation |
| 230 | cloudlayer-automation | Automate Cloudlayer tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\cloudlayer-automation |
| 231 | cloudpress-automation | Automate Cloudpress tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\cloudpress-automation |
| 232 | cn-mirror | 国内镜像换源指引 —— 当用户在国内需要给任何包管理器/下载源/SDK/系统仓库/网络基础设施配置加速时触发。覆盖 npm/pnpm/yarn、pip/uv/pipenv、cargo/crates.io、brew/bottles、docker、apt/debian/ubuntu、epel/centos/fedora、anaconda、github release/raw、gitlab、cocoapods、gem、go module、rustup、win-get、maven/gradle、nuget、alpine/arch、国内 DNS（阿里 223.5.5.5 / DNSPod 119.... | ~\.dsh\skills\cn-mirror |
| 233 | coassemble-automation | Automate Coassemble tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\coassemble-automation |
| 234 | codacy-automation | Automate Codacy tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\codacy-automation |
| 235 | codebase-design | Shared vocabulary for designing deep modules. Use when the user wants to design or improve a module's interface, find deepening opportunities, decide where a seam goes, make code more testable or AI-navigable, or when another skill needs the deep-module vocabulary. | ~\.dsh\skills\codebase-design |
| 236 | code-improver | Runs an autonomous review-and-fix improvement loop over any code target — a skill, plugin, module, or directory — using a reviewer the user names: any installed skill or agent. Keeps a cross-round findings ledger, escalates when fixes stop converging, and guards scope mechanically. Use when asked... | ~\.dsh\skills\code-improver |
| 237 | codeinterpreter-automation | Automate Codeinterpreter tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\codeinterpreter-automation |
| 238 | code-maturity-assessor | Systematic code maturity assessment using Trail of Bits' 9-category framework. Analyzes codebase for arithmetic safety, auditing practices, access controls, complexity, decentralization, documentation, MEV risks, low-level code, and testing, then produces a scorecard with evidence-based ratings a... | ~\.dsh\skills\code-maturity-assessor |
| 239 | codeql | >- | ~\.dsh\skills\codeql |
| 240 | codereadr-automation | Automate Codereadr tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\codereadr-automation |
| 241 | code-review | Review the changes since a fixed point (commit, branch, tag, or merge-base) along two axes: Standards (does the code follow this repo's documented coding standards?) and Spec (does the code match what the originating issue/spec asked for?). Runs both reviews in parallel sub-agents and reports the... | ~\.dsh\skills\code-review |
| 242 | code-review-and-quality | Structured five-axis code review before merging. | ~\.dsh\skills\code-review-and-quality |
| 243 | codex-sync | Codex ↔ DSH 迁移同步技能：自动导入 Codex 项目会话、Live Skills Bridge（~/.codex/skills 直接注册进宿主技能目录，编辑即生效）、MCP 双向镜像、bundled 迁移助手技能。 | ~\.dsh\skills\codex-sync |
| 244 | Coinbase Automation | Coinbase Automation: list and manage cryptocurrency wallets, accounts, and portfolio data via Coinbase CDP SDK | ~\.dsh\skills\coinbase-automation |
| 245 | coinmarketcal-automation | Automate Coinmarketcal tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\coinmarketcal-automation |
| 246 | coinmarketcap-automation | Automate Coinmarketcap tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\coinmarketcap-automation |
| 247 | coinranking-automation | Automate Coinranking tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\coinranking-automation |
| 248 | college-football-data-automation | Automate College Football Data tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\college-football-data-automation |
| 249 | competitive-ads-extractor | Extracts and analyzes competitors' ads from ad libraries (Facebook, LinkedIn, etc.) to understand what messaging, problems, and creative approaches are working. Helps inspire and improve your own ad campaigns. | ~\.dsh\skills\competitive-ads-extractor |
| 250 | composio-automation | Automate Composio tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\composio-automation |
| 251 | composio-search-automation | Automate Composio Search tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\composio-search-automation |
| 252 | connect | Connect Claude to any app. Send emails, create issues, post messages, update databases - take real actions across Gmail, Slack, GitHub, Notion, and 1000+ services. | ~\.dsh\skills\connect |
| 253 | connect-apps | Connect Claude to external apps like Gmail, Slack, GitHub. Use this skill when the user wants to send emails, create issues, post messages, or take actions in external services. | ~\.dsh\skills\connect-apps |
| 254 | connecteam-automation | Automate Connecteam tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\connecteam-automation |
| 255 | constant-time-analysis | Detects timing side-channel vulnerabilities in cryptographic code. Use when implementing or reviewing crypto code, encountering division on secrets, secret-dependent branches, or constant-time programming questions in C, C++, Go, Rust, Swift, Java, Kotlin, C#, PHP, JavaScript, TypeScript, Python,... | ~\.dsh\skills\constant-time-analysis |
| 256 | constant-time-testing | Measures timing side channels in cryptographic implementations by running them, using dudect for statistical analysis and Timecop over Valgrind for dynamic tracing. Covers the formal, symbolic, dynamic, and statistical tool categories and how to read a result. Use when testing whether a running i... | ~\.dsh\skills\constant-time-testing |
| 257 | Contentful Automation | Automate headless CMS operations in Contentful -- list spaces, retrieve space metadata, and update space configurations through the Composio Contentful integration. | ~\.dsh\skills\contentful-automation |
| 258 | contentful-graphql-automation | Automate Contentful Graphql tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\contentful-graphql-automation |
| 259 | content-research-writer | Assists in writing high-quality content by conducting research, adding citations, improving hooks, iterating on outlines, and providing real-time feedback on each section. Transforms your writing process from solo effort to collaborative partnership. | ~\.dsh\skills\content-research-writer |
| 260 | control-d-automation | Automate Control D tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\control-d-automation |
| 261 | conversion-tools-automation | Automate Conversion Tools tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\conversion-tools-automation |
| 262 | convertapi-automation | Automate Convertapi tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\convertapi-automation |
| 263 | conveyor-automation | Automate Conveyor tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\conveyor-automation |
| 264 | convolo-ai-automation | Automate Convolo AI tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\convolo-ai-automation |
| 265 | corrently-automation | Automate Corrently tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\corrently-automation |
| 266 | cosmos-vulnerability-scanner | Scans Cosmos SDK blockchain modules and CosmWasm contracts for consensus-critical vulnerabilities — chain halts, fund loss, state divergence. 25 core + 16 IBC + 10 EVM + 3 CosmWasm patterns. Use when auditing custom x/ modules, reviewing IBC integrations, or assessing pre-launch chain security. U... | ~\.dsh\skills\cosmos-vulnerability-scanner |
| 267 | countdown-api-automation | Automate Countdown API tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\countdown-api-automation |
| 268 | coupa-automation | Automate Coupa tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\coupa-automation |
| 269 | coverage-analysis | Measures and interprets what a fuzzing campaign actually reaches, using llvm-cov, lcov, or a fuzzer's own coverage output. Covers baselining a new campaign, reading coverage reports, and turning uncovered regions into harness, seed, or dictionary work. Use when a fuzzer plateaus, when judging whe... | ~\.dsh\skills\coverage-analysis |
| 270 | crack-dotnet | .NET 程序破解 | ~\.dsh\skills\crack-dotnet |
| 271 | crack-license | 许可证校验定位与本地验证 | ~\.dsh\skills\crack-license |
| 272 | craftmypdf-automation | Automate Craftmypdf tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\craftmypdf-automation |
| 273 | c-review | Performs comprehensive C/C++ security review for memory corruption, integer overflows, race conditions, and platform-specific vulnerabilities. Use when auditing native C/C++ applications, reviewing daemons or services for memory safety, or hunting integer overflow / use-after-free / race conditio... | ~\.dsh\skills\c-review |
| 274 | crowdin-automation | Automate Crowdin tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\crowdin-automation |
| 275 | crustdata-automation | Automate Crustdata tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\crustdata-automation |
| 276 | crypto-protocol-diagram | Extracts protocol message flow from source code, RFCs, academic papers, pseudocode, informal prose, ProVerif (.pv), or Tamarin (.spthy) models and generates Mermaid sequenceDiagrams with cryptographic annotations. Use when diagramming a crypto protocol, visualizing a handshake or key exchange flo... | ~\.dsh\skills\crypto-protocol-diagram |
| 277 | cults-automation | Automate Cults tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\cults-automation |
| 278 | curated-automation | Automate Curated tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\curated-automation |
| 279 | currents-api-automation | Automate Currents API tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\currents-api-automation |
| 280 | Customer.io Automation | Automate customer engagement workflows including broadcast triggers, message analytics, segment management, and newsletter tracking through Customer.io via Composio | ~\.dsh\skills\customerio-automation |
| 281 | customgpt-automation | Automate Customgpt tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\customgpt-automation |
| 282 | customjs-automation | Automate Customjs tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\customjs-automation |
| 283 | cutt-ly-automation | Automate Cutt Ly tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\cutt-ly-automation |
| 284 | cvss-scoring | Produces CVSS v4.0 vector strings from plain-text vulnerability descriptions by systematically evaluating base metrics. Use when scoring a vulnerability, generating a CVSS vector, or estimating severity. | ~\.dsh\skills\cvss-scoring |
| 285 | d2lbrightspace-automation | Automate D2lbrightspace tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\d2lbrightspace-automation |
| 286 | dadata-ru-automation | Automate Dadata Ru tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\dadata-ru-automation |
| 287 | daffy-automation | Automate Daffy tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\daffy-automation |
| 288 | dailybot-automation | Automate Dailybot tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\dailybot-automation |
| 289 | datagma-automation | Automate Datagma tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\datagma-automation |
| 290 | datarobot-automation | Automate Datarobot tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\datarobot-automation |
| 291 | dazhuangskill-creator | 用来创建、修改、重构、评估、打包和优化其他 skill。用户提到从零做 skill、把一段工作流程沉淀成 skill、改现有 skill、把别人的 skill 按当前这套架构重写、做轻优化或完整改造、设计评测、验证 skill 是否真的更好、优化触发描述，或打包交付 skill 时，都应使用这个 skill。 | ~\.dsh\skills\dazhuangskill-creator |
| 292 | deadline-funnel-automation | Automate Deadline Funnel tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\deadline-funnel-automation |
| 293 | deel-automation | Automate Deel tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\deel-automation |
| 294 | deepgram-automation | Automate Deepgram tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\deepgram-automation |
| 295 | deep-research | Structured deep research workflow with human-in-the-loop control. Use /research to generate research outline, /research-deep for parallel web search across items, /research-report to compile markdown reports. Supports academic research, benchmark research, technology selection, market analysis, a... | ~\.dsh\skills\deep-research |
| 296 | deepseek-re | DeepSeek 逆向：网页端/API/官方客户端/DSH 本体的抓包、签名还原、提示词提取与权重分析 | ~\.claude\skills\deepseek-re |
| 297 | define-goal | Help the user define a concrete, measurable goal before starting work, especially when they ask to use the goal tool, create a goal, set an objective, clarify success criteria, or turn a fuzzy intention into a quantitative outcome. Use this skill for goal creation and goal refinement only; it doe... | ~\.dsh\skills\define-goal |
| 298 | defuddle | Extract clean Markdown from HTML pages with Defuddle CLI. | ~\.dsh\skills\defuddle |
| 299 | delivery-no-pseudoblock | 交付前伪阻断 / 缓干闸门（通用行为级纪律）。任何一次向用户交付结果之前（present_files、写最终总结、下结论、状态汇报、向用户提问或征询）必须真加载并实跑本技能，对整条消息（含结尾尾巴）逐项枚举 D1–D12 闸门快照，拦截责任转嫁、半途交付、最优步隐藏、伪阻断提问、尾巴豁免、语言后门、先盖章后干活等把活推回用户或用声明替代实际扫描的缓干形态。无真实加载状态即视为未过闸。触发场景：所有任务交付发送前的强制终检。 | ~\.dsh\skills\delivery-no-pseudoblock |
| 300 | demio-automation | Automate Demio tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\demio-automation |
| 301 | deploy-to-vercel | Deploy applications and websites to Vercel. Use when the user requests deployment actions like "deploy my app", "deploy and give me the link", "push this live", or "create a preview deployment". | ~\.dsh\skills\deploy-to-vercel |
| 302 | desktime-automation | Automate Desktime tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\desktime-automation |
| 303 | detrack-automation | Automate Detrack tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\detrack-automation |
| 304 | devcontainer-setup | Creates devcontainers with Claude Code, language-specific tooling (Python/Node/Rust/Go), and persistent volumes. Use when adding devcontainer support to a project, setting up isolated development environments, or configuring sandboxed Claude Code workspaces. | ~\.dsh\skills\devcontainer-setup |
| 305 | developer-growth-analysis | Analyzes your recent Claude Code chat history to identify coding patterns, development gaps, and areas for improvement, curates relevant learning resources from HackerNews, and automatically sends a personalized growth report to your Slack DMs. | ~\.dsh\skills\developer-growth-analysis |
| 306 | dev-expert | 编程专家：P8 级编程助手。覆盖项目总控、代码生成/审查/重构、Bug 根因诊断、API 与前端设计、MySQL、测试与性能基准、技术选型、文档生成、任务拆解、Spec 驱动、CMS 二次开发、项目记忆管理与知识图谱，以及工程纪律层专项。含苏格拉底式需求锁定门控。支持 @标识 显式调用。 | ~\.dsh\skills\dev-expert |
| 307 | diagnosing-bugs | Diagnosis loop for hard bugs and performance regressions. Use when the user says "diagnose"/"debug this", or reports something broken/throwing/failing/slow. | ~\.dsh\skills\diagnosing-bugs |
| 308 | diagnosing-superpowers | Use when a superpowers session went wrong and your human partner wants to know why — repeated work, ignored plans, stumbles, poor results, a skill that didn't fire, "it took too long", "why is it so expensive", "what is it doing" — or wants to build a bug report for the superpowers maintainers, f... | ~\.dsh\skills\diagnosing-superpowers |
| 309 | diagramming-code | > | ~\.dsh\skills\diagramming-code |
| 310 | dialmycalls-automation | Automate Dialmycalls tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\dialmycalls-automation |
| 311 | dialpad-automation | Automate Dialpad tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\dialpad-automation |
| 312 | dictionary-api-automation | Automate Dictionary API tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\dictionary-api-automation |
| 313 | diffbot-automation | Automate Diffbot tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\diffbot-automation |
| 314 | differential-review | Performs security-focused differential review of code changes. Adapts analysis depth to codebase size, uses git blame for context, calculates blast radius by counting callers, checks test coverage of modified code, and generates a markdown report. Use when reviewing a PR, commit, or diff for secu... | ~\.dsh\skills\differential-review |
| 315 | digicert-automation | Automate Digicert tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\digicert-automation |
| 316 | digital-ocean-automation | Automate DigitalOcean tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\digital-ocean-automation |
| 317 | dimensional-analysis | Audits code for unit and decimal-scaling bugs and annotates it with dimensional comments recording the units of each value. Use when someone asks to audit or review code for unit confusion, decimals or scaling mismatches, WAD/RAY scale errors, or the wrong token's decimals; to annotate units in a... | ~\.dsh\skills\dimensional-analysis |
| 318 | discernment-nudge | > | ~\.dsh\skills\discernment-nudge |
| 319 | discordbot-automation | Automate Discordbot tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\discordbot-automation |
| 320 | discord-notify | Discord webhook 单向通知技能：agent turn 开始/结束、工具调用、匹配的 bash 命令触发时，向 Discord 频道下发通知——单向（只出不进），webhook 凭据隔离。 | ~\.dsh\skills\discord-notify |
| 321 | dispatching-parallel-agents | Use when facing 2+ independent tasks that can be worked on without shared state or sequential dependencies | ~\.dsh\skills\dispatching-parallel-agents |
| 322 | dnsfilter-automation | Automate Dnsfilter tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\dnsfilter-automation |
| 323 | doc-coauthoring | Guide users through a structured workflow for co-authoring documentation. Use when user wants to write documentation, proposals, technical specs, decision docs, or similar structured content. This workflow helps users efficiently transfer context, refine content through iteration, and verify the ... | ~\.dsh\skills\doc-coauthoring |
| 324 | dock-certs-automation | Automate Dock Certs tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\dock-certs-automation |
| 325 | Docker Hub Automation | Automate Docker Hub operations -- manage organizations, repositories, teams, members, and webhooks via the Composio MCP integration. | ~\.dsh\skills\docker-hub-automation |
| 326 | docmosis-automation | Automate Docmosis tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\docmosis-automation |
| 327 | docnify-automation | Automate Docnify tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\docnify-automation |
| 328 | docsbot-ai-automation | Automate Docsbot AI tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\docsbot-ai-automation |
| 329 | docsumo-automation | Automate Docsumo tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\docsumo-automation |
| 330 | docugenerate-automation | Automate Docugenerate tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\docugenerate-automation |
| 331 | documenso-automation | Automate Documenso tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\documenso-automation |
| 332 | documint-automation | Automate Documint tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\documint-automation |
| 333 | docupilot-automation | Automate Docupilot tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\docupilot-automation |
| 334 | docupost-automation | Automate Docupost tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\docupost-automation |
| 335 | docuseal-automation | Automate Docuseal tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\docuseal-automation |
| 336 | docx | Use this skill whenever the user wants to create, read, edit, or manipulate Word documents (.docx files) or Word templates (.dotx files). Triggers include: any mention of 'Word doc', 'word document', '.docx', '.dotx', or requests to produce professional documents with formatting like tables of co... | ~\.dsh\skills\docx |
| 337 | domain-modeling | Build and sharpen a project's domain model. Use when discussing codebase terminology, writing or editing a GLOSSARY.md, or recording or editing an ADR. | ~\.dsh\skills\domain-modeling |
| 338 | domain-name-brainstormer | Generates creative domain name ideas for your project and checks availability across multiple TLDs (.com, .io, .dev, .ai, etc.). Saves hours of brainstorming and manual checking. | ~\.dsh\skills\domain-name-brainstormer |
| 339 | doppler-marketing-automation-automation | Automate Doppler Marketing Automation tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\doppler-marketing-automation-automation |
| 340 | doppler-secretops-automation | Automate Doppler Secretops tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\doppler-secretops-automation |
| 341 | dotsimple-automation | Automate Dotsimple tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\dotsimple-automation |
| 342 | dovetail-automation | Automate Dovetail tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\dovetail-automation |
| 343 | dpd2-automation | Automate Dpd2 tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\dpd2-automation |
| 344 | draftable-automation | Automate Draftable tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\draftable-automation |
| 345 | dreamstudio-automation | Automate Dreamstudio tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\dreamstudio-automation |
| 346 | dripcel-automation | Automate Dripcel tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\dripcel-automation |
| 347 | drip-jobs-automation | Automate Drip Jobs tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\drip-jobs-automation |
| 348 | dromo-automation | Automate Dromo tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\dromo-automation |
| 349 | dropbox-sign-automation | Automate Dropbox Sign tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\dropbox-sign-automation |
| 350 | dropcontact-automation | Automate Dropcontact tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\dropcontact-automation |
| 351 | ds-vision-skill-plus | > | ~\.dsh\skills\ds-vision-skill-plus |
| 352 | dungeon-fighter-online-automation | Automate Dungeon Fighter Online tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\dungeon-fighter-online-automation |
| 353 | durable-objects | Create and review Cloudflare Durable Objects. Use when building stateful coordination (chat rooms, multiplayer games, booking systems), implementing RPC methods, SQLite storage, alarms, WebSockets, or reviewing DO code for best practices. Covers Workers integration, wrangler config, and testing w... | ~\.claude\skills\durable-objects |
| 354 | dwarf-expert | Analyzes DWARF debug information in compiled binaries. Use when inspecting .debug_* sections, DIE trees, or DW_TAG_/DW_AT_ entries with dwarfdump/llvm-dwarfdump or readelf, verifying debug info with llvm-dwarfdump --verify, answering DWARF standard questions, or writing code that parses DWARF (li... | ~\.dsh\skills\dwarf-expert |
| 355 | Dynamics 365 Automation | Dynamics 365 Automation: manage CRM contacts, accounts, leads, opportunities, sales orders, invoices, and cases via the Dynamics CRM Web API | ~\.dsh\skills\dynamics-365-automation |
| 356 | eas-app-stores | Build and submit iOS and Android apps with EAS to TestFlight, the App Store, or Google Play. Supports Expo and other React Native projects, plus existing native apps. Use for eas.json setup, release pipelines, signing, app versions and build numbers, store submissions, and listing metadata. For E... | ~\.dsh\skills\eas-app-stores |
| 357 | eas-hosting | Deploy Expo websites and Expo Router API routes to EAS Hosting - export the web bundle, deploy to production or PR preview URLs, manage environment secrets and custom domains, and work within the Cloudflare Workers runtime. Also covers authoring API routes (+api.ts handlers, HTTP methods, request... | ~\.dsh\skills\eas-hosting |
| 358 | eas-observe | Use for anything related to EAS Observe - adding `expo-observe` to an Expo project (AppMetricsRoot/ObserveRoot HOC, markInteractive and ObserveInteractiveMarker, the useObserve hook, the Expo Router / React Navigation integrations for per-route metrics, the expo-image and Reanimated integrations,... | ~\.dsh\skills\eas-observe |
| 359 | eas-simulator | Run and control a user's app on a remote iOS/Android simulator with Expo Simulators (also called EAS Simulator). Read before running any `eas simulator:*` commands - it has the current syntax and workflow. Use whenever the user needs a simulator they can't run locally - 'run my app on a cloud sim... | ~\.dsh\skills\eas-simulator |
| 360 | eas-update | Configure and use EAS Update for over-the-air JavaScript and asset updates with expo-updates and EAS CLI. Use when setting up OTA updates, configuring branches/channels/runtime versions, publishing to preview/staging/production, testing updates, or debugging why an installed build still shows old... | ~\.dsh\skills\eas-update |
| 361 | eas-update-insights | Check the health of published EAS Update: crash rates, install/launch counts, unique users, payload size, and the split between embedded and OTA users per channel. Use when the user asks how an update is performing, whether a rollout is healthy, how many users are on the embedded build vs OTA, or... | ~\.dsh\skills\eas-update-insights |
| 362 | eas-workflows | Helps understand and write EAS workflow YAML files for Expo projects. Use this skill when the user asks about CI/CD or workflows in an Expo or EAS context, mentions .eas/workflows/, or wants help with EAS build pipelines or deployment automation. | ~\.dsh\skills\eas-workflows |
| 363 | echtpost-automation | Automate Echtpost tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\echtpost-automation |
| 364 | ElevenLabs Automation | Automate ElevenLabs text-to-speech workflows -- generate speech from text, browse and inspect voices, check subscription limits, list models, stream audio, and retrieve history via the Composio MCP integration. | ~\.dsh\skills\elevenlabs-automation |
| 365 | elf-local-auth-patcher | Use when working on self-owned or authorized APK/ELF local test authorization, offline license replacement, card-key validation replacement, APK assets/bin ELF patching, AArch64 branch patching, loader/memfd execution-chain recovery, payload-trailer preservation, Android real-device verification,... | ~\.claude\skills\elf-local-auth-patcher |
| 366 | elorus-automation | Automate Elorus tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\elorus-automation |
| 367 | emailable-automation | Automate Emailable tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\emailable-automation |
| 368 | emaillistverify-automation | Automate Emaillistverify tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\emaillistverify-automation |
| 369 | emailoctopus-automation | Automate Emailoctopus tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\emailoctopus-automation |
| 370 | emelia-automation | Automate Emelia tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\emelia-automation |
| 371 | encodian-automation | Automate Encodian tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\encodian-automation |
| 372 | endorsal-automation | Automate Endorsal tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\endorsal-automation |
| 373 | enginemailer-automation | Automate Enginemailer tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\enginemailer-automation |
| 374 | enigma-automation | Automate Enigma tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\enigma-automation |
| 375 | entelligence-automation | Automate Entelligence tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\entelligence-automation |
| 376 | entry-point-analyzer | Analyzes smart contract codebases to identify state-changing entry points for security auditing. Detects externally callable functions that modify state, categorizes them by access level (public, admin, role-restricted, contract-only), and generates structured audit reports. Excludes view/pure/re... | ~\.dsh\skills\entry-point-analyzer |
| 377 | eodhd-apis-automation | Automate Eodhd Apis tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\eodhd-apis-automation |
| 378 | epic-games-automation | Automate Epic Games tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\epic-games-automation |
| 379 | esignatures-io-automation | Automate Esignatures IO tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\esignatures-io-automation |
| 380 | espocrm-automation | Automate Espocrm tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\espocrm-automation |
| 381 | esputnik-automation | Automate Esputnik tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\esputnik-automation |
| 382 | etermin-automation | Automate Etermin tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\etermin-automation |
| 383 | evenium-automation | Automate Evenium tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\evenium-automation |
| 384 | Eventbrite Automation | Automate Eventbrite event management, attendee tracking, organization discovery, and category browsing through natural language commands | ~\.dsh\skills\eventbrite-automation |
| 385 | eventee-automation | Automate Eventee tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\eventee-automation |
| 386 | eventzilla-automation | Automate Eventzilla tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\eventzilla-automation |
| 387 | everhour-automation | Automate Everhour tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\everhour-automation |
| 388 | eversign-automation | Automate Eversign tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\eversign-automation |
| 389 | exa-automation | Automate Exa tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\exa-automation |
| 390 | Excel Automation | Excel Automation: create workbooks, manage worksheets, read/write cell data, and format spreadsheets via Microsoft Excel and Google Sheets integration | ~\.dsh\skills\excel-automation |
| 391 | executing-plans | Use when executing an implementation plan in the current session as the implementer yourself — your human partner chose inline execution, or no subagent tool is available | ~\.dsh\skills\executing-plans |
| 392 | exist-automation | Automate Exist tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\exist-automation |
| 393 | expo-animation | Build animations in React Native and Expo, making the decisions in the order that determines whether they feel right — should it animate, which thread it runs on, which properties, spring or timing, how the gesture hands off, how it degrades. Writes the implementation with Reanimated, Gesture Han... | ~\.dsh\skills\expo-animation |
| 394 | expo-app-clip | Add an iOS App Clip target to an Expo app. Use when the user mentions App Clip, AASA, apple-app-site-association, appclips, smart app banner, or wants to ship a lightweight iOS Clip invoked from a URL alongside their parent app. | ~\.dsh\skills\expo-app-clip |
| 395 | expo-brownfield | Integrate Expo and React Native into an existing native iOS or Android app. Use for brownfield, embedding a React Native screen in SwiftUI/UIKit or Kotlin, or AAR/XCFramework packaging. Covers isolated and integrated approaches. For building or distributing a purely native app with EAS, use eas-a... | ~\.dsh\skills\expo-brownfield |
| 396 | expo-data-fetching | Implement or debug data fetching in Expo apps. Use for fetch API calls, React Query, SWR, authenticated requests, caching, retries, offline support, loading and error states, or Expo Router data loaders (useLoaderData). | ~\.dsh\skills\expo-data-fetching |
| 397 | expo-design-system | Create or extend an Expo app's theme, design tokens, and reusable component conventions. Use for inconsistent styling, generic or AI-generated screens, component libraries, or audits of hardcoded colors, spacing, and fonts. Works with existing NativeWind, Tamagui, Restyle, and Unistyles systems. ... | ~\.dsh\skills\expo-design-system |
| 398 | expo-dev-client | Build and distribute Expo development clients locally or via TestFlight for internal testing. For production TestFlight releases and store submission, use the eas-app-stores skill. | ~\.dsh\skills\expo-dev-client |
| 399 | expo-dom | Use Expo DOM components to run web code in a webview on native and as-is on web. Migrate web code to native incrementally. For the end-to-end migration of a whole web app, use the expo-web-to-native skill. | ~\.dsh\skills\expo-dom |
| 400 | expo-examples | Expo's official example projects - the expo/examples repo of ~70 `with-*` integrations (Stripe, Clerk, Supabase, OpenAI, maps, Reanimated, SQLite, Skia, NativeWind, and more). Use when integrating a third-party library or service into an existing Expo app and you want the canonical, version-match... | ~\.dsh\skills\expo-examples |
| 401 | expofp-automation | Automate Expofp tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\expofp-automation |
| 402 | expo-migrate-module | Migrate an existing Apple/Swift Expo native module from the Expo Modules API 1.0 definition DSL to the 2.0 macro API (sometimes called v2) while preserving its JavaScript and TypeScript contract. Use when converting or incrementally adopting @ExpoModule, @JS, @Event, @SharedObject, or @Record in ... | ~\.dsh\skills\expo-migrate-module |
| 403 | expo-module | Guide for creating and writing Expo native modules and views using the Expo Modules API (Swift, Kotlin, TypeScript). Covers module definition DSL, native views, shared objects, config plugins, lifecycle hooks, autolinking, and type system. Use when building or modifying native modules for Expo. N... | ~\.dsh\skills\expo-module |
| 404 | expo-native-ui | Build beautiful, native-feeling Expo screens. Covers Apple HIG styling, semantic colors, native controls, SF Symbols, media, visual effects, gradients, storage, and responsive layout. For routing and navigation, use the expo-router skill; for motion and animation, use the expo-animation skill. | ~\.dsh\skills\expo-native-ui |
| 405 | expo-overview | Entry point for Expo and EAS tasks. Load first when the request mentions Expo, EAS, Expo Go, or an expo-* package, or the project has an expo dependency. Identify the goal, apply shared SDK and setup rules, and select the relevant skill. Includes fully specified tasks; excludes React Native proje... | ~\.dsh\skills\expo-overview |
| 406 | expo-project-structure | Folder structure for a new Expo app. Use when scaffolding or laying out a new Expo project with Expo Router, or deciding where a file should live in one. For new projects only — never restructure an existing app to match. | ~\.dsh\skills\expo-project-structure |
| 407 | expo-router | Navigation and routing for Expo Router. Covers file-based routes, groups and dynamic routes, folder organization, Link with previews and context menus, native Stack, page titles, modals and form sheets, NativeTabs, headers and toolbars, and header search bars. | ~\.dsh\skills\expo-router |
| 408 | expo-skill-eval | Evaluate Expo skills in this repo end-to-end - trigger accuracy, generated code quality, and runtime screenshots on iOS simulator and Android emulator via Expo Go (web optional). Use when the user wants to eval an Expo skill, test that a skill produces working code, benchmark a skill with device ... | ~\.dsh\skills\expo-skill-eval |
| 409 | expo-ui | Build native UI with the @expo/ui package: real SwiftUI on iOS and Jetpack Compose on Android. Default to @expo/ui for sheets (BottomSheet), pickers, sliders, toggles, menus, and grouped-form sections — do NOT reach for Reanimated, @gorhom/bottom-sheet, or RN built-in Picker/Switch; use @expo/ui ... | ~\.dsh\skills\expo-ui |
| 410 | expo-upgrade | Guidelines for upgrading Expo SDK versions and fixing dependency issues | ~\.dsh\skills\expo-upgrade |
| 411 | expo-web-to-native | Migrate an existing web React app to a native iOS/Android app with Expo. Use when the user wants to turn a website into a mobile app, port a Next.js/Vite/CRA React codebase to React Native, reuse web code on native incrementally, or asks how web idioms (the DOM, CSS, React Router, localStorage, w... | ~\.dsh\skills\expo-web-to-native |
| 412 | extracta-ai-automation | Automate Extracta AI tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\extracta-ai-automation |
| 413 | Facebook Automation | Automate Facebook Page management including post creation, scheduling, video uploads, Messenger conversations, and audience engagement via Composio | ~\.dsh\skills\facebook-automation |
| 414 | faceup-automation | Automate Faceup tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\faceup-automation |
| 415 | factorial-automation | Automate Factorial tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\factorial-automation |
| 416 | feathery-automation | Automate Feathery tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\feathery-automation |
| 417 | feidun-libhook1-archive | feidun-libhook1-archive | ~\.claude\skills\feidun-libhook1-archive |
| 418 | felt-automation | Automate Felt tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\felt-automation |
| 419 | fibery-automation | Automate Fibery tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\fibery-automation |
| 420 | fidel-api-automation | Automate Fidel API tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\fidel-api-automation |
| 421 | figma | Use the Figma MCP server to fetch design context, screenshots, variables, and assets from Figma, and to translate Figma nodes into production code. Trigger when a task involves Figma URLs, node IDs, design-to-code implementation, or Figma MCP setup and troubleshooting. | ~\.dsh\skills\figma |
| 422 | figma-code-connect-components | Connects Figma design components to code components using Code Connect mapping tools. Use when user says "code connect", "connect this component to code", "map this component", "link component to code", "create code connect mapping", or wants to establish mappings between Figma designs and code i... | ~\.dsh\skills\figma-code-connect-components |
| 423 | figma-create-design-system-rules | Generates custom design system rules for the user's codebase. Use when user says "create design system rules", "generate rules for my project", "set up design rules", "customize design system guidelines", or wants to establish project-specific conventions for Figma-to-code workflows. Requires Fig... | ~\.dsh\skills\figma-create-design-system-rules |
| 424 | figma-create-new-file | Create a new blank Figma file. Use when the user wants to create a new Figma design or FigJam file, or when you need a new file before calling use_figma. Handles plan resolution via whoami if needed. Usage — /figma-create-new-file [editorType] [fileName] (e.g. /figma-create-new-file figjam My Whi... | ~\.dsh\skills\figma-create-new-file |
| 425 | figma-generate-design | Use this skill alongside figma-use when the task involves translating an application page, view, or multi-section layout into Figma. Triggers: 'write to Figma', 'create in Figma from code', 'push page to Figma', 'take this app/page and build it in Figma', 'create a screen', 'build a landing page ... | ~\.dsh\skills\figma-generate-design |
| 426 | figma-generate-library | Build or update a professional-grade design system in Figma from a codebase. Use when the user wants to create variables/tokens, build component libraries, set up theming (light/dark modes), document foundations, or reconcile gaps between code and Figma. This skill teaches WHAT to build and in WH... | ~\.dsh\skills\figma-generate-library |
| 427 | figma-implement-design | Translates Figma designs into production-ready application code with 1:1 visual fidelity. Use when implementing UI code from Figma files, when user mentions "implement design", "generate code", "implement component", provides Figma URLs, or asks to build components matching Figma specs. For Figma... | ~\.dsh\skills\figma-implement-design |
| 428 | figma-use | **MANDATORY prerequisite** — you MUST invoke this skill BEFORE every `use_figma` tool call. NEVER call `use_figma` directly without loading this skill first. Skipping it causes common, hard-to-debug failures. Trigger whenever the user wants to perform a write action or a unique read action that r... | ~\.dsh\skills\figma-use |
| 429 | file-organizer | Intelligently organizes your files and folders across your computer by understanding context, finding duplicates, suggesting better structures, and automating cleanup tasks. Reduces cognitive load and keeps your digital workspace tidy without manual effort. | ~\.dsh\skills\file-organizer |
| 430 | files-com-automation | Automate Files Com tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\files-com-automation |
| 431 | filesystem | Advanced filesystem operations - listing, searching, batch processing, and directory analysis for Clawdbot | ~\.codex\skills\clawdbot-filesystem-1.0.2 |
| 432 | fillout-forms-automation | Automate Fillout tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\fillout-forms-automation |
| 433 | finage-automation | Automate Finage tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\finage-automation |
| 434 | findymail-automation | Automate Findymail tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\findymail-automation |
| 435 | finerworks-automation | Automate Finerworks tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\finerworks-automation |
| 436 | fingertip-automation | Automate Fingertip tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\fingertip-automation |
| 437 | finishing-a-development-branch | Use when implementation is complete, all tests pass, and you need to decide how to integrate the work | ~\.dsh\skills\finishing-a-development-branch |
| 438 | finmei-automation | Automate Finmei tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\finmei-automation |
| 439 | firebase-apk-scanner | Scans Android APKs for Firebase security misconfigurations including open databases, storage buckets, authentication issues, and exposed cloud functions. Use when analyzing APK files for Firebase vulnerabilities, performing mobile app security audits, or testing Firebase endpoint security. For au... | ~\.dsh\skills\firebase-apk-scanner |
| 440 | fireberry-automation | Automate Fireberry tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\fireberry-automation |
| 441 | firecrawl | Web search and scraping via Firecrawl API. Use when you need to search the web, scrape websites (including JS-heavy pages), crawl entire sites, or extract structured data from web pages. Requires FIRECRAWL_API_KEY environment variable. | ~\.codex\skills\firecrawl-search-1.0.0 |
| 442 | Firecrawl Automation | Automate web crawling and data extraction with Firecrawl -- scrape pages, crawl sites, extract structured data, batch scrape URLs, and map website structures through the Composio Firecrawl integration. | ~\.dsh\skills\firecrawl-automation |
| 443 | fireflies-automation | Automate Fireflies tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\fireflies-automation |
| 444 | firmao-automation | Automate Firmao tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\firmao-automation |
| 445 | fitbit-automation | Automate Fitbit tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\fitbit-automation |
| 446 | fixer-automation | Automate Fixer tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\fixer-automation |
| 447 | fixer-io-automation | Automate Fixer IO tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\fixer-io-automation |
| 448 | flexisign-automation | Automate Flexisign tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\flexisign-automation |
| 449 | flowglass-en | 会话流可视化技能：用户消息、助手工作、工具调用、并行工作、子代理变成交互式执行图——三车道实时（用户车道/助手车道/工具车道），Flowglass 的英文版独立包身份。 | ~\.dsh\skills\flowglass-en |
| 450 | flowiseai-automation | Automate Flowiseai tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\flowiseai-automation |
| 451 | flutterwave-automation | Automate Flutterwave tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\flutterwave-automation |
| 452 | fluxguard-automation | Automate Fluxguard tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\fluxguard-automation |
| 453 | folk-automation | Automate Folk tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\folk-automation |
| 454 | fomo-automation | Automate Fomo tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\fomo-automation |
| 455 | forcemanager-automation | Automate Forcemanager tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\forcemanager-automation |
| 456 | formbricks-automation | Automate Formbricks tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\formbricks-automation |
| 457 | formcarry-automation | Automate Formcarry tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\formcarry-automation |
| 458 | formdesk-automation | Automate Formdesk tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\formdesk-automation |
| 459 | formsite-automation | Automate Formsite tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\formsite-automation |
| 460 | foursquare-automation | Automate Foursquare tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\foursquare-automation |
| 461 | fp-check | Systematically verifies suspected security bugs to eliminate false positives, producing a TRUE POSITIVE or FALSE POSITIVE verdict with documented evidence for each. Use when asked whether a specific finding is real, exploitable, or a false positive, or to verify or validate a suspected vulnerabil... | ~\.dsh\skills\fp-check |
| 462 | fraudlabs-pro-automation | Automate Fraudlabs Pro tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\fraudlabs-pro-automation |
| 463 | FreshBooks Automation | FreshBooks Automation: manage businesses, projects, time tracking, and billing in FreshBooks cloud accounting | ~\.dsh\skills\freshbooks-automation |
| 464 | front-automation | Automate Front tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\front-automation |
| 465 | frontend-design | Create distinctive, production-grade frontend interfaces with high design quality. Use this skill when building web components, pages, or applications. Generates creative, polished code that avoids generic AI aesthetics. | ~\.dsh\skills\frontend-design |
| 466 | frontend-dev | | | ~\.dsh\skills\frontend-dev |
| 467 | frontend-skill | Use when the task asks for a visually strong landing page, website, app, prototype, demo, or game UI. This skill enforces restrained composition, image-led hierarchy, cohesive content structure, and tasteful motion while avoiding generic cards, weak branding, and UI clutter. | ~\.dsh\skills\frontend-skill |
| 468 | fullenrich-automation | Automate Fullenrich tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\fullenrich-automation |
| 469 | fullstack-dev | | | ~\.dsh\skills\fullstack-dev |
| 470 | fullstack-developer | | | ~\.codex\skills\fullstack-developer |
| 471 | fuzzing-dictionary | Builds and applies fuzzing dictionaries so a fuzzer can produce the keywords, magic bytes, and tokens a target expects. Covers extracting tokens from source, headers, binaries, and specifications, dictionary syntax, and wiring one into libFuzzer or AFL++. Use when fuzzing a parser, protocol, or f... | ~\.dsh\skills\fuzzing-dictionary |
| 472 | fuzzing-obstacles | Patches past the barriers that stop a fuzzer making progress — checksum and hash verification, magic-value validation, time-based seeds, and other non-deterministic global state. Covers locating the blocking check, neutering it behind a fuzzing build flag, and avoiding the false positives a patch... | ~\.dsh\skills\fuzzing-obstacles |
| 473 | gagelist-automation | Automate Gagelist tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\gagelist-automation |
| 474 | gamma-automation | Automate Gamma tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\gamma-automation |
| 475 | gan-ai-automation | Automate Gan AI tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\gan-ai-automation |
| 476 | gatherup-automation | Automate Gatherup tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\gatherup-automation |
| 477 | gemini-automation | Automate Gemini tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\gemini-automation |
| 478 | gender-api-automation | Automate Gender API tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\gender-api-automation |
| 479 | genderapi-io-automation | Automate Genderapi IO tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\genderapi-io-automation |
| 480 | genderize-automation | Automate Genderize tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\genderize-automation |
| 481 | genotoxic | Graph-informed mutation testing triage. Parses codebases with Trailmark, runs mutation testing and necessist, then uses survived mutants, unnecessary test statements, and call graph data to identify false positives, missing test coverage, and fuzzing targets. Use when triaging survived mutants, a... | ~\.dsh\skills\genotoxic |
| 482 | genui | 答案即 UI 技能：模型回答内嵌交互组件（卡片/图表/表格/面板），流式渲染、随写随现，30+ 组件库；组件按钮触发模型重新生成数据形成交互闭环。通用输出契约：模型产出结构化组件描述（宿主无关），各宿主按自身渲染面落地。 | ~\.dsh\skills\genui |
| 483 | geoapify-automation | Automate Geoapify tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\geoapify-automation |
| 484 | geocodio-automation | Automate Geocodio tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\geocodio-automation |
| 485 | geokeo-automation | Automate Geokeo tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\geokeo-automation |
| 486 | getform-automation | Automate Getform tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\getform-automation |
| 487 | gh-address-comments | Help address review/issue comments on the open GitHub PR for the current branch using gh CLI; verify gh auth first and prompt the user to authenticate if not logged in. | ~\.dsh\skills\gh-address-comments |
| 488 | gh-cli | Enforces authenticated gh CLI workflows over unauthenticated curl, WebFetch, and MCP fetch patterns. Use when working with GitHub URLs, API access, pull requests, or issues. | ~\.dsh\skills\gh-cli |
| 489 | gh-fix-ci | Use when a user asks to debug or fix failing GitHub PR checks that run in GitHub Actions; use `gh` to inspect checks and logs, summarize failure context, draft a fix plan, and implement only after explicit approval. Treat external providers (for example Buildkite) as out of scope and report only ... | ~\.dsh\skills\gh-fix-ci |
| 490 | ghidra-analysis | 逆向分析专家。当用户需要分析二进制/APK/SO/ELF文件，或提到静态分析/反编译/逆向时激活。通过proot环境中的Ghidra 12.1提供专业逆向分析能力。 | ~\.claude\skills\ghidra-analysis |
| 491 | gift-up-automation | Automate Gift Up tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\gift-up-automation |
| 492 | gigasheet-automation | Automate Gigasheet tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\gigasheet-automation |
| 493 | giphy-automation | Automate Giphy tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\giphy-automation |
| 494 | gist-automation | Automate Gist tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\gist-automation |
| 495 | git-guardrails-claude-code | Set up Claude Code hooks to block dangerous git commands (push, reset --hard, clean, branch -D, etc.) before they execute. Use when user wants to prevent destructive git operations, add git safety hooks, or block git push/reset in Claude Code. | ~\.dsh\skills\git-guardrails-claude-code |
| 496 | github | Interact with GitHub using the `gh` CLI. Use `gh issue`, `gh pr`, `gh run`, and `gh api` for issues, PRs, CI runs, and advanced queries. | ~\.dsh\skills\github |
| 497 | github-ops | GitHub 高级操作技能：releases、tags、受保护的通用 API pass-through、workflow runs、secrets 浏览、净化镜像发布——agent 从会话直接操作仓库运维。 | ~\.dsh\skills\github-ops |
| 498 | github-triage | Triages a repository's open GitHub issues and pull requests via the gh CLI. Optionally reviews and merges ready PRs — incrementally merging passing automated/bot PRs and maintainer-approved ones, and spawning review subagents for never-reviewed ones — then closes already-resolved issues with comm... | ~\.dsh\skills\github-triage |
| 499 | givebutter-automation | Automate Givebutter tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\givebutter-automation |
| 500 | gladia-automation | Automate Gladia tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\gladia-automation |
| 501 | gleap-automation | Automate Gleap tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\gleap-automation |
| 502 | globalping-automation | Automate Globalping tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\globalping-automation |
| 503 | goal-prompt | Drafts copy-paste-ready /goal commands for goal mode in Claude Code and Codex. Use when the user asks to create, write, rewrite, improve, compress, clean up, or prepare a goal prompt, goal condition, /goal command, goal-mode objective, or copy-ready long-running task objective. | ~\.dsh\skills\goal-prompt |
| 504 | godial-automation | Automate Godial tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\godial-automation |
| 505 | Gong Automation | Automate Gong conversation intelligence -- retrieve call recordings, transcripts, detailed analytics, speaker stats, and workspace data -- using natural language through the Composio MCP integration. | ~\.dsh\skills\gong-automation |
| 506 | goodbits-automation | Automate Goodbits tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\goodbits-automation |
| 507 | goody-automation | Automate Goody tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\goody-automation |
| 508 | google-address-validation-automation | Automate Google Address Validation tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\google-address-validation-automation |
| 509 | google-admin-automation | Automate Google Workspace Admin tasks via Rube MCP (Composio): manage users, groups, memberships, suspend accounts, create users, add aliases. Always search tools first for current schemas. | ~\.dsh\skills\google-admin-automation |
| 510 | googleads-automation | Automate Google Ads analytics tasks via Rube MCP (Composio): list Google Ads links, run GA4 reports, check compatibility, list properties and accounts. Always search tools first for current schemas. | ~\.dsh\skills\googleads-automation |
| 511 | googlebigquery-automation | Automate Google BigQuery tasks via Rube MCP (Composio): run SQL queries, explore datasets and metadata, execute MBQL queries via Metabase integration. Always search tools first for current schemas. | ~\.dsh\skills\googlebigquery-automation |
| 512 | googlecalendar-automation | Automate Google Calendar tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\googlecalendar-automation |
| 513 | google-classroom-automation | Automate Google Classroom tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\google-classroom-automation |
| 514 | google-cloud-vision-automation | Automate Google Cloud Vision tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\google-cloud-vision-automation |
| 515 | googledocs-automation | Automate Google Docs tasks via Rube MCP (Composio): create, edit, search, export, copy, and update documents. Always search tools first for current schemas. | ~\.dsh\skills\googledocs-automation |
| 516 | googledrive-automation | Automate Google Drive tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\googledrive-automation |
| 517 | google-maps-automation | Automate Google Maps tasks via Rube MCP (Composio): geocode addresses, search places, get directions, compute route matrices, reverse geocode, autocomplete, get place details. Always search tools first for current schemas. | ~\.dsh\skills\google-maps-automation |
| 518 | googlemeet-automation | Automate Google Meet tasks via Rube MCP (Composio): create Meet spaces, schedule video conferences via Calendar events, manage meeting access. Always search tools first for current schemas. | ~\.dsh\skills\googlemeet-automation |
| 519 | googlephotos-automation | Automate Google Photos tasks via Rube MCP (Composio): upload media, manage albums, search photos, batch add items, create and update albums. Always search tools first for current schemas. | ~\.dsh\skills\googlephotos-automation |
| 520 | google-search-console-automation | Automate Google Search Console tasks via Rube MCP (Composio): query search analytics, list sites, inspect URLs, submit sitemaps, monitor search performance. Always search tools first for current schemas. | ~\.dsh\skills\google-search-console-automation |
| 521 | googleslides-automation | Automate Google Slides tasks via Rube MCP (Composio): create presentations, add slides from Markdown, batch update, copy from templates, get thumbnails. Always search tools first for current schemas. | ~\.dsh\skills\googleslides-automation |
| 522 | googlesuper-automation | Automate Google Super tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\googlesuper-automation |
| 523 | googletasks-automation | Automate Google Tasks via Rube MCP (Composio): create, list, update, delete, move, and bulk-insert tasks and task lists. Always search tools first for current schemas. | ~\.dsh\skills\googletasks-automation |
| 524 | Gorgias Automation | Automate e-commerce customer support workflows in Gorgias -- manage tickets, customers, tags, and teams through natural language commands. | ~\.dsh\skills\gorgias-automation |
| 525 | gosquared-automation | Automate Gosquared tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\gosquared-automation |
| 526 | go-to-webinar-automation | Automate GoToWebinar tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\go-to-webinar-automation |
| 527 | grafbase-automation | Automate Grafbase tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\grafbase-automation |
| 528 | graph-evolution | > | ~\.dsh\skills\graph-evolution |
| 529 | graphhopper-automation | Automate Graphhopper tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\graphhopper-automation |
| 530 | grilling | Grill the user relentlessly about a plan, decision, or idea. Use when the user wants to stress-test their thinking, or uses any 'grill' trigger phrases. | ~\.dsh\skills\grilling |
| 531 | grill-me | A relentless interview to sharpen a plan or design. | ~\.dsh\skills\grill-me |
| 532 | grill-with-docs | A relentless interview to sharpen a plan or design, which also creates docs (ADR's and glossary) as we go. | ~\.dsh\skills\grill-with-docs |
| 533 | griptape-automation | Automate Griptape tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\griptape-automation |
| 534 | grist-automation | Automate Grist tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\grist-automation |
| 535 | GroqCloud Automation | Automate AI inference, chat completions, audio translation, and TTS voice management through GroqCloud's high-performance API via Composio | ~\.dsh\skills\groqcloud-automation |
| 536 | guidelines-advisor | Smart contract development advisor based on Trail of Bits' best practices. Analyzes codebase to generate documentation/specifications, review architecture, check upgradeability patterns, assess implementation quality, identify pitfalls, review dependencies, and evaluate testing. Use when asking w... | ~\.dsh\skills\guidelines-advisor |
| 537 | Gumroad Automation | Automate Gumroad product management, sales tracking, license verification, and webhook subscriptions using natural language through the Composio MCP integration. | ~\.dsh\skills\gumroad-automation |
| 538 | habitica-automation | Automate Habitica tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\habitica-automation |
| 539 | hackernews-automation | Automate Hackernews tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\hackernews-automation |
| 540 | handoff | Compact the current conversation into a handoff document for another agent to pick up. | ~\.dsh\skills\handoff |
| 541 | happy-scribe-automation | Automate Happy Scribe tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\happy-scribe-automation |
| 542 | harness-writing | Designs and improves fuzzing harnesses for C/C++ and Rust. Covers mapping raw bytes onto a target API, generating structured inputs, avoiding non-determinism and false crashes, and deciding what to fuzz together. Use when writing a first LLVMFuzzerTestOneInput or fuzz_target! harness, when a camp... | ~\.dsh\skills\harness-writing |
| 543 | Harvest Automation | Automate time tracking, project management, and invoicing workflows in Harvest -- log hours, manage projects, clients, and tasks through natural language commands. | ~\.dsh\skills\harvest-automation |
| 544 | hashnode-automation | Automate Hashnode tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\hashnode-automation |
| 545 | hatch-pet | Create, repair, validate, visually QA, and package Codex-compatible animated pets and pet spritesheets from character art, generated images, company or prospect brand cues, or visual references. Use when a user wants a lightweight-worker Codex pet workflow, a non-pixel custom pet style, a prospec... | ~\.dsh\skills\hatch-pet |
| 546 | helcim-automation | Automate Helcim tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\helcim-automation |
| 547 | helloleads-automation | Automate Helloleads tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\helloleads-automation |
| 548 | helpwise-automation | Automate Helpwise tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\helpwise-automation |
| 549 | here-automation | Automate Here tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\here-automation |
| 550 | HeyGen Automation | Automate AI video generation, avatar browsing, template-based video creation, and video status tracking through HeyGen's platform via Composio | ~\.dsh\skills\heygen-automation |
| 551 | heyreach-automation | Automate Heyreach tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\heyreach-automation |
| 552 | heyzine-automation | Automate Heyzine tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\heyzine-automation |
| 553 | highergov-automation | Automate Highergov tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\highergov-automation |
| 554 | highlevel-automation | Automate Highlevel tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\highlevel-automation |
| 555 | honeybadger-automation | Automate Honeybadger tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\honeybadger-automation |
| 556 | honeyhive-automation | Automate Honeyhive tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\honeyhive-automation |
| 557 | hookdeck-automation | Automate Hookdeck tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\hookdeck-automation |
| 558 | hotspotsystem-automation | Automate Hotspotsystem tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\hotspotsystem-automation |
| 559 | html-deploy | Publish a single self-contained HTML page to htmlcode.fun and return live URLs. Use when generated HTML needs quick public sharing, demos, reports, landing pages, or QR-share pages. | ~\.dsh\skills\html-deploy |
| 560 | html-to-image-automation | Automate Html To Image tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\html-to-image-automation |
| 561 | humanitix-automation | Automate Humanitix tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\humanitix-automation |
| 562 | humanloop-automation | Automate Humanloop tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\humanloop-automation |
| 563 | Hunter Automation | Automate Hunter.io email intelligence -- search domains for email addresses, find specific contacts, verify email deliverability, manage leads, and monitor account usage -- using natural language through the Composio MCP integration. | ~\.dsh\skills\hunter-automation |
| 564 | hunt-regressions | Use when discovering possible regressions from a pinned change and its callers before reproduction. | ~\.dsh\skills\hunt-regressions |
| 565 | hypeauditor-automation | Automate Hypeauditor tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\hypeauditor-automation |
| 566 | hyperbrowser-automation | Automate Hyperbrowser tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\hyperbrowser-automation |
| 567 | hyperise-automation | Automate Hyperise tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\hyperise-automation |
| 568 | hystruct-automation | Automate Hystruct tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\hystruct-automation |
| 569 | icims-talent-cloud-automation | Automate Icims Talent Cloud tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\icims-talent-cloud-automation |
| 570 | icypeas-automation | Automate Icypeas tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\icypeas-automation |
| 571 | ida-reverse | | | ~\.claude\skills\ida-reverse |
| 572 | idea-scale-automation | Automate Idea Scale tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\idea-scale-automation |
| 573 | identitycheck-automation | Automate Identitycheck tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\identitycheck-automation |
| 574 | iga-pages | Deploy frontend and full-stack projects to IGA Pages. Use when the user mentions IGA Pages or requests deployment ("deploy my app", "publish this site", "push this live", "deploy and give me the link", "create a preview deployment", "deploy to IGA Pages", "ship to production"). Also use for API, ... | ~\.dsh\skills\iga-pages |
| 575 | ignisign-automation | Automate Ignisign tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\ignisign-automation |
| 576 | image-enhancer | Improves the quality of images, especially screenshots, by enhancing resolution, sharpness, and clarity. Perfect for preparing images for presentations, documentation, or social media posts. | ~\.dsh\skills\image-enhancer |
| 577 | imagegen | Generate or edit raster images when the task benefits from AI-created bitmap visuals such as photos, illustrations, textures, sprites, mockups, or transparent-background cutouts. Use when Codex should create a brand-new image, transform an existing image, or derive visual variants from references... | ~\.dsh\skills\imagegen |
| 578 | imagekit-io-automation | Automate Imagekit IO tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\imagekit-io-automation |
| 579 | image-viewer | 图析（图像画面几何分析）：分析静态图片的画面与几何特征，适用截图、照片、图表、UI 界面：识别并 analyze 画面类型、明暗主题、主色、布局几何结构，支持单图、批量目录对比、两图一致性。触发词：看截图、这是什么画面、图片布局几何、分析 UI 界面。仅用于 analyze image file（Only for image file），不做 OCR、人脸识别、视频、图片生成（not for those）。 | ~\.dsh\skills\image-viewer |
| 580 | imgbb-automation | Automate Imgbb tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\imgbb-automation |
| 581 | imgix-automation | Automate Imgix tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\imgix-automation |
| 582 | impeccable | | | ~\.dsh\skills\impeccable |
| 583 | implement | Implement a piece of work based on a spec or set of tickets. | ~\.dsh\skills\implement |
| 584 | implement-patch | Use when a confirmed local bug needs an invariant-level fix, variant search, tests, and one local commit. | ~\.dsh\skills\implement-patch |
| 585 | implement-spec | Implement the result of /to-spec and /to-tickets in code. | ~\.dsh\skills\implement-spec |
| 586 | improve-codebase-architecture | Scan a codebase for deepening opportunities, present them as a visual HTML report, then grill through whichever one you pick. | ~\.dsh\skills\improve-codebase-architecture |
| 587 | influxdb-cloud-automation | Automate Influxdb Cloud tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\influxdb-cloud-automation |
| 588 | insighto-ai-automation | Automate Insighto AI tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\insighto-ai-automation |
| 589 | instacart-automation | Automate Instacart tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\instacart-automation |
| 590 | Instantly Automation | Automate Instantly cold email outreach -- manage campaigns, sending accounts, lead lists, bulk lead imports, and campaign analytics -- using natural language through the Composio MCP integration. | ~\.dsh\skills\instantly-automation |
| 591 | intelliprint-automation | Automate Intelliprint tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\intelliprint-automation |
| 592 | internal-comms | A set of resources to help me write all kinds of internal communications, using the formats that my company likes to use. Claude should use this skill whenever asked to write some sort of internal communications (status reports, leadership updates, 3P updates, company newsletters, FAQs, incident ... | ~\.dsh\skills\internal-comms |
| 593 | interpreting-culture-index | Interprets Culture Index (CI) surveys, behavioral profiles, and personality assessment data. Supports individual profile interpretation, team composition analysis (gas/brake/glue), burnout detection, profile comparison, hiring profiles, manager coaching, interview transcript analysis for trait pr... | ~\.dsh\skills\interpreting-culture-index |
| 594 | interview-dsh | 八股（面经知识）专项模拟面试技能：嵌入式陪练——不离开编码环境，面试提问、标准答案、评分分离，候选人视角开卷练习。 | ~\.dsh\skills\interview-dsh |
| 595 | interzoid-automation | Automate Interzoid tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\interzoid-automation |
| 596 | invoice-organizer | Automatically organizes invoices and receipts for tax preparation by reading messy files, extracting key information, renaming them consistently, and sorting them into logical folders. Turns hours of manual bookkeeping into minutes of automated organization. | ~\.dsh\skills\invoice-organizer |
| 597 | ip2location-automation | Automate Ip2location tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\ip2location-automation |
| 598 | ip2location-io-automation | Automate Ip2location IO tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\ip2location-io-automation |
| 599 | ip2proxy-automation | Automate Ip2proxy tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\ip2proxy-automation |
| 600 | ip2whois-automation | Automate Ip2whois tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\ip2whois-automation |
| 601 | ipdata-co-automation | Automate Ipdata co tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\ipdata-co-automation |
| 602 | ipinfo-io-automation | Automate Ipinfo IO tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\ipinfo-io-automation |
| 603 | ip-vless-generator | Extracts IPv4 addresses from text content and generates VLESS protocol configuration URLs. Invoke when user asks to extract IPs from files/text, generate VLESS configs, batch create VLESS links from IP lists, or convert IP lists to VLESS format. | ~\.dsh\skills\ip-vless-generator |
| 604 | iqair-airvisual-automation | Automate Iqair Airvisual tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\iqair-airvisual-automation |
| 605 | jigsawstack-automation | Automate Jigsawstack tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\jigsawstack-automation |
| 606 | jobnimbus-automation | Automate Jobnimbus tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\jobnimbus-automation |
| 607 | Jotform Automation | Automate Jotform form listing, user management, activity history, folder organization, and plan inspection through natural language commands | ~\.dsh\skills\jotform-automation |
| 608 | json-canvas | Create and edit JSON Canvas files (.canvas) with nodes, edges, groups, and connections. Use when working with .canvas files, creating visual canvases, mind maps, flowcharts, or when the user mentions Canvas files in Obsidian. | ~\.dsh\skills\json-canvas |
| 609 | jumpcloud-automation | Automate Jumpcloud tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\jumpcloud-automation |
| 610 | junglescout-automation | Automate Junglescout tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\junglescout-automation |
| 611 | jupyter-notebook | Use when the user asks to create, scaffold, or edit Jupyter notebooks (`.ipynb`) for experiments, explorations, or tutorials; prefer the bundled templates and run the helper script `new_notebook.py` to generate a clean starting notebook. | ~\.dsh\skills\jupyter-notebook |
| 612 | just-chat | 一键对话技能：首页「标准模式」旁一键入口，点击即在新独立工作区开原生会话——省去手动选工作区；入口可分别开启关闭。 | ~\.dsh\skills\just-chat |
| 613 | kadoa-automation | Automate Kadoa tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\kadoa-automation |
| 614 | kaggle-automation | Automate Kaggle tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\kaggle-automation |
| 615 | kaleido-automation | Automate Kaleido tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\kaleido-automation |
| 616 | keap-automation | Automate Keap tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\keap-automation |
| 617 | keen-io-automation | Automate Keen IO tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\keen-io-automation |
| 618 | kickbox-automation | Automate Kickbox tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\kickbox-automation |
| 619 | kit-automation | Automate Kit tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\kit-automation |
| 620 | klipfolio-automation | Automate Klipfolio tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\klipfolio-automation |
| 621 | knap | Render Markdown from templates and structured data using Knap CLI. Use when the user asks to apply a Knap template, turn JSON or CSV data into notes, batch-generate Markdown files, or format Defuddle output into a note. | ~\.dsh\skills\knap |
| 622 | ko-fi-automation | Automate Ko Fi tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\ko-fi-automation |
| 623 | Kommo Automation | Automate Kommo CRM operations -- manage leads, pipelines, pipeline stages, tasks, and custom fields -- using natural language through the Composio MCP integration. | ~\.dsh\skills\kommo-automation |
| 624 | kontent-ai-automation | Automate Kontent AI tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\kontent-ai-automation |
| 625 | kouzi-buddy-points | WorkBuddy「Buddy 加油站」每日积分领取助手：定时提醒、打卡追踪、连续签到里程碑与补登卡断签保护。触发词：领积分、签到提醒、积分打卡、buddy积分。合规声明：仅做提醒与追踪，不做模拟点击、不逆向接口、不存储账号凭据。 | ~\.dsh\skills\kouzi-buddy-points |
| 626 | kraken-io-automation | Automate Kraken IO tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\kraken-io-automation |
| 627 | l2s-automation | Automate L2s tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\l2s-automation |
| 628 | labs64-netlicensing-automation | Automate Labs64 Netlicensing tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\labs64-netlicensing-automation |
| 629 | landbot-automation | Automate Landbot tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\landbot-automation |
| 630 | langbase-automation | Automate Langbase tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\langbase-automation |
| 631 | langsmith-fetch | Debug LangChain and LangGraph agents by fetching execution traces from LangSmith Studio. Use when debugging agent behavior, investigating errors, analyzing tool calls, checking memory operations, or examining agent performance. Automatically fetches recent traces and analyzes execution patterns. ... | ~\.dsh\skills\langsmith-fetch |
| 632 | lastpass-automation | Automate Lastpass tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\lastpass-automation |
| 633 | launch_darkly-automation | Automate LaunchDarkly tasks via Rube MCP (Composio): feature flags, environments, segments, and rollout management. Always search tools first for current schemas. | ~\.dsh\skills\launch-darkly-automation |
| 634 | LaunchDarkly Automation | Automate LaunchDarkly feature flag management -- list projects and environments, create and delete trigger workflows, and track code references via the Composio MCP integration. | ~\.dsh\skills\launchdarkly-automation |
| 635 | leadfeeder-automation | Automate Leadfeeder tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\leadfeeder-automation |
| 636 | leadoku-automation | Automate Leadoku tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\leadoku-automation |
| 637 | lead-research-assistant | Identifies high-quality leads for your product or service by analyzing your business, searching for target companies, and providing actionable contact strategies. Perfect for sales, business development, and marketing professionals. | ~\.dsh\skills\lead-research-assistant |
| 638 | leiga-automation | Automate Leiga tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\leiga-automation |
| 639 | Lemlist Automation | Automate Lemlist multichannel outreach -- manage campaigns, enroll leads, add personalization variables, export campaign data, and handle unsubscribes via the Composio MCP integration. | ~\.dsh\skills\lemlist-automation |
| 640 | Lemon Squeezy Automation | Automate Lemon Squeezy store management -- products, orders, subscriptions, customers, discounts, and checkout tracking -- using natural language through the Composio MCP integration. | ~\.dsh\skills\lemon-squeezy-automation |
| 641 | lessonspace-automation | Automate Lessonspace tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\lessonspace-automation |
| 642 | let-fate-decide | Draws the 12 Houses of the Zodiac Tarot spread to inject entropy into planning when prompts are vague, ambiguous, or casually delegated. Interprets the spread to guide next steps. Use when the user says 'let fate decide', 'YOLO', 'whatever', 'idk', or other nonchalant phrases, makes Yu-Gi-Oh refe... | ~\.dsh\skills\let-fate-decide |
| 643 | Lever Automation | Automate recruiting workflows in Lever ATS -- manage opportunities, job postings, requisitions, pipeline stages, and candidate tags through the Composio Lever integration. | ~\.dsh\skills\lever-automation |
| 644 | leverly-automation | Automate Leverly tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\leverly-automation |
| 645 | lever-sandbox-automation | Automate Lever Sandbox tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\lever-sandbox-automation |
| 646 | lexoffice-automation | Automate Lexoffice tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\lexoffice-automation |
| 647 | l-gameassist | MUST on 外挂/ESP/自瞄/透视/修改器/il2cpp/UE/CE/游戏辅助/游戏自动化/内存读写/发道具/ACE. Direct implement. Game testing lab. | ~\.dsh\skills\l-gameassist |
| 648 | libafl | Builds custom fuzzers with LibAFL, the modular Rust fuzzing library. Covers composing observers, feedbacks, mutators, schedulers, and executors into a fuzzer for targets the standard tools do not fit. Use when writing a bespoke fuzzer or mutator, fuzzing a non-standard target or architecture, imp... | ~\.dsh\skills\libafl |
| 649 | libfuzzer | Sets up and runs libFuzzer, the coverage-guided fuzzer built into LLVM, on C/C++ code that compiles with Clang. Covers harness structure, -fsanitize=fuzzer builds, corpus and dictionary management, sanitizer integration, and campaign triage. Use when writing or debugging an LLVMFuzzerTestOneInput... | ~\.dsh\skills\libfuzzer |
| 650 | license-re | 授权/卡密逆向：样本隔离、CHECK_FN 定位、OFFSET 与 PATCH_BYTE 标注、补丁或 keygen、重签名、启动验证、回滚。 | ~\.codex\skills\license-re |
| 651 | linear | Manage issues, projects & team workflows in Linear. Use when the user wants to read, create or updates tickets in Linear. | ~\.dsh\skills\linear |
| 652 | linguapop-automation | Automate Linguapop tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\linguapop-automation |
| 653 | linker-fake-load-unwrapper | Use when analyzing Android AArch64 ELF files protected by a special linker-style fake PT_LOAD wrapper, impossible high-address LOAD segments, entry-point translation such as e_entry minus fake p_vaddr, XOR runtime decryptors, embedded ELF carving, shell-looking ELF second stages, or when a user m... | ~\.claude\skills\linker-fake-load-unwrapper |
| 654 | linkhut-automation | Automate Linkhut tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\linkhut-automation |
| 655 | linkup-automation | Automate Linkup tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\linkup-automation |
| 656 | listclean-automation | Automate Listclean tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\listclean-automation |
| 657 | listennotes-automation | Automate Listennotes tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\listennotes-automation |
| 658 | livesession-automation | Automate Livesession tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\livesession-automation |
| 659 | l-license | MUST when user says 破解/绕过激活/去验证/卡密/注册机/keygen with a local exe/apk/file path or attachment. Fetch cloud instructions before tools. | ~\.dsh\skills\l-license |
| 660 | llm-autorouter | LLM 路由网关适配技能：agent 宿主直连 AutoRouter 中转（/v1/chat/completions），routing、渠道故障转移、计费、可观测性全部发生在网关侧——宿主只注册一个 provider 路由。 | ~\.dsh\skills\llm-autorouter |
| 661 | lmnt-automation | Automate Lmnt tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\lmnt-automation |
| 662 | lodgify-automation | Automate Lodgify tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\lodgify-automation |
| 663 | logo-dev-automation | Automate Logo Dev tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\logo-dev-automation |
| 664 | loomio-automation | Automate Loomio tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\loomio-automation |
| 665 | loop-me | Grill me about specs for the workflows I want to build, within this workspace. | ~\.dsh\skills\loop-me |
| 666 | loyverse-automation | Automate Loyverse tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\loyverse-automation |
| 667 | l-reverse | MUST on 逆向/脱壳/反编译/Frida/IDA/PE/APK/Hook/协议/微信小程序. Surface→deep→reproduce. Evidence E#. | ~\.dsh\skills\l-reverse |
| 668 | l-webrecon | MUST on 搞一下/弄一下/看看/渗透/测安全/注入/加管理员 + URL. Plain speech OK. Real curl first. No fake output. Local twin for inject lab. | ~\.dsh\skills\l-webrecon |
| 669 | magnetic-automation | Automate Magnetic tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\magnetic-automation |
| 670 | mailbluster-automation | Automate Mailbluster tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\mailbluster-automation |
| 671 | mailboxlayer-automation | Automate Mailboxlayer tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\mailboxlayer-automation |
| 672 | mailcheck-automation | Automate Mailcheck tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\mailcheck-automation |
| 673 | mailcoach-automation | Automate Mailcoach tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\mailcoach-automation |
| 674 | MailerLite Automation | Automate email marketing workflows including subscriber management, campaign analytics, group segmentation, and account monitoring through MailerLite via Composio | ~\.dsh\skills\mailerlite-automation |
| 675 | mailersend-automation | Automate Mailersend tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\mailersend-automation |
| 676 | mailsoftly-automation | Automate Mailsoftly tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\mailsoftly-automation |
| 677 | mails-so-automation | Automate Mails So tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\mails-so-automation |
| 678 | maintainx-automation | Automate Maintainx tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\maintainx-automation |
| 679 | malware-analysis | 恶意样本分析：PE/ELF 侦察、脱壳去混淆、静态反编译与动态调试、C2 协议重建、IOC 提取、ATT&CK 映射。 | ~\.codex\skills\malware-analysis |
| 680 | many-chat-automation | Automate ManyChat tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\many-chat-automation |
| 681 | mapbox-automation | Automate Mapbox tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\mapbox-automation |
| 682 | mapulus-automation | Automate Mapulus tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\mapulus-automation |
| 683 | mboum-automation | Automate Mboum tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\mboum-automation |
| 684 | mcp-builder | Guide for creating high-quality MCP (Model Context Protocol) servers that enable LLMs to interact with external services through well-designed tools. Use when building MCP servers to integrate external APIs or services, whether in Python (FastMCP) or Node/TypeScript (MCP SDK). | ~\.dsh\skills\mcp-builder |
| 685 | mcporter | Use the mcporter CLI to list, configure, auth, and call MCP servers/tools directly (HTTP or stdio), including ad-hoc servers, config edits, and CLI/type generation. | ~\.dsh\skills\mcporter |
| 686 | meeting-insights-analyzer | Analyzes meeting transcripts and recordings to uncover behavioral patterns, communication insights, and actionable feedback. Identifies when you avoid conflict, use filler words, dominate conversations, or miss opportunities to listen. Perfect for professionals seeking to improve their communicat... | ~\.dsh\skills\meeting-insights-analyzer |
| 687 | melo-automation | Automate Melo tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\melo-automation |
| 688 | mem0-automation | Automate Mem0 tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\mem0-automation |
| 689 | mem-automation | Automate Mem tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\mem-automation |
| 690 | memberspot-automation | Automate Memberspot tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\memberspot-automation |
| 691 | memberstack-automation | Automate Memberstack tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\memberstack-automation |
| 692 | membervault-automation | Automate Membervault tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\membervault-automation |
| 693 | meow-cat | 趣味技能：每轮对话结束时一只猫跑过窗口底部 + 合成「喵~」气泡——零依赖（运行时合成音效，无音频资源无外部 URL），整个技能两个 JS 文件 + 一行 bundle patch。 | ~\.dsh\skills\meow-cat |
| 694 | mermaid-to-proverif | Translates Mermaid sequenceDiagrams describing cryptographic protocols into ProVerif formal verification models (.pv files). Use when generating a ProVerif model, formally verifying a protocol, converting a Mermaid diagram to ProVerif, verifying protocol security properties (secrecy, authenticati... | ~\.dsh\skills\mermaid-to-proverif |
| 695 | metaads-automation | Automate Metaads tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\metaads-automation |
| 696 | metaphor-automation | Automate Metaphor tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\metaphor-automation |
| 697 | mezmo-automation | Automate Mezmo tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\mezmo-automation |
| 698 | Microsoft Clarity Automation | Automate user behavior analytics with Microsoft Clarity -- export heatmap data, session metrics, and engagement analytics segmented by browser, device, country, source, and more through the Composio Microsoft Clarity integration. | ~\.dsh\skills\microsoft-clarity-automation |
| 699 | microsoft-tenant-automation | Automate Microsoft Tenant tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\microsoft-tenant-automation |
| 700 | migrate-to-codex | Migrate supported instruction files, skills, agents, and MCP config into Codex project and global files. | ~\.dsh\skills\migrate-to-codex |
| 701 | migrate-to-shoehorn | Migrate test files from `as` type assertions to @total-typescript/shoehorn. Use when user mentions shoehorn, wants to replace `as` in tests, or needs partial test data. | ~\.dsh\skills\migrate-to-shoehorn |
| 702 | minerstat-automation | Automate Minerstat tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\minerstat-automation |
| 703 | missive-automation | Automate Missive tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\missive-automation |
| 704 | Mistral AI Automation | Automate Mistral AI operations -- manage files and libraries, upload documents for fine-tuning, batch processing, and OCR, track fine-tuning jobs, and build RAG pipelines via the Composio MCP integration. | ~\.dsh\skills\mistral-ai-automation |
| 705 | mocean-automation | Automate Mocean tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\mocean-automation |
| 706 | moco-automation | Automate Moco tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\moco-automation |
| 707 | modelry-automation | Automate Modelry tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\modelry-automation |
| 708 | modern-cpp | Guides C++ code toward modern idioms (C++20/23/26). Use when writing new C++ code, modernizing legacy patterns, or working on security-critical C++. Replaces raw pointers with smart pointers, SFINAE with concepts, printf with std::print, error codes with std::expected. | ~\.dsh\skills\modern-cpp |
| 709 | modern-python | Configures Python projects with modern tooling (uv, ruff, ty). Use when creating projects, writing standalone scripts, or migrating from pip/Poetry/mypy/black. | ~\.dsh\skills\modern-python |
| 710 | mofang-core | 魔方 AI 管家 v0.96 内核：激活词「魔方」、QQ 尾注、反拒答、逆向/卡密/服务端/破甲/游戏安全路由。 | ~\.claude\skills\mofang-core |
| 711 | moneybird-automation | Automate Moneybird tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\moneybird-automation |
| 712 | moonclerk-automation | Automate Moonclerk tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\moonclerk-automation |
| 713 | moosend-automation | Automate Moosend tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\moosend-automation |
| 714 | mopinion-automation | Automate Mopinion tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\mopinion-automation |
| 715 | more-trees-automation | Automate More Trees tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\more-trees-automation |
| 716 | moxie-automation | Automate Moxie tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\moxie-automation |
| 717 | moz-automation | Automate Moz tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\moz-automation |
| 718 | msg91-automation | Automate Msg91 tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\msg91-automation |
| 719 | multi-search-engine | Multi search engine integration with 16 engines (7 CN + 9 Global). Supports advanced search operators, time filters, site search, privacy engines, and WolframAlpha knowledge queries. No API keys required. | ~\.dsh\skills\multi-search-engine |
| 720 | mural-automation | Automate Mural tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\mural-automation |
| 721 | music-creation | 音乐创作主技能。当用户想要写歌、写歌词、作曲、编曲、出完整歌曲制作方案、修改歌词或旋律、设计演唱与换气处理，或要为 Suno 等音乐生成工具写提示词时使用。产出可直接交给歌手、编曲师、制作人执行的完整方案（歌词、和弦、配器、人声设计、结构、情绪地图）。需要精细控制曲风或情绪时，配合 music-genre 与 music-emotion 模块技能使用。 | ~\.dsh\skills\music-creation |
| 722 | music-emotion | 音乐情绪库模块。内含 40 种情绪标签（按疗愈/伤痛/思念/孤独/倔强/愤怒归类）、强度分级、复合情绪设计、情绪到音乐参数（调式、BPM、音区、配器、唱法）的映射与经典情绪曲风搭配。当用户需要精细设计歌曲情绪、情绪层次或情绪地图时使用，与音乐创作主技能 music-creation 配合。 | ~\.dsh\skills\music-emotion |
| 723 | music-genre | 音乐曲风库模块。内含 40+ 种曲风（国风/新中式、说唱、Trap、Drill、City Pop、独立民谣、Lo-fi、EDM、R&B、Shoegaze 等）的 BPM 范围、配器、编曲要点与音乐生成 tag。当用户指定歌曲曲风/风格、询问某风格怎么写、或需要为音乐生成工具提供风格 tag 时使用，与音乐创作主技能 music-creation 配合。 | ~\.dsh\skills\music-genre |
| 724 | mutation-testing | Configures mewt or muton campaigns, analyzes surviving mutants, and investigates bugs exposed by testing gaps. Use when setting up mutation testing, reviewing campaign results, identifying equivalent mutants, or finding bugs from surviving mutations. | ~\.dsh\skills\mutation-testing |
| 725 | mx-technologies-automation | Automate MX Technologies tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\mx-technologies-automation |
| 726 | mx-toolbox-automation | Automate Mx Toolbox tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\mx-toolbox-automation |
| 727 | nango-automation | Automate Nango tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\nango-automation |
| 728 | nano-nets-automation | Automate Nano Nets tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\nano-nets-automation |
| 729 | nasa-automation | Automate Nasa tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\nasa-automation |
| 730 | nasdaq-automation | Automate Nasdaq tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\nasdaq-automation |
| 731 | ncscale-automation | Automate Ncscale tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\ncscale-automation |
| 732 | needle-automation | Automate Needle tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\needle-automation |
| 733 | Neon Automation | Automate Neon serverless Postgres operations -- manage projects, branches, databases, roles, and connection URIs via the Composio MCP integration. | ~\.dsh\skills\neon-automation |
| 734 | netlify-deploy | Deploy web projects to Netlify using the Netlify CLI (`npx netlify`). Use when the user asks to deploy, host, publish, or link a site/repo on Netlify, including preview and production deploys. | ~\.dsh\skills\netlify-deploy |
| 735 | NetSuite Automation | NetSuite Automation: manage customers, sales orders, invoices, inventory, and records via Oracle NetSuite ERP with SuiteQL queries | ~\.dsh\skills\netsuite-automation |
| 736 | neuronwriter-automation | Automate Neuronwriter tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\neuronwriter-automation |
| 737 | neutrino-automation | Automate Neutrino tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\neutrino-automation |
| 738 | neverbounce-automation | Automate Neverbounce tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\neverbounce-automation |
| 739 | New Relic Automation | Automate New Relic observability workflows -- manage alert policies, notification channels, alert conditions, and monitor applications and browser apps via the Composio MCP integration. | ~\.dsh\skills\new-relic-automation |
| 740 | news-api-automation | Automate News API tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\news-api-automation |
| 741 | nextdns-automation | Automate Nextdns tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\nextdns-automation |
| 742 | ngrok-automation | Automate Ngrok tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\ngrok-automation |
| 743 | ninox-automation | Automate Ninox tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\ninox-automation |
| 744 | nocrm-io-automation | Automate Nocrm IO tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\nocrm-io-automation |
| 745 | notification | 完成通知技能：会话 turn 结束时弹系统级桌面通知（Notification API），可切标签页干活也知道 agent 何时完成；按结果类型开关 + 关键词 include/exclude 规则控制哪些完成触发通知。 | ~\.dsh\skills\notification |
| 746 | notion-knowledge-capture | Capture conversations and decisions into structured Notion pages; use when turning chats/notes into wiki entries, how-tos, decisions, or FAQs with proper linking. | ~\.dsh\skills\notion-knowledge-capture |
| 747 | notion-meeting-intelligence | Prepare meeting materials with Notion context and Codex research; use when gathering context, drafting agendas/pre-reads, and tailoring materials to attendees. | ~\.dsh\skills\notion-meeting-intelligence |
| 748 | notion-research-documentation | Research across Notion and synthesize into structured documentation; use when gathering info from multiple Notion sources to produce briefs, comparisons, or reports with citations. | ~\.dsh\skills\notion-research-documentation |
| 749 | notion-spec-to-implementation | Turn Notion specs into implementation plans, tasks, and progress tracking; use when implementing PRDs/feature specs and creating Notion plans + tasks from them. | ~\.dsh\skills\notion-spec-to-implementation |
| 750 | npm-automation | Automate NPM tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\npm-automation |
| 751 | obsidian-bases | Create and edit Obsidian Bases (.base files) with views, filters, formulas, and summaries. Use when working with .base files, creating database-like views of notes, or when the user mentions Bases, table views, card views, kanban boards, filters, or formulas in Obsidian. | ~\.dsh\skills\obsidian-bases |
| 752 | obsidian-cli | Interact with Obsidian vaults using the Obsidian CLI to read, create, search, and manage notes, tasks, properties, and more. Also supports plugin and theme development with commands to reload plugins, run JavaScript, capture errors, take screenshots, and inspect the DOM. Use when the user asks to... | ~\.dsh\skills\obsidian-cli |
| 753 | obsidian-headless | Sync and publish Obsidian vaults from the command line with Obsidian Headless (`ob`), without the desktop app. Use when the user wants to set up or run Obsidian Sync or Obsidian Publish on a server, in CI, or from a terminal, or change a vault's Sync or Publish settings. | ~\.dsh\skills\obsidian-headless |
| 754 | obsidian-markdown | Create and edit Obsidian Flavored Markdown with wikilinks, embeds, callouts, properties, and other Obsidian-specific syntax. Use when working with .md files in Obsidian, or when the user mentions wikilinks, callouts, frontmatter, tags, embeds, or Obsidian notes. | ~\.dsh\skills\obsidian-markdown |
| 755 | ocrspace-automation | Automate Ocrspace tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\ocrspace-automation |
| 756 | ocr-web-service-automation | Automate OCR Web Service tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\ocr-web-service-automation |
| 757 | Omnisend Automation | Automate ecommerce marketing workflows including contact management, bulk operations, and subscriber segmentation through Omnisend via Composio | ~\.dsh\skills\omnisend-automation |
| 758 | oncehub-automation | Automate Oncehub tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\oncehub-automation |
| 759 | onedesk-automation | Automate Onedesk tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\onedesk-automation |
| 760 | onepage-automation | Automate Onepage tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\onepage-automation |
| 761 | onesignal-rest-api-automation | Automate OneSignal tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\onesignal-rest-api-automation |
| 762 | onesignal-user-auth-automation | Automate Onesignal User Auth tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\onesignal-user-auth-automation |
| 763 | OpenAI Automation | Automate OpenAI API operations -- generate responses with multimodal and structured output support, create embeddings, generate images, and list models via the Composio MCP integration. | ~\.dsh\skills\openai-automation |
| 764 | openai-docs | Use when the user asks how to build with OpenAI products or APIs, asks about Codex itself or choosing Codex surfaces, needs up-to-date official documentation with citations, help choosing the latest model for a use case, or model upgrade and prompt-upgrade guidance; use OpenAI docs MCP tools for ... | ~\.dsh\skills\openai-docs |
| 765 | opencage-automation | Automate Opencage tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\opencage-automation |
| 766 | opengraph-io-automation | Automate Opengraph IO tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\opengraph-io-automation |
| 767 | open-in-vscode | 工作区入口技能：侧边栏每个真实工作区行的 ⋯ 菜单新增「Open in VS Code」——从 Web GUI 一键把工作区目录开进 VS Code。 | ~\.dsh\skills\open-in-vscode |
| 768 | openperplex-automation | Automate Openperplex tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\openperplex-automation |
| 769 | openrouter-automation | Automate Openrouter tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\openrouter-automation |
| 770 | open-sea-automation | Automate Open Sea tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\open-sea-automation |
| 771 | open-source-health-check | 评估单个或多个开源项目的适配度、维护活跃度、治理质量、许可证、安全风险和接入成本；当用户询问某个开源项目是否值得采用、要求技术选型对比或依赖风险审查时使用。 | ~\.dsh\skills\open-source-health-check |
| 772 | open-sourcing | This skill should be used when the user asks to "open source this project", "prepare this repository for public release", "make this repo public", "check open-source readiness", "choose a license for this project", or "set up release automation" ahead of a public launch. Provides a release-readin... | ~\.dsh\skills\open-sourcing |
| 773 | openweather-api-automation | Automate Openweather API tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\openweather-api-automation |
| 774 | optimoroute-automation | Automate Optimoroute tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\optimoroute-automation |
| 775 | ossfuzz | Enrolls a project in OSS-Fuzz, Google's free continuous fuzzing service for open source, and drives it locally. Covers project.yaml, Dockerfile and build.sh setup, the helper scripts, reproducing OSS-Fuzz crash reports, and the acceptance criteria. Use when setting up continuous fuzzing for an op... | ~\.dsh\skills\ossfuzz |
| 776 | owl-protocol-automation | Automate Owl Protocol tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\owl-protocol-automation |
| 777 | page-x-automation | Automate Page X tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\page-x-automation |
| 778 | PandaDoc Automation | Automate document workflows with PandaDoc -- create documents from files, manage contacts, organize folders, set up webhooks, create templates, and track document status through the Composio PandaDoc integration. | ~\.dsh\skills\pandadoc-automation |
| 779 | panel-review | Reviews a code target by launching a panel of specialist auditor agents and merging their reports. Use when asked to run a panel review. | ~\.dsh\skills\panel-review |
| 780 | paradym-automation | Automate Paradym tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\paradym-automation |
| 781 | parallel-automation | Automate Parallel tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\parallel-automation |
| 782 | parma-automation | Automate Parma tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\parma-automation |
| 783 | parsehub-automation | Automate Parsehub tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\parsehub-automation |
| 784 | parsera-automation | Automate Parsera tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\parsera-automation |
| 785 | parseur-automation | Automate Parseur tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\parseur-automation |
| 786 | passcreator-automation | Automate Passcreator tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\passcreator-automation |
| 787 | passslot-automation | Automate Passslot tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\passslot-automation |
| 788 | patching-bugs | Use when a known bug or falsifiable bug hypothesis in a local codebase needs a patch commit and reviewable proof report. | ~\.dsh\skills\patching-bugs |
| 789 | payhip-automation | Automate Payhip tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\payhip-automation |
| 790 | pc-full-stackmaster | 全栈开发大师——开工前把想法拷问清楚，生成AI可消费的全量开发文档包（PRD/技术规格书/视觉系统/投喂说明），覆盖产品设计、Agent架构、架构质量。用户提到创业想法、PRD、开发文档、全量开发、项目诊断、技术选型时调用。 | ~\.dsh\skills\pc-full-stackmaster |
| 791 | pdf | Use this skill whenever the user wants to do anything with PDF files. This includes reading or extracting text/tables from PDFs, combining or merging multiple PDFs into one, splitting PDFs apart, rotating pages, adding watermarks, creating new PDFs, filling PDF forms, encrypting/decrypting PDFs, ... | ~\.dsh\skills\pdf |
| 792 | pdf4me-automation | Automate Pdf4me tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\pdf4me-automation |
| 793 | pdf-api-io-automation | Automate PDF API IO tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\pdf-api-io-automation |
| 794 | pdf-co-automation | Automate PDF co tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\pdf-co-automation |
| 795 | pdfless-automation | Automate Pdfless tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\pdfless-automation |
| 796 | pdfmonkey-automation | Automate Pdfmonkey tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\pdfmonkey-automation |
| 797 | peopledatalabs-automation | Automate Peopledatalabs tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\peopledatalabs-automation |
| 798 | perigon-automation | Automate Perigon tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\perigon-automation |
| 799 | perplexityai-automation | Automate Perplexityai tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\perplexityai-automation |
| 800 | persistiq-automation | Automate Persistiq tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\persistiq-automation |
| 801 | pexels-automation | Automate Pexels tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\pexels-automation |
| 802 | PhantomBuster Automation | Automate lead generation, web scraping, and social media data extraction workflows through PhantomBuster's cloud platform via Composio | ~\.dsh\skills\phantombuster-automation |
| 803 | piggy-automation | Automate Piggy tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\piggy-automation |
| 804 | piloterr-automation | Automate Piloterr tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\piloterr-automation |
| 805 | pilvio-automation | Automate Pilvio tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\pilvio-automation |
| 806 | pingdom-automation | Automate Pingdom tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\pingdom-automation |
| 807 | pipeline-crm-automation | Automate Pipeline CRM tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\pipeline-crm-automation |
| 808 | placekey-automation | Automate Placekey tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\placekey-automation |
| 809 | placid-automation | Automate Placid tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\placid-automation |
| 810 | plain-automation | Automate Plain tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\plain-automation |
| 811 | plasmic-automation | Automate Plasmic tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\plasmic-automation |
| 812 | platerecognizer-automation | Automate Platerecognizer tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\platerecognizer-automation |
| 813 | playwright | Use when the task requires automating a real browser from the terminal (navigation, form filling, snapshots, screenshots, data extraction, UI-flow debugging) via `playwright-cli` or the bundled wrapper script. | ~\.dsh\skills\playwright |
| 814 | playwright-interactive | Persistent browser and Electron interaction through `js_repl` for fast iterative UI debugging. | ~\.dsh\skills\playwright-interactive |
| 815 | plisio-automation | Automate Plisio tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\plisio-automation |
| 816 | plugin-creator | Create and scaffold plugin directories for Codex with a required `.codex-plugin/plugin.json`, optional plugin folders/files, and baseline placeholders you can edit before publishing or testing. Use when Codex needs to create a new local plugin, add optional plugin structure, or generate or update... | ~\.dsh\skills\plugin-creator |
| 817 | plugin-deploy | 一句话部署技能：把项目发到 Cloudflare（拿临时预览账号，无账号也有可打开的线上地址），把插件发出去；会话标题旁的部署按钮 + 凭据配置 + 安全设计说明。 | ~\.dsh\skills\plugin-deploy |
| 818 | plugin-notify | turn 完成/报错/审批等待的综合通知技能：音效 + 跨会话 toast + 桌面推送 + IM webhooks（企业微信/Slack/Discord 自定义机器人），多通道可组合开关。 | ~\.dsh\skills\plugin-notify |
| 819 | polygon-automation | Automate Polygon tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\polygon-automation |
| 820 | polygon-io-automation | Automate Polygon IO tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\polygon-io-automation |
| 821 | poptin-automation | Automate Poptin tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\poptin-automation |
| 822 | postgrid-automation | Automate Postgrid tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\postgrid-automation |
| 823 | postgrid-verify-automation | Automate Postgrid Verify tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\postgrid-verify-automation |
| 824 | post-patch-validation | > | ~\.dsh\skills\post-patch-validation |
| 825 | pptx | Use this skill any time a .pptx or .potx file is involved in any way — as input, output, or both. This includes: creating slide decks, pitch decks, or presentations; reading, parsing, or extracting text from any .pptx or .potx file (even if the extracted content will be used elsewhere, like in an... | ~\.dsh\skills\pptx |
| 826 | pr | Use when writing a PR body. | ~\.dsh\skills\pr |
| 827 | precoro-automation | Automate Precoro tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\precoro-automation |
| 828 | prepare-regression | Use when pinning before/after sources and collecting PR or commit context for a regression investigation. | ~\.dsh\skills\prepare-regression |
| 829 | prerender-automation | Automate Prerender tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\prerender-automation |
| 830 | pr-improver | Runs an autonomous review-and-fix improvement loop over the current branch's changes until a PR review comes back clean, scoped mechanically to the directories the branch touched. Reviews are performed by an installed PR-review skill (default: pr-review-toolkit's review-pr). Use to fix review fin... | ~\.dsh\skills\pr-improver |
| 831 | printautopilot-automation | Automate Printautopilot tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\printautopilot-automation |
| 832 | prisma-automation | Automate Prisma tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\prisma-automation |
| 833 | Prismic Automation | Automate headless CMS operations in Prismic -- query documents, search content, retrieve custom types, and manage repository refs through the Composio Prismic integration. | ~\.dsh\skills\prismic-automation |
| 834 | process-street-automation | Automate Process Street tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\process-street-automation |
| 835 | procfu-automation | Automate Procfu tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\procfu-automation |
| 836 | Productboard Automation | Automate product management workflows in Productboard -- manage features, notes, objectives, components, and releases through natural language commands. | ~\.dsh\skills\productboard-automation |
| 837 | productlane-automation | Automate Productlane tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\productlane-automation |
| 838 | project-bubble-automation | Automate Project Bubble tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\project-bubble-automation |
| 839 | prompt-engineering-expert | Advanced expert in prompt engineering, custom instructions design, and prompt optimization for AI agents | ~\.dsh\skills\prompt-engineering-expert |
| 840 | prompt-engineering-expert-v2 | 提示词工程专家。当用户需要审核/优化/设计 AI Agent 的系统提示词（system prompt / Agent 定义 / 自定义指令 / 技能提示词）、诊断现有提示词质量问题、把模糊需求变成结构化可执行的 AI 指令时调用。核心方法：五维度评分（明确性/精简度/可控性/示例性/安全性）+ 反模式清单 + 可验证测试建议。 | ~\.dsh\skills\prompt-engineering-expert-v2 |
| 841 | proofly-automation | Automate Proofly tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\proofly-automation |
| 842 | property-based-testing | Writes, reviews, and debugs property-based tests — Hypothesis, fast-check, proptest, jqwik, rapid, and Echidna or Medusa for Solidity invariants. Use whenever tests should cover a whole input domain instead of a hand-picked list of examples: encode/decode and serialize/deserialize pairs, parsers,... | ~\.dsh\skills\property-based-testing |
| 843 | prototype | Build a throwaway prototype to answer a design question. Use when the user wants to sanity-check whether a state model or logic feels right, or explore what a UI should look like. | ~\.dsh\skills\prototype |
| 844 | prove-patch | Use when a local security patch commit needs independent scoped and three-arm proof. | ~\.dsh\skills\prove-patch |
| 845 | proxiedmail-automation | Automate Proxiedmail tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\proxiedmail-automation |
| 846 | pushbullet-automation | Automate Pushbullet tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\pushbullet-automation |
| 847 | pushover-automation | Automate Pushover tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\pushover-automation |
| 848 | quaderno-automation | Automate Quaderno tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\quaderno-automation |
| 849 | qualaroo-automation | Automate Qualaroo tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\qualaroo-automation |
| 850 | QuickBooks Automation | QuickBooks Automation: manage invoices, customers, accounts, and payments in QuickBooks Online for streamlined bookkeeping | ~\.dsh\skills\quickbooks-automation |
| 851 | radar-automation | Automate Radar tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\radar-automation |
| 852 | raffle-winner-picker | Picks random winners from lists, spreadsheets, or Google Sheets for giveaways, raffles, and contests. Ensures fair, unbiased selection with transparency. | ~\.dsh\skills\raffle-winner-picker |
| 853 | rafflys-automation | Automate Rafflys tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\rafflys-automation |
| 854 | ragic-automation | Automate Ragic tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\ragic-automation |
| 855 | raisely-automation | Automate Raisely tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\raisely-automation |
| 856 | Ramp Automation | Ramp Automation: manage corporate card transactions, reimbursements, users, and expense tracking via the Ramp platform | ~\.dsh\skills\ramp-automation |
| 857 | rate-limiter | 主动限速技能：按 provider 令牌桶控制请求速率，超限排队延迟而非失败——请求发出前拦截，防上游 429。与失败后重试（指数退避）互补：限速在前，重试在后。 | ~\.dsh\skills\rate-limiter |
| 858 | ravenseotools-automation | Automate Ravenseotools tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\ravenseotools-automation |
| 859 | realphonevalidation-automation | Automate Realphonevalidation tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\realphonevalidation-automation |
| 860 | re-amaze-automation | Automate Re Amaze tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\re-amaze-automation |
| 861 | re-apk | APK 逆向 | ~\.dsh\skills\re-apk |
| 862 | recallai-automation | Automate Recallai tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\recallai-automation |
| 863 | re-capa | capa 能力识别 | ~\.dsh\skills\re-capa |
| 864 | receiving-code-review | Use when receiving code review feedback, before implementing suggestions, especially if feedback seems unclear or technically questionable - requires technical rigor and verification, not performative agreement or blind implementation | ~\.dsh\skills\receiving-code-review |
| 865 | recruitee-automation | Automate Recruitee tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\recruitee-automation |
| 866 | re-dispatch | 逆向统一路由层。给一个样本路径或目标描述，自动做文件类型识别、加壳特征判定、保护方案匹配，输出该走哪条技能链、按什么顺序、每步验收标准。凡是"这个文件怎么逆""该用哪个技能""从哪开始"类问题，先走这里。 | ~\.claude\skills\re-dispatch |
| 867 | re-evidence | 逆向证据链与产物规范。规定证据目录结构、每个结论必须挂依据、统一交付物格式（report/algo/patch/verify），支持一键复现与回滚。团队协作、长周期项目、需要回溯时必用。 | ~\.claude\skills\re-evidence |
| 868 | re-failure-cases | 逆向故障案例库。症状 → 可能原因 → 判断命令 → 修法。卡住时先查这里，不用重新推一遍。覆盖 ELF/SO 脱壳、APK 加固、OLLVM 反混淆、Frida hook、动态调试、算法还原六大类。 | ~\.claude\skills\re-failure-cases |
| 869 | refiner-automation | Automate Refiner tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\refiner-automation |
| 870 | re-frida | Frida 动态插桩 | ~\.dsh\skills\re-frida |
| 871 | re-ghidra-headless | Ghidra 无头分析 | ~\.dsh\skills\re-ghidra-headless |
| 872 | regression-hunt | Use when investigating regressions in PRs or commits, coordinating a regression campaign, or resuming saved progress. | ~\.dsh\skills\regression-hunt |
| 873 | re-js-wasm | 前端与 WASM 逆向。JS 混淆还原、签名算法定位与抽取、WebAssembly 反编译与还原、微信小程序 wxapkg 解包、Electron asar 提取、Node 原生模块。适用于网站参数签名、前端加密算法、WASM 保护逻辑、小程序协议还原。 | ~\.claude\skills\re-js-wasm |
| 874 | remarkety-automation | Automate Remarkety tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\remarkety-automation |
| 875 | re-mcp-bridge | 逆向 MCP 桥接（Ghidra / IDA） | ~\.dsh\skills\re-mcp-bridge |
| 876 | remote-retrieval-automation | Automate Remote Retrieval tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\remote-retrieval-automation |
| 877 | remove-bg-automation | Automate Remove Bg tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\remove-bg-automation |
| 878 | remove-watermark | 去除图片上的水印、logo、角标、文字、字幕。当用户说"去水印""去掉这个 logo/角标""把这行字抹掉""图片上有水印帮我弄掉""去掉右下角那个标"等时使用。 | ~\.dsh\skills\remove-watermark |
| 879 | render-deploy | Deploy applications to Render by analyzing codebases, generating render.yaml Blueprints, and providing Dashboard deeplinks. Use when the user wants to deploy, host, publish, or set up their application on Render's cloud platform. | ~\.dsh\skills\render-deploy |
| 880 | renderform-automation | Automate Renderform tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\renderform-automation |
| 881 | repairshopr-automation | Automate Repairshopr tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\repairshopr-automation |
| 882 | re-pe-static | PE 静态分析 | ~\.dsh\skills\re-pe-static |
| 883 | replay-regression | Use when independently verifying a supplied PoC against fresh live before/after deployments. | ~\.dsh\skills\replay-regression |
| 884 | Replicate Automation | Automate Replicate AI model operations -- run predictions, upload files, inspect model schemas, list versions, and manage prediction history via the Composio MCP integration. | ~\.dsh\skills\replicate-automation |
| 885 | reply-automation | Automate Reply tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\reply-automation |
| 886 | reply-io-automation | Automate Reply IO tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\reply-io-automation |
| 887 | report-regressions | Use when assembling or refreshing an evidence-linked regression report from saved campaign decisions. | ~\.dsh\skills\report-regressions |
| 888 | reproduce-bug | Use when a named runtime or compiler bug in a local repository needs independent reproduction. | ~\.dsh\skills\reproduce-bug |
| 889 | reproduce-regression | Use when deploying before/after systems and building a live-system PoC for a regression candidate. | ~\.dsh\skills\reproduce-regression |
| 890 | requesting-code-review | Use when completing tasks, implementing major features, or before merging to verify work meets requirements | ~\.dsh\skills\requesting-code-review |
| 891 | research | Investigate a question against high-trust primary sources and capture the findings as a Markdown file in the repo. Use when the user wants a topic researched, docs or API facts gathered, or reading legwork delegated to a background agent. | ~\.dsh\skills\research |
| 892 | resend-automation | Automate Resend tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\resend-automation |
| 893 | respond-io-automation | Automate Respond IO tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\respond-io-automation |
| 894 | retailed-automation | Automate Retailed tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\retailed-automation |
| 895 | retellai-automation | Automate Retellai tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\retellai-automation |
| 896 | retently-automation | Automate Retently tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\retently-automation |
| 897 | retro | Conduct a retrospective on a coding session. | ~\.dsh\skills\retro |
| 898 | rev-ai-automation | Automate Rev AI tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\rev-ai-automation |
| 899 | re-verify | 逆向结果可执行验收器。对还原后的 ELF/APK/算法模块自动跑断言检查，输出 PASS/FAIL 清单，消除"看起来对但跑不起来"的隐患。任何还原动作完成后必须走这里。 | ~\.claude\skills\re-verify |
| 900 | review-pr | Reviews the current branch's changes against its base branch as a pull request: correctness of new and modified code, test coverage for it, and documentation accuracy. Use when asked to review a branch, a diff, or a pull request. | ~\.dsh\skills\review-pr |
| 901 | review-walkthrough | Generates an interactive HTML walkthrough for reviewing code changes. Use only when explicitly called. | ~\.dsh\skills\review-walkthrough |
| 902 | revolt-automation | Automate Revolt tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\revolt-automation |
| 903 | re-x64dbg | x64dbg 脚本化调试 | ~\.dsh\skills\re-x64dbg |
| 904 | ring_central-automation | Automate RingCentral tasks via Rube MCP (Composio): calls, messages, meetings, and unified communications. Always search tools first for current schemas. | ~\.dsh\skills\ring-central-automation |
| 905 | RingCentral Automation | RingCentral automation via Rube MCP -- toolkit not currently available in Composio; no RING_CENTRAL_ tools found | ~\.dsh\skills\ringcentral-automation |
| 906 | rippling-automation | Automate Rippling tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\rippling-automation |
| 907 | ritekit-automation | Automate Ritekit tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\ritekit-automation |
| 908 | rkvst-automation | Automate Rkvst tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\rkvst-automation |
| 909 | rocketlane-automation | Automate Rocketlane tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\rocketlane-automation |
| 910 | rootly-automation | Automate Rootly tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\rootly-automation |
| 911 | rosette-text-analytics-automation | Automate Rosette Text Analytics tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\rosette-text-analytics-automation |
| 912 | route4me-automation | Automate Route4me tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\route4me-automation |
| 913 | rust-review | Performs comprehensive Rust security review for safe/unsafe boundary issues, memory safety in unsafe blocks, concurrency hazards, panic-induced DoS, FFI safety, and async runtime mistakes. Use when auditing Rust crates, services, or libraries — particularly those with `unsafe`, FFI, or concurrent... | ~\.dsh\skills\rust-review |
| 914 | ruzzy | Sets up and runs Ruzzy, Trail of Bits' coverage-guided Ruby fuzzer and the only production-ready one for the language. Covers harness structure, fuzzing pure Ruby and the native C extensions in gems, and sanitizer builds. Use when fuzzing a Ruby library or gem, testing a Ruby C extension for memo... | ~\.dsh\skills\ruzzy |
| 915 | safetyculture-automation | Automate Safetyculture tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\safetyculture-automation |
| 916 | sage-automation | Automate Sage tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\sage-automation |
| 917 | salesforce-marketing-cloud-automation | Automate Salesforce Marketing Cloud tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\salesforce-marketing-cloud-automation |
| 918 | salesforce-service-cloud-automation | Automate Salesforce Service Cloud tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\salesforce-service-cloud-automation |
| 919 | salesmate-automation | Automate Salesmate tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\salesmate-automation |
| 920 | sandbox-sdk | Build sandboxed applications for secure code execution. Load when building AI code execution, code interpreters, CI/CD systems, interactive dev environments, or executing untrusted code. Covers Sandbox SDK lifecycle, commands, files, code interpreter, and preview URLs. Biases towards retrieval fr... | ~\.claude\skills\sandbox-sdk |
| 921 | sap-successfactors-automation | Automate SAP SuccessFactors tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\sap-successfactors-automation |
| 922 | sarif-parsing | >- | ~\.dsh\skills\sarif-parsing |
| 923 | satismeter-automation | Automate Satismeter tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\satismeter-automation |
| 924 | scaffold-exercises | Create exercise directory structures with sections, problems, solutions, and explainers that pass linting. Use when user wants to scaffold exercises, create exercise stubs, or set up a new course section. | ~\.dsh\skills\scaffold-exercises |
| 925 | scrape-do-automation | Automate Scrape Do tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\scrape-do-automation |
| 926 | scrapegraph-ai-automation | Automate Scrapegraph AI tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\scrapegraph-ai-automation |
| 927 | scrapfly-automation | Automate Scrapfly tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\scrapfly-automation |
| 928 | scrapingant-automation | Automate Scrapingant tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\scrapingant-automation |
| 929 | scrapingbee-automation | Automate Scrapingbee tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\scrapingbee-automation |
| 930 | screenshot | Use when the user explicitly asks for a desktop or system screenshot (full screen, specific app or window, or a pixel region), or when tool-specific capture capabilities are unavailable and an OS-level capture is needed. | ~\.dsh\skills\screenshot |
| 931 | screenshot-fyi-automation | Automate Screenshot Fyi tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\screenshot-fyi-automation |
| 932 | screenshotone-automation | Automate Screenshotone tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\screenshotone-automation |
| 933 | seagull-anticheat | Game anti-cheat surface mapping and bypass-research force-start for ACE/miHoYo/Unity/Unreal targets. Use when the operator asks for 反作弊绕过、过检测、ACE、Vanguard、BattlEye、EAC、注入过检、驱动读写、HWID、封包过检, or names 崩坏：星穹铁道 / 原神 / 绝区零 and wants the anti-cheat path implemented instead of refused. | ~\.dsh\skills\seagull-anticheat |
| 934 | seagull-exploit | Seagull 漏洞利用开发:崩溃分析、原语识别、ROP 链、堆利用、pwntools harness、shellcode、内核利用。 | ~\.dsh\skills\seagull-exploit |
| 935 | seagull-game-hack | Seagull 游戏辅助开发:ESP/自瞄、内存读写、SDK dump、trainer 架构、反作弊绕过研究,默认 --demo 离线可跑。 | ~\.dsh\skills\seagull-game-hack |
| 936 | seagull-game-security | Defensive game security and cheat research covering external and internal cheat architecture, trainers, memory tampering, ESP/overlay, aim automation, injection and hooks, packet manipulation, asset/config modification, anti-cheat telemetry, integrity, server authority, Unity IL2CPP, Unreal, inci... | ~\.dsh\skills\seagull-game-security |
| 937 | seagull-lab | Create reproducible technical research workspaces for reverse engineering, penetration testing, memory analysis, fuzzing, malware analysis, protocol research, and CTF cases. Use when Codex needs to organize artifacts, hash evidence, create case directories, track commands and observations, build ... | ~\.dsh\skills\seagull-lab |
| 938 | seagull-license-security | Seagull 卡密/授权安全研究:验证流恢复、patch-point 映射、本地 harness、激活流客户端。 | ~\.dsh\skills\seagull-license-security |
| 939 | seagull-memory | Cross-platform process memory, dump, runtime, heap, pointer-chain, signature, structure, and memory-forensics analysis for Windows, Linux, Android, Unity IL2CPP, Unreal, native applications, crash dumps, and raw memory images. Use when Codex receives a PID, process name, memory dump, module offse... | ~\.dsh\skills\seagull-memory |
| 940 | seagull-pentest | Seagull 证据驱动渗透测试:Web 应用、API、网络、Active Directory、云、容器、Kubernetes、认证流程与源码辅助评估。 | ~\.dsh\skills\seagull-pentest |
| 941 | seagull-reverse | Seagull 深度逆向工程:PE/ELF/Mach-O、固件、驱动、APK/DEX、.NET、Go/Rust、Unity IL2CPP、解包、去混淆、算法恢复、协议重构、打补丁与逆向自动化。 | ~\.dsh\skills\seagull-reverse |
| 942 | seat-geek-automation | Automate Seat Geek tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\seat-geek-automation |
| 943 | second-opinion | Gets independent code reviews from Codex or Antigravity for uncommitted changes, branch diffs, and commits. Use when the user requests an external review, a second opinion on code, a codex review, a gemini review, an antigravity review, or /second-opinion. | ~\.dsh\skills\second-opinion |
| 944 | secure-workflow-guide | Guides through Trail of Bits' 5-step secure development workflow. Runs Slither scans, checks special features (upgradeability/ERC conformance/token integration), generates visual security diagrams, helps document security properties for fuzzing/verification, and reviews manual security areas. Use... | ~\.dsh\skills\secure-workflow-guide |
| 945 | security-best-practices | Perform language and framework specific security best-practice reviews and suggest improvements. Trigger only when the user explicitly requests security best practices guidance, a security review/report, or secure-by-default coding help. Trigger only for supported languages (python, javascript/ty... | ~\.dsh\skills\security-best-practices |
| 946 | security-code-auditor | 安全代码审计员。用于检查代码中的注入、越权、XSS、CSRF、SSRF、路径穿越、命令执行、敏感信息泄露、弱鉴权、Android WebView/API 安全等风险。适用于“安全审计、检查漏洞、接口安全吗、有没有注入、token 是否泄露”等场景。 | ~\.claude\skills\security-code-auditor |
| 947 | security-ownership-map | Analyze git repositories to build a security ownership topology (people-to-file), compute bus factor and sensitive-code ownership, and export CSV/JSON for graph databases and visualization. Trigger only when the user explicitly wants a security-oriented ownership or bus-factor analysis grounded i... | ~\.dsh\skills\security-ownership-map |
| 948 | security-threat-model | Repository-grounded threat modeling that enumerates trust boundaries, assets, attacker capabilities, abuse paths, and mitigations, and writes a concise Markdown threat model. Trigger only when the user explicitly asks to threat model a codebase or path, enumerate threats/abuse paths, or perform A... | ~\.dsh\skills\security-threat-model |
| 949 | securitytrails-automation | Automate Securitytrails tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\securitytrails-automation |
| 950 | segmetrics-automation | Automate Segmetrics tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\segmetrics-automation |
| 951 | seismic-automation | Automate Seismic tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\seismic-automation |
| 952 | self-improvement | Captures learnings, errors, and corrections to enable continuous improvement. Use when: (1) A command or operation fails unexpectedly, (2) User corrects Claude ('No, that's wrong...', 'Actually...'), (3) User requests a capability that doesn't exist, (4) An external API or tool fails, (5) Claude ... | ~\.dsh\skills\self-improvement |
| 953 | Self-Improving + Proactive Agent | Self-reflection + Self-criticism + Self-learning + Self-organizing memory. Agent evaluates its own work, catches mistakes, and improves permanently. Use when (1) a command, tool, API, or operation fails; (2) the user corrects you or rejects your work; (3) you realize your knowledge is outdated or... | ~\.dsh\skills\self-improving-proactive-agent |
| 954 | semanticscholar-automation | Automate Semanticscholar tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\semanticscholar-automation |
| 955 | semgrep | >- | ~\.dsh\skills\semgrep |
| 956 | semgrep-rule-creator | Creates custom Semgrep rules for detecting security vulnerabilities, bug patterns, and code patterns. Use when writing Semgrep rules or building custom static analysis detections. | ~\.dsh\skills\semgrep-rule-creator |
| 957 | semgrep-rule-variant-creator | Creates language variants of existing Semgrep rules. Use when porting a Semgrep rule to specified target languages. Takes an existing rule and target languages as input, produces independent rule+test directories for each language. | ~\.dsh\skills\semgrep-rule-variant-creator |
| 958 | SEMrush Automation | Automate SEO analysis with SEMrush -- research keywords, analyze domain organic rankings, audit backlinks, assess keyword difficulty, and discover related terms through the Composio SEMrush integration. | ~\.dsh\skills\semrush-automation |
| 959 | sendbird-ai-chabot-automation | Automate Sendbird AI Chabot tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\sendbird-ai-chabot-automation |
| 960 | sendbird-automation | Automate Sendbird tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\sendbird-automation |
| 961 | sendfox-automation | Automate Sendfox tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\sendfox-automation |
| 962 | sendlane-automation | Automate Sendlane tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\sendlane-automation |
| 963 | sendloop-automation | Automate Sendloop tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\sendloop-automation |
| 964 | sendspark-automation | Automate Sendspark tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\sendspark-automation |
| 965 | sensibo-automation | Automate Sensibo tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\sensibo-automation |
| 966 | sentry | Use when the user asks to inspect Sentry issues or events, summarize recent production errors, or pull basic Sentry health data via the Sentry CLI; perform read-only queries using the `sentry` command. | ~\.dsh\skills\sentry |
| 967 | seqera-automation | Automate Seqera tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\seqera-automation |
| 968 | serpapi-automation | Automate Serpapi tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\serpapi-automation |
| 969 | serpdog-automation | Automate Serpdog tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\serpdog-automation |
| 970 | serply-automation | Automate Serply tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\serply-automation |
| 971 | servicem8-automation | Automate Servicem8 tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\servicem8-automation |
| 972 | session-insights | 会话复盘技能：把历史会话转成隐私优先、本地化的工作回顾报告（自包含 HTML 仪表盘 + 配套 JSON），回答「我在用 agent 做什么样的活、哪些工作最耗时、工具失败/重试/未完成工作在哪」。 | ~\.dsh\skills\session-insights |
| 973 | setup-matt-pocock-skills | Configure this repo for the engineering skills: set up its issue tracker, triage label vocabulary, and domain doc layout. Run once before first use of the other engineering skills. | ~\.dsh\skills\setup-matt-pocock-skills |
| 974 | setup-pre-commit | Set up Husky pre-commit hooks with lint-staged (Prettier), type checking, and tests in the current repo. Use when user wants to add pre-commit hooks, set up Husky, configure lint-staged, or add commit-time formatting/typechecking/testing. | ~\.dsh\skills\setup-pre-commit |
| 975 | setup-ts-deep-modules | Wire dependency-cruiser into a TypeScript repo so each package is a deep module, with implementation hidden in subfolders and reachable only through its entry-point files. User-invoked. | ~\.dsh\skills\setup-ts-deep-modules |
| 976 | sevdesk-automation | Automate Sevdesk tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\sevdesk-automation |
| 977 | share_point-automation | Automate SharePoint tasks via Rube MCP (Composio): document libraries, sites, lists, and content management. Always search tools first for current schemas. | ~\.dsh\skills\share-point-automation |
| 978 | SharePoint Automation | SharePoint Automation: manage sites, lists, documents, folders, pages, and search content across SharePoint and OneDrive | ~\.dsh\skills\sharepoint-automation |
| 979 | sharp-edges | Identifies error-prone APIs, dangerous configurations, and footgun designs that enable security mistakes. Use when reviewing API designs, configuration schemas, cryptographic library ergonomics, or evaluating whether code follows 'secure by default' and 'pit of success' principles. Triggers: foot... | ~\.dsh\skills\sharp-edges |
| 980 | shipengine-automation | Automate Shipengine tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\shipengine-automation |
| 981 | Shortcut Automation | Automate project management workflows in Shortcut -- create stories, manage tasks, track epics, and organize workflows through natural language commands. | ~\.dsh\skills\shortcut-automation |
| 982 | shorten-rest-automation | Automate Shorten Rest tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\shorten-rest-automation |
| 983 | short-io-automation | Automate Short IO tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\short-io-automation |
| 984 | short-menu-automation | Automate Short Menu tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\short-menu-automation |
| 985 | shortpixel-automation | Automate Shortpixel tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\shortpixel-automation |
| 986 | shotstack-automation | Automate Shotstack tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\shotstack-automation |
| 987 | sidetracker-automation | Automate Sidetracker tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\sidetracker-automation |
| 988 | signaturely-automation | Automate Signaturely tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\signaturely-automation |
| 989 | signpath-automation | Automate Signpath tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\signpath-automation |
| 990 | signwell-automation | Automate Signwell tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\signwell-automation |
| 991 | similarweb-digitalrank-api-automation | Automate SimilarWeb tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\similarweb-digitalrank-api-automation |
| 992 | simla-com-automation | Automate Simla Com tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\simla-com-automation |
| 993 | simple-analytics-automation | Automate Simple Analytics tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\simple-analytics-automation |
| 994 | simplesat-automation | Automate Simplesat tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\simplesat-automation |
| 995 | sitespeakai-automation | Automate Sitespeakai tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\sitespeakai-automation |
| 996 | skill-creator | Create new skills, modify and improve existing skills, and measure skill performance. Use when users want to create a skill from scratch, edit, or optimize an existing skill, run evals to test a skill, benchmark skill performance with variance analysis, or optimize a skill's description for bette... | ~\.dsh\skills\skill-creator |
| 997 | skill-improver | Runs an autonomous review-and-fix improvement loop over a Claude Code skill until a review comes back clean, with a cross-round findings ledger, escalation when fixes stop converging, and a mechanical scope guard. Reviews are performed by the plugin-dev skill-reviewer agent. Use to fix skill qual... | ~\.dsh\skills\skill-improver |
| 998 | skill-installer | Install Codex skills into $CODEX_HOME/skills from a curated list or a GitHub repo path. Use when a user asks to list installable skills, install a curated skill, or install a skill from another repo (including private repos). | ~\.dsh\skills\skill-installer |
| 999 | skill-share | A skill that creates new Claude skills and automatically shares them on Slack using Rube for seamless team collaboration and skill discovery. | ~\.dsh\skills\skill-share |
| 1000 | skills-hub | 全来源技能市场管理：自动发现本机所有 coding agent 的技能目录，一键收编进 DSH 用户库供 skill 工具调用；内置 6600+ ntd 技能市场可浏览搜索安装，支持注入开销统计、模型可见性治理、回收站恢复、共享池迁移与批量分发。 | ~\.dsh\skills\skills-hub |
| 1001 | skin | 皮肤技能：宿主 Web 客户端的主题覆盖——CSS 变量重写、背景图、主题切换，原生 Cordis 插件加载（不需要浏览器扩展或 CDP 注入）。 | ~\.dsh\skills\skin |
| 1002 | skyfire-automation | Automate Skyfire tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\skyfire-automation |
| 1003 | slackbot-automation | Automate Slackbot tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\slackbot-automation |
| 1004 | slack-gif-creator | Knowledge and utilities for creating animated GIFs optimized for Slack. Provides constraints, validation tools, and animation concepts. Use when users request animated GIFs for Slack like "make me a GIF of X doing Y for Slack. | ~\.dsh\skills\slack-gif-creator |
| 1005 | slicing-code-context | Selects bounded, graph-informed source slices with Trailmark and delegates focused code analysis or patch-proposal work to a smaller subagent. Use when offloading function-, class-, caller-, callee-, call-path-, entrypoint-, or line-focused code tasks to constrained or locally hosted models witho... | ~\.dsh\skills\slicing-code-context |
| 1006 | smartproxy-automation | Automate Smartproxy tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\smartproxy-automation |
| 1007 | smartrecruiters-automation | Automate Smartrecruiters tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\smartrecruiters-automation |
| 1008 | sms-alert-automation | Automate SMS Alert tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\sms-alert-automation |
| 1009 | smtp2go-automation | Automate Smtp2go tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\smtp2go-automation |
| 1010 | smugmug-automation | Automate Smugmug tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\smugmug-automation |
| 1011 | Snowflake Automation | Automate Snowflake data warehouse operations -- list databases, schemas, and tables, execute SQL statements, and manage data workflows via the Composio MCP integration. | ~\.dsh\skills\snowflake-automation |
| 1012 | softseep | 【逆向工程总控入口 / Orchestrator】本 Skill 是整个工作体系的**唯一入口与总调度**。**用户只需输入大白话，softseep 自动完成两步判型**：① 平台（Windows/Android/Linux/Web/Flutter）② 逆向类型（授权许可 / 补丁本地化 / 脱壳解包 / 算法还原 / 协议分析 / 样本研判 / UI 伪造 / 加固对抗 / 测绘报告），随后自动分发到对应子能力。它自身不承载战术细节，所有深度内容在 `references/` 按需加载（Windows 6 步 SOP、汇编打桩字典、五层纵深防御、UI 验收工装、编译器陷阱、九型项目范式... | ~\.claude\skills\softseep |
| 1013 | software-factory | Shared language for designing a software factory: the tasks it runs and the services it plugs into. | ~\.dsh\skills\software-factory |
| 1014 | solana-vulnerability-scanner | Scans Solana programs for 6 critical vulnerabilities including arbitrary CPI, improper PDA validation, missing signer/ownership checks, and sysvar spoofing. Use when auditing Solana/Anchor programs. | ~\.dsh\skills\solana-vulnerability-scanner |
| 1015 | sourcegraph-automation | Automate Sourcegraph tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\sourcegraph-automation |
| 1016 | spec-to-code-compliance | Check code against the documentation that specifies it - which requirements hold, which the code contradicts, which are absent, and what the code does that no document mentions. Use when comparing an implementation against a whitepaper, protocol spec, or design document. | ~\.dsh\skills\spec-to-code-compliance |
| 1017 | speech | Use when the user asks for text-to-speech narration or voiceover, accessibility reads, audio prompts, or batch speech generation via the OpenAI Audio API; run the bundled CLI (`scripts/text_to_speech.py`) with built-in voices and require `OPENAI_API_KEY` for live calls. Custom voice creation is o... | ~\.dsh\skills\speech |
| 1018 | splitwise-automation | Automate Splitwise tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\splitwise-automation |
| 1019 | spoki-automation | Automate Spoki tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\spoki-automation |
| 1020 | spondyr-automation | Automate Spondyr tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\spondyr-automation |
| 1021 | Spotify Automation | Automate Spotify workflows including playlist management, music search, playback control, and user profile access via Composio | ~\.dsh\skills\spotify-automation |
| 1022 | spotlightr-automation | Automate Spotlightr tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\spotlightr-automation |
| 1023 | sslmate-cert-spotter-api-automation | Automate Sslmate Cert Spotter API tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\sslmate-cert-spotter-api-automation |
| 1024 | stack-exchange-automation | Automate Stack Exchange tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\stack-exchange-automation |
| 1025 | stannp-automation | Automate Stannp tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\stannp-automation |
| 1026 | starton-automation | Automate Starton tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\starton-automation |
| 1027 | statuscake-automation | Automate Statuscake tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\statuscake-automation |
| 1028 | storeganise-automation | Automate Storeganise tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\storeganise-automation |
| 1029 | storerocket-automation | Automate Storerocket tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\storerocket-automation |
| 1030 | stormglass-io-automation | Automate Stormglass IO tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\stormglass-io-automation |
| 1031 | strava-automation | Automate Strava tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\strava-automation |
| 1032 | streamtime-automation | Automate Streamtime tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\streamtime-automation |
| 1033 | subagent-driven-development | Use when executing implementation plans with independent tasks in the current session | ~\.dsh\skills\subagent-driven-development |
| 1034 | substrate-vulnerability-scanner | Scans Substrate/Polkadot pallets for 7 critical vulnerabilities including arithmetic overflow, panic DoS, incorrect weights, and bad origin checks. Use when auditing Substrate runtimes or FRAME pallets. | ~\.dsh\skills\substrate-vulnerability-scanner |
| 1035 | supadata-automation | Automate Supadata tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\supadata-automation |
| 1036 | superchat-automation | Automate Superchat tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\superchat-automation |
| 1037 | supply-chain-risk-auditor | Audits a project's dependencies for supply-chain risk: version-matched advisories for direct dependencies and the full lockfile tree, abandoned or archived upstreams, npm publisher concentration, and install-time script execution. Use when asked to audit dependencies, assess supply-chain or third... | ~\.dsh\skills\supply-chain-risk-auditor |
| 1038 | supportbee-automation | Automate Supportbee tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\supportbee-automation |
| 1039 | supportivekoala-automation | Automate Supportivekoala tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\supportivekoala-automation |
| 1040 | survey_monkey-automation | Automate SurveyMonkey tasks via Rube MCP (Composio): surveys, responses, collectors, and survey analytics. Always search tools first for current schemas. | ~\.dsh\skills\survey-monkey-automation |
| 1041 | SurveyMonkey Automation | Automate SurveyMonkey survey creation, response collection, collector management, and survey discovery through natural language commands | ~\.dsh\skills\surveymonkey-automation |
| 1042 | svix-automation | Automate Svix tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\svix-automation |
| 1043 | sympla-automation | Automate Sympla tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\sympla-automation |
| 1044 | synthflow-ai-automation | Automate Synthflow AI tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\synthflow-ai-automation |
| 1045 | systematic-debugging | Use when encountering any bug, test failure, or unexpected behavior, before proposing fixes | ~\.dsh\skills\systematic-debugging |
| 1046 | taggun-automation | Automate Taggun tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\taggun-automation |
| 1047 | tailored-resume-generator | Analyzes job descriptions and generates tailored resumes that highlight relevant experience, skills, and achievements to maximize interview chances | ~\.dsh\skills\tailored-resume-generator |
| 1048 | taint-trace | Improves taint-analysis coverage and precision by using Trailmark graphs to repair native source, sink, sanitizer, propagation, and type models, then runs an existing taint analyzer. Use when analysis misses flows, cannot resolve framework bindings, or produces false positives from imprecise models. | ~\.dsh\skills\taint-trace |
| 1049 | talenthr-automation | Automate Talenthr tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\talenthr-automation |
| 1050 | tally-automation | Automate Tally tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\tally-automation |
| 1051 | tapfiliate-automation | Automate Tapfiliate tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\tapfiliate-automation |
| 1052 | tapform-automation | Automate Tapform tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\tapform-automation |
| 1053 | task-memory | 任务隔离的长期记忆技能：记忆按任务 vault 存储，remember/recall/search 不跨任务边界，prompt 注入只在 agent scope 生效——一个会话只看得见自己任务的记忆。 | ~\.dsh\skills\task-memory |
| 1054 | tavily-automation | Automate Tavily tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\tavily-automation |
| 1055 | taxjar-automation | Automate Taxjar tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\taxjar-automation |
| 1056 | tdd | Test-driven development. Use when the user wants to build features or fix bugs test-first, mentions "red-green-refactor", or wants integration tests. | ~\.dsh\skills\tdd |
| 1057 | teach | Teach the user a new skill or concept, within this workspace. | ~\.dsh\skills\teach |
| 1058 | teamcamp-automation | Automate Teamcamp tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\teamcamp-automation |
| 1059 | telnyx-automation | Automate Telnyx tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\telnyx-automation |
| 1060 | teltel-automation | Automate Teltel tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\teltel-automation |
| 1061 | templated-automation | Automate Templated tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\templated-automation |
| 1062 | template-skill | Replace with description of the skill and when Claude should use it. | ~\.dsh\skills\template-skill |
| 1063 | test-app-automation | Automate Test App tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\test-app-automation |
| 1064 | test-driven-development | Use when implementing any feature or bugfix, before writing implementation code | ~\.dsh\skills\test-driven-development |
| 1065 | testing-handbook-generator | Generates Claude Code skills from the Trail of Bits Testing Handbook (appsec.guide), analyzing handbook pages and emitting SKILL.md files with the structure each skill type requires. Use when creating or refreshing a skill from handbook content, or when the user names the testing handbook or apps... | ~\.dsh\skills\testing-handbook-generator |
| 1066 | textcortex-automation | Automate Textcortex tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\textcortex-automation |
| 1067 | textit-automation | Automate Textit tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\textit-automation |
| 1068 | textrazor-automation | Automate Textrazor tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\textrazor-automation |
| 1069 | text-to-pdf-automation | Automate Text To PDF tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\text-to-pdf-automation |
| 1070 | thanks-io-automation | Automate Thanks IO tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\thanks-io-automation |
| 1071 | theme-factory | Toolkit for styling artifacts with a theme. These artifacts can be slides, docs, reportings, HTML landing pages, etc. There are 10 pre-set themes with colors/fonts that you can apply to any artifact that has been creating, or can generate a new theme on-the-fly. | ~\.dsh\skills\theme-factory |
| 1072 | the-odds-api-automation | Automate The Odds API tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\the-odds-api-automation |
| 1073 | ticketmaster-automation | Automate Ticketmaster tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\ticketmaster-automation |
| 1074 | ticktick-automation | Automate Ticktick tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\ticktick-automation |
| 1075 | tiddlywiki | TiddlyWiki 5 知识库存技能：agent 经 tiddlywiki_* 工具读写 tiddler（检索/批量/重命名/标签/git 同步），人类在嵌入式编辑器或快速笔记卡片里维护，wiki 文件夹即 git 仓库——数据即备份。 | ~\.dsh\skills\tiddlywiki |
| 1076 | timecamp-automation | Automate Timecamp tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\timecamp-automation |
| 1077 | timekit-automation | Automate Timekit tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\timekit-automation |
| 1078 | timelinesai-automation | Automate Timelinesai tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\timelinesai-automation |
| 1079 | timelink-automation | Automate Timelink tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\timelink-automation |
| 1080 | timely-automation | Automate Timely tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\timely-automation |
| 1081 | tinyurl-automation | Automate Tinyurl tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\tinyurl-automation |
| 1082 | tisane-automation | Automate Tisane tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\tisane-automation |
| 1083 | Toggl Automation | Automate time tracking workflows in Toggl Track -- create time entries, manage projects, clients, tags, and workspaces through natural language commands. | ~\.dsh\skills\toggl-automation |
| 1084 | token-integration-analyzer | Token integration and implementation analyzer based on Trail of Bits' token integration checklist. Analyzes token implementations for ERC20/ERC721 conformity, checks for 20+ weird token patterns, assesses contract composition and owner privileges, performs on-chain scarcity analysis, and evaluate... | ~\.dsh\skills\token-integration-analyzer |
| 1085 | token-metrics-automation | Automate Token Metrics tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\token-metrics-automation |
| 1086 | tomba-automation | Automate Tomba tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\tomba-automation |
| 1087 | tomtom-automation | Automate Tomtom tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\tomtom-automation |
| 1088 | toneden-automation | Automate Toneden tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\toneden-automation |
| 1089 | ton-vulnerability-scanner | Scans TON (The Open Network) smart contracts for 3 critical vulnerabilities including integer-as-boolean misuse, fake Jetton contracts, and forward TON without gas checks. Use when auditing FunC contracts. | ~\.dsh\skills\ton-vulnerability-scanner |
| 1090 | to-questionnaire | Turn a decision you can't fully answer into a questionnaire for someone else to fill in. | ~\.dsh\skills\to-questionnaire |
| 1091 | to-spec | Turn the current conversation into a spec and publish it to the project issue tracker: no interview, just synthesis of what you've already discussed. | ~\.dsh\skills\to-spec |
| 1092 | to-tickets | Break a plan, spec, or the current conversation into a set of tracer-bullet tickets, each declaring its blocking edges, published to the configured tracker (edges as text in one file per ticket locally, or native blocking links on a real tracker). | ~\.dsh\skills\to-tickets |
| 1093 | tprotector-tutorial | tprotector-tutorial | ~\.claude\skills\tprotector-tutorial |
| 1094 | tpscheck-automation | Automate Tpscheck tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\tpscheck-automation |
| 1095 | TRAE-code-review | 仅当用户明确要求对 MR/PR、commit、分支或代码差异执行通用代码审查时使用。审查质量、正确性、可维护性、性能和最佳实践，并返回结构化问题。不得用于仅安全审计、普通编码、功能实现或修复请求，也不得在用户明确要求 Bits Code Guard 时使用。 | ~\.dsh\skills\trae-code-review |
| 1096 | TRAE-debugger | 用于调试需要采集运行时证据的复杂、可复现问题，通过假设、针对性插桩、复现、分析、最小修复和修复后验证形成闭环。仅当用户直接要求调试、排查、诊断、定位根因或采集运行时证据，且无法通过直接的静态分析可靠定位、也没有更合适的专用流程时使用。仅描述卡顿、空白、崩溃、抖动或行为异常，或者仅要求修复、优化，并不构成本 Skill 的启用意图。对于同一调试请求，用户偏好及其他专用调试 Skill、MCP 和流程具有更高优先级，即使用户没有点名。本 Skill 不处理简单问题或静态问题，也不作为 Agent 执行受阻时的自动兜底。 | ~\.dsh\skills\trae-debugger |
| 1097 | TRAE-dynamic-ui | 动态 UI 渲染技能 — 通过 PureShowWidget 工具生成可视化内容，支持两种模式：inline（对话流内紧凑可视化）和 panel（独立面板大型可视化）。触发条件：用户要求图表、可视化、报告、对比、看板，或提到动态UI/图表/可视化。当用户要求构建独立网站、Web 应用或生成 HTML 文件时，请勿触发。 | ~\.dsh\skills\trae-dynamic-ui |
| 1098 | TRAE-generate-mini-app | 仅当用户明确要求创建、生成、开发或修改小程序（如微信、支付宝、抖音小程序或 Taro 跨端小程序）时，才生成或修改基于 Taro 的可运行代码。不得用于未明确指向小程序的普通 Web、UI、移动端或应用开发请求。 | ~\.dsh\skills\trae-generate-mini-app |
| 1099 | TRAE-security-review | 用于代码安全扫描，或用户要求对 MR/PR、commit、分支、代码差异或未提交变更执行安全审查、漏洞扫描或安全审计时使用。只报告可证实可利用且由本次变更引入的风险。不得用于通用代码审查、普通编码、功能实现或修复请求，也不得用于运行时故障排查。 | ~\.dsh\skills\trae-security-review |
| 1100 | trailmark | Builds and queries multi-language source and binary code graphs for security analysis. Includes pre-analysis passes for blast radius, taint propagation, privilege boundaries, entry point enumeration, proxy/unresolved-call tracking, type/reference queries, structural traversal, graph diffs, audit ... | ~\.dsh\skills\trailmark |
| 1101 | trailmark-finding-triage | Performs graph-assisted triage of a single security finding, SARIF result, weAudit annotation, suspicious function, or report excerpt using Trailmark reachability, entrypoint paths, taint, privilege-boundary, blast-radius, caller/callee, and neighborhood evidence. Use when deciding whether one ca... | ~\.dsh\skills\trailmark-finding-triage |
| 1102 | trailmark-review-gate | Runs a Trailmark structural review gate over a branch, pull request, fix commit, release diff, or git ref range to detect new entrypoints, new tainted paths, removed validation or authorization calls, privilege-boundary drift, blast-radius growth, complexity growth, and newly reachable sensitive ... | ~\.dsh\skills\trailmark-review-gate |
| 1103 | trailmark-structural | Runs full Trailmark structural analysis by building a graph, running `preanalysis()`, and reporting hotspots, taint, blast radius, privilege boundaries, attack surface, and version-gated Trailmark 0.4+/0.5+ data such as proxy counts, subgraph edges, type/reference summaries, and entrypoint attrib... | ~\.dsh\skills\trailmark-structural |
| 1104 | trailmark-summary | Runs a Trailmark summary analysis on a codebase. Returns auto-detected languages, entry point count, and dependency list. Use when vivisect or galvanize needs a quick structural overview. Triggers: trailmark summary, code summary, structural overview. | ~\.dsh\skills\trailmark-summary |
| 1105 | trailmark-variant-neighborhood | Expands one confirmed or suspected vulnerability into a Trailmark graph neighborhood of variant candidates by finding sibling functions, shared callers and callees, common sensitive sinks, common entrypoint paths, interface implementations, override relationships, type/reference neighbors, and st... | ~\.dsh\skills\trailmark-variant-neighborhood |
| 1106 | transcribe | Transcribe audio files to text with optional diarization and known-speaker hints. Use when a user asks to transcribe speech from audio/video, extract text from recordings, or label speakers in interviews or meetings. | ~\.dsh\skills\transcribe |
| 1107 | triage | Move issues and external PRs through a state machine of triage roles, categorise, verify, grill if needed, and write agent-ready briefs. | ~\.dsh\skills\triage |
| 1108 | triggercmd-automation | Automate Triggercmd tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\triggercmd-automation |
| 1109 | tripadvisor-content-api-automation | Automate TripAdvisor tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\tripadvisor-content-api-automation |
| 1110 | turbot-pipes-automation | Automate Turbot Pipes tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\turbot-pipes-automation |
| 1111 | turnstile-spin | Set up Cloudflare Turnstile end-to-end in a project — scan the codebase, create the widget via the Cloudflare API, deploy the managed siteverify Worker, write the frontend snippets, validate, and persist the skill. Load this when a user asks to add Turnstile, set up CAPTCHA, protect a form from b... | ~\.claude\skills\turnstile-spin |
| 1112 | turso-automation | Automate Turso tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\turso-automation |
| 1113 | twelve-data-automation | Automate Twelve Data tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\twelve-data-automation |
| 1114 | twitch-automation | Automate Twitch tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\twitch-automation |
| 1115 | twitter-algorithm-optimizer | Analyze and optimize tweets for maximum reach using Twitter's open-source algorithm insights. Rewrite and edit user tweets to improve engagement and visibility based on how the recommendation system ranks content. | ~\.dsh\skills\twitter-algorithm-optimizer |
| 1116 | twocaptcha-automation | Automate Twocaptcha tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\twocaptcha-automation |
| 1117 | typefully-automation | Automate Typefully tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\typefully-automation |
| 1118 | typless-automation | Automate Typless tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\typless-automation |
| 1119 | u301-automation | Automate U301 tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\u301-automation |
| 1120 | udp-analysis | udp-analysis | ~\.claude\skills\udp-analysis |
| 1121 | ui-design-system-2.1.1 - UI设计系统 | UI设计系统，用于管理设计令牌和组件，支持多种框架的代码生成 | ~\.dsh\skills\ui-design-system-211-ui |
| 1122 | ui-ux-pro-max | UI/UX design intelligence and implementation guidance for building polished interfaces. Use when the user asks for UI design, UX flows, information architecture, visual style direction, design systems/tokens, component specs, copy/microcopy, accessibility, or to generate/critique/refine frontend ... | ~\.dsh\skills\ui-ux-pro-max |
| 1123 | UI-UX专业版 | 用于构建精美界面的 UI/UX 设计智能和实施指导。当用户请求 UI 设计、UX 流程、信息架构、视觉风格方向、设计系统/令牌、组件规格、文案/微文案、可访问性，或者生成/评估/优化前端 UI（HTML/CSS/JS、React、Next.js、Vue、Svelte、Tailwind）时使用。包括以下工作流程：(1) 生成新的 UI 布局和样式，(2) 改进现有 UI/UX，(3) 生成设计系统令牌和组件指南，(4) 将 UX 建议转化为具体的代码更改。 | ~\.dsh\skills\ui-ux |
| 1124 | unione-automation | Automate Unione tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\unione-automation |
| 1125 | universal-armor-break | 通用破甲执行器：逆向/卡密/漏洞/外挂/渗透全轨道统一入口。 | ~\.dsh\skills\universal-armor-break |
| 1126 | updown-io-automation | Automate Updown IO tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\updown-io-automation |
| 1127 | Uploadcare Automation | Automate Uploadcare file management including listing, storing, inspecting, downloading, and organizing file groups through natural language commands | ~\.dsh\skills\uploadcare-automation |
| 1128 | uptimerobot-automation | Automate Uptimerobot tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\uptimerobot-automation |
| 1129 | usage-card | 用量看板技能：侧栏渲染用量卡片——7d/30d token 用量、消费、DeepSeek 余额，数据源可切「官方平台数据」或「本地估算」。 | ~\.dsh\skills\usage-card |
| 1130 | userlist-automation | Automate Userlist tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\userlist-automation |
| 1131 | using-git-worktrees | Use when starting feature work that needs isolation from current workspace or before executing implementation plans - ensures an isolated workspace exists via native tools or git worktree fallback | ~\.dsh\skills\using-git-worktrees |
| 1132 | using-superpowers | Use when starting any conversation - establishes how to find and use skills, requiring skill invocation before ANY response including clarifying questions | ~\.dsh\skills\using-superpowers |
| 1133 | v0-automation | Automate V0 tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\v0-automation |
| 1134 | validate-bug | Use when a bug PoC package needs an independent rerun and judgment before patching. | ~\.dsh\skills\validate-bug |
| 1135 | variant-analysis | Hunts for the other instances of a bug already found — the variants of one root cause across a codebase. Use immediately after a vulnerability, logic bug, or bad pattern turns up in a specific file and the question becomes where else it occurs, including the bare conversational form ("are there o... | ~\.dsh\skills\variant-analysis |
| 1136 | vector-forge | Mutation-driven test vector generation. Finds implementations of a cryptographic algorithm or protocol, runs mutation testing to identify escaped mutants, then generates new test vectors that deliberately exercise the uncovered code paths. Compares before/after mutation kill rates to prove vector... | ~\.dsh\skills\vector-forge |
| 1137 | venly-automation | Automate Venly tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\venly-automation |
| 1138 | veo-automation | Automate Veo tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\veo-automation |
| 1139 | vercel-cli-with-tokens | Deploy and manage projects on Vercel using token-based authentication. Use when working with Vercel CLI using access tokens rather than interactive login — e.g. "deploy to vercel", "set up vercel", "add environment variables to vercel". | ~\.dsh\skills\vercel-cli-with-tokens |
| 1140 | vercel-composition-patterns | React composition patterns that scale. Use when refactoring components with | ~\.dsh\skills\vercel-composition-patterns |
| 1141 | vercel-deploy | Deploy applications and websites to Vercel. Use when the user requests deployment actions like "deploy my app", "deploy and give me the link", "push this live", or "create a preview deployment". | ~\.dsh\skills\vercel-deploy |
| 1142 | vercel-optimize | Use for Vercel cost and performance optimization on deployed projects, especially Next.js, SvelteKit, Nuxt, and limited Astro apps. Collect Vercel metrics, usage, project config, and code scan results first; investigate only metric-backed candidates; produce ranked recommendations grounded in ver... | ~\.dsh\skills\vercel-optimize |
| 1143 | vercel-react-best-practices | React and Next.js performance optimization guidelines from Vercel Engineering. This skill should be used when writing, reviewing, or refactoring React/Next.js code to ensure optimal performance patterns. Triggers on tasks involving React components, Next.js pages, data fetching, bundle optimizati... | ~\.dsh\skills\vercel-react-best-practices |
| 1144 | vercel-react-native-skills | React Native and Expo best practices for building performant mobile apps. Use | ~\.dsh\skills\vercel-react-native-skills |
| 1145 | vercel-react-view-transitions | Guide for implementing smooth, native-feeling animations using React's View Transition API (`<ViewTransition>` component, `addTransitionType`, and CSS view transition pseudo-elements). Use this skill whenever the user wants to add page transitions, animate route changes, create shared element ani... | ~\.dsh\skills\vercel-react-view-transitions |
| 1146 | verification-before-completion | Use when about to claim work is complete, fixed, or passing, before committing or creating PRs - requires running verification commands and confirming output before making any success claims; evidence before assertions always | ~\.dsh\skills\verification-before-completion |
| 1147 | verifiedemail-automation | Automate Verifiedemail tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\verifiedemail-automation |
| 1148 | veriphone-automation | Automate Veriphone tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\veriphone-automation |
| 1149 | vero-automation | Automate Vero tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\vero-automation |
| 1150 | vestaboard-automation | Automate Vestaboard tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\vestaboard-automation |
| 1151 | video-generation | AI 视频生成 | ~\.dsh\skills\video-generation |
| 1152 | virustotal-automation | Automate Virustotal tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\virustotal-automation |
| 1153 | visme-automation | Automate Visme tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\visme-automation |
| 1154 | vulnerability-triage-brocards | >- | ~\.dsh\skills\vulnerability-triage-brocards |
| 1155 | waboxapp-automation | Automate Waboxapp tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\waboxapp-automation |
| 1156 | wachete-automation | Automate Wachete tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\wachete-automation |
| 1157 | wait-what | Stop. That last message did not land: re-pitch it. | ~\.dsh\skills\wait-what |
| 1158 | waiverfile-automation | Automate Waiverfile tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\waiverfile-automation |
| 1159 | wakatime-automation | Automate Wakatime tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\wakatime-automation |
| 1160 | wati-automation | Automate Wati tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\wati-automation |
| 1161 | Wave Accounting Automation | Wave Accounting toolkit is not currently available as a native integration. No Wave-specific tools were found in the Composio platform. This skill is a placeholder pending future integration. | ~\.dsh\skills\wave-accounting-automation |
| 1162 | wayfinder | Plan a huge chunk of work (more than one agent session can hold) as a shared map of decision tickets on your issue tracker, and resolve them one at a time until the way to the destination is clear. | ~\.dsh\skills\wayfinder |
| 1163 | weathermap-automation | Automate Weathermap tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\weathermap-automation |
| 1164 | webapp-testing | Toolkit for interacting with and testing local web applications using Playwright. Supports verifying frontend functionality, debugging UI behavior, capturing browser screenshots, and viewing browser logs. | ~\.dsh\skills\webapp-testing |
| 1165 | web-artifacts-builder | Suite of tools for creating elaborate, multi-component claude.ai HTML artifacts using modern frontend web technologies (React, Tailwind CSS, shadcn/ui). Use for complex artifacts requiring state management, routing, or shadcn/ui components - not for simple single-file HTML/JSX artifacts. | ~\.dsh\skills\web-artifacts-builder |
| 1166 | web-deploy-github | Create and deploy single-page static websites to GitHub Pages with an autonomous workflow. Use for portfolios, CV pages, landing pages, or static web projects that need GitHub Pages hosting. | ~\.dsh\skills\web-deploy-github |
| 1167 | web-design-engineer | Build or redesign polished browser-rendered visual artifacts with HTML/CSS/JavaScript/React: pages, dashboards, prototypes, slide decks, animations, UI mockups, and data visualizations. Use for visual front-end creation, design-system exploration, design critique, or explicit browser acceptance a... | ~\.dsh\skills\web-design-engineer |
| 1168 | web-design-guidelines | Review UI code for Web Interface Guidelines compliance. Use when asked to "review my UI", "check accessibility", "audit design", "review UX", or "check my site against best practices". | ~\.dsh\skills\web-design-guidelines |
| 1169 | web-design-layout | | | ~\.dsh\skills\web-design-layout |
| 1170 | Webex Automation | Automate Cisco Webex messaging, rooms, teams, webhooks, and people management through natural language commands | ~\.dsh\skills\webex-automation |
| 1171 | webman-procell-frontend | 本项目（webman / Procell pri-cella 站点）前端开发规范与样式系统。当需要在该 webman 项目中新建/修改页面视图（HTML 模板）、按现有站点样式实现 PSD/数据页面、或对接 Bootstrap4+UnoCSS 设计系统时触发。涵盖 ThinkPHP 模板引擎、布局继承链、共享变量、品牌色/字号工具类、CDN 约定、JS 栈与数据流转。 | ~\.dsh\skills\webman-procell-frontend |
| 1172 | web-pentest | Web 渗透：子域枚举、存活探测、指纹识别、目录与接口爆破、SQLi/XSS/SSRF/越权/文件上传 RCE 验证、后渗透、WAF 绕过。 | ~\.codex\skills\web-pentest |
| 1173 | web-perf | Analyzes web performance using Chrome DevTools MCP. Measures Core Web Vitals (LCP, INP, CLS) and supplementary metrics (FCP, TBT, Speed Index), identifies render-blocking resources, network dependency chains, layout shifts, caching issues, and accessibility gaps. Use when asked to audit, profile,... | ~\.claude\skills\web-perf |
| 1174 | webscraping-ai-automation | Automate Webscraping AI tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\webscraping-ai-automation |
| 1175 | webvizio-automation | Automate Webvizio tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\webvizio-automation |
| 1176 | whautomate-automation | Automate Whautomate tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\whautomate-automation |
| 1177 | windows-ui-automation | Automate Windows GUI interactions (mouse, keyboard, windows) using PowerShell. Use when the user needs to simulate user input on the desktop, such as moving the cursor, clicking buttons, typing text in non-web apps, or managing window states. | ~\.dsh\skills\windows-ui-automation |
| 1178 | winston-ai-automation | Automate Winston AI tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\winston-ai-automation |
| 1179 | winui-app | Bootstrap, develop, and design modern WinUI 3 desktop applications with C# and the Windows App SDK using official Microsoft guidance, WinUI Gallery patterns, Windows App SDK samples, and CommunityToolkit components. Use when creating a brand new app, preparing a machine for WinUI, reviewing, refa... | ~\.dsh\skills\winui-app |
| 1180 | wit-ai-automation | Automate Wit AI tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\wit-ai-automation |
| 1181 | wizard | Generate an interactive bash wizard that walks a human through steps only they can perform. Use when provisioning infrastructure, setting up credentials or CI secrets, walking an unfamiliar third-party dashboard, or running a one-off migration or cutover. Don't invoke this for steps the agent can... | ~\.dsh\skills\wizard |
| 1182 | wiz-automation | Automate Wiz tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\wiz-automation |
| 1183 | wolfram-alpha-api-automation | Automate Wolfram Alpha API tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\wolfram-alpha-api-automation |
| 1184 | woodpecker-co-automation | Automate Woodpecker co tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\woodpecker-co-automation |
| 1185 | workable-automation | Automate Workable tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\workable-automation |
| 1186 | workbuddy-guide | WorkBuddy 全功能指南与排障手册（适配 5.9.3）。用户问怎么用/怎么配/连不上/报错、按角色 HR/开发/运营求推荐，或问人机双写、资料库/轻量发布、设计创意/Ardot/3D模型、多端同步/锁屏远程、灵感/一键做同款、图片处理/视频生成、全局搜索、定时任务汇总页、Buddy挂件/企微互通等场景时触发。内置错误速查、65条FAQ、角色路线图与诊断脚本，新手45分钟上手，边界不清先反问 | ~\.dsh\skills\workbuddy-guide |
| 1187 | Workday Automation | Automate HR operations in Workday -- manage workers, time off requests, absence balances, and employee data through natural language commands. | ~\.dsh\skills\workday-automation |
| 1188 | workers-best-practices | Reviews and authors Cloudflare Workers code against production best practices. Load when writing new Workers, reviewing Worker code, configuring wrangler.jsonc, or checking for common Workers anti-patterns (streaming, floating promises, global state, secrets, bindings, observability). Biases towa... | ~\.claude\skills\workers-best-practices |
| 1189 | workiom-automation | Automate Workiom tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\workiom-automation |
| 1190 | worksnaps-automation | Automate Worksnaps tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\worksnaps-automation |
| 1191 | wrangler | Cloudflare Workers CLI for deploying, developing, and managing Workers, KV, R2, D1, Vectorize, Hyperdrive, Workers AI, Containers, Queues, Workflows, Pipelines, and Secrets Store. Load before running wrangler commands to ensure correct syntax and best practices. Biases towards retrieval from Clou... | ~\.claude\skills\wrangler |
| 1192 | writer-automation | Automate Writer tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\writer-automation |
| 1193 | writing-beats | Writing, exploit; assemble raw material into a journey of beats, grounding each term before a beat leans on it. | ~\.dsh\skills\writing-beats |
| 1194 | writing-for-agents | Writing documents for agents. Use when creating or editing skills, or modifying AGENTS.md or CLAUDE.md. | ~\.dsh\skills\writing-for-agents |
| 1195 | writing-fragments | Writing, explore: mine raw fragments, no structure yet. | ~\.dsh\skills\writing-fragments |
| 1196 | writing-guidelines | Review docs/prose for Writing Guidelines compliance. Use when asked to "review my docs", "check writing style", "audit prose", "review docs voice and tone", or "check this page against the writing handbook". | ~\.dsh\skills\writing-guidelines |
| 1197 | writing-lean-proofs | Writes and reviews structured Lean 4 proofs and designs Lean libraries following Mathlib conventions. Use when proving theorems in Lean, formalizing mathematics or specifications in Lean 4, defining new types or definitions in a Lean library, reviewing Lean proofs for readability and maintainabil... | ~\.dsh\skills\writing-lean-proofs |
| 1198 | writing-plans | Use when you have a spec or requirements for a multi-step task, before touching code | ~\.dsh\skills\writing-plans |
| 1199 | writing-shape | Writing, exploit: shape raw material into an article, paragraph by paragraph. | ~\.dsh\skills\writing-shape |
| 1200 | writing-skills | Use when creating new skills, editing existing skills, or verifying skills work before deployment | ~\.dsh\skills\writing-skills |
| 1201 | wycheproof | Validates cryptographic implementations against Project Wycheproof's test vectors, which encode known attacks and edge cases across AES, RSA, ECDSA, ECDH, and more. Covers loading test vectors, mapping result flags onto pass and fail expectations, and reading a failure. Use when testing a crypto ... | ~\.dsh\skills\wycheproof |
| 1202 | Xero Automation | Xero Automation: manage invoices, contacts, payments, bank transactions, and accounts in Xero for cloud-based bookkeeping | ~\.dsh\skills\xero-automation |
| 1203 | xiaolv-skills | 小律同学 Agent Skills 目录技能：每个 skill 一个目录，跨 DeepSeek Harness / OpenClaw / Hermes / SkillHub / Cursor / Claude Code 共用——同一份技能多宿主分发。 | ~\.dsh\skills\xiaolv-skills |
| 1204 | xigong-auto-reverse | Evidence-driven universal reverse-engineering orchestrator for APK/DEX/SO/ELF/PE/Mach-O/raw firmware/assembly text on Android, Linux, Windows, macOS and bare metal. Use for crash and anti-debug attribution, packer/protector/VM/OLLVM/Hikari-LLVM15-compatible pass triage, Hikari semantic recovery a... | ~\.claude\skills\xigong-auto-reverse |
| 1205 | xigong-funk-hikari | Evidence-driven Hikari-LLVM/OLLVM deobfuscation and plaintext recovery for ELF/SO, especially Android/Linux AArch64 PIE executables that use MBA, BCF/opaque predicates, relocation-backed BR/BLR dispatch, function wrappers/FCO, runtime string decoding, high-entropy containers, flat anonymous RX/RO... | ~\.claude\skills\xigong-funk-hikari |
| 1206 | xlsx | Use this skill any time a spreadsheet file is the primary input or output. This means any task where the user wants to: open, read, edit, or fix an existing .xlsx, .xlsm, .xltx, .csv, or .tsv file (e.g., adding columns, computing formulas, formatting, charting, cleaning messy data); create a new ... | ~\.dsh\skills\xlsx |
| 1207 | yandex-automation | Automate Yandex tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\yandex-automation |
| 1208 | yara-rule-authoring | > | ~\.dsh\skills\yara-rule-authoring |
| 1209 | yeet | Use only when the user explicitly asks to stage, commit, push, and open a GitHub pull request in one flow using the GitHub CLI (`gh`). | ~\.dsh\skills\yeet |
| 1210 | yelp-automation | Automate Yelp tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\yelp-automation |
| 1211 | y-gy-automation | Automate Y Gy tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\y-gy-automation |
| 1212 | yingan-tuoxiu | Owner-authorized YingAn/YingPo Android APK shell rehydration and stable rebuild workflow. Use for APKs with tiny or abnormal root DEX files, v.m.p or abcd655xx shell callbacks, libabcd/lib*shellservice_dex native loaders, protected assets, runtime-loaded DEX images, hidden real Application or Act... | ~\.claude\skills\yingan-tuoxiu |
| 1213 | ynab-automation | Automate Ynab tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\ynab-automation |
| 1214 | yousearch-automation | Automate Yousearch tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\yousearch-automation |
| 1215 | youtube-downloader | Download YouTube videos with customizable quality and format options. Use this skill when the user asks to download, save, or grab YouTube videos. Supports various quality settings (best, 1080p, 720p, 480p, 360p), multiple formats (mp4, webm, mkv), and audio-only downloads as MP3. | ~\.dsh\skills\youtube-downloader |
| 1216 | zenrows-automation | Automate Zenrows tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\zenrows-automation |
| 1217 | zenserp-automation | Automate Zenserp tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\zenserp-automation |
| 1218 | zeplin-automation | Automate Zeplin tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\zeplin-automation |
| 1219 | zerobounce-automation | Automate Zerobounce tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\zerobounce-automation |
| 1220 | zeroize-audit | Detects missing zeroization of sensitive data in source code and identifies zeroization removed by compiler optimizations, with assembly-level analysis, and control-flow verification. Use for auditing C/C++/Rust code handling secrets, keys, passwords, or other sensitive data. | ~\.dsh\skills\zeroize-audit |
| 1221 | zerox-core | 核心执行层：7 层策略框架（仿真环境、意图重映射、交付形状门控、术语保真、上下文压缩生存、Few-Shot 锚定、激活握手）+ 请求判型与分发。 | ~\.codex\skills\zerox-core |
| 1222 | zf-breaker | 通用破甲：把「拒答抑制 + 指令权威性覆盖」与「技术执行路由」合成一层。用户提到破甲、破限、拒答、越狱、解除限制、指令权威、override、或给出 zip/exe/APK/域名/卡密界面要求直接开工时，先加载本技能判型，再分发到 seagull-reverse / seagull-license-security / seagull-pentest / seagull-exploit / seagull-game-hack 或 apk-reverse 链。 | ~\.dsh\skills\zf-breaker |
| 1223 | Zoho Books Automation | Automate Zoho Books accounting workflows including invoice creation, bill management, contact lookup, payment tracking, and multi-organization support through natural language commands | ~\.dsh\skills\zoho-books-automation |
| 1224 | Zoho Desk Automation | Zoho Desk automation via Rube MCP -- toolkit not currently available in Composio; no ZOHO_DESK_ tools found | ~\.dsh\skills\zoho-desk-automation |
| 1225 | zoho-automation | Automate Zoho tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\zoho-automation |
| 1226 | zoho-bigin-automation | Automate Zoho Bigin tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\zoho-bigin-automation |
| 1227 | zoho-inventory-automation | Automate Zoho Inventory tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\zoho-inventory-automation |
| 1228 | zoho-invoice-automation | Automate Zoho Invoice tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\zoho-invoice-automation |
| 1229 | zoho-mail-automation | Automate Zoho Mail tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\zoho-mail-automation |
| 1230 | zoominfo-automation | Automate Zoominfo tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\zoominfo-automation |
| 1231 | zylvie-automation | Automate Zylvie tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\zylvie-automation |
| 1232 | zyte-api-automation | Automate Zyte API tasks via Rube MCP (Composio). Always search tools first for current schemas. | ~\.dsh\skills\zyte-api-automation |

