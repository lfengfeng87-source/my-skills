---
name: skills-hub
description: 全来源技能市场管理：自动发现本机所有 coding agent 的技能目录，一键收编进 DSH 用户库供 skill 工具调用；内置 6600+ ntd 技能市场可浏览搜索安装，支持注入开销统计、模型可见性治理、回收站恢复、共享池迁移与批量分发。
---
# dsh-skills-hub（通用版）

来源：dsh.pub 插件 `dsh-skills-hub`（lfengfeng87-source 复刻自 weibaohui/skills-management，MIT，v0.9.3）。通用化为「本机技能资产全量治理」工作流技能：不依赖特定宿主，agent 从会话直接管理所有执行器的技能来源。

## 能力面

1. **全来源自动发现**：扫描 `~/.xxx/skills` 约定目录（`.claude` → Claude、`.cursor` → Cursor、`.codex` → Codex…），内置表覆盖 dsh/mimo/zhanlu 等不合约定的路径；软链/junction 跟随，路径去重，key 冲突自动加后缀
2. **技能市场**：内置 ntd-resource 仓库（6600+ 技能），稀疏检出 `skills/` 子树，每日自动同步；可换源、换分支、换检出目录
3. **一键收编**：任意执行器技能 → DSH 用户库（`~/.dsh/skills`），复制后模型可见（`skill` 工具可调用）
4. **批量分发**：一次装到多个执行器目录，逐目标隔离结果（一个失败不拖累整批）
5. **共享池迁移**：技能目录实体移入 `~/.agents/skills`，原位置留链接（Windows junction / POSIX symlink），多执行器共享一份物理副本
6. **回收站**：删除 = 移入暂存（默认 30 天保留），可恢复/彻底删除/清空；跨盘自动降级复制+删除
7. **模型可见性治理**：`disable-model-invocation` frontmatter 键开关——市场货架默认不进模型目录（数千条候选会把 slash 菜单刷爆），装到用户库后才可见；已装技能可单独切换
8. **注入开销统计**：≈token/字符 估算（js-tiktoken cl100k_base），列表排序用
9. **Share-run**：技能目录内跑真实 headless 任务（`dsh --profile headless`），cwd = 技能目录

## 执行纪律

1. **市场货架不进模型目录**：默认 `publishMarket: false`，数千条候选只作浏览/安装货架，不刷 slash 菜单；装到用户库后才进 `available_skills`
2. **安装前守卫**：已装同名技能无 `overwrite` 拒绝；只读来源拒绝写入；目标根不存在拒绝（不在没装该工具的机器上凭空造 `~/.xxx/skills`）
3. **删除走回收站**：默认移入暂存可恢复，`trash: false` 才永久删除；恢复时原位置已被占用则显式拒绝
4. **共享池迁移守卫**：只读来源/已是链接/已在池里/池里同名已存在，一律拒绝不静默覆盖；建链失败尽力回滚
5. **批量安装逐目标隔离**：一个目标失败不拖累整批，返回 `{ key, ok, error }` 数组
6. **市场同步远程优先**：`fetch + reset --hard`，本地损坏自愈；稀疏检出只拉 `skills/` 子树省流量
7. **凭据不回显**：token 只写不回读，state 文件 0600 权限

## 流程模板

### 安装市场技能到用户库

```
浏览市场列表（GET /skills-hub/api）→ 选技能
→ POST /skills-hub/api/install {name, overwrite?}
→ 复制到 ~/.dsh/skills/<name>/ → invalidate 注册表刷新
→ 验证：skill 工具 available_skills 可见
```

### 从执行器收编技能

```
GET /skills-hub/api/executors?executor=<key> → 浏览来源技能
→ POST /skills-hub/api/install {name, from: <key>, overwrite?}
→ 复制到 ~/.dsh/skills/<name>/ → 模型可见
```

### 批量分发到多执行器

```
POST /skills-hub/api/install-to {name, from?, targets: [claude, cursor, codex], overwrite?}
→ 逐目标复制到各 ~/.xxx/skills/<name>/ → 返回 results[] 每目标 ok/error
```

### 迁移到共享池

```
POST /skills-hub/api/migrate-to-pool {name, executor?}
→ 实体目录移入 ~/.agents/skills/<name>/ → 原位置留 junction/symlink
→ 多执行器共享一份物理副本，各自链接引用
```

### 删除与恢复

```
DELETE /skills-hub/api {name, executor?} → 移入回收站（trashId）
→ GET /skills-hub/api/trash → 浏览暂存项
→ POST /skills-hub/api/trash/restore {id} → 恢复到原始目录
→ DELETE /skills-hub/api/trash {id} → 彻底删除单条
→ DELETE /skills-hub/api/trash {all: true} → 清空
```

### 模型可见性切换

```
PUT /skills-hub/api/invocation {name, modelInvocable: true|false}
→ 写/删 frontmatter disable-model-invocation 键 → invalidate 刷新注册表
```

## 宿主适配

- **DSH 原生**：bundle + webServer 路由 `/skills-hub/api` + settings 服务持久化
- **任意有 shell 的宿主**：用 git clone/pull 同步市场，手动复制技能目录到 `~/.dsh/skills/`，纪律不变
- **无 DSH 的宿主**：把技能目录拷到 `~/.dsh/skills/<name>/SKILL.md` 即可被 DSH 热加载（需重启）
- **Claude Code / Cursor / Codex**：各自 `~/.xxx/skills/` 目录约定一致，批量分发直接复制

## 已知限制

- 市场同步需 git 在 PATH；无 git 时市场功能不可用（执行器扫描/安装不受影响）
- 共享池迁移在 Windows 建 junction（无需管理员权限），POSIX 建 dir symlink
- 市场货架默认不进模型目录（`publishMarket: false`），需显式开启才进 `available_skills`
- Share-run 需 `dsh` CLI 在 PATH（`SKILLS_DSH_BIN` 环境变量可覆盖路径）

