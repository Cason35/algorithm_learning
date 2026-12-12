---
schema_version: 1
id: ALG-019
subject_id: algorithm
title: Day 19 堆、优先队列与 Top K
status: active
type: new_lesson
estimated_minutes: 70
scheduled_at: "2026-12-13T10:00:00+08:00"
skills: [min-heap, priority-queue, top-k]
roadmap_ref: README.md#35-天路线图
entry_document_path: day19/class_schedule.md
generated_from: [ALG-018, reviews/ALG-018.md]
why_now: Day 18 的二叉搜索树实现通过 12 项测试和 6 组补测。现在把第 k 小的思路迁移到连续到来的数据，用数组堆保留最大的 k 个值，迭代调整时只走一条树高路径。
deliverables:
  - day19/work.js
definition_of_done:
  - 独立完成 isMinHeap、pushMin、popMin、findKthLargest 四个函数
  - 用迭代上浮和下沉原地调整小顶堆，正确处理空堆、单元素、单侧孩子和重复值
  - 复用堆操作求第 k 大，不修改输入或对全部输入排序，辅助空间 O(k)
  - 运行 npm run day19，16/16 测试通过且退出码为 0，通知教练批改本地代码
candidate_task_id: ALG-020
review_target_path: reviews/ALG-019.md
---

# Day 19 · 谁应该排在堆顶

沿用原定的 **2026-12-13（周日）10:00，Asia/Shanghai** 学习时段。网站用于看课，在算法仓库本地完成作业。

1. **手推 15 分钟。** 阅读[今日课程](day19/class_schedule.md)。跟着重试队列示例，画出插入 1、取走 1 后的数组，观察每次变化涉及哪条路径。
2. **实现 40 分钟。** 打开 `day19/work.js`，依次完成堆序判断、插入、弹出、第 k 大。保留已有测试。即使堆内兄弟节点无序，堆顶仍需是最小值。
3. **自测 15 分钟。** 在算法仓库运行 `npm run day19`。先修复堆序判断，再检查上浮与下沉，最后看重复值能否分别占据名次。目标为 `16/16 tests passed`。

完成后直接通知教练批改 `day19/work.js`，无需网页交卷。候选 ALG-020 为 Day 20 前缀树与搜索建议，待本次批改后决定是否启用。
