# my-skills · 通用技能总库

全部技能集中在 **[`00-00-通用技能总库/`](./00-00-通用技能总库)** 一个目录下。

```powershell
git clone https://github.com/lfengfeng87-source/my-skills.git
Copy-Item ".\my-skills\00-00-通用技能总库\*" -Destination "$env:USERPROFILE\.dsh\skills\" -Recurse -Force
```

- 入口索引：`00-00-通用技能总库/00-总索引/SKILL.md`（单文件版，14 类任务路由 + 全技能清单）
- 单项技能：`00-00-通用技能总库/<技能名>/SKILL.md`
- 该目录内 `README.md` 有完整安装说明与技能列表。

> 旧版把技能平铺在仓库根目录，现已全部移入 `00-00-通用技能总库/`，根目录只保留本 README。

## 01-通用技能总库

`00-00` 之外的剩余技能（WorkBuddy / ZCode / Trae CN / Codex / DSH 来源中未进 00-00 的部分），共 1217 个，按目录名去重，frontmatter `name` 已与目录名对齐。

`powershell
Copy-Item ".\my-skills\01-通用技能总库\*" -Destination "$env:USERPROFILE\.dsh\skills\" -Recurse -Force
`

> 其中 `ComposioHQ_awesome-claude-skills__*` / `anthropics_skills__*` / `openai_skills__*` 等带前缀的目录是 WorkBuddy 的仓库快照命名，内容与 00-00 里的同名技能一致，只装 00-00 即可；需要 WorkBuddy 原样结构时再装 01。