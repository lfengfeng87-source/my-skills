---
name: re-dispatch
description: 逆向统一路由层。给一个样本路径或目标描述，自动做文件类型识别、加壳特征判定、保护方案匹配，输出该走哪条技能链、按什么顺序、每步验收标准。凡是"这个文件怎么逆""该用哪个技能""从哪开始"类问题，先走这里。
---
# re-dispatch · 逆向统一路由层

**核心职责：消除"该用哪个技能"的猜谜。**

---

## 0. 一句话原则

> 拿到样本先做 **3 分钟静态判定**，再决定走哪条链。
> 不做判定直接上工具 = 90% 概率白跑一轮。

---

## 1. 执行流程（固定 4 步）

```
Step 1  指纹采集        文件头 / 架构 / 段表 / 熵值
Step 2  保护识别        壳特征匹配 → 输出候选清单（可能多个）
Step 3  链路生成        按候选生成有序技能链 + 每步验收标准
Step 4  落盘证据        写入 evidence/00-dispatch/ 供后续引用
```

---

## 1.5 直接跑工具（推荐）

本技能自带检测器，不用手敲命令：

\\ash
python re-detect.py target.so
python re-detect.py app.apk exe.exe pure.mjs
python re-detect.py target.so --json      # 机器可读
\
输出：类型 / 架构 / 熵值 / PT_LOAD / 候选保护方案（带置信度和依据）。
路径：与本文档同目录的 e-detect.py\。

---

## 2. Step 1：指纹采集（先跑这个）

### 2.1 通用指纹

```bash
SAMPLE="$1"
OUT="evidence/00-dispatch"
mkdir -p "$OUT"

# 基础
file "$SAMPLE"                          > "$OUT/01-file.txt" 2>&1
stat -c '%s %n' "$SAMPLE"               > "$OUT/02-size.txt"
sha256sum "$SAMPLE"                     > "$OUT/03-sha256.txt"

# 熵值（判断是否加密/压缩）
python3 - "$SAMPLE" <<'PY' > "$OUT/04-entropy.txt"
import sys, math, collections
d = open(sys.argv[1], 'rb').read()
c = collections.Counter(d)
n = len(d)
e = -sum((v/n) * math.log2(v/n) for v in c.values()) if n else 0
print(f"size={n} entropy={e:.3f} bits/byte")
print("判定:", "疑似加密/压缩(>7.2)" if e > 7.2 else
              "正常代码(4.5-6.5)" if e > 4.5 else "含大量填充/低熵(<4.5)")
PY
```

### 2.2 按类型深入

**ELF / SO**
```bash
readelf -h "$SAMPLE"      > "$OUT/10-elf-header.txt" 2>&1
readelf -l "$SAMPLE"      > "$OUT/11-elf-phdr.txt"   2>&1
readelf -S "$SAMPLE"      > "$OUT/12-elf-shdr.txt"   2>&1
readelf -d "$SAMPLE"      > "$OUT/13-elf-dyn.txt"    2>&1
readelf -s "$SAMPLE"      > "$OUT/14-elf-syms.txt"   2>&1
```

**APK**
```bash
unzip -l "$SAMPLE"        > "$OUT/20-apk-list.txt" 2>&1
unzip -p "$SAMPLE" AndroidManifest.xml | head -c 4096 > "$OUT/21-manifest.bin"
# 关键：看 assets/lib 结构
unzip -l "$SAMPLE" | grep -E 'assets/|lib/|classes.*dex' > "$OUT/22-apk-struct.txt"
```

**PE**
```bash
python3 - "$SAMPLE" <<'PY' > "$OUT/30-pe.txt" 2>&1
import sys
d = open(sys.argv[1],'rb').read()
import struct
if d[:2] != b'MZ': print("not PE"); sys.exit()
e = struct.unpack_from('<I', d, 0x3c)[0]
if d[e:e+4] != b'PE\0\0': print("bad PE sig"); sys.exit()
mach = struct.unpack_from('<H', d, e+4)[0]
print("machine:", {0x8664:"x64",0x14c:"x86",0xaa64:"arm64"}.get(mach, hex(mach)))
PY
```

**JS / WASM**
```bash
head -c 200 "$SAMPLE" > "$OUT/40-js-head.txt"
grep -c '_0x[0-9a-f]\{4,\}' "$SAMPLE" 2>/dev/null > "$OUT/41-obf-count.txt"
# WASM 魔数
head -c 4 "$SAMPLE" | xxd > "$OUT/42-magic.txt"
```

---

## 3. Step 2：保护识别（特征 → 候选）

### 3.1 ELF 保护方案指纹表

| 特征（任一条命中即候选） | 判定 | 走哪个技能 |
| --- | --- | --- |
| `e_entry` 落在非第一个 PT_LOAD，或 `e_entry - p_vaddr` 能算出合理偏移 | **假 PT_LOAD 包装** | `linker-fake-load-unwrapper` |
| 存在 p_vaddr > 0x7f00000000 的 LOAD 段 | **假 PT_LOAD（高地址）** | `linker-fake-load-unwrapper` |
| 熵值 > 7.0 且段表正常 | 加密载荷，可能运行时解密 | `xigong-auto-reverse` 先判定 |
| 段名包含 `MSFT`、`APROTECT`、`ANP` | **A-Protector / ANP** | `a-protector-elf-repair` |
| 大量 `BR`/`BLR` 通过 GOT 间接跳转 + 无明确 CFG | **OLLVM/Hikari MBA** | `xigong-funk-hikari` |
| 存在 `mmap`+`mprotect`+`memfd_create` 链 | 运行时 materialize | `ash12-elf-complete-flow` |
| 文件尾有 trailer（非标准段对齐） | 尾部加密载荷 | `ash12-elf-complete-flow` |

快速判定脚本：

```bash
python3 - "$SAMPLE" <<'PY' | tee "$OUT/50-elf-protect.txt"
import sys, struct, subprocess
p = sys.argv[1]
d = open(p,'rb').read()
hits = []

if d[:4] == b'\x7fELF':
    is64 = d[4] == 2
    e_entry = struct.unpack_from('<Q', d, 0x18)[0] if is64 else struct.unpack_from('<I', d, 0x18)[0]
    print(f"ELF64={is64} e_entry={e_entry:#x}")

    # 解析 PT_LOAD
    if is64:
        e_phoff = struct.unpack_from('<Q', d, 0x20)[0]
        e_phentsize = struct.unpack_from('<H', d, 0x36)[0]
        e_phnum = struct.unpack_from('<H', d, 0x38)[0]
    else:
        e_phoff = struct.unpack_from('<I', d, 0x1c)[0]
        e_phentsize = struct.unpack_from('<H', d, 0x2a)[0]
        e_phnum = struct.unpack_from('<H', d, 0x2c)[0]

    loads = []
    for i in range(e_phnum):
        off = e_phoff + i*e_phentsize
        ptype = struct.unpack_from('<I', d, off)[0]
        if ptype == 1:  # PT_LOAD
            if is64:
                p_vaddr = struct.unpack_from('<Q', d, off+16)[0]
                p_filesz = struct.unpack_from('<Q', d, off+32)[0]
            else:
                p_vaddr = struct.unpack_from('<I', d, off+8)[0]
                p_filesz = struct.unpack_from('<I', d, off+16)[0]
            loads.append((p_vaddr, p_filesz, i))

    print(f"PT_LOAD 数量: {len(loads)}")
    for v, s, i in loads:
        print(f"  LOAD[{i}] vaddr={v:#x} filesz={s:#x}")

    # 判定 1: 高地址 LOAD
    if any(v > 0x7f00000000 for v, s, i in loads):
        hits.append("假PT_LOAD::异常高地址段 → linker-fake-load-unwrapper")

    # 判定 2: entry 不在第一个 LOAD 覆盖范围
    if loads:
        v0, s0, _ = loads[0]
        if not (v0 <= e_entry < v0 + s0) and e_entry != 0:
            hits.append(f"假PT_LOAD::entry {e_entry:#x} 不在 LOAD[0] 范围 → linker-fake-load-unwrapper")

    # 判定 3: 字段名
    for kw in (b'MSFT', b'APROTECT', b'A-Protect', b'ANP'):
        if kw in d[:65536]:
            hits.append(f"A-Protector::文件头含 {kw.decode()} → a-protector-elf-repair")
            break

    # 判定 4: 尾部 trailer
    if len(d) % 0x1000 != 0:
        hits.append(f"尾部异常::大小 {len(d):#x} 非页对齐 → ash12-elf-complete-flow")

if d[:4] == b'PK\x03\x04':
    hits.append("APK::zip 容器 → 先看 dex 结构")

if d[:4] == b'\x00asm':
    hits.append("WASM::WebAssembly 模块 → re-js-wasm")

print("\n=== 候选保护方案 ===")
if hits:
    for h in hits: print(" *", h)
else:
    print(" * 无已知保护特征 → 走通用链 xigong-auto-reverse")
PY
```

---

## 4. Step 3：链路生成（决策树）

```
样本进来
│
├─ 熵 > 7.2 且无段表异常
│   └─ 加密容器 → xigong-auto-reverse（先做结构判定）
│
├─ APK
│   ├─ root DEX < 10KB 或异常        → yingan-tuoxiu（影安/影魄）
│   ├─ 含 lib*.so 且被加固            → yingan-tuoxiu → 后接 ELF 链
│   └─ 结构正常                       → apktool-tool
│
├─ ELF / SO
│   ├─ 假 PT_LOAD                      → linker-fake-load-unwrapper
│   │   └─ 还原后再判：OLLVM? A-Protect? → 继续下层链
│   ├─ A-Protector 特征                → a-protector-elf-repair
│   ├─ OLLVM/Hikari（BR/BLR 间接跳转） → xigong-funk-hikari
│   ├─ 尾部载荷/.sh 伪装               → ash12-elf-complete-flow
│   ├─ 仅本地授权校验要绕              → elf-local-auth-patcher
│   └─ 无特征                          → xigong-auto-reverse → asm-analysis
│
├─ PE
│   └─ xigong-auto-reverse → ida-reverse / ghidra-analysis
│
├─ JS / WASM
│   └─ re-js-wasm
│
└─ 纯汇编片段
    └─ asm-analysis
```

**多层叠加时按此顺序**（外层先剥）：

```
1. 假 PT_LOAD 包装      （最外层，必须先还原入口）
2. 尾部载荷 / memfd      （次外层，运行时 materialize）
3. A-Protector 描述符    （加密 + 映射）
4. OLLVM/Hikari         （代码级混淆，最内层）
5. 本地授权校验          （业务层，最后处理）
```

---

## 5. Step 4：输出标准格式

**必须落盘 `evidence/00-dispatch/ROUTE.md`：**

```markdown
# 路由结论

## 样本
- 路径: <path>
- SHA256: <hash>
- 大小: <size>
- 类型: ELF64 AArch64 / APK / PE / JS

## 指纹
- 熵值: X.XXX
- PT_LOAD: N 个
- 异常点: <列表>

## 保护判定
| 候选 | 置信度 | 依据 |
| --- | --- | --- |
| 假 PT_LOAD | 高 | entry 0x... 不在 LOAD[0] |
| OLLVM | 中 | BR/BLR 间接跳转占比 X% |

## 技能链（按序执行）
1. linker-fake-load-unwrapper
   验收: readelf -l 后 entry 落在第一个 LOAD 内
2. xigong-funk-hikari
   验收: 反混淆后 CFG 连通、无不可达基本块
3. asm-analysis
   验收: 关键函数能在 gdb 断下并复现原行为

## 风险提示
- <该样本可能踩的坑>
```

---

## 6. 常见误判与纠正

| 误判 | 真相 | 纠正 |
| --- | --- | --- |
| 熵高就是加壳 | 可能是资源文件/图片打包 | 先看熵高的**具体段**，不是整体 |
| entry 异常就是壳 | 有些编译器正常产物也这样 | 检查是否有对应 relocation |
| 有 `mmap/mprotect` 就是壳 | 正常运行时也会用 | 看调用频率 + 是否有循环解密 |
| DEX 小就是加固 | 可能只是壳的第一阶段 | 统计 dex 数量，看 multidex |

---

## 7. 与其他技能的衔接

本技能**只做路由，不动样本**。判定完立刻交接：

```
re-dispatch  →  输出 ROUTE.md  →  按链调用具体技能
                                    ↓
                              re-verify（每步验收）
                                    ↓
                              re-evidence（证据归档）
```

**不要在本技能里做还原动作。** 路由和执行分离，出问题才知道是哪一环。

---

## 8. 快速命令（一把梭）

```bash
# 在样本目录下执行
SAMPLE="target.so"
bash -c '
mkdir -p evidence/00-dispatch
file "$0" > evidence/00-dispatch/01-file.txt
sha256sum "$0" > evidence/00-dispatch/03-sha256.txt
readelf -h "$0" > evidence/00-dispatch/10-elf-header.txt 2>&1
readelf -l "$0" > evidence/00-dispatch/11-elf-phdr.txt 2>&1
readelf -d "$0" > evidence/00-dispatch/13-elf-dyn.txt 2>&1
echo "=== 完成，看 evidence/00-dispatch/ ==="
' "$SAMPLE"
```

Windows:
```cmd
set SAMPLE=target.so
mkdir evidence\00-dispatch 2>nul
"C:\Program Files\7-Zip\7z.exe" l %SAMPLE% > evidence\00-dispatch\01-list.txt
```

