# 算法作业回归本地 `work.js` 闭环

- 日期：2026-11-11
- 状态：已验证
- 变更类型：规则 / 课程结构 / 测试

## 背景与目标

算法作业在网站中编辑和提交不如直接在学习仓库完成方便。学习者决定恢复原有方式：网站只承担课程展示和当前任务安排；每天在本地 `dayN/work.js` 中实现函数、运行内置测试，完成后再通知教练批改。`worksheet.md`、网页代码编辑和网页作答证据不再属于算法课闭环。

## 范围

- 包含：收敛算法仓的作业规则与网站能力；移除 Day 16 空白作答单；按 `work.js` 与本地测试批改 ALG-016；生成 Day 17 课程、代码作业与任务安排。
- 不包含：删除平台通用代码编辑功能；修改其他科目的网页作答方式；替学习者填写 Day 17 的 TODO；部署网站或同步第三方日历。

## 现状分析

- ALG-016 的 `day16/work.js` 已完成，`npm run day16` 为 12/12；输入不变性、空树、单节点、单格网格和不可达网格均有测试覆盖。
- `day16/worksheet.md` 仍是空白模板，旧任务却把它和口述说明列为交付物，与学习者确认的新流程冲突。
- `study.yml` 仍声明 `answer.inline`、`code.edit` 和 `platform_submissions`，网站因此会把算法作业当成网页作答工作区。
- 路线图的下一主题是 Day 17 DFS，当前尚无 `day17/` 文件和 `npm run day17` 命令。

## 方案与取舍

以 `work.js` 作为每天唯一作业载体：文件内保留清晰的输入输出契约、目标复杂度、TODO 和自动测试。批改只引用代码、测试结果、边界行为、输入不变性和可读性，不再等待作答单或口述记录。

网站继续读取 `class_schedule.md`、`NEXT_TASK.md`、进度与批改，但算法仓不再声明网页作答能力。`paths.submissions` 继续保留 `day*/work.js`，作为仓库内作业事实源和安全路径声明；由于平台文档列表只展示 Markdown，它不会形成网页作答入口。平台通用能力不删除，以免影响其他学习计划或未来用途。

Day 17 聚焦“DFS 中沿当前路径携带状态并正确回退”，使用二叉树题承接 Day 15 的递归遍历，避免提前占用 Day 23 的图与岛屿专题。

## 实际修改

- `study.yml`：作业路径只保留 `day*/work.js`，移除 `platform_submissions`、`answer.inline` 与 `code.edit`，完成证据改为实现和测试。
- `AGENTS.md`、`README.md`：固定“网站看课与任务、本地完成和测试 `work.js`、通知教练批改”的闭环，取消作答单和网页代码提交要求。
- `day16/worksheet.md`：删除未填写的空白模板；`day16/class_schedule.md` 改为代码自查与独立批改入口。
- `reviews/ALG-016.md`：保存 Day 16 的 12/12 测试、额外边界检查、复杂度和分项批改，结论为 100/100、可以推进。
- `day17/class_schedule.md`、`day17/work.js`：新增 DFS 路径状态、快照、回溯和网格可达路径课程，以及四题 12 个测试的 TODO 作业。
- `package.json`：新增 `npm run day17`。
- `NEXT_TASK.md`：唯一正式任务推进为 ALG-017，安排在 2026-11-15 10:00（Asia/Shanghai），并显式把 `day17/class_schedule.md` 声明为网站学习入口。
- `PROGRESS.md`、`learning-state.yml`：ALG-016 结项，路线推进至 Day 17，并安排 2026-11-29 的 BFS 间隔复习。

## 学习流程与数据影响

- 新闭环：网站查看课程与任务 → 本地完成 `dayN/work.js` → 运行 `npm run dayN` → 通知教练 → 保存批改并安排下一天。
- 历史 `work.js` 和批改保留；只删除没有作答内容的 Day 16 空白模板。
- ALG-016 按代码和测试结项；单次通过记为已练习，不自动等同于长期掌握。

## 验收与验证

- [x] `npm run day16`：12/12 通过；额外单行/单列网格、终点阻塞、右斜树和输入不变性检查通过。
- [x] `npm run day17`：新作业 TODO 基线按预期为 0/12；只在内存中注入参考实现后为 12/12，确认测试题面可解且运行器正确。
- [x] `python scripts/validate-study-repositories.py --study-home D:\mine\study\my-plan`：五个学习仓清单与当前任务全部通过，algorithm 命中 ALG-017。
- [x] 平台注册表实测：算法能力不含 `answer.inline` / `code.edit`，ALG-017 的显式任务入口解析为 `day17/class_schedule.md`（lesson），不回退到 `NEXT_TASK.md`。
- [x] `python -m pytest tests\backend\test_registry.py tests\contracts\test_contract_examples.py -q`：49 passed、1 skipped；跳过项是当前 Windows 权限不支持符号链接。
- [x] 状态一致性：README、NEXT_TASK、PROGRESS、learning-state 均指向 Day 17 / ALG-017，且不再注册 worksheet 或网页作答能力。
- [x] `git diff --check` 通过。

## 风险与回滚

风险是旧书签仍能打开历史作答单，或学习者误以为网站能保存算法代码。通过移除空白作答单、撤销算法网页作答能力并在 README 中明确本地命令降低歧义。回滚时可恢复 `study.yml` 的能力声明和作答单模板；`work.js`、历史代码与批改不受影响。

## 关联项

- ALG-016
- ALG-017
