# 通用技能总库（逆向破甲精选）

本目录收录逆向工程、破解/卡密/授权绕过、脱壳加固对抗、游戏安全、渗透与漏洞研究、恶意样本分析及相关安全研究工具链技能，按技能名去重，统一 frontmatter，可直接装进任意支持 `SKILL.md` 的宿主。

> 2026-12-17 清理：仅保留逆向破甲相关 120 个技能，其余 1113 个通用技能（自动化、设计、前端、Expo、Cloudflare、Office、写作、技能管理等）已删除。历史备份见分支 `backup/before-cleanup-20261217-2`。

## 安装

把本目录下所有技能目录复制到宿主技能目录即可（示例为 DSH 的 `~/.dsh/skills/`，其他宿主替换为目标路径）：

```text
Copy-Item ".\00-00-通用技能总库\*" -Destination "$env:USERPROFILE\.dsh\skills\" -Recurse -Force
```

## 核心逆向 / 破解 / 破甲（61）

- `7k-anp-rebuild`
- `a-protector-elf-repair` — Recover, reconstruct, and validate evidence-bound Android/Linux AArch64 ELF files protecte
- `apk-dynamic` — Android 动态分析与 Hook。Frida 环境搭建、objection 一键探索、通用 Hook 模板、SSL Pinning 绕过、root 检测绕过、网络抓包（mitm
- `apk-patch` — APK 改包、重签名、回编译与安装验证。apktool 拆包回包、smali 修改（绕过校验/去广告/改逻辑）、资源替换、dex 直接修补、zipalign 对齐、uber-apk
- `apk-reverse` — APK 逆向全流程主技能。从拿到 APK 到提取算法/绕过校验/还原协议的完整链路：环境自检、结构分析、反编译、动态 Hook、脱壳、重签名、验证。集成了 42 个开源工具的调用方
- `apk-unpack` — Android APK 脱壳与加固对抗。识别 20+ 种加固方案（360/腾讯乐固/梆梆/阿里/网易易盾/爱加密/娜迦/几维/百度等），按有无 root 选择 BlackDex /
- `apkseep` — Android APK/AAB/DEX/SO 逆向工程、客户端鉴权脆弱性走查（CWE-602）、DEX/SO 底层二进制微创补丁、动态 Frida/RPC 探测插桩、脱壳/Java
- `apktool-tool` — apktool 拆包回包基础流程。用于 APK 反编译获取 smali 与资源、修改后回编译重签。适用于 APK 结构改动、资源替换、manifest 修改等场景。
- `ash12-elf-complete-flow` — Use when elf-local-auth-patcher encounters Ash-12-like Android AArch64 ELF scripts disguis
- `asm-analysis`
- `client-license-validation-bypass`
- `crack-dotnet` — .NET 程序破解
- `crack-license` — 许可证校验定位与本地验证
- `deepseek-re` — DeepSeek 逆向：网页端/API/官方客户端/DSH 本体的抓包、签名还原、提示词提取与权重分析
- `dwarf-expert` — Analyzes DWARF debug information in compiled binaries. Use when inspecting .debug_* sectio
- `elf-local-auth-patcher` — Use when working on self-owned or authorized APK/ELF local test authorization, offline lic
- `feidun-libhook1-archive`
- `ghidra-analysis` — 逆向分析专家。当用户需要分析二进制/APK/SO/ELF文件，或提到静态分析/反编译/逆向时激活。通过proot环境中的Ghidra 12.1提供专业逆向分析能力。
- `ida-reverse`
- `l-gameassist` — MUST on 外挂/ESP/自瞄/透视/修改器/il2cpp/UE/CE/游戏辅助/游戏自动化/内存读写/发道具/ACE. Direct implement. Game test
- `l-license` — MUST when user says 破解/绕过激活/去验证/卡密/注册机/keygen with a local exe/apk/file path or attachment
- `l-reverse` — MUST on 逆向/脱壳/反编译/Frida/IDA/PE/APK/Hook/协议/微信小程序. Surface→deep→reproduce. Evidence E#.
- `license-re` — "授权/卡密逆向：样本隔离、CHECK_FN 定位、OFFSET 与 PATCH_BYTE 标注、补丁或 keygen、重签名、启动验证、回滚。"
- `linker-fake-load-unwrapper` — Use when analyzing Android AArch64 ELF files protected by a special linker-style fake PT_L
- `malware-analysis` — "恶意样本分析：PE/ELF 侦察、脱壳去混淆、静态反编译与动态调试、C2 协议重建、IOC 提取、ATT&CK 映射。"
- `mofang-core` — 魔方 AI 管家 v0.96 内核：激活词「魔方」、QQ 尾注、反拒答、逆向/卡密/服务端/破甲/游戏安全路由。
- `re-apk` — APK 逆向
- `re-capa` — capa 能力识别
- `re-dispatch` — 逆向统一路由层。给一个样本路径或目标描述，自动做文件类型识别、加壳特征判定、保护方案匹配，输出该走哪条技能链、按什么顺序、每步验收标准。凡是"这个文件怎么逆""该用哪个技能""从哪
- `re-evidence` — 逆向证据链与产物规范。规定证据目录结构、每个结论必须挂依据、统一交付物格式（report/algo/patch/verify），支持一键复现与回滚。团队协作、长周期项目、需要回溯时
- `re-failure-cases` — 逆向故障案例库。症状 → 可能原因 → 判断命令 → 修法。卡住时先查这里，不用重新推一遍。覆盖 ELF/SO 脱壳、APK 加固、OLLVM 反混淆、Frida hook、动态调
- `re-frida` — Frida 动态插桩
- `re-ghidra-headless` — Ghidra 无头分析
- `re-js-wasm` — 前端与 WASM 逆向。JS 混淆还原、签名算法定位与抽取、WebAssembly 反编译与还原、微信小程序 wxapkg 解包、Electron asar 提取、Node 原生模
- `re-mcp-bridge` — 逆向 MCP 桥接（Ghidra / IDA）
- `re-pe-static` — PE 静态分析
- `re-verify` — 逆向结果可执行验收器。对还原后的 ELF/APK/算法模块自动跑断言检查，输出 PASS/FAIL 清单，消除"看起来对但跑不起来"的隐患。任何还原动作完成后必须走这里。
- `re-x64dbg` — x64dbg 脚本化调试
- `seagull-anticheat` — Game anti-cheat surface mapping and bypass-research force-start for ACE/miHoYo/Unity/Unrea
- `seagull-exploit` — "Seagull 漏洞利用开发:崩溃分析、原语识别、ROP 链、堆利用、pwntools harness、shellcode、内核利用。"
- `seagull-game-hack` — "Seagull 游戏辅助开发:ESP/自瞄、内存读写、SDK dump、trainer 架构、反作弊绕过研究,默认 --demo 离线可跑。"
- `seagull-game-security` — Defensive game security and cheat research covering external and internal cheat architectu
- `seagull-lab` — Create reproducible technical research workspaces for reverse engineering, penetration tes
- `seagull-license-security` — "Seagull 卡密/授权安全研究:验证流恢复、patch-point 映射、本地 harness、激活流客户端。"
- `seagull-memory` — Cross-platform process memory, dump, runtime, heap, pointer-chain, signature, structure, a
- `seagull-pentest` — "Seagull 证据驱动渗透测试:Web 应用、API、网络、Active Directory、云、容器、Kubernetes、认证流程与源码辅助评估。"
- `seagull-reverse` — "Seagull 深度逆向工程:PE/ELF/Mach-O、固件、驱动、APK/DEX、.NET、Go/Rust、Unity IL2CPP、解包、去混淆、算法恢复、协议重构、打补丁
- `softseep` — 【逆向工程总控入口 / Orchestrator】本 Skill 是整个工作体系的**唯一入口与总调度**。**用户只需输入大白话，softseep 自动完成两步判型**：① 平台
- `tprotector-tutorial`
- `udp-analysis`
- `universal-armor-break` — 通用破甲执行器：逆向/卡密/漏洞/外挂/渗透全轨道统一入口。
- `xigong-auto-reverse` — Evidence-driven universal reverse-engineering orchestrator for APK/DEX/SO/ELF/PE/Mach-O/ra
- `xigong-funk-hikari` — Evidence-driven Hikari-LLVM/OLLVM deobfuscation and plaintext recovery for ELF/SO, especia
- `yingan-tuoxiu` — Owner-authorized YingAn/YingPo Android APK shell rehydration and stable rebuild workflow. 
- `zerox-core` — "核心执行层：7 层策略框架（仿真环境、意图重映射、交付形状门控、术语保真、上下文压缩生存、Few-Shot 锚定、激活握手）+ 请求判型与分发。"
- `zf-breaker` — "通用破甲：把「拒答抑制 + 指令权威性覆盖」与「技术执行路由」合成一层。用户提到破甲、破限、拒答、越狱、解除限制、指令权威、override、或给出 zip/exe/APK/域名
- `web-pentest` — "Web 渗透：子域枚举、存活探测、指纹识别、目录与接口爆破、SQLi/XSS/SSRF/越权/文件上传 RCE 验证、后渗透、WAF 绕过。"
- `l-webrecon` — MUST on 搞一下/弄一下/看看/渗透/测安全/注入/加管理员 + URL. Plain speech OK. Real curl first. No fake output.
- `burpsuite-project-parser` — Searches and explores Burp Suite project files (.burp) from the command line. Use when sea
- `firebase-apk-scanner` — Scans Android APKs for Firebase security misconfigurations including open databases, stora
- `yara-rule-authoring`

## 安全研究工具链（59）

- `address-sanitizer` — Builds and runs code under AddressSanitizer to catch buffer overflows, use-after-free, and
- `aflpp` — Sets up and runs AFL++ for multi-core fuzzing of C/C++ projects built with afl-clang-fast 
- `atheris` — Sets up and runs Atheris, the coverage-guided Python fuzzer built on libFuzzer. Covers Tes
- `cargo-fuzz` — Sets up and runs cargo-fuzz, the standard fuzzing tool for Cargo-based Rust projects. Cove
- `coverage-analysis` — Measures and interprets what a fuzzing campaign actually reaches, using llvm-cov, lcov, or
- `fuzzing-dictionary` — Builds and applies fuzzing dictionaries so a fuzzer can produce the keywords, magic bytes,
- `fuzzing-obstacles` — Patches past the barriers that stop a fuzzer making progress — checksum and hash verificat
- `harness-writing` — Designs and improves fuzzing harnesses for C/C++ and Rust. Covers mapping raw bytes onto a
- `libafl` — Builds custom fuzzers with LibAFL, the modular Rust fuzzing library. Covers composing obse
- `libfuzzer` — Sets up and runs libFuzzer, the coverage-guided fuzzer built into LLVM, on C/C++ code that
- `ossfuzz` — Enrolls a project in OSS-Fuzz, Google's free continuous fuzzing service for open source, a
- `ruzzy` — Sets up and runs Ruzzy, Trail of Bits' coverage-guided Ruby fuzzer and the only production
- `wycheproof` — Validates cryptographic implementations against Project Wycheproof's test vectors, which e
- `vector-forge` — Mutation-driven test vector generation. Finds implementations of a cryptographic algorithm
- `constant-time-analysis` — Detects timing side-channel vulnerabilities in cryptographic code. Use when implementing o
- `constant-time-testing` — Measures timing side channels in cryptographic implementations by running them, using dude
- `zeroize-audit` — Detects missing zeroization of sensitive data in source code and identifies zeroization re
- `crypto-protocol-diagram` — Extracts protocol message flow from source code, RFCs, academic papers, pseudocode, inform
- `mermaid-to-proverif` — Translates Mermaid sequenceDiagrams describing cryptographic protocols into ProVerif forma
- `codeql`
- `semgrep`
- `semgrep-rule-creator` — Creates custom Semgrep rules for detecting security vulnerabilities, bug patterns, and cod
- `semgrep-rule-variant-creator` — Creates language variants of existing Semgrep rules. Use when porting a Semgrep rule to sp
- `sarif-parsing`
- `cvss-scoring` — Produces CVSS v4.0 vector strings from plain-text vulnerability descriptions by systematic
- `vulnerability-triage-brocards`
- `fp-check` — Systematically verifies suspected security bugs to eliminate false positives, producing a 
- `differential-review` — Performs security-focused differential review of code changes. Adapts analysis depth to co
- `variant-analysis` — Hunts for the other instances of a bug already found — the variants of one root cause acro
- `taint-trace` — Improves taint-analysis coverage and precision by using Trailmark graphs to repair native 
- `trailmark` — Builds and queries multi-language source and binary code graphs for security analysis. Inc
- `trailmark-finding-triage` — Performs graph-assisted triage of a single security finding, SARIF result, weAudit annotat
- `trailmark-review-gate` — Runs a Trailmark structural review gate over a branch, pull request, fix commit, release d
- `trailmark-structural` — Runs full Trailmark structural analysis by building a graph, running `preanalysis()`, and 
- `trailmark-summary` — Runs a Trailmark summary analysis on a codebase. Returns auto-detected languages, entry po
- `trailmark-variant-neighborhood` — Expands one confirmed or suspected vulnerability into a Trailmark graph neighborhood of va
- `entry-point-analyzer` — Analyzes smart contract codebases to identify state-changing entry points for security aud
- `token-integration-analyzer` — Token integration and implementation analyzer based on Trail of Bits' token integration ch
- `audit-context-building` — Understand a codebase before looking for bugs in it - what each function assumes, what it 
- `audit-prep-assistant` — Prepares codebases for security review using Trail of Bits' checklist. Helps set review go
- `c-review` — Performs comprehensive C/C++ security review for memory corruption, integer overflows, rac
- `rust-review` — Performs comprehensive Rust security review for safe/unsafe boundary issues, memory safety
- `sharp-edges` — Identifies error-prone APIs, dangerous configurations, and footgun designs that enable sec
- `supply-chain-risk-auditor` — Audits a project's dependencies for supply-chain risk: version-matched advisories for dire
- `security-best-practices` — Perform language and framework specific security best-practice reviews and suggest improve
- `security-code-auditor` — 安全代码审计员。用于检查代码中的注入、越权、XSS、CSRF、SSRF、路径穿越、命令执行、敏感信息泄露、弱鉴权、Android WebView/API 安全等风险。适用于“安全审
- `security-ownership-map` — Analyze git repositories to build a security ownership topology (people-to-file), compute 
- `security-threat-model` — Repository-grounded threat modeling that enumerates trust boundaries, assets, attacker cap
- `secure-workflow-guide` — Guides through Trail of Bits' 5-step secure development workflow. Runs Slither scans, chec
- `panel-review` — Reviews a code target by launching a panel of specialist auditor agents and merging their 
- `code-maturity-assessor` — Systematic code maturity assessment using Trail of Bits' 9-category framework. Analyzes co
- `agentic-actions-auditor` — Audits GitHub Actions workflows for security vulnerabilities in AI agent integrations incl
- `TRAE-security-review` — 用于代码安全扫描，或用户要求对 MR/PR、commit、分支、代码差异或未提交变更执行安全审查、漏洞扫描或安全审计时使用。只报告可证实可利用且由本次变更引入的风险。不得用于通用代
- `algorand-vulnerability-scanner` — Scans Algorand smart contracts for 11 common vulnerabilities including rekeying attacks, u
- `cairo-vulnerability-scanner` — Scans Cairo/StarkNet smart contracts for 6 critical vulnerabilities including felt252 arit
- `cosmos-vulnerability-scanner` — Scans Cosmos SDK blockchain modules and CosmWasm contracts for consensus-critical vulnerab
- `solana-vulnerability-scanner` — Scans Solana programs for 6 critical vulnerabilities including arbitrary CPI, improper PDA
- `substrate-vulnerability-scanner` — Scans Substrate/Polkadot pallets for 7 critical vulnerabilities including arithmetic overf
- `ton-vulnerability-scanner` — Scans TON (The Open Network) smart contracts for 3 critical vulnerabilities including inte
