"use strict";

const assert = require("node:assert/strict");

// 输入为有限数值组成的稠密数组。只修改四个 TODO，堆操作请使用迭代。
// 第 2、3 题的自测会调用第 1 题，请按顺序完成。

/**
 * 判断数组是否满足小顶堆的父子关系。空数组合法，不能修改输入。
 * @param {number[]} nums
 * @return {boolean}
 */
function isMinHeap(nums) { // 只读检查父子关系，不修改输入数组
  for (let i = 1; i < nums.length; i++) { // 从第二个节点起逐条检查父子边，空数组不会进入循环
    const parent = Math.floor((i - 1) / 2); // 用完全二叉树下标算出当前节点的父节点
    if (nums[parent] > nums[i]) { // 父节点比孩子大，这条边就不满足小顶堆
      return false; // 发现一条违规边即可结束
    } // 当前这条边合法，继续看下一个节点
  } // 所有存在的父子边都已检查
  return true; // 没有违规边，空数组和单元素也算合法
}

/**
 * 向已有小顶堆原地插入一个值。允许重复，目标为 O(log(n+1)) 时间。
 * @param {number[]} heap
 * @param {number} value
 * @return {void}
 */
function pushMin(heap, value) { // 把 value 原地插入已有小顶堆
  heap.push(value); // 先接到数组末尾，完全二叉树的形状保持完整
  let index = heap.length - 1; // 记录新元素当前下标，准备向上找位置
  while (index > 0) { // 还没到根，就继续和父节点比较
    const parent = Math.floor((index - 1) / 2); // 计算当前节点的父节点下标
    if (heap[parent] <= heap[index]) { // 父节点已经不大于新值，相等也可以停
      break; // 堆序已经恢复，结束上浮
    } // 父节点更大，新值还要继续上移
    const swapped = heap[index]; // 暂存当前节点的值，避免交换时被覆盖
    heap[index] = heap[parent]; // 把较大的父节点换到当前位置
    heap[parent] = swapped; // 把较小的新值换到父节点位置
    index = parent; // 新值已经到了上一层，下一轮从这里继续上浮
  } // 到达根或父节点不大于自己时循环结束
}

/**
 * 原地移除并返回堆顶。空堆返回 null，目标为 O(log(n+1)) 时间。
 * @param {number[]} heap
 * @return {number|null}
 */
function popMin(heap) { // 原地移除并返回当前最小值
  if (heap.length === 0) { // 空堆没有可弹出的元素
    return null; // 按契约返回 null，而不是 undefined
  } // 堆里至少有一个元素
  const minimum = heap[0]; // 先保存堆顶，它一定是当前最小值
  const last = heap.pop(); // 取走末尾节点，数组变短后仍是完全二叉树
  if (heap.length === 0) { // 原来只有一个元素，取走后堆已经空了
    return minimum; // 不必再把末尾元素写回下标 0
  } // 还有剩余节点，需要用末尾元素补到根再下沉
  heap[0] = last; // 把末尾元素放到根的位置
  let index = 0; // 从根开始，沿较小孩子的路径向下修复
  while (true) { // 每次只处理当前位置和它的孩子
    const left = index * 2 + 1; // 左孩子下标，可能已经超出数组
    const right = index * 2 + 2; // 右孩子下标，叶子或只有左孩子时不存在
    let smallest = index; // 先假设自己就是父节点和孩子里的最小值
    if (left < heap.length && heap[left] < heap[smallest]) { // 用下标判断左孩子存在，数值 0 也算存在
      smallest = left; // 左孩子更小，记下它
    } // 左孩子不存在或并不更小，保持当前候选
    if (right < heap.length && heap[right] < heap[smallest]) { // 右孩子存在，并且比当前候选更小
      smallest = right; // 选择更小的右孩子，避免把较大孩子换上去
    } // 没有更小的右孩子时，候选保持不变
    if (smallest === index) { // 两个孩子都不比自己小，当前位置已经满足堆序
      break; // 停止下沉
    } // 还有更小的孩子，需要交换后继续向下
    const swapped = heap[index]; // 暂存当前位置的值
    heap[index] = heap[smallest]; // 把较小的孩子换上来
    heap[smallest] = swapped; // 把当前值换到那个孩子的位置
    index = smallest; // 下一轮从刚换下去的位置继续下沉
  } // 下沉路径走完，堆序恢复
  return minimum; // 返回一开始保存的原堆顶
}

/**
 * 用 pushMin、popMin 维护最多 k 个候选值，不排序、不修改 nums。
 * 重复值分别计数。k 必须是 1 到 nums.length 之间的整数，否则返回 null。
 * @param {number[]} nums
 * @param {number} k
 * @return {number|null}
 */
function findKthLargest(nums, k) { // 用大小不超过 k 的小顶堆求第 k 大
  if (!Number.isInteger(k) || k < 1 || k > nums.length) { // k 必须是 1 到数组长度之间的整数
    return null; // 排名非法或数组为空时没有第 k 大
  } // k 合法，开始维护最多 k 个候选
  const heap = []; // 单独建堆，只读 nums，不修改原数组
  for (let i = 0; i < nums.length; i++) { // 按原顺序扫描每个值，重复值各自占一个名额
    const value = nums[i]; // 取出当前元素，只读不写
    if (heap.length < k) { // 名额还没满，目前看到的值全部保留
      pushMin(heap, value); // 新候选入堆，堆顶仍是其中最小的
    } else if (value > heap[0]) { // 堆已满，只有比当前门槛更大的值才值得留下
      popMin(heap); // 淘汰候选里最小的那个，它最容易被替换
      pushMin(heap, value); // 把更大的新值放回，堆里仍是目前最大的 k 个
    } // 新值不大于堆顶时跳过，现有候选都至少和它一样大
  } // 全部元素处理完，堆里是最大的 k 个值
  return heap[0]; // 这 k 个值里的最小值就是第 k 大
}

// 以下是自测。只对副本排序以核对元素数量和值，允许多种合法堆布局。
function checkHeap(heap, sortedValues) {
  assert.deepEqual([...heap].sort((a, b) => a - b), sortedValues, "堆内元素有遗漏或多余");
  assert.equal(isMinHeap(Object.freeze([...heap])), true, "操作后堆序被破坏");
  if (heap.length > 0) assert.equal(heap[0], sortedValues[0], "堆顶应为最小值");
}

const tests = [
  ["判断 · 空数组和单元素", () => {
    assert.equal(isMinHeap(Object.freeze([])), true);
    assert.equal(isMinHeap(Object.freeze([0])), true);
  }],
  ["判断 · 兄弟无序、重复、负数", () => {
    assert.equal(isMinHeap(Object.freeze([-4, 0, -2, 0, 8, -2])), true);
  }],
  ["判断 · 根节点违规和深层左孩子违规", () => {
    assert.equal(isMinHeap(Object.freeze([3, 1, 5])), false);
    assert.equal(isMinHeap(Object.freeze([0, 8, 2, 4])), false);
  }],
  ["判断 · 仅右孩子违规，值为零", () => {
    assert.equal(isMinHeap(Object.freeze([-2, 3, 1, 7, 0])), false);
  }],

  ["插入 · 空堆", () => {
    const heap = [];
    pushMin(heap, 0);
    checkHeap(heap, [0]);
  }],
  ["插入 · 跨越多层直到根", () => {
    const heap = [2, 5, 3, 8, 11, 4, 6];
    pushMin(heap, -9);
    checkHeap(heap, [-9, 2, 3, 4, 5, 6, 8, 11]);
  }],
  ["插入 · 停在中间层", () => {
    const heap = [-3, 6, 2, 9];
    pushMin(heap, 0);
    checkHeap(heap, [-3, 0, 2, 6, 9]);
  }],
  ["插入 · 连续写入相同值和较大值", () => {
    const heap = [1];
    for (const value of [1, 1, 10, 10]) pushMin(heap, value);
    checkHeap(heap, [1, 1, 1, 10, 10]);
  }],

  ["弹出 · 空堆、单元素和再次弹空", () => {
    const heap = [0];
    assert.equal(popMin([]), null);
    assert.equal(popMin(heap), 0);
    assert.deepEqual(heap, []);
    assert.equal(popMin(heap), null);
  }],
  ["弹出 · 补位后只有左孩子", () => {
    const heap = [-1, 0, 8];
    assert.equal(popMin(heap), -1);
    checkHeap(heap, [0, 8]);
  }],
  ["弹出 · 右孩子更小，继续下沉", () => {
    const heap = [1, 5, 2, 7, 8, 3, 4, 10];
    assert.equal(popMin(heap), 1);
    checkHeap(heap, [2, 3, 4, 5, 7, 8, 10]);
  }],
  ["优先队列 · 入队和出队交错，重复值不能丢", () => {
    const heap = [1, 4, 2];
    assert.equal(popMin(heap), 1);
    pushMin(heap, -0.5);
    pushMin(heap, 2);
    assert.equal(popMin(heap), -0.5);
    pushMin(heap, 0);
    for (const expected of [0, 2, 2, 4]) assert.equal(popMin(heap), expected);
    assert.deepEqual(heap, []);
  }],

  ["第 k 大 · 无效排名和空数组", () => {
    for (const k of [-1, 0, 1.5, "2", NaN, 4]) {
      assert.equal(findKthLargest(Object.freeze([3, 1, 2]), k), null);
    }
    assert.equal(findKthLargest(Object.freeze([]), 1), null);
  }],
  ["第 k 大 · k 为 1、n 和单个元素", () => {
    const nums = Object.freeze([-8, -3.5, -6, -12]);
    assert.equal(findKthLargest(nums, 1), -3.5);
    assert.equal(findKthLargest(nums, nums.length), -12);
    assert.equal(findKthLargest(Object.freeze([0]), 1), 0);
  }],
  ["第 k 大 · 重复值占多个名额", () => {
    const nums = Object.freeze([3, 9, 1, 9, 7, 0]);
    assert.equal(findKthLargest(nums, 2), 9);
    assert.equal(findKthLargest(nums, 3), 7);
  }],
  ["第 k 大 · 混合序列所有排名与输入保护", () => {
    const nums = Object.freeze([14, 1, -3, 0, 22, 9, 3, 22, -5, 20, 2, 6]);
    const expected = [...nums].sort((a, b) => b - a);
    expected.forEach((value, i) => assert.equal(findKthLargest(nums, i + 1), value));
  }],
];

function runTests() {
  let passed = 0;
  for (const [name, run] of tests) {
    try {
      run();
      passed += 1;
      console.log(`PASS ${name}`);
    } catch (error) {
      console.error(`FAIL ${name}\n  ${error.message}`);
    }
  }
  console.log(`\n${passed}/${tests.length} tests passed`);
  if (passed !== tests.length) process.exitCode = 1;
}

if (require.main === module) runTests();

module.exports = { isMinHeap, pushMin, popMin, findKthLargest };
