"use strict";

const assert = require("node:assert/strict");

class TreeNode {
  constructor(value, left = null, right = null) {
    this.value = value;
    this.left = left;
    this.right = right;
  }
}

/** 返回目标节点，找不到返回 null。目标复杂度：平均 O(log n)，最坏 O(n)。 */
function searchBST(root, target) {
  // TODO: 利用 BST 有序性，只进入一个方向。
}

/** 插入互不重复的新值；重复值保持原树。返回根节点。 */
function insertIntoBST(root, value) {
  // TODO: 找到唯一空位并连接新节点。
}

/** 判断整棵树是否满足严格 BST 约束。空树合法。 */
function isValidBST(root) {
  // TODO: 为每个节点维护来自祖先的上下界。
}

/** 返回第 k 小值；k 不是正整数或超过节点数时返回 null。 */
function kthSmallest(root, k) {
  // TODO: 使用中序遍历计数，命中后提前停止。
}

function buildTree(values) {
  if (values.length === 0 || values[0] === null) return null;
  const root = new TreeNode(values[0]);
  const queue = [root];
  let head = 0;
  let index = 1;
  while (head < queue.length && index < values.length) {
    const node = queue[head++];
    if (values[index] !== null && values[index] !== undefined) {
      node.left = new TreeNode(values[index]);
      queue.push(node.left);
    }
    index += 1;
    if (index < values.length && values[index] !== null && values[index] !== undefined) {
      node.right = new TreeNode(values[index]);
      queue.push(node.right);
    }
    index += 1;
  }
  return root;
}

function inOrderValues(root, result = []) {
  if (root === null) return result;
  inOrderValues(root.left, result);
  result.push(root.value);
  inOrderValues(root.right, result);
  return result;
}

const tests = [
  { name: "search: finds root", run: () => assert.equal(searchBST(buildTree([8, 3, 10]), 8)?.value, 8) },
  { name: "search: finds nested value", run: () => assert.equal(searchBST(buildTree([8, 3, 10, 1, 6]), 6)?.value, 6) },
  { name: "search: missing and empty", run: () => { assert.equal(searchBST(buildTree([8, 3, 10]), 7), null); assert.equal(searchBST(null, 1), null); } },
  { name: "insert: empty tree", run: () => assert.deepEqual(inOrderValues(insertIntoBST(null, 5)), [5]) },
  { name: "insert: keeps sorted order", run: () => assert.deepEqual(inOrderValues(insertIntoBST(buildTree([8, 3, 10, 1, 6]), 7)), [1, 3, 6, 7, 8, 10]) },
  { name: "insert: duplicate is ignored", run: () => { const root = buildTree([8, 3, 10]); assert.equal(insertIntoBST(root, 3), root); assert.deepEqual(inOrderValues(root), [3, 8, 10]); } },
  { name: "validate: valid trees", run: () => { assert.equal(isValidBST(null), true); assert.equal(isValidBST(buildTree([8, 3, 10, 1, 6, null, 14])), true); } },
  { name: "validate: catches ancestor violation", run: () => assert.equal(isValidBST(buildTree([10, 5, 15, null, 12])), false) },
  { name: "validate: rejects duplicates", run: () => assert.equal(isValidBST(buildTree([2, 1, 2])), false) },
  { name: "kth: first and middle", run: () => { const root = buildTree([8, 3, 10, 1, 6, null, 14]); assert.equal(kthSmallest(root, 1), 1); assert.equal(kthSmallest(root, 3), 6); } },
  { name: "kth: last", run: () => assert.equal(kthSmallest(buildTree([8, 3, 10, 1, 6, null, 14]), 6), 14) },
  { name: "kth: invalid k", run: () => { const root = buildTree([2, 1, 3]); assert.equal(kthSmallest(root, 0), null); assert.equal(kthSmallest(root, 4), null); assert.equal(kthSmallest(null, 1), null); } },
];

function runTests() {
  let passed = 0;
  for (const test of tests) {
    try { test.run(); passed += 1; console.log(`PASS ${test.name}`); }
    catch (error) { console.error(`FAIL ${test.name}`); console.error(`  ${error.message}`); }
  }
  console.log(`\n${passed}/${tests.length} tests passed`);
  if (passed !== tests.length) process.exitCode = 1;
}

if (require.main === module) runTests();

module.exports = { TreeNode, searchBST, insertIntoBST, isValidBST, kthSmallest, buildTree, inOrderValues };
