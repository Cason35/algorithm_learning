---
id: 43b16335cf6a58449bb81764961e7b60
---
# Day 9：队列

## 今天目标

Day 8 学了栈，规则是“后进先出”。Day 9 学队列，规则刚好反过来：

```text
先进先出
```

也就是先排队的人，先被处理。

JavaScript 数组可以用 `push` 入队，但不建议频繁用 `shift` 出队，因为 `shift()` 会让后面的元素整体前移，单次可能是 `O(n)`。

今天我们用更稳的写法：

```js
const queue = [];
let head = 0;

queue.push(value); // 入队
const front = queue[head]; // 队头
head++; // 出队
```

## 1. 生活例子

队列就像排队买奶茶：

- 先到的人站在前面。
- 店员每次服务队头。
- 新来的人排到队尾。

这就是队列：

- 入队：放到队尾。
- 出队：从队头拿走。
- 队头：下一个要被处理的人。

## 2. 队列适合什么题

看到这些信号，可以想队列：

- 按到达顺序处理。
- 请求、消息、任务排队。
- 先进先出。
- 最近一段时间内的请求。
- 层序遍历。
- 广度优先搜索。

前端里的类似场景：

- 消息队列。
- 任务调度。
- 请求限流。
- Toast 依次展示。
- 页面埋点按顺序上报。

## 3. 为什么少用 shift

`shift()` 看起来像真正的出队：

```js
const first = queue.shift();
```

但它会把数组后面的所有元素向前挪一位。数据小时没事，算法题里如果大量出队，就可能退化。

更推荐：

```js
let head = 0;

const first = queue[head];
head++;
```

数组内容没有真的删除，但 `head` 左边的区域已经逻辑失效。

## 4. 固定时间窗口队列

例题：统计最近 `3000ms` 内有多少请求。

每来一个请求时间 `t`：

1. 把 `t` 入队。
2. 队头如果小于 `t - 3000`，说明过期，移动 `head`。
3. 当前有效请求数是 `queue.length - head`。

这类题的本质是：队列保存“还在有效时间范围内的请求”。

## 5. 固定大小队列

移动平均值也适合队列。

比如窗口大小为 3，数据流来了：

```text
1, 10, 3, 5
```

每次新值入队，同时维护 `sum`：

- 队列长度超过 3 时，队头出队，并从 `sum` 里减掉。
- 当前平均值是 `sum / 有效元素数量`。

如果每次都重新求和，复杂度会变高。维护 `sum` 是队列题常见的配套状态。

## 6. 循环队列直觉

循环队列是固定容量队列的一种实现方式。

它用数组加两个指针：

- `front`：队头位置。
- `size`：当前元素数量。
- 入队位置可以通过 `(front + size) % capacity` 算出来。

取模的意义是：到数组尾部以后绕回开头。

今天不要求写完整类，只要能理解这种“固定空间复用”的思想。

## 7. 双端队列与单调队列

双端队列可以从两头进出：

- 队头出。
- 队尾进。
- 队尾也能出。

滑动窗口最大值会用到单调队列：

- 队列里存下标。
- 队头是当前窗口最大值下标。
- 新元素进来时，把队尾所有比它小的下标弹掉。
- 窗口左边界移动时，把过期下标从队头移走。

这其实和 Day 8 的单调栈很像，只是队列还要处理“窗口过期”。

## 8. 今日作业

打开 `day9/work.js`，完成 4 个函数：

1. `recentRequestCounts(times, windowSize)`：给定递增请求时间，返回每次请求后窗口内请求数量。
2. `movingAverage(values, size)`：返回数据流每一步的移动平均值。
3. `countStudentsUnableToEat(students, sandwiches)`：模拟学生排队拿三明治。
4. `maxSlidingWindow(nums, k)`：用单调队列返回每个窗口最大值。

运行自测：

```bash
npm run day9
```

## 9. 今天讲题模板

队列题讲题时可以按这个顺序：

1. 队列里存什么？
2. 队头元素什么时候失效？
3. 新元素什么时候入队？
4. 是否需要维护额外状态，比如 `sum`、`count`、`max`？
5. 是否需要双端队列或单调队列？
6. 为什么不用 `shift()`，或者为什么 `shift()` 在这里可以接受？

你写完后告诉我，我会批改 Day 9，并把总结追加到这里。

## 10. 批改总结（2026-07-07）

### 自测结果

`npm run day9` 通过：`12/12 tests passed`。

### 掌握情况

你已经能用队列思路完成题目，功能样例全部通过。尤其是 `maxSlidingWindow` 里，你已经能想到“队列里存下标，队头表示当前窗口最大值下标”，这是单调队列最重要的直觉。

四个函数的完成情况：

1. `recentRequestCounts(times, windowSize)`：功能通过，但用了 `queue.shift()` 移除过期请求。JS 数组的 `shift()` 会移动后续元素，可能让整体复杂度退化。
2. `movingAverage(values, size)`：功能通过，也维护了 `runningSum`，方向正确；但窗口超长时用了 `queue.shift()`，空间和时间复杂度都可以更稳。
3. `countStudentsUnableToEat(students, sandwiches)`：通过。题目允许 `O(n^2)` 模拟，所以当前写法可以接受；如果想优化，可以直接统计 0/1 学生数量。
4. `maxSlidingWindow(nums, k)`：功能通过，单调队列逻辑正确；但移除过期下标时用了 `queue.shift()`，不符合我们 Day 9 刻意练的 `head` 指针写法。

### 需要二次修改的点

Day 9 的核心训练点是：不要用 `shift()` 做频繁出队。

`recentRequestCounts` 可以这样改：

```js
const queue = [];
let head = 0;

queue.push(time);
while (head < queue.length && queue[head] < time - windowSize) {
  head++;
}
result.push(queue.length - head);
```

`movingAverage` 也可以用 `head` 指针：

```js
queue.push(value);
runningSum += value;

if (queue.length - head > size) {
  runningSum -= queue[head];
  head++;
}

result.push(runningSum / (queue.length - head));
```

`maxSlidingWindow` 的单调队列也建议用 `head` 表示有效队头：

```js
while (head < deque.length && deque[head] <= i - k) {
  head++;
}
```

队尾仍然可以用 `pop()`，因为 `pop()` 是 `O(1)`。

### 今天真正学到的东西

队列题不只是“先进先出”，还要在 JS 里注意实现成本。

- `push()` / `pop()` 通常是 `O(1)`。
- `shift()` 会移动数组元素，不适合频繁出队。
- `head` 指针可以把出队变成逻辑移动。
- 单调队列本质上是“队头管窗口最大值，队尾维护单调性”。

功能过样例是第一步；队列题真正达标，还要看出队是否保持线性复杂度。

### 二次修改复批

二次修改后再次运行 `npm run day9`，结果通过：`12/12 tests passed`。

这次主要问题已经修好：

1. `recentRequestCounts(times, windowSize)`：已经改成 `head` 指针逻辑出队，不再用 `shift()` 移除过期请求，时间复杂度达标。
2. `movingAverage(values, size)`：已经用 `head` 指针移除旧值，并继续维护 `runningSum`，避免每次重新求和。
3. `countStudentsUnableToEat(students, sandwiches)`：也改成了队头指针和三明治指针，避免了频繁 `shift()`；模拟思路仍然清晰。
4. `maxSlidingWindow(nums, k)`：已经用 `head` 指针处理过期下标，队尾仍然用 `pop()` 维护单调性，单调队列核心逻辑正确。

还有一个更细的工程点：`head++` 是逻辑出队，数组里的旧元素不会立刻消失。对 `recentRequestCounts` 这种目标空间本来是 `O(n)` 的题没有问题；但 `movingAverage` 和 `maxSlidingWindow` 如果严格要求物理空间保持 `O(size)` / `O(k)`，可以进一步用循环数组，或者在 `head` 很大时做一次压缩。

当前阶段你已经掌握了队列题最关键的复杂度意识：不要在 JS 里频繁用 `shift()` 当出队。

## 生活例子与实际用途（补充）

队列像窗口排号：先到先服务；双端队列还允许两头进出。实际可用于请求调度、消息消费、任务缓冲、最近 N 次统计和滑动窗口最大值；在 JavaScript 中频繁 `shift()` 会搬动数组，生产实现常用队首指针或环形队列。
