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
function hasPathSum(root, targetSum) { // 判断是否存在一条根到叶子、节点值之和等于 targetSum 的路径
  if (root === null) { // 空树没有任何根到叶路径
    return false; // 题目规定空树返回 false
  } // 结束空树判断
  function dfs(node, remaining) { // 从当前节点出发，判断能否用剩余目标和走到某个叶子
    const nextRemaining = remaining - node.value; // 扣掉当前节点值，得到子树还需要凑齐的和
    if (node.left === null && node.right === null) { // 左右都为空才是叶子，前缀和相等还不能算找到
      return nextRemaining === 0; // 叶子上剩余和刚好为 0，说明整条路径和等于目标
    } // 结束叶子判断

    if (node.left !== null && dfs(node.left, nextRemaining)) { // 先搜左子树，找到就可以提前结束
      return true; // 左子树已经存在一条满足条件的根到叶路径
    } // 结束左子树搜索

    if (node.right !== null && dfs(node.right, nextRemaining)) { // 左边没有答案时再搜右子树
      return true; // 右子树存在满足条件的路径
    } // 结束右子树搜索

    return false; // 当前节点左右两边都走不到目标和，数值可能为负所以不能靠大小剪枝
  } // 结束这一层递归

  return dfs(root, targetSum); // 从根节点开始搜索，初始剩余和就是目标值
} // 结束路径和存在性判断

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
function allRootToLeafPaths(root) { // 按从左到右的 DFS 顺序列出所有根到叶路径
  if (root === null) { // 空树没有路径
    return []; // 题目规定空树返回空数组
  } // 结束空树判断
  const result = []; // 收集每条根到叶路径的独立快照
  const path = []; // 所有分支共用这一条路径，离开节点时再撤销
  function dfs(node) { // 把从根走到当前节点的路径继续延伸到叶子
    path.push(node.value); // 选择当前节点，把它加进共享路径

    if (node.left === null && node.right === null) { // 到达叶子，当前 path 已是一条完整根到叶路径
      result.push([...path]); // 复制快照，后面的 push 和 pop 不能改掉已经保存的结果
    } else { // 还不是叶子，继续向下分支
      if (node.left !== null) { // 有左孩子就先走左边，保证结果从左到右
        dfs(node.left); // 递归枚举左子树延伸出的所有根到叶路径
      } // 结束左子树枚举

      if (node.right !== null) { // 左边处理完再走右边
        dfs(node.right); // 递归枚举右子树延伸出的所有根到叶路径
      } // 结束右子树枚举
    } // 结束叶子与非叶子的分支

    path.pop(); // 撤销当前节点，让共享路径回到进入本节点之前
  } // 结束当前节点的回溯

  dfs(root); // 从根节点开始枚举
  return result; // 返回全部互相独立的路径数组
} // 结束所有根到叶路径枚举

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
function pathSum(root, targetSum) { // 列出所有节点值之和等于 targetSum 的根到叶路径
  const result = []; // 存放每一条命中目标的路径快照
  const path = []; // 共享当前路径，用回溯避免每一层都复制整条路径

  function dfs(node, remaining) { // 从当前节点继续寻找剩余和为 remaining 的叶子路径
    if (node === null) { // 空节点不能累加，也不是叶子
      return; // 结束这一支搜索
    } // 结束空节点判断

    path.push(node.value); // 选择当前节点，加入共享路径
    const nextRemaining = remaining - node.value; // 减去当前值，得到子节点还要凑的和

    if (node.left === null && node.right === null && nextRemaining === 0) { // 必须同时是叶子，并且路径和刚好等于目标
      result.push([...path]); // 保存独立副本，后续回溯不能污染这条答案
    } // 结束命中判断

    dfs(node.left, nextRemaining); // 先搜索左子树；节点值可能为负，不能因为剩余和变小就剪枝
    dfs(node.right, nextRemaining); // 再搜索右子树，保持从左到右的顺序
    path.pop(); // 撤销当前节点，供右侧或其他分支继续复用同一条 path
  } // 结束当前层的选择、递归和撤销

  dfs(root, targetSum); // 从根开始，剩余和初始就是目标值；空树会在入口直接返回
  return result; // 没有命中时这个数组仍然是空的
} // 结束目标路径和枚举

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
function findPathInGrid(grid) { // 用 DFS 找一条从左上角到右下角的可行路径，不要求最短
  const rows = grid.length; // 读取网格行数
  const columns = grid[0].length; // 读取网格列数，题目保证网格非空且是矩形

  if (grid[0][0] === 1 || grid[rows - 1][columns - 1] === 1) { // 起点或终点是障碍时不可能有路径
    return []; // 按题目要求直接返回空数组
  } // 结束起终点阻挡判断

  const visited = Array.from({ length: rows }, () => Array(columns).fill(false)); // 单独记录走过的格子，避免修改输入，也避免在环里来回走
  const path = []; // 当前正在尝试的路线，成功时留在这里的就是答案
  const directions = [[1, 0], [-1, 0], [0, 1], [0, -1]]; // 依次尝试下、上、右、左四个相邻方向

  function dfs(row, column) { // 从当前格子继续搜索能否到达右下角
    path.push([row, column]); // 选择当前格子，用新数组保存坐标，不改动 grid
    visited[row][column] = true; // 标记这个格子已经进入过搜索

    if (row === rows - 1 && column === columns - 1) { // 当前格子就是右下角
      return true; // 当前 path 已是一条可行路径，沿递归逐层成功返回
    } // 结束终点判断

    for (const [rowStep, columnStep] of directions) { // 逐个尝试四个正交邻居
      const nextRow = row + rowStep; // 计算邻居的行号
      const nextColumn = column + columnStep; // 计算邻居的列号
      const inside = nextRow >= 0 && nextRow < rows && nextColumn >= 0 && nextColumn < columns; // 邻居必须仍在网格内部

      if (!inside || grid[nextRow][nextColumn] === 1 || visited[nextRow][nextColumn]) { // 越界、障碍或已搜索过的格子都不能走
        continue; // 换下一个方向
      } // 结束非法邻居判断

      if (dfs(nextRow, nextColumn)) { // 沿这个邻居可以到达终点
        return true; // 保留当前格子，不再从 path 里撤销
      } // 结束这条成功分支
    } // 结束四个方向的尝试

    path.pop(); // 四个方向都到不了终点，撤销当前格子，回到上一个岔路
    return false; // 从这里走不到终点；visited 继续保留，因为再次进入也不会产生新的可达区域
  } // 结束当前格子的搜索

  if (!dfs(0, 0)) { // 从左上角开始搜索
    return []; // 整张网格都无法到达右下角
  } // 结束失败判断

  return path; // 返回找到的任意一条可行路径
} // 结束网格寻路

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
