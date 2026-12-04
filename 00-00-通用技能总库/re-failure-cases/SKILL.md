---
name: re-failure-cases
description: 逆向故障案例库。症状 → 可能原因 → 判断命令 → 修法。卡住时先查这里，不用重新推一遍。覆盖 ELF/SO 脱壳、APK 加固、OLLVM 反混淆、Frida hook、动态调试、算法还原六大类。
---
# re-failure-cases · 逆向故障案例库

**用法：症状描述 → 匹配条目 → 按"判断"定位 → 按"修法"处理。**

---

## 目录

- [A. ELF / SO 脱壳后](#a-elf--so-脱壳后)
- [B. APK 加固](#b-apk-加固)
- [C. OLLVM / 反混淆](#c-ollvm--反混淆)
- [D. Frida / Hook](#d-frida--hook)
- [E. 动态调试](#e-动态调试)
- [F. 算法还原](#f-算法还原)
- [G. 工具环境](#g-工具环境)

---

## A. ELF / SO 脱壳后

### A1. dump 出来 `readelf` 报 "Failed to read file's ELF header"

| | |
| --- | --- |
| **症状** | dump 文件只有几十 KB，或 `file` 显示 `data` |
| **原因** | dump 起始地址错（少了 ELF 头偏移），或只 dump 了 .text |
| **判断** | `xxd dump.bin \| head -5` — 看有没有 `7f 45 4c 46` |
| **修法** | ① 在 `mmap` 返回处下断，从返回值开始 dump<br>② 若头在中间：`grep -abo $'\x7fELF' dump.bin` 找偏移后裁掉前部 |

```bash
# 找 ELF 头实际位置
python3 -c "
d=open('dump.bin','rb').read()
i=d.find(b'\x7fELF')
print('ELF 头偏移:', hex(i) if i>=0 else '未找到')
if i>0: open('fixed.so','wb').write(d[i:]); print('已裁剪 -> fixed.so')
"
```

---

### A2. `readelf -h` 正常但 `ldd` 报 "not a dynamic executable"

| | |
| --- | --- |
| **症状** | 头能读，但无 `.dynamic` 段 |
| **原因** | dump 范围只覆盖了代码段，没覆盖 dynamic 段 |
| **判断** | `readelf -S dump.so \| grep -E 'dynamic\|dynstr\|dynsym'` |
| **修法** | 扩大 dump 范围；或从原 so 文件复制 `.dynamic`/`.dynstr`/`.dynsym` 三节，用 `objcopy` 合回去 |

```bash
objcopy --add-section .dynamic=orig.dynamic --add-section .dynstr=orig.dynstr \
        --add-section .dynsym=orig.dynsym dump.so fixed.so
```

---

### A3. 出现 `TEXTREL`，加载时报 "cannot locate symbol"

| | |
| --- | --- |
| **症状** | `readelf -d` 含 `TEXTREL`，运行时符号找不到 |
| **原因** | 内存 dump 保留了**重定位前**的地址，未修复 |
| **判断** | `readelf -r dump.so \| head -20` — 看重定位项是否指向原基址 |
| **修法** | ① 用 `a-protector-elf-repair` 的 dynamic-link restoration 流程<br>② 手动：按 dump 基址减去 `p_vaddr` 修正所有 `.rela.plt`/`.rela.dyn` 的 r_offset<br>③ 改完必须重算段表 `p_filesz` |

**关键点**：dump 的基址 = `p_vaddr` + 加载偏移。如果 so 是 PIE，基址每次不同，必须从 `/proc/pid/maps` 读实际加载地址。

---

### A4. 段表正常但 `qemu-arm64 ./dump.so` 段错误（SIGSEGV 在 0x0）

| | |
| --- | --- |
| **症状** | 入口就崩，栈回溯第一帧是 `<unknown>` |
| **原因** | ① `e_entry` 指向假 PT_LOAD 的翻译地址<br>② GOT 未初始化（`mmap` 后没跑 init） |
| **判断** | `readelf -h \| grep Entry`，对比第一个 PT_LOAD 的 vaddr 范围 |
| **修法** | 走 `linker-fake-load-unwrapper`：`real_entry = e_entry - fake_p_vaddr + real_p_vaddr`；GOT 需手工调用 `.init_array` 里的函数 |

---

### A5. `p_filesz` 大于实际文件大小

| | |
| --- | --- |
| **症状** | `readelf -l` 显示 `FileSiz 0x3a000` 但文件只有 `0x20000` |
| **原因** | dump 被截断（内存页边界 / 保护不可读） |
| **判断** | 对比每段 `p_offset + p_filesz` 与文件大小 |
| **修法** | 用 `dd` 补零到声明大小，或改 `p_filesz` 为实际值（后者可能丢数据） |

```bash
python3 -c "
import os,sys
f=sys.argv[1]; sz=os.path.getsize(f)
print(f'实际 {sz:#x}')
" dump.so
# 补零
truncate -s $((0x3a000)) dump.so
```

---

## B. APK 加固

### B1. `classes.dex` 只有几百字节

| | |
| --- | --- |
| **症状** | 解压后 dex 极小，`dexdump` 只有几个类 |
| **原因** | 加固壳的壳 dex，真实代码在加密区或运行时释放 |
| **判断** | `unzip -l app.apk \| grep -E 'assets/\|lib/'` 看有无大体积加密文件 |
| **修法** | ① 影安/影魄 → `yingan-tuoxiu`<br>② 通用 → 运行时 hook `DexFile.loadDex` / `InMemoryDexClassLoader` 抓内存 dex |

```javascript
// Frida: 抓运行时加载的 dex
Java.perform(() => {
  const DC = Java.use('dalvik.system.DexClassLoader');
  DC.$init.overload('java.lang.String','java.lang.String','java.lang.String','java.lang.ClassLoader')
    .implementation = function(a,b,c,d){
      console.log('[*] DexClassLoader:', a);
      return this.$init(a,b,c,d);
    };
});
```

---

### B2. 脱出来的 dex 能读但反编译报 "invalid instruction"

| | |
| --- | --- |
| **症状** | `dexdump` 部分成功，jadx 卡在某方法 |
| **原因** | 指令被抽取（nop 化 / 指令抽取壳） |
| **判断** | `dexdump -d` 看目标方法是不是全 `nop` |
| **修法** | 需要**指令回填**：hook `art::interpreter` 或 dump 方法执行后的 `CodeItem`；`yingan-tuoxiu` 里有完整流程 |

---

### B3. 回包后装不上："INSTALL_PARSE_FAILED_NO_CERTIFICATES"

| | |
| --- | --- |
| **症状** | `adb install` 报签名错误 |
| **原因** | 改包后原签名失效，或 `META-INF` 残留旧签名 |
| **判断** | `unzip -l app.apk \| grep META-INF` |
| **修法** | 先删旧签名再重签，顺序不能反 |

```bash
# 正确顺序
zip -d app.apk "META-INF/*"
apksigner sign --ks my.keystore --ks-pass pass:123456 app.apk
apksigner verify --verbose app.apk
```

---

### B4. 重打包后闪退，logcat 无异常

| | |
| --- | --- |
| **症状** | 装上了，点开黑屏退出，`logcat` 干净 |
| **原因** | ① 加固的自校验检测到改包<br>② `assets` 里的完整性校验文件未更新 |
| **判断** | `logcat -b crash`；用 `strace` 看首个 `openat` 失败点 |
| **修法** | 找到校验函数（通常在 `Application.attachBaseContext`）并 patch 返回 true；或直接把校验值写回 |

---

### B5. multidex 只有第一个 dex 被处理

| | |
| --- | --- |
| **症状** | 主功能正常，某个次要功能 class not found |
| **原因** | 只 patch 了 `classes.dex`，漏了 `classes2.dex` |
| **判断** | `unzip -l app.apk \| grep 'classes.*dex'` |
| **修法** | 遍历所有 dex，逐个处理后再合并 |

---

## C. OLLVM / 反混淆

### C1. 反混淆后 CFG 仍有大量不可达块

| | |
| --- | --- |
| **症状** | 去完 BCF，ida 里还是一堆灰色块 |
| **原因** | 不透明谓词没完全消解，或 MBA 恒等式没化简 |
| **判断** | 统计 `jz/jnz` 后面的两个分支是否都跳到同一处 |
| **修法** | ① 用 `xigong-funk-hikari` 的 opaque predicate 消解<br>② 手工：把恒真/恒假条件替换成无条件跳转，再重建 CFG |

---

### C2. `BR`/`BLR` 间接跳转无法解析目标

| | |
| --- | --- |
| **症状** | 调用图是断的，无法确定调用关系 |
| **原因** | OLLVM 的 indirect branch 通过 GOT/表分发 |
| **判断** | 看 `BR` 前的 `LDR` 是否从固定表读取 |
| **修法** | ① 静态：解析 `adrp+ldr` 计算表地址，枚举表项<br>② 动态：gdb 在 `BR` 处下断，记录每次跳转目标，聚合出完整调用图 |

```bash
# gdb 脚本：记录所有 BR 目标
cat > br.gdb <<'EOF'
break *0x<函数地址>
commands
  silent
  printf "BR target: %p\n", $x1
  continue
end
EOF
gdb -x br.gdb -p <pid>
```

---

### C3. 字符串全是运行时解密，静态看不到

| | |
| --- | --- |
| **症状** | `.rodata` 里没有可读字符串 |
| **原因** | 字符串加密，跑起来才解密到栈上 |
| **判断** | 在解密函数返回处下断，看写入的 buffer |
| **修法** | ① Frida hook 解密函数，批量 dump 返回值<br>② 找解密循环，提取出密钥后离线批量解 |

```javascript
// Frida: 批量抓解密后的字符串
Interceptor.attach(Module.findBaseAddress('libtarget.so').add(0x12345), {
  onLeave(retval) {
    try { console.log('[str]', retval.readCString()); } catch(e) {}
  }
});
```

---

## D. Frida / Hook

### D1. `frida-ps -U` 看不到设备

| | |
| --- | --- |
| **症状** | `Failed to enumerate processes` |
| **原因** | ① frida-server 没起<br>② 版本不匹配<br>③ 非 root |
| **判断** | `adb shell ps \| grep frida` |
| **修法** | 版本必须**完全一致**：`pip show frida` 与 `frida-server --version` 对不上就换 |

```bash
# 检查版本一致性
frida --version
adb shell "/data/local/tmp/frida-server --version"
```

---

### D2. attach 成功但 hook 不生效（无日志输出）

| | |
| --- | --- |
| **症状** | `Frida` 提示 `Spawned`/`Attached`，但 `console.log` 一条没有 |
| **原因** | ① hook 的函数没被调用<br>② 偏移错（so 基址算错）<br>③ 函数被内联<br>④ 有反调试静默卸载 |
| **判断** | 先 hook 一个必然调用的函数（如 `open`/`malloc`）验证框架通不通 |
| **修法** | 按顺序排查：框架 → 偏移 → 内联 → 反调试 |

```javascript
// 第一步：验证框架（hook libc 的 open）
const open = Module.findExportByName('libc.so', 'open');
console.log('open addr:', open);   // 为 null 说明 hook 根本没加载
Interceptor.attach(open, {
  onEnter(args) { console.log('[open]', args[0].readCString()); }
});
```

---

### D3. 偏移算错的三种典型

| 症状 | 原因 | 修法 |
| --- | --- | --- |
| 目标 so 有多个同名（不同路径） | `Module.findBaseAddress` 取错 | 用 `Process.enumerateModules()` 过滤完整路径 |
| 用 IDA 的地址直接当偏移 | IDA 默认按 imagebase 0 显示 | 确认 IDA 里 `Edit → Segments → Rebase` 设为 0 |
| 加壳后运行时代码已解密 | 静态偏移 ≠ 运行时偏移 | 在解密完成后重新 dump，按新镜像算偏移 |

```javascript
// 精确定位模块
Process.enumerateModules()
  .filter(m => m.name.includes('target'))
  .forEach(m => console.log(m.name, m.base, m.path));
```

---

### D4. 一 attach 应用就退出

| | |
| --- | --- |
| **症状** | `frida -U -f com.xxx` 后进程消失 |
| **原因** | 反调试：检测 `ptrace`、`TracerPid`、frida 端口、线程名 |
| **判断** | `adb shell cat /proc/<pid>/status \| grep TracerPid` |
| **修法** | ① 用 `frida-server` 改名 + 改端口<br>② hook 反调试函数返回正常值<br>③ 用 `xigong-auto-reverse` 里的 `xigong-stealth-hook` |

```javascript
// 常见反调试点
const anti = [
  ['libc.so', 'ptrace'],
  ['libc.so', 'fopen'],   // fopen("/proc/self/status")
];
anti.forEach(([m, f]) => {
  const p = Module.findExportByName(m, f);
  if (p) Interceptor.replace(p, new NativeCallback(() => -1, 'int', []));
});
```

---

### D5. Android 高版本 Frida 注入失败

| | |
| --- | --- |
| **症状** | Android 14+ 上 `Failed to spawn: unable to connect` |
| **原因** | 新版本限制 `/proc/pid/mem` 写入、SELinux 策略收紧 |
| **判断** | `adb logcat \| grep -i selinux` |
| **修法** | ① `setenforce 0`（需 root）<br>② 用 `xigong-syscall-filter` 绕过<br>③ 换 `gadget` 注入方式（改 so 由 zygote 加载） |

---

## E. 动态调试

### E1. gdb 连不上 `gdbserver`

| | |
| --- | --- |
| **症状** | `Remote connection closed` |
| **原因** | 端口冲突 / `gdbserver` 架构不匹配 |
| **判断** | `adb shell "netstat -tlnp \| grep 23946"` |
| **修法** | 换端口 `gdbserver :12345`；架构必须与目标 so 一致（`arm64-v8a` 用 `gdbserver64`） |

---

### E2. 断点打不上（`Cannot insert breakpoint`）

| | |
| --- | --- |
| **症状** | 断点地址不可写 |
| **原因** | 该页是 `r-x` 不可写，或代码被加密 |
| **判断** | `gdb: info proc mappings` 看该地址权限 |
| **修法** | ① `mprotect` 后再下断<br>② 软断点不行就下**硬件断点** `hbreak`<br>③ 代码加密的话必须等解密完成 |

---

### E3. `strace` 看不到目标进程的系统调用

| | |
| --- | --- |
| **症状** | `strace -p` 输出为空 |
| **原因** | 权限不足 / 目标用了 seccomp 过滤 |
| **判断** | `cat /proc/<pid>/status \| grep Seccomp` |
| **修法** | 用 root；seccomp 场景改用 `bpftrace` 或内核模块 |

---

## F. 算法还原

### F1. 结果差几位 / 部分正确

| | |
| --- | --- |
| **症状** | 大部分输入对，个别错 |
| **原因** | ① 填充/对齐处理不同<br>② 大小端<br>③ 初始向量/盐值差异 |
| **判断** | 用**最短输入**（空串、1 字节）先对齐 |
| **修法** | 从空输入开始逐步加长度，找到第一个出错的边界 |

---

### F2. 完全不对但流程看着没错

| | |
| --- | --- |
| **症状** | 算法结构一致，结果完全不同 |
| **原因** | **常量表**被改动（S-box / 轮常量 / 密钥） |
| **判断** | 逐字节对比你的实现与原二进制的常量表 |
| **修法** | 从 `.rodata` 或解密函数里 dump 真实常量表替换 |

```bash
# 找 AES S-box（标准 63 7c 77 7b f2 6b 6f c5）
grep -aboP '\x63\x7c\x77\x7b\xf2\x6b\x6f\xc5' target.so
```

---

### F3. 有时间戳/随机数导致不可复现

| | |
| --- | --- |
| **症状** | 同样输入两次结果不同 |
| **原因** | 算法里混入了 `time()` / `rand()` / `getpid()` |
| **判断** | 同输入连跑 10 次，看是否稳定 |
| **修法** | 先冻结变量：hook `time` 返回固定值，hook `rand` 返回固定序列，再复现 |

```javascript
// Frida 冻结时间
const timePtr = Module.findExportByName('libc.so', 'time');
Interceptor.replace(timePtr, new NativeCallback(() => 1700000000, 'long', ['pointer']));
```

---

### F4. 哈希长度对但值不对

| | |
| --- | --- |
| **症状** | 长度 32 位，但值差很远 |
| **原因** | ① 加了自定义盐<br>② 多次嵌套（md5(md5(x))）<br>③ 编码差异（hex vs base64 中间层） |
| **判断** | 试 `md5(x)`、`md5(md5(x))`、`md5(x+salt)`、`md5(salt+x)` 四种组合 |
| **修法** | 用 `rev_crypto_calc` 批量验算组合 |

---

## G. 工具环境

### G1. `readelf` 不认 AArch64

| | |
| --- | --- |
| **修法** | `sudo apt install binutils-aarch64-linux-gnu`，用 `aarch64-linux-gnu-readelf` |

### G2. Windows 解不开 RAR5

| | |
| --- | --- |
| **症状** | 7-Zip 报 `Can not open file as archive` |
| **原因** | 是 RAR5 格式（头 `52 61 72 21 1A 07 01 00`），`7za.exe` 精简版不支持 |
| **修法** | 用完整版 `7z.exe`（带 `7z.dll`），或 `unrar` |

### G3. jadx 反编译卡死

| | |
| --- | --- |
| **修法** | 加参数 `--no-res --no-imports` 跳资源；或 `-j 1` 单线程降低内存 |

### G4. IDA F5 报 "call analysis failed"

| | |
| --- | --- |
| **原因** | 栈不平衡（常见于 OLLVM 或 ARM/Thumb 混用） |
| **修法** | ① 手动修 `sp` 偏移<br>② 强制 `T`/`A` 切换（Alt+G 设 T=0/1）<br>③ 用 `set segment` 修正段属性 |

---

## 使用方式

```
症状 → 本文件的字母编号 → 按"判断"跑命令 → 按"修法"处理
     ↓ 没有匹配
   描述症状给 re-dispatch，它会给出新的排查路径
```

