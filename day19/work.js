"use strict";

const assert = require("node:assert/strict");

// 输入为有限数值组成的稠密数组。只修改四个 TODO，堆操作请使用迭代。
// 第 2、3 题的自测会调用第 1 题，请按顺序完成。

/**
 * 判断数组是否满足小顶堆的父子关系。空数组合法，不能修改输入。
 * @param {number[]} nums
 * @return {boolean}
 */
function isMinHeap(nums) {
  throw new Error("TODO 1 · 检查每条父子边");
}

/**
 * 向已有小顶堆原地插入一个值。允许重复，目标为 O(log(n+1)) 时间。
 * @param {number[]} heap
 * @param {number} value
 * @return {void}
 */
function pushMin(heap, value) {
  throw new Error("TODO 2 · 找到新元素向上移动的停止条件");
}

/**
 * 原地移除并返回堆顶。空堆返回 null，目标为 O(log(n+1)) 时间。
 * @param {number[]} heap
 * @return {number|null}
 */
function popMin(heap) {
  throw new Error("TODO 3 · 注意只剩一个元素或只有一个孩子的情况");
}

/**
 * 用 pushMin、popMin 维护最多 k 个候选值，不排序、不修改 nums。
 * 重复值分别计数。k 必须是 1 到 nums.length 之间的整数，否则返回 null。
 * @param {number[]} nums
 * @param {number} k
 * @return {number|null}
 */
function findKthLargest(nums, k) {
  throw new Error("TODO 4 · 堆满之后，哪个值决定新元素能否留下？");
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
