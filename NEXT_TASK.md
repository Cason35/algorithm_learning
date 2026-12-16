---
schema_version: 1
id: ALG-020
subject_id: algorithm
title: Day 20 前缀树与搜索建议
status: active
type: new_lesson
estimated_minutes: 90
scheduled_at: "2026-12-20T10:00:00+08:00"
skills: [trie-insertion, prefix-lookup, exact-word, ordered-suggestions]
roadmap_ref: README.md#35-天路线图
entry_document_path: day20/class_schedule.md
generated_from:
  - reviews/ALG-019.md
  - reviews/ALG-018.md
  - README.md
why_now: Day 19 小顶堆原测试 16/16 并通过额外检查。按 35 天路线转到搜索建议，区分共享路径与完整词。沿用迭代习惯，避免 Day 18 超深递归的限制。
deliverables:
  - day20/work.js
definition_of_done:
  - 在本地完成 insertWord、findPrefixNode、hasWord、suggest 四个函数，按约定处理空词、重复插入和前缀成词
  - 原地插入并复用已有节点，查询不修改树，定位返回原引用，迭代处理两万字符长链
  - 搜索建议按字典序返回独立数组，处理空前缀与非法上限，限于目标子树并在凑满时停止
  - 保留原测试，运行 npm run day20 获得 18/18 tests passed 且退出码为 0，通知教练批改本地代码
candidate_task_id: ALG-021
review_target_path: reviews/ALG-020.md
---

# Day 20 · 命令面板的搜索建议

建议 12 月 20 日周日 10:00 开始，预计 90 分钟。

1. 用 20 分钟读[课程](day20/class_schedule.md)，跟着示例标出可作为完整词的节点，观察字典序访问分支的次序。
2. 用 50 分钟在本地 `day20/work.js` 完成四个 TODO。先插入并定位前缀，再判完整词，最后生成有数量上限的建议。
3. 留 20 分钟在算法仓库运行 `npm run day20`，检查只读、顺序和长链。通过后直接通知教练批改。

只在本机完成作业，无需网页提交。候选 ALG-021 为周复盘 3，保留广度优先搜索、深树、堆与前缀树的迁移检查。
