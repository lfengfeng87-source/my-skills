---
name: re-evidence
description: 逆向证据链与产物规范。规定证据目录结构、每个结论必须挂依据、统一交付物格式（report/algo/patch/verify），支持一键复现与回滚。团队协作、长周期项目、需要回溯时必用。
---
# re-evidence · 证据链与产物规范

**核心职责：让每个结论可追溯、每一步可复现、每次交付可交接。**

---

## 0. 为什么需要

没有证据链的典型灾难：

```
第 3 步：dump 出内存镜像
第 7 步：验证对不上
    ↓
"第 3 步那次 dump 用的是哪个参数来着？改了 4 次，不知道哪次是对的"
    ↓
全部重跑
```

有证据链：

```
evidence/03-dump/dump-so.bin
  └── 元数据: 基址 0x7f3a2000, 时间 14:23:01, 命令见 cmd.txt
evidence/03-dump/dump-so.bin.sha256
  → 第 7 步验证失败 → 直接 diff 第 3 步和第 5 步的 dump
```

---

## 1. 标准目录结构

```
project/
├── evidence/                    ← 所有证据
│   ├── 00-dispatch/             路由判定
│   │   ├── ROUTE.md
│   │   ├── 01-file.txt
│   │   ├── 03-sha256.txt
│   │   └── 50-elf-protect.txt
│   ├── 01-original/             原始样本（只读）
│   │   ├── sample.apk
│   │   └── sample.apk.sha256
│   ├── 02-static/               静态初判
│   │   ├── readelf-h.txt
│   │   ├── readelf-l.txt
│   │   ├── readelf-S.txt
│   │   └── strings.txt
│   ├── 03-runtime/              运行时证据
│   │   ├── maps-before.txt
│   │   ├── dump-<offset>.bin
│   │   ├── dump-<offset>.bin.sha256
│   │   └── frida-log.txt
│   ├── 04-recovery/             还原中间产物
│   │   ├── stage1-unwrapped.so
│   │   └── stage2-deobf.so
│   └── 90-verify/               验收结果
│       ├── VERIFY.md
│       └── verify.log
│
├── deliver/                     ← 最终交付物
│   ├── report.md
│   ├── algo.mjs / algo.py      还原出的算法
│   ├── patch.diff              补丁
│   ├── verify.sh               一键验收
│   └── README.md               交接说明
│
└── notes/
    └── timeline.md             时间线 + 决策记录
```

---

## 2. 证据记录五要素

**任何关键结论必须挂这五项，缺一不可：**

| 要素 | 说明 | 示例 |
| --- | --- | --- |
| **来源** | 哪个文件 / 哪次运行 | `evidence/03-runtime/dump-0x7f3a2000.bin` |
| **命令** | 产生它的完整命令 | `frida -U -f com.app -l dump.js` |
| **时间** | 精确到秒 | `2026-10-17 14:23:01` |
| **哈希** | 文件 SHA256 前 16 位 | `a3f2c891...` |
| **判据** | 凭什么得出这个结论 | `readelf -h 显示 entry=0x7f3a2000 不在 LOAD[0]` |

### 2.1 自动记录模板

```bash
#!/usr/bin/env bash
# evidence-log.sh <分类> <文件名> <命令...>
CAT="$1"; NAME="$2"; shift 2
DIR="evidence/$CAT"
mkdir -p "$DIR"

STAMP=$(date '+%Y-%m-%d %H:%M:%S')
LOG="$DIR/INDEX.md"

{
  echo "## $NAME"
  echo "- 时间: $STAMP"
  echo "- 命令: \`$*\`"
} >> "$LOG"

# 执行并保存输出
"$@" > "$DIR/$NAME" 2>&1

# 记哈希
if [ -f "$DIR/$NAME" ]; then
  H=$(sha256sum "$DIR/$NAME" | cut -c1-16)
  echo "- 哈希: \`$H\`" >> "$LOG"
  echo "- 大小: $(stat -c%s "$DIR/$NAME") bytes" >> "$LOG"
  echo "" >> "$LOG"
fi

echo "[evidence] $DIR/$NAME (${H:-n/a})"
```

用法：

```bash
./evidence-log.sh 02-static readelf-l.txt readelf -l sample.so
./evidence-log.sh 03-runtime maps-before.txt adb shell cat /proc/1234/maps
```

---

## 3. 结论登记表

`evidence/CONCLUSIONS.md` —— **每个结论一行，必须能点回证据**：

```markdown
# 结论登记

| # | 结论 | 依据（可点击） | 置信度 | 时间 |
| --- | --- | --- | --- | --- |
| C1 | 是假 PT_LOAD 包装 | [50-elf-protect.txt](00-dispatch/50-elf-protect.txt) | 高 | 10-17 14:20 |
| C2 | 真实入口 0x1a3c0 | [stage1-unwrapped.so](04-recovery/stage1-unwrapped.so) (a3f2c891) | 高 | 10-17 15:02 |
| C3 | 内层是 OLLVM MBA | [cfg-before.png](02-static/cfg-before.png) | 中 | 10-17 15:40 |
| C4 | 关键校验在 0x2b40 | [frida-log.txt](03-runtime/frida-log.txt) 第 88 行 | 高 | 10-17 16:10 |

## 被推翻的结论（保留，不要删）

| # | 原结论 | 推翻依据 | 推翻时间 |
| --- | --- | --- | --- |
| ~~C0~~ | 是 A-Protector | MSFT 标记是误匹配（strings 误报） | 10-17 14:35 |
```

**规则：被推翻的结论保留并划掉，不要删除。** 否则下次会重复踩同一个坑。

---

## 4. 统一交付物格式

### 4.1 `report.md`

```markdown
# 逆向分析报告：<目标名>

- 样本 SHA256: `<hash>`
- 分析日期: `<date>`
- 路由结论: [evidence/00-dispatch/ROUTE.md](evidence/00-dispatch/ROUTE.md)

## 1. 保护方案
<是什么保护，依据哪条证据>

## 2. 还原过程
| 阶段 | 动作 | 产物 | 验收 |
| --- | --- | --- | --- |
| 1 | 剥假 PT_LOAD | stage1-unwrapped.so | PASS |
| 2 | 去 OLLVM | stage2-deobf.so | PASS |
| 3 | 修复重定位 | final.so | PASS |

## 3. 关键发现
- 签名算法: <算法名>，密钥位于 <位置>
- 校验函数: <地址>，返回值决定 <行为>

## 4. 补丁说明
见 [patch.diff](patch.diff)

## 5. 验证方式
```bash
bash verify.sh
```

## 6. 已知限制
- <哪些场景未覆盖>
```

### 4.2 `patch.diff`

标准 unified diff，必须能 `git apply`：

```bash
# 生成
diff -u original_file patched_file > patch.diff

# 或按二进制
git diff --binary > patch.diff
```

### 4.3 `verify.sh`

**交付物必须自带验收脚本**，别人拿到能直接验证：

```bash
#!/usr/bin/env bash
# 交付物一键验收
set -u
cd "$(dirname "$0")"
PASS=0; FAIL=0
check(){ if eval "$2"; then echo "  [PASS] $1"; PASS=$((PASS+1)); else echo "  [FAIL] $1"; FAIL=$((FAIL+1)); fi; }

check "ELF 头可解析"       "readelf -h final.so >/dev/null 2>&1"
check "无 TEXTREL"         "! readelf -d final.so 2>/dev/null | grep -q TEXTREL"
check "依赖完整"           "ldd final.so 2>/dev/null | grep -qv 'not found'"
check "算法逐字节一致"     "node algo-test.mjs"

echo ""
echo "PASS=$PASS FAIL=$FAIL"
[ $FAIL -eq 0 ] && echo "交付验收通过" || echo "交付验收失败"
exit $FAIL
```

### 4.4 `README.md`（交接说明）

```markdown
# 交接说明

## 这是什么
<一句话>

## 怎么用
```bash
bash verify.sh      # 先验收
node algo.mjs       # 跑算法
```

## 关键文件
| 文件 | 作用 |
| --- | --- |
| final.so | 还原后的库 |
| algo.mjs | 还原出的算法 |
| patch.diff | 应用到原样本的补丁 |

## 接手前必读
- <坑 1>
- <坑 2>

## 联系
<nachoneko 出品>
```

---

## 5. 一键复现

`replay.sh` —— 从零重跑关键步骤：

```bash
#!/usr/bin/env bash
# 从原始样本重跑到交付物
set -eu
echo "=== 复现开始 ==="

# 1) 校验原始样本
echo "[1] 校验原始样本"
EXPECT=$(cat evidence/01-original/sample.sha256 | awk '{print $1}')
ACTUAL=$(sha256sum evidence/01-original/sample.apk | awk '{print $1}')
[ "$EXPECT" = "$ACTUAL" ] || { echo "样本哈希不符，中止"; exit 1; }

# 2) 静态判定
echo "[2] 静态判定"
bash scripts/dispatch.sh evidence/01-original/sample.apk

# 3) 还原
echo "[3] 还原"
bash scripts/unwrap.sh evidence/01-original/sample.apk deliver/final.so

# 4) 验收
echo "[4] 验收"
bash deliver/verify.sh

echo "=== 复现完成 ==="
```

**价值**：三天后忘了怎么做的，跑一遍就回到现场。

---

## 6. 回滚机制

每个还原阶段都留**上一版**，改坏了能退：

```bash
# 阶段产物命名
stage1-unwrapped.so
stage2-deobf.so
stage3-repaired.so      ← 当前
stage3-repaired.so.bak  ← 上一版

# 回滚
cp deliver/stage3-repaired.so.bak deliver/stage3-repaired.so
```

更稳的做法：用 git

```bash
cd deliver
git init
git add .
git commit -m "stage3: 修复重定位，验收 L3 PASS"

# 改坏了
git checkout HEAD~1 -- final.so
```

---

## 7. 时间线记录

`notes/timeline.md`：

```markdown
# 时间线

## 2026-10-17
- 14:20  路由判定：假 PT_LOAD + OLLVM（证据 00-dispatch）
- 14:35  ~~推翻 A-Protector 判断~~（MSFT 是 strings 误报）
- 15:02  stage1 还原成功，入口 0x1a3c0
- 15:40  确认内层 OLLVM MBA
- 16:10  定位校验函数 0x2b40
- 17:30  stage2 去混淆完成，CFG 连通
- 18:00  验收 L3 PASS，L4 待补

## 待办
- [ ] L4 行为对拍
- [ ] 补 patch.diff
- [ ] 真机验证
```

---

## 8. 与其他技能的关系

```
re-dispatch     → 写 evidence/00-dispatch/ROUTE.md
     ↓
具体还原技能    → 写 evidence/02~04/，登记 CONCLUSIONS.md
     ↓
re-verify       → 写 evidence/90-verify/VERIFY.md
     ↓
re-evidence     → 汇总成 deliver/（report + algo + patch + verify.sh）
                  ← 你在这里
     ↓
交付 / 交接
```

---

## 9. 最小可用版（个人项目可以简化）

不想搞这么全？**至少保留这三样**：

```
1. 原始样本 + 它的 sha256
2. 每步关键命令（写在一个 notes.sh 里）
3. deliver/verify.sh
```

有这三样，三天后能回来；没有，就得重来。

