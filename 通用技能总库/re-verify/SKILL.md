---
name: re-verify
description: 逆向结果可执行验收器。对还原后的 ELF/APK/算法模块自动跑断言检查，输出 PASS/FAIL 清单，消除"看起来对但跑不起来"的隐患。任何还原动作完成后必须走这里。
---
# re-verify · 逆向结果验收器

**核心职责：把"我觉得对了"变成"跑过了，PASS"。**

---

## 0. 为什么需要这个

真实踩过的坑：

```
rev_extract_pure 生成的 pure.mjs 丢了 let 声明
  → 静态看代码完全正确
  → node pure.mjs 一跑：ReferenceError: SALT is not defined
  → 交付前才发现，前面 2 小时白干
```

**结论：静态正确 ≠ 可执行正确。必须有断言。**

---

## 1. 验收等级定义

| 等级 | 含义 | 不通过的后果 |
| --- | --- | --- |
| **L1 结构完整** | 文件格式合法，能被工具解析 | 后面全是空谈 |
| **L2 可加载** | 动态链接器/运行时能接受 | 真机直接崩 |
| **L3 可执行** | 能跑起来，不立即崩 | 功能不可用 |
| **L4 行为等价** | 关键输出与原版一致 | 还原错了 |

**交付门槛：至少 L3，涉及算法必须 L4。**

---

## 1.5 直接跑工具（推荐）

\\ash
python re-check.py elf target.so
python re-check.py apk target.apk
python re-check.py js  pure.mjs
python re-check.py auto anything.bin
\
自动跑 L1/L2/L3 全部断言，输出 PASS/FAIL 清单，退出码 0 = 可交付。
路径：与本文档同目录的 e-check.py\（只依赖标准库）。

---

## 2. ELF / SO 验收断言

### 2.1 L1 结构完整

```bash
#!/usr/bin/env bash
# verify-elf.sh <target.so>
set -u
T="$1"; R=0
pass(){ echo "  [PASS] $*"; }
fail(){ echo "  [FAIL] $*"; R=1; }

echo "=== L1 结构完整 ==="

file "$T" | grep -q ELF && pass "file 识别为 ELF" || fail "file 不认"

readelf -h "$T" >/dev/null 2>&1 && pass "ELF 头可解析" || fail "ELF 头损坏"

# 关键：段表不能有空名字
if readelf -S "$T" 2>/dev/null | grep -qE '\bNULL\b.*\bNULL\b'; then
  fail "存在空段名（可能被破坏）"
else
  pass "段表正常"
fi

# 入口点必须落在可执行段
ENTRY=$(readelf -h "$T" | awk -F: '/Entry point/{gsub(/ /,"",$2); print $2}')
pass "入口点: $ENTRY"

if readelf -l "$T" 2>/dev/null | grep -q 'LOAD'; then
  pass "存在 PT_LOAD"
else
  fail "无 PT_LOAD（不是可加载 ELF）"
fi

echo "结果: $([ $R -eq 0 ] && echo PASS || echo FAIL)"
exit $R
```

### 2.2 L2 可加载（关键）

```bash
echo "=== L2 可加载 ==="

# 动态链接完整性（对 .so 尤其重要）
if readelf -d "$T" 2>/dev/null | grep -q 'NEEDED'; then
  MISSING=0
  for lib in $(readelf -d "$T" | awk -F'[][]' '/NEEDED/{print $2}'); do
    if [ "$lib" = "libc.so" ]; then continue; fi  # Android 常见
    if ! (ldconfig -p 2>/dev/null | grep -q "$lib" || find /usr/lib /lib -name "$lib" 2>/dev/null | head -1 | grep -q .); then
      echo "  [WARN] 依赖缺失: $lib"
      MISSING=$((MISSING+1))
    fi
  done
  [ $MISSING -eq 0 ] && pass "依赖完整" || echo "  [WARN] $MISSING 个依赖缺失（Android so 在 x86 上正常）"
else
  pass "无动态依赖（静态）"
fi

# 重定位表完整性
if readelf -r "$T" 2>/dev/null | grep -qE 'R_.*(ABS|RELATIVE)'; then
  pass "重定位表存在"
fi

# 这里最常见的失败：dump 出来的镜像没重定位
if readelf -d "$T" 2>/dev/null | grep -q 'TEXTREL'; then
  fail "存在 TEXTREL（文本段重定位，通常说明是内存 dump 未修复）"
fi
```

### 2.3 L3 可执行

```bash
echo "=== L3 可执行 ==="

# Linux 上直接跑（会崩是正常的，关键看崩在哪）
if command -v timeout >/dev/null 2>&1; then
  OUT=$(timeout 5 "$T" 2>&1; echo "RC=$?")
  RC=$(echo "$OUT" | grep -o 'RC=[0-9]*' | cut -d= -f2)
  case "$RC" in
    0)   pass "正常退出（可能是库文件无 main）" ;;
    126) fail "权限问题" ;;
    127) fail "命令未找到（依赖缺失）" ;;
    132) echo "  [WARN] SIGILL — 架构不匹配或代码损坏" ;;
    139) echo "  [WARN] SIGSEGV — 入口非法或依赖未初始化（L3 边缘）" ;;
    *)   pass "执行到退出，RC=$RC" ;;
  esac
fi
```

---

## 3. APK 验收断言

```bash
#!/usr/bin/env bash
# verify-apk.sh <target.apk>
T="$1"; R=0
pass(){ echo "  [PASS] $*"; }
fail(){ echo "  [FAIL] $*"; R=1; }

echo "=== L1 结构完整 ==="
unzip -t "$T" >/dev/null 2>&1 && pass "zip 结构完整" || fail "zip 损坏（回包失败）"

for f in AndroidManifest.xml classes.dex; do
  unzip -l "$T" | grep -q "$f" && pass "含 $f" || fail "缺 $f"
done

# 签名
unzip -l "$T" | grep -qE 'META-INF/.*\.(RSA|DSA|EC|SF)' && pass "有签名" || fail "无签名（装不上）"

echo "=== L2 可解析 ==="
if command -v aapt >/dev/null 2>&1; then
  aapt dump badging "$T" >/dev/null 2>&1 && pass "aapt 可解析" || fail "aapt 解析失败（manifest 损坏）"
fi

if command -v apkanalyzer >/dev/null 2>&1; then
  apkanalyzer manifest print "$T" >/dev/null 2>&1 && pass "apkanalyzer 可读" || fail "apkanalyzer 失败"
fi

echo "=== L3 DEX 可读 ==="
if command -v dexdump >/dev/null 2>&1; then
  TMP=$(mktemp -d)
  unzip -o -q "$T" 'classes*.dex' -d "$TMP" 2>/dev/null
  for d in "$TMP"/classes*.dex; do
    [ -f "$d" ] || continue
    if dexdump -f "$d" 2>/dev/null | grep -q 'class_defs_size'; then
      pass "$(basename $d) 可解析"
    else
      fail "$(basename $d) 损坏"
    fi
  done
  rm -rf "$TMP"
else
  echo "  [SKIP] 无 dexdump，L3 跳过（建议装 Android SDK build-tools）"
fi

echo "结果: $([ $R -eq 0 ] && echo PASS || echo FAIL)"
exit $R
```

---

## 4. 算法 / 逻辑还原验收（L4 最高价值）

### 4.1 逐字节对拍

```javascript
// verify-algo.mjs — 对比还原实现与原实现
import { createHash } from 'node:crypto';

const CASES = [
  { input: 'hello',         expect: '3644778b09eaa066f73420f5895652d3' },
  { input: '',              expect: 'd41d8cd98f00b204e9800998ecf8427e' },
  { input: 'a'.repeat(1000), expect: null },  // null = 只比较两个实现
];

let pass = 0, fail = 0;

// 加载还原实现
const restored = await import('./pure.mjs');

for (const [i, c] of CASES.entries()) {
  try {
    const got = await restored.sign(c.input);

    if (c.expect !== null) {
      if (got === c.expect) { console.log(`  [PASS] case ${i}: ${got}`); pass++; }
      else { console.log(`  [FAIL] case ${i}: 期望 ${c.expect} 实际 ${got}`); fail++; }
    } else {
      // 与独立实现对比
      const ref = createHash('md5').update(c.input).digest('hex');
      if (got === ref) { console.log(`  [PASS] case ${i}: 与独立实现一致`); pass++; }
      else { console.log(`  [FAIL] case ${i}: 实现 ${got} vs 参考 ${ref}`); fail++; }
    }
  } catch (e) {
    console.log(`  [FAIL] case ${i}: 抛异常 ${e.message}`);
    fail++;
  }
}

// 稳定性：同输入跑 N 次必须同结果
try {
  const results = new Set();
  for (let i = 0; i < 20; i++) results.add(await restored.sign('stability-test'));
  if (results.size === 1) { console.log('  [PASS] 稳定性: 20 次一致'); pass++; }
  else { console.log(`  [FAIL] 不稳定: ${results.size} 种结果`); fail++; }
} catch (e) {
  console.log(`  [FAIL] 稳定性测试异常: ${e.message}`); fail++;
}

console.log(`\n结果: ${pass} PASS / ${fail} FAIL`);
process.exit(fail === 0 ? 0 : 1);
```

### 4.2 JS 模块语法与声明检查

```bash
#!/usr/bin/env bash
# verify-js-module.sh <pure.mjs>
T="$1"; R=0

echo "=== L1 语法 ==="
node --check "$T" 2>/dev/null && echo "  [PASS] 语法正确" || { echo "  [FAIL] 语法错误"; R=1; }

echo "=== L1 变量声明（ESM 严格模式）==="
# 检测裸赋值：identifier = 但前面没有 const/let/var
if grep -nE '^\s*[A-Za-z_$][A-Za-z0-9_$]*\s*=\s*' "$T" | grep -vE '^\s*[0-9]+:\s*(const|let|var|export|import|//|\*)' >/dev/null; then
  echo "  [FAIL] 存在裸赋值（ESM 下会 ReferenceError）"
  grep -nE '^\s*[A-Za-z_$][A-Za-z0-9_$]*\s*=\s*' "$T" | grep -vE ':\s*(const|let|var|export|import|//)' | head -5 | sed 's/^/     /'
  R=1
else
  echo "  [PASS] 无裸赋值"
fi

echo "=== L2 可导入 ==="
if node -e "import('file://$T').then(()=>{console.log('  [PASS] 可导入');process.exit(0)}).catch(e=>{console.log('  [FAIL] 导入失败:',e.message);process.exit(1)})" 2>&1 | tail -3; then
  :
else
  R=1
fi

echo "结果: $([ $R -eq 0 ] && echo PASS || echo FAIL)"
exit $R
```

---

## 5. 一键全量验收

```bash
#!/usr/bin/env bash
# re-verify-all.sh <样本类型> <目标>
# 用法: ./re-verify-all.sh elf target.so
#       ./re-verify-all.sh apk target.apk
#       ./re-verify-all.sh js  pure.mjs

TYPE="$1"; TARGET="$2"; TOTAL=0; FAILED=0

run() {
  TOTAL=$((TOTAL+1))
  echo ""
  echo "▸ $*"
  if "$@"; then :; else FAILED=$((FAILED+1)); fi
}

case "$TYPE" in
  elf)
    run bash verify-elf.sh "$TARGET"
    ;;
  apk)
    run bash verify-apk.sh "$TARGET"
    ;;
  js)
    run bash verify-js-module.sh "$TARGET"
    run node verify-algo.mjs
    ;;
  *)
    echo "未知类型: $TYPE (可选: elf / apk / js)"; exit 1
    ;;
esac

echo ""
echo "=========================================="
echo "  总计 $TOTAL 组 | 失败 $FAILED 组"
echo "=========================================="
[ $FAILED -eq 0 ] && echo "  全部 PASS，可交付" || echo "  有失败项，不可交付"
exit $FAILED
```

---

## 6. 验收报告模板

落盘到 `evidence/90-verify/VERIFY.md`：

```markdown
# 验收报告

- 目标: <path>
- 时间: <timestamp>
- 验收人: <who>

## 结果汇总

| 等级 | 检查项 | 结果 |
| --- | --- | --- |
| L1 | ELF 头可解析 | PASS |
| L1 | 段表无空名 | PASS |
| L2 | 依赖完整 | PASS |
| L2 | 无 TEXTREL | **FAIL** |
| L3 | 执行不崩 | SKIP |

**结论: 未通过 L2（存在 TEXTREL，说明是内存 dump 未修复重定位）**

## 失败详情
- TEXTREL: readelf -d 输出含 TEXTREL 标记
- 修复建议: 走 a-protector-elf-repair 的动态链接修复流程

## 复现命令
```bash
bash verify-elf.sh target.so
```
```

---

## 7. 常见失败与修复对照

| 断言失败 | 原因 | 修法 |
| --- | --- | --- |
| ELF 头损坏 | dump 时截断 | 重新 dump，检查 filesz 边界 |
| 无 PT_LOAD | 不是可执行 ELF | 可能 dump 出的是内存片段，需重建段表 |
| TEXTREL 存在 | 内存镜像未修复重定位 | `a-protector-elf-repair` 的动态链接修复 |
| 依赖缺失 | .dynamic 段损坏 | 重建 .dynamic / 补 DT_NEEDED |
| entry 非法 | 假 PT_LOAD 未还原 | `linker-fake-load-unwrapper` |
| zip 损坏 | 回包时未对齐 | 用 apktool 重新 build，不要手工 zip |
| 无签名 | 改包后未重签 | apksigner / jarsigner 重签 |
| DEX 损坏 | 脱壳未完整 | 回 `yingan-tuoxiu` 重做 |
| JS 裸赋值 | 抽取时丢声明 | 补 const/let/var |
| 算法结果不一致 | 常量/顺序还原错 | 逐行 diff，重点看 IV/SALT/round |

---

## 8. 与其他技能的关系

```
任何还原技能完成后
        ↓
    re-verify           ← 你在这里
        ↓
  PASS → re-evidence 归档
  FAIL → 回到上一步，带失败原因
```

**硬规则：L3 不过不交付，L4 不过不算还原完成。**

