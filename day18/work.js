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
function searchBST(root, target) { // 在二叉搜索树里查找值为 target 的节点，找不到返回 null
  let node = root; // 从根节点出发，之后每次只沿着一个方向往下走
  while (node !== null) { // 当前节点还存在就继续比较，走到空位说明这条路结束了
    if (node.value === target) { // 当前节点的值正好等于目标
      return node; // 命中后返回这个节点本身
    } // 结束相等判断
    if (target < node.value) { // 目标更小，按 BST 有序性它只可能在左子树
      node = node.left; // 排除右子树，下一步只进入左孩子
    } else { // 目标更大，只可能在右子树
      node = node.right; // 排除左子树，下一步只进入右孩子
    } // 结束这一轮的方向选择
  } // 结束沿唯一路径向下查找
  return null; // 走到空指针仍未命中，树中没有这个值
} // 结束 BST 查找

/** 插入互不重复的新值；重复值保持原树。返回根节点。 */
function insertIntoBST(root, value) { // 把新值接到 BST 的唯一空位上，重复值不改树，并返回根
  if (root === null) { // 空树没有现成节点可以挂接
    return new TreeNode(value); // 只新建一个节点，它自己成为根
  } // 结束空树插入
  let parent = root; // 从原根开始找空位，沿途节点全部复用
  while (true) { // 要么遇到重复值返回，要么找到空孩子后返回
    if (value === parent.value) { // 当前节点已经等于待插入的值
      return root; // 重复值不插入，原树和原根都保持不变
    } // 结束重复值判断
    if (value < parent.value) { // 新值更小，唯一可能的位置在左子树
      if (parent.left === null) { // 左孩子为空，这就是该挂新节点的位置
        parent.left = new TreeNode(value); // 只创建一个新节点并连到左边
        return root; // 插入完成，根节点没有被替换
      } // 结束左空位插入
      parent = parent.left; // 左边已有节点，继续向下寻找空位
    } else { // 新值更大，唯一可能的位置在右子树
      if (parent.right === null) { // 右孩子为空，这就是该挂新节点的位置
        parent.right = new TreeNode(value); // 只创建一个新节点并连到右边
        return root; // 插入完成，根节点没有被替换
      } // 结束右空位插入
      parent = parent.right; // 右边已有节点，继续向下寻找空位
    } // 结束左右方向选择
  } // 结束寻找唯一空位
} // 结束 BST 插入

/** 判断整棵树是否满足严格 BST 约束。空树合法。 */
function isValidBST(root) { // 用祖先传来的开区间检查整棵树是否是严格 BST
  function withinBounds(node, lower, upper) { // 当前值必须严格大于 lower 且严格小于 upper
    if (node === null) { // 空节点没有值，不会突破任何边界
      return true; // 空树和空子树都算合法
    } // 结束空节点判断
    if (node.value <= lower || node.value >= upper) { // 等于边界同样非法，用来拦住重复值和越界子孙
      return false; // 当前值不在祖先允许的开区间内
    } // 结束当前节点的边界检查
    const leftIsValid = withinBounds(node.left, lower, node.value); // 进入左子树时把上界收紧成当前值
    if (leftIsValid === false) { // 左子树已经出现越界节点
      return false; // 不必再检查右子树，整棵树非法
    } // 结束左子树失败后的提前返回
    return withinBounds(node.right, node.value, upper); // 进入右子树时把下界收紧成当前值
  } // 结束带上下界的递归检查

  return withinBounds(root, Number.NEGATIVE_INFINITY, Number.POSITIVE_INFINITY); // 根节点一开始没有祖先限制
} // 结束 BST 合法性判断

/** 返回第 k 小值；k 不是正整数或超过节点数时返回 null。 */
function kthSmallest(root, k) { // 按中序从小到大计数，返回第 k 小的值
  if (Number.isInteger(k) === false || k <= 0) { // k 必须是正整数，0、负数和非整数都无效
    return null; // 无效的 k 按题目约定返回 null
  } // 结束 k 的合法性检查
  let visited = 0; // 记录中序遍历已经访问过的节点个数
  let answer = null; // 命中第 k 小时保存节点值，节点不够时保持 null
  function visitInOrder(node) { // 中序顺序是左子树、当前节点、右子树，命中后停止
    if (node === null || answer !== null) { // 空节点或者前面已经找到答案
      return; // 这条分支不再继续，避免遍历剩余节点
    } // 结束提前停止判断
    visitInOrder(node.left); // 先访问左子树，因为左边的值都更小
    if (answer !== null) { // 左子树中已经数到第 k 小
      return; // 当前节点和右子树都不用再访问
    } // 结束左子树命中后的停止
    visited += 1; // 当前节点是下一个更大的值，访问计数加一
    if (visited === k) { // 计数刚好等于 k
      answer = node.value; // 当前值就是第 k 小
      return; // 命中后立刻返回，不再进入右子树
    } // 结束命中判断
    visitInOrder(node.right); // 还没数到 k，继续到更大的右子树里找
  } // 结束这一层中序访问

  visitInOrder(root); // 从根节点开始按中序计数
  return answer; // 找到则返回第 k 小值，不够 k 个节点时返回 null
} // 结束第 k 小查询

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
