---
schema_version: 1
id: ALG-017
subject_id: algorithm
title: Day 17 DFS：从递归状态到路径回溯
status: active
type: new_lesson
estimated_minutes: 70
scheduled_at: "2026-11-15T10:00:00+08:00"
skills: [dfs, recursion, path-tracking, backtracking, grid-search, complexity-analysis]
roadmap_ref: README.md#35-天路线图
entry_document_path: day17/class_schedule.md
generated_from: [ALG-016, reviews/ALG-016.md]
why_now: Day 16 BFS 的四个实现已通过 12/12 测试；接下来把 Day 15 的树递归扩展为携带路径状态的 DFS，并通过回溯练习为后续图搜索与组合问题打基础。
deliverables:
  - day17/class_schedule.md
  - day17/work.js
  - npm run day17 的 12/12 通过结果
definition_of_done:
  - 独立完成 hasPathSum、allRootToLeafPaths、pathSum、findPathInGrid 四个函数
  - 运行 npm run day17，12/12 测试通过且进程退出码为 0
  - 所有返回路径互不共享可变数组，且没有修改输入树或网格
  - 实现达到题目注明的时间与空间复杂度，不把 DFS 误作无权最短路算法
  - 完成后通知教练批改 work.js
candidate_task_id: null
review_target_path: reviews/ALG-017.md
---

# 任务说明

本任务安排在 **2026-11-15（周日）10:00，Asia/Shanghai**，预计 70 分钟。网站用于查看本任务和课程；代码只在本地仓库中完成。

## 1. 阅读课程（15 分钟）

阅读 `day17/class_schedule.md`，重点弄清：

- 每一层 DFS 调用代表什么状态。
- 什么时候必须判断叶子节点。
- 为什么保存结果时要复制路径快照。
- `path` 与 `visited` 分别解决什么问题。
- 为什么 DFS 找到的第一条网格路径不保证最短。

## 2. 独立实现（40 分钟）

打开 `day17/work.js`，依次完成四个 TODO。建议先完成两个存在性/枚举树题，再做带目标和的回溯，最后处理网格 DFS。

不要修改测试来换取通过，也不要覆盖 Day 16 或更早的历史代码。

## 3. 测试与修正（15 分钟）

运行：

```bash
npm run day17
```

逐个处理失败用例，直到看到：

```text
12/12 tests passed
```

完成后直接告诉教练“ALG-017 已完成，帮我批改”。不需要创建或填写 `worksheet.md`，也不需要把作业迁到网页。
