---
schema_version: 1
id: ALG-018
subject_id: algorithm
title: Day 18 二叉搜索树：利用有序性缩小搜索范围
status: active
type: new_lesson
estimated_minutes: 70
scheduled_at: "2026-12-13T10:00:00+08:00"
skills: [binary-search-tree, ordered-search, recursion, in-order-traversal, boundary-validation]
roadmap_ref: README.md#35-天路线图
entry_document_path: day18/class_schedule.md
generated_from: [ALG-017, reviews/ALG-017.md]
why_now: Day 17 DFS 四个实现已通过 12/12 测试和额外边界检查；接下来利用树的有序性学习定向查找、全局边界验证与顺序统计。
deliverables:
  - day18/class_schedule.md
  - day18/work.js
  - npm run day18 的 12/12 通过结果
definition_of_done:
  - 独立完成 searchBST、insertIntoBST、isValidBST、kthSmallest 四个函数
  - 运行 npm run day18，12/12 测试通过且进程退出码为 0
  - 验证函数能识别祖先边界违规和重复值，插入不会重复创建已有值
  - 解释平衡 BST 的平均复杂度和退化链表的最坏复杂度
  - 完成后通知教练批改 work.js
candidate_task_id: null
review_target_path: reviews/ALG-018.md
---

# 任务说明

本任务安排在 **2026-12-13（周日）10:00，Asia/Shanghai**，预计 70 分钟。网站用于查看本任务和课程；代码只在本地仓库中完成。

## 1. 阅读课程（15 分钟）

阅读 `day18/class_schedule.md`，重点弄清：

- BST 的严格有序约束作用于整棵子树，而不只是父子节点。
- 查找与插入为什么每层只进入一个方向。
- 为什么验证 BST 需要携带祖先给出的上下界。
- 为什么中序遍历会产生递增序列。
- 普通 BST 为什么可能退化成链表。

## 2. 独立实现（40 分钟）

打开 `day18/work.js`，依次完成四个 TODO。建议先完成查找与插入，再做区间验证，最后处理中序计数。

不要修改测试来换取通过，也不要覆盖 Day 16 或更早的历史代码。

## 3. 测试与修正（15 分钟）

运行：

```bash
npm run day18
```

逐个处理失败用例，直到看到：

```text
12/12 tests passed
```

完成后直接告诉教练“ALG-018 已完成，帮我批改”。不需要创建或填写 `worksheet.md`，也不需要把作业迁到网页。
