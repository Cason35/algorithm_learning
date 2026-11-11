"use strict";

const assert = require("node:assert/strict");

class TreeNode {
  constructor(value, left = null, right = null) {
    this.value = value;
    this.left = left;
    this.right = right;
  }
}

/**
 * 任务 1：判断是否存在目标路径和
 *
 * @param {TreeNode | null} root
 * @param {number} targetSum
 * @return {boolean}
 *
 * 判断是否存在一条从根节点到叶子节点的路径，使路径上的节点值之和等于 targetSum。
 * 叶子节点必须同时没有左、右子节点。空树返回 false，不能修改输入树。
 *
 * 示例输入：
 * const root = buildTree([5, 4, 8, 11, null, 13, 4, 7, 2]);
 * hasPathSum(root, 22);
 *
 * 一条符合条件的路径：5 -> 4 -> 11 -> 2
 * 最终输出：true
 *
 * 目标复杂度：时间 O(n)，递归栈空间 O(h)
 */
function hasPathSum(root, targetSum) {
  // TODO: 用 DFS 判断是否存在满足条件的根到叶路径
  return undefined;
}

/**
 * 任务 2：列出所有根到叶路径
 *
 * @param {TreeNode | null} root
 * @return {number[][]}
 *
 * 按从左到右的 DFS 顺序返回所有根到叶路径。
 * 每条结果路径必须是独立数组，不能修改输入树。空树返回 []。
 *
 * 示例输入：
 * const root = buildTree([1, 2, 3, null, 5]);
 * allRootToLeafPaths(root);
 *
 * 输入表示的树：
 *     1
 *    / \
 *   2   3
 *    \
 *     5
 *
 * 最终输出：[[1, 2, 5], [1, 3]]
 *
 * 目标复杂度：时间 O(n + output)，不计返回结果时额外空间 O(h)
 */
function allRootToLeafPaths(root) {
  // TODO: 维护当前 path；到达叶子时保存路径快照；离开节点前恢复 path
  return undefined;
}

/**
 * 任务 3：列出所有目标路径和
 *
 * @param {TreeNode | null} root
 * @param {number} targetSum
 * @return {number[][]}
 *
 * 返回所有节点值之和等于 targetSum 的根到叶路径，按从左到右的 DFS 顺序排列。
 * 每条结果路径必须是独立数组，不能修改输入树。没有答案时返回 []。
 *
 * 示例输入：
 * const root = buildTree([5, 4, 8, 11, null, 13, 4, 7, 2, null, null, 5, 1]);
 * pathSum(root, 22);
 *
 * 最终输出：[[5, 4, 11, 2], [5, 8, 4, 5]]
 *
 * 目标复杂度：时间 O(n + output)，不计返回结果时额外空间 O(h)
 */
function pathSum(root, targetSum) {
  // TODO: 同时维护当前路径与路径和，使用“选择 -> 递归 -> 撤销选择”
  return undefined;
}

/**
 * 任务 4：使用 DFS 寻找一条网格路径
 *
 * @param {number[][]} grid 非空矩形网格；0 可通行，1 是障碍
 * @return {number[][]}
 *
 * 从左上角 [0, 0] 出发，每次只能向上、下、左、右移动一格，
 * 返回到右下角 [rows - 1, columns - 1] 的任意一条可行路径。
 * 路径中的每项是 [row, column]。起点或终点被阻挡、或者无法到达时返回 []。
 * 不能修改输入 grid；不要求也不保证返回最短路径。
 *
 * 示例输入：
 * const grid = [
 *   [0, 0, 1],
 *   [1, 0, 0],
 *   [0, 0, 0],
 * ];
 * findPathInGrid(grid);
 *
 * 一种合法输出：[[0, 0], [0, 1], [1, 1], [1, 2], [2, 2]]
 *
 * 目标复杂度：时间 O(rows * columns)，空间 O(rows * columns)
 */
function findPathInGrid(grid) {
  // TODO: 用 visited 防止重复搜索，用 path 保存当前路线；失败返回时撤销路径选择
  return undefined;
}

/**
 * 按层序数组创建二叉树，null 表示该位置没有节点。
 *
 * @param {(number | null)[]} values
 * @return {TreeNode | null}
 */
function buildTree(values) {
  if (values.length === 0 || values[0] === null) {
    return null;
  }

  const root = new TreeNode(values[0]);
  const queue = [root];
  let head = 0;
  let index = 1;

  while (head < queue.length && index < values.length) {
    const node = queue[head];
    head += 1;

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

/**
 * @param {TreeNode | null} root
 * @return {(number | null)[]}
 */
function treeToLevelOrder(root) {
  if (root === null) {
    return [];
  }

  const result = [];
  const queue = [root];
  let head = 0;

  while (head < queue.length) {
    const node = queue[head];
    head += 1;

    if (node === null) {
      result.push(null);
      continue;
    }

    result.push(node.value);
    queue.push(node.left);
    queue.push(node.right);
  }

  while (result[result.length - 1] === null) {
    result.pop();
  }

  return result;
}

/**
 * @param {number[][]} grid
 * @param {number[][]} path
 */
function assertValidGridPath(grid, path) {
  assert.ok(Array.isArray(path), "path should be an array");
  assert.ok(path.length > 0, "path should not be empty");
  assert.deepEqual(path[0], [0, 0]);
  assert.deepEqual(path[path.length - 1], [grid.length - 1, grid[0].length - 1]);

  const seen = new Set();

  for (let index = 0; index < path.length; index += 1) {
    const point = path[index];
    assert.ok(Array.isArray(point) && point.length === 2, "each path item should be [row, column]");

    const [row, column] = point;
    assert.ok(Number.isInteger(row) && Number.isInteger(column), "coordinates should be integers");
    assert.ok(row >= 0 && row < grid.length, "row should stay inside the grid");
    assert.ok(column >= 0 && column < grid[0].length, "column should stay inside the grid");
    assert.equal(grid[row][column], 0, "path should only use passable cells");

    const key = `${row},${column}`;
    assert.equal(seen.has(key), false, "path should not visit the same cell twice");
    seen.add(key);

    if (index > 0) {
      const [previousRow, previousColumn] = path[index - 1];
      assert.equal(
        Math.abs(row - previousRow) + Math.abs(column - previousColumn),
        1,
        "consecutive cells should be orthogonally adjacent",
      );
    }
  }
}

const tests = [
  {
    name: "hasPathSum: finds a root-to-leaf path",
    run: () => assert.equal(
      hasPathSum(buildTree([5, 4, 8, 11, null, 13, 4, 7, 2]), 22),
      true,
    ),
  },
  {
    name: "hasPathSum: a matching non-leaf prefix is not enough",
    run: () => {
      const root = buildTree([1, 2]);

      assert.equal(hasPathSum(root, 1), false);
      assert.equal(hasPathSum(root, 3), true);
    },
  },
  {
    name: "hasPathSum: empty tree and no mutation",
    run: () => {
      const root = buildTree([1, -2, 3, 4]);

      assert.equal(hasPathSum(null, 0), false);
      assert.equal(hasPathSum(root, 3), true);
      assert.deepEqual(treeToLevelOrder(root), [1, -2, 3, 4]);
    },
  },
  {
    name: "allRootToLeafPaths: branching tree",
    run: () => assert.deepEqual(
      allRootToLeafPaths(buildTree([1, 2, 3, null, 5])),
      [[1, 2, 5], [1, 3]],
    ),
  },
  {
    name: "allRootToLeafPaths: single-node tree",
    run: () => assert.deepEqual(allRootToLeafPaths(buildTree([7])), [[7]]),
  },
  {
    name: "allRootToLeafPaths: empty tree, independent paths, and no mutation",
    run: () => {
      const root = buildTree([1, 2, 3]);
      const paths = allRootToLeafPaths(root);

      assert.deepEqual(allRootToLeafPaths(null), []);
      assert.deepEqual(paths, [[1, 2], [1, 3]]);
      paths[0].push(99);
      assert.deepEqual(paths[1], [1, 3]);
      assert.deepEqual(treeToLevelOrder(root), [1, 2, 3]);
    },
  },
  {
    name: "pathSum: returns every matching root-to-leaf path",
    run: () => assert.deepEqual(
      pathSum(buildTree([5, 4, 8, 11, null, 13, 4, 7, 2, null, null, 5, 1]), 22),
      [[5, 4, 11, 2], [5, 8, 4, 5]],
    ),
  },
  {
    name: "pathSum: negative values and single-node tree",
    run: () => {
      assert.deepEqual(pathSum(buildTree([-2, null, -3]), -5), [[-2, -3]]);
      assert.deepEqual(pathSum(buildTree([1]), 1), [[1]]);
    },
  },
  {
    name: "pathSum: no match, independent paths, and no mutation",
    run: () => {
      const root = buildTree([1, 0, 0]);
      const paths = pathSum(root, 1);

      assert.deepEqual(paths, [[1, 0], [1, 0]]);
      paths[0].push(99);
      assert.deepEqual(paths[1], [1, 0]);
      assert.deepEqual(pathSum(root, 99), []);
      assert.deepEqual(treeToLevelOrder(root), [1, 0, 0]);
    },
  },
  {
    name: "findPathInGrid: returns a valid reachable path",
    run: () => {
      const grid = [
        [0, 0, 1, 0],
        [1, 0, 0, 0],
        [0, 0, 1, 0],
      ];

      assertValidGridPath(grid, findPathInGrid(grid));
    },
  },
  {
    name: "findPathInGrid: blocked or unreachable destination",
    run: () => {
      assert.deepEqual(findPathInGrid([[1, 0], [0, 0]]), []);
      assert.deepEqual(findPathInGrid([[0, 0], [0, 1]]), []);
      assert.deepEqual(findPathInGrid([[0, 1, 0], [0, 1, 0], [0, 1, 0]]), []);
    },
  },
  {
    name: "findPathInGrid: single cell and no mutation",
    run: () => {
      const grid = [[0, 0], [1, 0]];

      assert.deepEqual(findPathInGrid([[0]]), [[0, 0]]);
      assertValidGridPath(grid, findPathInGrid(grid));
      assert.deepEqual(grid, [[0, 0], [1, 0]]);
    },
  },
];

function runTests() {
  let passed = 0;

  for (const test of tests) {
    try {
      test.run();
      passed += 1;
      console.log(`PASS ${test.name}`);
    } catch (error) {
      console.error(`FAIL ${test.name}`);
      console.error(`  ${error.message}`);
    }
  }

  console.log(`\n${passed}/${tests.length} tests passed`);

  if (passed !== tests.length) {
    process.exitCode = 1;
  }
}

if (require.main === module) {
  runTests();
}

module.exports = {
  TreeNode,
  hasPathSum,
  allRootToLeafPaths,
  pathSum,
  findPathInGrid,
  buildTree,
  treeToLevelOrder,
};
