---
name: xigong-auto-reverse
description: Evidence-driven universal reverse-engineering orchestrator for APK/DEX/SO/ELF/PE/Mach-O/raw firmware/assembly text on Android, Linux, Windows, macOS and bare metal. Use for crash and anti-debug attribution, packer/protector/VM/OLLVM/Hikari-LLVM15-compatible pass triage, Hikari semantic recovery a...
---
# xigong-auto-reverse

## 核心定位

把所有逆向场景统一为一个可执行推理循环，而不是按关键词串联旧 Skill：

```text
绑定 artifact
-> 找到离用户目标最近但未通过的 gate
-> 选择最小充分 capability/provider
-> 产生 hash-bound artifact、evidence、run/failure
-> 重新规划
-> patch transaction
-> 五轴验证
```

共同中间表示是：

```text
producer -> representation/carrier -> transform -> consumer
                                      -> invariants
                                      -> observable side effects
```

该模型同时适用于 packer、runtime loader、encrypted string、indirect call、VM、auth result 和 metadata descriptor。先证明 contract，再解释或修改。

## 启动协议

### 有文件或目录型样本

1. 读取项目 `AGENTS.md`、README、已有 case/实验记录、脚本和日志。
2. 正规化目标：`triage/explain/unpack/recover/deobfuscate/bypass-detection/patch/reproduce/verify`。
3. 创建独立 case；原样本只读：

```powershell
python <skill-root>\scripts\reverse_orchestrator.py init <target> `
  --case-dir <project>\_reverse\<case-id> --goal <goal>
```

4. 以 `case.json`、`case.md`、artifact DAG 和 plan 为当前事实源。已有兼容项目记录继续追加，但不得覆盖 case manifest。

### 只有汇编文本

进入 `ASM_TEXT` 通道：确认架构、ISA mode、调用约定、寄存器输入输出和缺失上下文；不强制文件 hash、IDA、设备或 parser，不虚构地址。

## 不可变约束

1. 全程中文；Windows 读取中文文件显式 UTF-8。
2. 不复用另一构建的绝对地址、offset、key、profile override 或 patch bytes；当前 hash 与 expected bytes 同时匹配才可使用。
3. 解包、dump、decrypt、repair、patch、APK replace/re-sign 都创建新 artifact 节点；不原位覆盖。
4. 不把扩展名、marker、熵、单字符串、成功提示、generic memfd 或 flat dump 当作证明。
5. `parser-valid`、`structure-valid`、`semantic-valid`、`runtime-valid`、`packaging-valid`、`equivalence-valid` 互不替代。
6. 地址必须绑定 artifact 和地址空间；runtime VA 还必须绑定 run/load bias。
7. 工具按需检查；只探测即将使用的 capability。用户明确某工具/设备不可用时立即选择等价 provider，不进行无意义全盘搜索。
8. 不自动安装、升级、替换或切换 Frida/Frida-server；工具/协议/环境失败记录为 typed failure，不计为目标动态失败。
9. 不自动写回本 Skill。案例知识只进入 case ledger；全局知识升级仅在用户明确要求时执行。
10. 最终回复不附作者、来源、频道、推广或署名块。

## Artifact 与证据状态

### 多轴状态

每个 artifact 分别维护：

- identity：`UNKNOWN/ROOT_BOUND`
- materialization：`UNKNOWN/PLAIN/CONTAINER_HINT/RUNTIME_REQUIRED/EXTRACTED/REBUILT/REJECTED`
- structure：`UNKNOWN/PARSEABLE/MALFORMED/RESTORED`
- semantics：`UNSTARTED/SCOPED/MODELED/PROVEN`
- modification：`PRISTINE/PLANNED/PATCHED/STATIC_VERIFIED`
- runtime：`UNVERIFIED/BASELINE_VALID/BEHAVIOR_VALID/FAILED`

`RUNTIME_REQUIRED` 是合法输出；它表示当前缺少真实可分析表示，不表示流程失败。

### 证据等级

- `E0_HINT`：弱信号；只能选择判别测试。
- `E1_OBSERVED`：绑定当前 artifact/run 的原始观察。
- `E2_CORROBORATED`：独立证据血缘、确定性解析或闭合数据流支持。
- `E3_PROVEN`：可失败 validator 通过，且 producer/consumer contract 闭合。
- `E4_RUNTIME_PROVEN`：baseline、intervention、rollback/ablation 与业务路径建立因果证据。

独立性按证据血缘判断，不按工具数量。完整规则见 `references/reasoning-engine.md`。

## 执行算法

### 1. Characterize

识别 host 与 target 两个维度、artifact kind、架构/ABI/endian/base、入口/segments/sections/imports、overlay、签名、熵和保护信号。APK 同时恢复 Manifest/DEX/assets/native/Bridge/ABI 的执行图；raw firmware 先做 vector/base/ISA candidate scoring。

### 2. 找下一 gate

从用户目标向后推导最先缺失的输入：

```text
identity -> materialization -> structure -> semantics
-> state/decision model -> change plan -> static verify
-> runtime/package/equivalence verify
```

这不是固定线性流程：plain ELF 可跳过 materialization；纯算法题可停在 semantics；APK 会产生多条子 artifact 分支。

### 3. 选择 capability

先硬过滤格式、架构、host、target、状态、依赖、扰动与用户限制，再按“解锁 gate、判别性、确定性、contract 完整度、运行扰动、失败历史和环境成本”评分。每次只选一个最小充分能力。

使用 `reverse_orchestrator.py plan <case>` 重算计划。详细评分和 fallback 见 `references/reasoning-engine.md`。

### 4. 执行并规范化

每次 provider 运行后：

1. 用 `record-run` 保存工具/version/命令/环境/input/output/status/failure fingerprint。
2. 新文件用 `add-artifact` 加入 DAG。
3. 原始观察用 `add-evidence`，地址用 `add-address`。
4. 达到门槛后用 `transition` 提升状态。
5. 重新运行 plan；不得沿用启动时的整条预设工具链。

OLLVM/Hikari-compatible/Linker 合同的 claim 名不得自行缩写或改写。记录前先运行 `reverse_orchestrator.py contracts --contract <alias>`，严格使用返回的 prerequisite claims，再用 `promote-contract` 提升。

### 5. 失败回退

失败必须归类。相同 `tool + action + artifact hash + environment + error class` 的 fingerprint 原样重复没有信息增益；第二次后换 provider 或回退前一 gate。每次 retry 只改变一个变量。

典型 fallback：

```text
idapro headless -> idagui -> IDA batch/INP -> Ghidra/r2/objdump
Frida early window -> device/server minimal closure -> constructor runner
                   -> syscall/HWBP/kernel evidence -> offline dump/static
stable memdump -> short-window dump -> core/proc PT_LOAD rebuild -> bounded emulator
family unpacker -> generic descriptor model -> runtime materialization
jadx -> checksum-disabled retry -> baksmali/dexdump/androguard
```

## Android 条件抢占

只有以下条件同时成立时，Android 门禁高于通用流程：

```text
target.os == android
AND (crash/termination OR early constructor/JNI failure
     OR disk/runtime mismatch OR anon RX/memfd/direct syscall signal)
```

此时 gate 顺序固定为：

1. 退出/崩溃归因，区分检测执法、普通 bug、缺失 payload、前序 patch 破坏。
2. syscall/maps/thread/pc/lr/sp provenance；优先 `xigong-syscall-filter`，无 KPM/root/设备时允许 tombstone/core/perf/ptrace/logcat/HWBP 等价证据。
3. 检查 `.init/.init_array`、constructor、`JNI_OnLoad/RegisterNatives`、`mmap/mprotect(PROT_EXEC)`、memfd 和匿名跳转。
4. 磁盘/runtime 不一致或关键代码在匿名段时，先 dump/rebuild 并校验 child artifact。
5. 对 child artifact 完成结构、IDA 语义、CRC/integrity owner 和完整 enforcement path。
6. 才能进入 hook/patch transaction。

无设备时把动态轴记为 `BLOCKED_ENV`，继续所有可证明的离线工作；不得把环境阻塞记为目标失败。纯离线 Android ELF 算法题或已证明的 inner ELF 不触发该抢占。

## 容器、运行时与保护家族

按证据组合选择 provider，不按单 marker：

- AProtect/MSFT：`a-protector-elf-repair` 高于旧 generic AProtect entry patch。
- fake PT_LOAD/entry translation：只有同 artifact 的 PHDR、entry translation、loader transfer E3 合同闭合后才调用 `linker-fake-load-unwrapper`；AProtect/MSFT profile gate 优先。
- wrapper/interpreter/memfd/plaintext/staged installer：`android-elf-runtime-chain-unpacker`。
- Modified-UPX：必须同时证明架构、stub/block 和 decompress semantics；使用 `scripts/modified-upx/`。
- ENCYHR：marker、paired-byte/tag、key scoring 同时支持；使用 `scripts/containers/encyhr_tool.py`。
- appended payload/Ash 类：使用 `references/family-ash12.md`，保护 trailer/payload invariants。
- VM：必须证明 virtual IP、decode/handler selection 和 persistent VM context；CFF、MBA、memfd、高熵都不等于 VM。
- OLLVM/Hikari-compatible：family marker 只进入 triage；CFF、BCF、indirect branch/call/global、substitution、constant/string、split、wrapper/FCO、ObjC metadata 与 anti-analysis 分别建立 E3 合同。命中 Hikari-LLVM15 风格组合时，执行下文“**Hikari-LLVM15 混淆还原与修复通道**”，按 active runtime route 而非字符串或静态 helper 选修复点。Linker fake-load 始终属于 materialization，不属于混淆 pass。

完整 provider 矩阵、互斥规则和组合链见 `references/capability-graph.md`。

## Hikari-LLVM15 混淆还原与修复通道

### 适用门与不变量

本通道适用于已由证据支持的 Hikari-LLVM15/同类 LLVM pass 组合，常见组合为 MBA、BCF/opaque predicate、常量物化、运行时字符串解码、大量 tail wrapper/FCO、选择性 split/indirect call。**不得**把高熵、`memfd`、复杂 CFG 或单个 marker 单独当作 Hikari、CFF 或 VM 的证明。

```text
root container/wrapper
  -> active executable（必要时 runtime materialization）
  -> pass contracts + semantic normal form
  -> producer / consumer / continuation graph
  -> hash-bound repaired artifact
```

1. 每个地址必须绑定当前 artifact 的 SHA-256、地址空间和预期原始字节；不得把另一构建、另一层 payload、IDA 旧库或运行时的地址/patch bytes 迁移过来。
2. 外层 authenticated wrapper、ChaCha/HMAC、段重组、`memfd + fexecve` 属于 materialization；内层 Hikari pass 属于 semantics。两层分别建 artifact、evidence 和 hash，不能混写结论。
3. 每一 pass 先建立 `input -> transform -> output -> consumer` 合同。只有合同闭合才能折叠、重写或补丁；“看起来等价”不是 contract。
4. 建立“已证明不存在”的结论也必须有判别证据：没有 state dispatcher 不能称 CFF，没有 virtual IP/handler selection/persistent context 不能称 VM。

### Pass 分解与语义 normal form

按当前目标最阻塞的 pass 排序，不进行品牌式全量 rewrite：

| pass / 现象 | E3 合同最低要求 | 还原动作 | 禁止的简化 |
|---|---|---|---|
| BCF / opaque predicate | 条件输入、常量/数据依赖、两分支可达性与副作用 | 常量传播、局部符号执行或运行时采样，折叠已证明恒真/恒假的边 | 仅按反编译器显示或单次运行删分支 |
| MBA / 布尔替换 | 原表达式、位宽/符号、输入域、等价输出 | 归一到算术/布尔 normal form，逐 basic block 校验 | 跨位宽、跨溢出语义直接替换 |
| 常量/字符串加密 | decoder、密钥/状态、密文范围、明文 consumer | 抽取 decoder、恢复明文、保留原编码/长度/终止符与调用 ABI | 只搜索原始字符串或把静态字面量当 active 文本 |
| tail wrapper / FCO | wrapper 输入输出、tail target、寄存器/栈副作用、所有 caller 类别 | 纯 tail wrapper 可语义直连；有副作用 wrapper 注释并保留 | 把全部 wrapper 物理 NOP 或无差别直连 |
| split / indirect call/global | target 集、选择条件、全局数据流和落点 | 还原有限 target 集和 caller 语义 | 只看 IDA 单个 xref 即声明唯一 target |
| CFF / VM | dispatcher state、back-edge/transition 或 virtual IP、decode、handler selection、persistent context | 先完成 false-positive gate，再做受限 CFG/VM 恢复 | 把 MBA、wrapper 或 switch 当作 CFF/VM |

执行顺序：先用 IDA 批量导出函数、blocks、xrefs、字符串和 imports；再以小批量建立 BCF/MBA/string/wrapper 合同；最后把每个函数表示为“原始块 → normal form → effect summary”。物理反混淆只针对经证明、且确实阻塞分析或修复的区域；其余优先以 IDA 注释、重命名和语义折叠记录。

### Active-path 定位：静态文本不是权威

Hikari 样本可保留未执行的字符串、helper、thunk 或旧静态路径。用户可见文本、错误提示或“按回车继续”一类副作用必须以当前 artifact 的实际运行栈为准：

1. 先做 baseline：记录完整输入阶段、stdin writer 是否仍保持打开、预期文本、菜单/业务 marker 数和超时窗口。
2. 在正确目标进程上 hook `write`/`writev`/`fwrite`/`fputs` 等输出边界，命中文本时捕获 PC、LR、线程 backtrace、模块名、模块 base 和调用者返回点。
3. 通过 PT_LOAD 与 runtime load bias 验证 “module offset ↔ preferred VA ↔ file offset”；不得默认“运行时地址加/减 image base”一定正确。
4. 从文本 writer 的父返回点向后追到真正的 caller continuation/dispatcher branch；静态字符串 xref 或名字相近的 helper 只可作候选。
5. 同一提示文本若出现多个 parent chain，必须把每条 route 作为独立 contract：`route_id -> emit -> return site -> continuation -> side effect`。修复一个 route 不代表其他 route 已修复。

动态 attach 必须按实际二进制的 `PID + NAME + ARGS` 精确选进程，不能附着到 `timeout`、shell 或同名残留子进程。观察窗口错过、附错进程和 instrumentation 被拒绝分别记录为不同 failure fingerprint。

### Caller-continuation 修复模板

当目标是“业务路径已经完成输出，但被 Hikari wrapper/错误 continuation 直接跳回菜单、跳过暂停、跳过清理或跳过后续状态”时，优先修复已证明的**caller continuation**，而不是改静态文本、全局 helper 或 success banner。

```text
emitter returns
  -> observed return branch A -> original continuation A
  -> observed return branch B -> original continuation B

patch: A -> cave_A -> preserve ABI -> required local action -> continuation A
       B -> cave_B -> preserve ABI -> required local action -> continuation B
```

补丁要求：

1. 为每个 redirect 和 cave 保存 expected bytes、typed VA、file offset、old/new semantics；cave 必须位于当前 artifact 的可执行 PT_LOAD，且通过 xrefs/CFG 证明未被活跃路径占用。
2. AArch64 cave 必须保持调用点仍存活的寄存器、SP 16-byte 对齐、LR 和原分支语义。原路径是 `b continuation` 时，cave 应 branch 到该 continuation；不可凭空 `ret` 到错误 caller。
3. 终端“新的 Enter 才继续”类 repair 必须先验证菜单解析是否遗留换行。若存在，先有界地读走 stale byte，再进行第二次阻塞 read；若不存在，禁止硬编码双 read。
4. 多个 route 的 continuation 不同，使用各自 cave 或有证明的 dispatch；不得让所有路径回到同一个“看似通用”的菜单地址。
5. 修改从同一个 root artifact 独立生成，不叠加调试版/旧 patch 产物；transaction 必须验证 ELF/PE/Mach-O 结构、不在 allowlist 范围的 diff 为零，并能精确 rollback 到 root hash。

### 结果对象、更新边界与显示回归

对认证、卡密、功能级 gate 或本地测试状态，先寻找共享 producer，再枚举顶层和功能级 consumers。若 consumer 读取对象字段，替换必须沿用原构造 ABI 并提供完整字段集合（例如状态、到期、token、ownership），不能只翻一个 boolean 或在每个菜单分支跳转。

对云更新/配置路径，优先在已证明的网络 producer boundary 构造与原 parser 兼容的本地响应，并维持原版本/状态机分支；禁止用空指针、删除整段 parser 或破坏下载/自校验相关对象布局。字符串、颜色表、响应 slot 与代码区有重叠风险时，必须分别证明存储槽的 owner、长度和所有 reader；显示异常属于独立 regression，不能归因于 Hikari 或终端编码。

### Hikari-LLVM15 回归矩阵

每个修复节点至少产出下列证据：

| 轴 | 必测项 |
|---|---|
| structure | parser、PT_LOAD/section/header、目标指令反汇编、allowlist diff、rollback root hash |
| semantics | pass contracts、route table、producer/consumer、每条 continuation 的旧/新副作用 |
| runtime baseline | writer-open 输入序列、真实输出栈、模块偏移映射、未修复行为 |
| runtime intervention | 每条分支独立输入；等待场景必须在 writer 仍打开时验证“未继续”，再发送新输入验证释放 |
| presentation | 原始 stdout 严格 UTF-8、NUL 计数、ANSI/菜单 marker、完整菜单内容；不要以 host console 的乱码代替原始字节判断 |
| equivalence | 非目标菜单、正常成功/失败路径、异常/EOF 输入和目标平台 ABI 均未被非预期改变 |

高价值 failure fingerprints：

- 修改静态 helper/原始字符串但 runtime 行为不变：`HYPOTHESIS_REFUTED`，回到 output backtrace 定位 active route；
- pipe EOF 导致程序自行回菜单：`OBSERVATION_WINDOW_MISSED`，保持 writer 打开后重测；
- 一个子菜单已修复、同文本的另一个子菜单仍回跳：`PRECONDITION_MISSING`，捕获其独立 continuation；
- 附着到 `timeout`/shell 或 load-bias 计算不一致：`ADDRESS_MAPPING_MISMATCH`；
- 菜单乱码只在宿主控制台出现、原始 stdout UTF-8/NUL 检查通过：记录 host rendering，不把它当作 binary 回归。

## 静态语义恢复

默认用当前已配置的 `idapro_*` headless：打开一次，保存 session id，后续显式传 `database=session_id`；先 minimal survey，再批量 strings/imports/functions/xrefs，最后深入关键 producer/consumer。`idagui_*` 只用于用户已经打开 GUI 时的交互状态；INP/legacy 只作 fallback。

静态输出必须围绕 contract graph：入口与 loader、函数边界、调用/数据流、typed address、结构体/vtable、间接调用/全局、字符串 transform、CFG/state、consumer 和副作用。OLLVM/Hikari-compatible 不按品牌一键处理：先恢复阻塞当前语义的 pass，只有 `promote-contract` 生成的 E3 pass 合同才能调用 rewrite provider；Hikari-LLVM15 组合遵守上文 pass 分解、active-path 定位和 caller-continuation 模板；VM 先通过 false-positive gate；算法名称必须由常量、轮结构、数据流和输入输出共同支持。

如果当前 artifact 仍为 `CONTAINER_HINT/RUNTIME_REQUIRED`，只允许分析 loader/materializer，不得把父磁盘文件语义当作 inner 程序语义。

## 动态实验

动态工具用于验证显式假设，不用于无边界枚举。进入实验前记录 baseline、唯一变量、观察边界、成功/失败判据和回滚。

- 过检测/保证 Frida 注入：Frida 用于定位和清除真实检测；HWBP 可辅助证明。
- 分析算法且 Frida 会触发检测：优先 HWBP/调试器/局部 emulation，再决定是否需要 bypass。
- Linux：GDB/LLDB、strace/ltrace、perf/bpftrace、core。
- Windows：WinDbg/x64dbg、ProcMon/ETW、Frida。
- macOS：LLDB/dyld/code-sign provider。
- 局部路径/handler/decoder：Unicorn/angr/Z3，限制输入、循环和 stop condition。
- 交互式 Hikari repair：输入 producer 必须与目标 reader 分离；writer-open 证明“仍在等待”，fresh-input 证明“只由新输入释放”，输出 backtrace 证明“修的是 active continuation”。

工具不可用、API 错误、观察窗口错过、目标拒绝 instrumentation 和 hypothesis refuted 必须分开记录。

## 状态机与 Patch Transaction

先恢复完整 `input -> producer/check -> parse/transform -> decision -> result object -> consumer -> side effects`。

Patch 选择顺序：

1. 诊断 instrumentation 或 mock/test redirection；
2. 已证明检测函数的返回/执法分支；
3. 已完成初始化的 caller boundary/continuation；
4. 必要时成组 patch，但每项都必须有独立语义和 rollback。

禁止只翻 boolean、跳 success banner、跳函数尾或修改系统库兜底。result object 含 token/expiry/session/ownership 时，必须恢复完整 ABI 和下游所需字段。对 Hikari 样本中可见文本后的控制流错误，优先补 caller continuation；静态 helper、字符串 xref 和单一子菜单运行结果均不足以决定 patch 点。

每个 patch 绑定 artifact/hash、typed address、expected bytes、old/new semantics、状态/副作用、格式/容器不变量和 rollback。详细契约见 `references/artifact-contract.md`。

## APK 重建目标互斥

- 需要保持原授权、登录和业务语义：路由 `yingan-tuoxiu`，做 DEX set、component graph、rehydration plan 和 lifecycle bridge。
- 需要本地卡密状态替换、abcdstr inline 或隐藏入口直启：路由 `apk-shell-cardkey-universal`。

先证明 active payload 的 DEX/Bridge producer、consumer、ABI 和 entry hash；decoy 不得修改。最终 APK 必须回抽目标 entry 校验 hash，并验证非目标 entry allowlist、zipalign 和签名。

## 五轴验证与交付

分别报告：

```text
structure  semantic  runtime  packaging  equivalence
PASS/FAIL/NOT_RUN；runtime 允许 BLOCKED_ENV
```

要声称某 patch 导致行为变化，必须有 baseline、intervention、rollback/ablation 和下游业务路径证据。Hikari-LLVM15 repair 还必须覆盖每条已观测 route、writer-open 等待证明、fresh-input 释放证明以及原始 stdout 完整性。只静态通过时明确写动态未验证。

最终输出顺序：artifact DAG -> 已证明结论/evidence -> 修改节点/语义 -> 五轴验证 -> typed blockers -> 下一最小动作。只摘决定性日志并给路径。

## 按需读取索引

- 推理、状态、地址和失败：`references/reasoning-engine.md`
- Provider 与组合链：`references/capability-graph.md`
- OLLVM/Hikari-compatible/Linker 分类、pass 合同与恢复偏序：`references/obfuscation-engine.md`
- Artifact/patch/验证：`references/artifact-contract.md`
- Host/Target 平台：`references/platform-lanes.md`
- 回归与冲突守卫：`references/scenario-matrix.md`
- Android 深入：`references/workflow-standards.md`、`references/dump-ida-ollvm-tools.md`、`references/syscall-frida-tools.md`
- IDA：`references/integrated/ida/ida-mcp-cheatsheet.md`，以本文件当前 API 规则覆盖其中旧 HTTP 表述
- CFG/算法/结构：`references/integrated/assembly-analysis/`
- 加密字符串、AProtect/T-Protector、authenticated wrapper：`references/integrated/protected-binary/`
- Modified-UPX：`references/integrated/modified-upx/modified-upx-aarch64.md`
- ENCYHR：`references/family-encyhr.md`
- Appended payload：`references/family-ash12.md`

只读取当前 gate 命中的资料，不一次性加载全部 references。

