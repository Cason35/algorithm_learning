---
id: fc13bc37c8ef59f4ac865d9d3dc74355
---
# algorithm_learning

前端工程师算法训练营，使用 JavaScript 刷主流算法题。

## 课程周期

建议按 **35 天** 学完第一轮，每天 60-90 分钟：

- 30 天：覆盖主流算法和高频题型，可以开始稳定做简单题和部分中等题。
- 35 天：多 5 天复盘和综合训练，更适合形成题感。
- 45-60 天：如果目标是大厂面试，可以在 35 天后进入二刷和专题强化。

我的建议：先走 35 天。每一天会有：

- `class_schedule.md`：当天学习课程、原理讲解、生活例子、举一反三。
- `work.js`：当天作业，你完成后运行自测；每个作业函数会带力扣风格的 `@param` / `@return` 注释，先说明输入输出契约。
- `reviews/ALG-xxx.md`：基于代码与本地测试生成的独立批改和学习总结，不把批改混进课程正文。

完整闭环是：网站查看 `class_schedule.md` 与当前任务 → 在本仓库完成 `work.js` → 本地运行对应的 `npm run dayN` → 通知教练批改 → 保存 `reviews/` 并更新 `PROGRESS.md`、`learning-state.yml` 与 `NEXT_TASK.md`。单次作业通过不自动等于长期掌握。

学习网站只负责课程展示和任务安排，不提供算法作业编辑、提交或执行。`work.js` 始终在本地学习仓库中完成，测试也只在可信的本地环境运行。

## 35 天路线图

| 天数 | 主题 | 重点 |
| --- | --- | --- |
| Day 1 | 复杂度 + 哈希表 | Big O、Map、Set、频次统计、两数之和思路 |
| Day 2 | 数组基础 | 原地修改、去重、移动零、边界处理 |
| Day 3 | 字符串基础 | 字符计数、回文、字符串扫描 |
| Day 4 | 双指针 | 左右指针、快慢指针、对撞指针 |
| Day 5 | 滑动窗口 | 固定窗口、可变窗口、最长/最短子串 |
| Day 6 | 前缀和 | 区间和、差分、子数组统计 |
| Day 7 | 周复盘 1 | 数组/字符串/哈希综合练习 |
| Day 8 | 栈 | 括号匹配、单调栈入门 |
| Day 9 | 队列 | 普通队列、双端队列、任务调度直觉 |
| Day 10 | 链表 | 指针引用、反转链表、删除节点 |
| Day 11 | 二分查找 | 有序数组、搜索边界、答案二分 |
| Day 12 | 排序 | 快排/归并思想、JS sort 注意点 |
| Day 13 | 递归 | 调用栈、终止条件、拆分问题 |
| Day 14 | 周复盘 2 | 栈/队列/链表/二分综合练习 |
| Day 15 | 树基础 | 二叉树遍历、前中后序 |
| Day 16 | BFS | 层序遍历、最短步数 |
| Day 17 | DFS | 深度搜索、路径记录 |
| Day 18 | 二叉搜索树 | 有序性、查找、验证 |
| Day 19 | 堆 | Top K、优先队列 |
| Day 20 | Trie | 前缀树、搜索建议 |
| Day 21 | 周复盘 3 | 树/堆/Trie 综合练习 |
| Day 22 | 图基础 | 邻接表、节点、边 |
| Day 23 | 图 BFS/DFS | 连通块、岛屿问题 |
| Day 24 | 拓扑排序 | 依赖关系、课程表 |
| Day 25 | 并查集 | 分组、连通性、朋友圈 |
| Day 26 | 回溯 | 组合、排列、子集 |
| Day 27 | 贪心 | 局部最优、区间问题 |
| Day 28 | 周复盘 4 | 图/回溯/贪心综合练习 |
| Day 29 | 动态规划入门 | 状态、选择、转移方程 |
| Day 30 | 一维 DP | 爬楼梯、打家劫舍、最大子数组 |
| Day 31 | 二维 DP | 路径、网格、编辑距离直觉 |
| Day 32 | 背包问题 | 0/1 背包、容量选择 |
| Day 33 | 高频综合 1 | 哈希 + 双指针 + 滑窗 |
| Day 34 | 高频综合 2 | 树 + 图 + 回溯 |
| Day 35 | 总复盘 | 错题复盘、面试讲题训练 |

## 使用方式

运行某天作业：

```bash
npm run day1
npm run day2
npm run day3
npm run day4
npm run day5
npm run day6
npm run day7
npm run day8
npm run day9
npm run day10
npm run day11
npm run day12
npm run day13
npm run day14
npm run day15
npm run day16
npm run day17
npm run day18
npm run day19
npm run day20
```

或者直接：

```bash
node day1/work.js
node day2/work.js
node day3/work.js
node day4/work.js
node day5/work.js
node day6/work.js
node day7/work.js
node day8/work.js
node day9/work.js
node day10/work.js
node day11/work.js
node day12/work.js
node day13/work.js
node day14/work.js
node day15/work.js
node day16/work.js
node day17/work.js
node day18/work.js
node day19/work.js
node day20/work.js
```

第一次运行通常会失败，因为函数里留了 TODO。你完成实现后再运行，全部通过后告诉我：

```text
我写完 day1/work.js 了，帮我批改
```

我会继续作为你的算法老师检查实现质量，并把批改保存到独立的 `reviews/ALG-xxx.md` 后再更新学习状态。
