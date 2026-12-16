"use strict";

const assert = require("node:assert/strict");

/** @typedef {{word: string|null, children: Map<string, TrieNode>}} TrieNode */

/** @return {TrieNode} */
function createNode() {
  return { word: null, children: new Map() };
}

// 所有词和前缀只含 a 到 z 的小写字母，也可能为空。四题均使用迭代。
// 可按需要使用这个常量。只实现四个 TODO，保留下方自测。
const ALPHABET = "abcdefghijklmnopqrstuvwxyz";

/**
 * 在原树中插入非空词。复用已有节点，终点的 word 保存完整词。
 * 忽略空词，对同一词重复插入的结果不变。
 * @param {TrieNode} root
 * @param {string} word
 * @return {void}
 */
function insertWord(root, word) {
  throw new Error("TODO insertWord");
}

/**
 * 只读。返回路径终点的原节点，无该路径返回 null。空前缀返回根。
 * @param {TrieNode} root
 * @param {string} prefix
 * @return {TrieNode|null}
 */
function findPrefixNode(root, prefix) {
  throw new Error("TODO findPrefixNode");
}

/**
 * 只读。只有登记过的非空完整词才返回 true。
 * @param {TrieNode} root
 * @param {string} word
 * @return {boolean}
 */
function hasWord(root, word) {
  throw new Error("TODO hasWord");
}

/**
 * 只读。返回新的数组，含按字典序最靠前的至多 limit 个不同完整词。
 * 若前缀本身成词也计入。空前缀从根开始。缺少候选或上限非法返回 []。
 * 定位后只访问对应子树，凑满就停，不能全量收集再排序。
 * @param {TrieNode} root
 * @param {string} prefix
 * @param {number} limit 必须是正整数
 * @return {string[]}
 */
function suggest(root, prefix, limit) {
  throw new Error("TODO suggest");
}

// 以下是自测。查询题直接使用给定的小树，不依赖第一题的实现。
function branch(word, edges = {}) {
  return { word, children: new Map(Object.entries(edges)) };
}

function fixture() {
  const car = branch("car", { t: branch("cart") });
  const ca = branch("ca", { t: branch("cat"), r: car, b: branch("cab") });
  const c = branch(null, { u: branch(null, { p: branch("cup") }), a: ca });
  const root = branch(null, {
    z: branch("z"),
    c,
    b: branch(null, { i: branch(null, { n: branch("bin") }) }),
    a: branch(null, { s: branch("as") }),
  });
  return { root, c, ca, car };
}

function chain() {
  const word = "x".repeat(20000);
  const last = branch(word);
  let root = last;
  for (let i = 0; i < word.length; i++) root = branch(null, { x: root });
  return { root, word, last };
}

// 对比查询前后的字段、映射顺序和节点身份，避免用 JSON 序列化漏掉 Map。
function checkReadOnly(root, run) {
  const nodes = new Set([root]);
  const rows = [];
  for (const n of nodes) {
    rows.push([n, n.word, n.children, [...n.children]]);
    for (const child of n.children.values()) nodes.add(child);
  }
  run();
  for (const [n, word, children, pairs] of rows) {
    assert.equal(n.word, word, "查询改写了完整词");
    assert.ok(n.children === children, "查询替换了映射");
    assert.deepEqual([...children.keys()], pairs.map(([key]) => key), "查询改动了边");
    for (const [key, child] of pairs) {
      assert.ok(children.get(key) === child, "查询替换了节点");
    }
  }
}

const tests = [
  ["插入 · 空词与首个字母", () => {
    const root = createNode();
    assert.equal(insertWord(root, ""), undefined);
    assert.equal(root.word, null);
    assert.equal(root.children.size, 0);
    assert.equal(insertWord(root, "m"), undefined);
    assert.equal(root.children.get("m").word, "m");
    assert.equal(root.children.get("m").children.size, 0);
    assert.equal(root.word, null);
  }],
  ["插入 · 长词之后补一个短词", () => {
    const root = createNode();
    insertWord(root, "ink");
    const i = root.children.get("i");
    const n = i.children.get("n");
    const k = n.children.get("k");
    assert.equal(i.word, null);
    assert.equal(n.word, null);
    insertWord(root, "in");
    assert.ok(root.children.get("i") === i && i.children.get("n") === n);
    assert.equal(n.word, "in");
    assert.ok(n.children.get("k") === k);
    assert.equal(k.word, "ink");
  }],
  ["插入 · 先短后长，两条分支都要保留", () => {
    const root = createNode();
    for (const w of ["at", "ate", "atom"]) insertWord(root, w);
    const t = root.children.get("a").children.get("t");
    assert.equal(t.word, "at");
    assert.equal(t.children.size, 2);
    assert.equal(t.children.get("e").word, "ate");
    assert.equal(t.children.get("o").children.get("m").word, "atom");
  }],
  ["插入 · 重复登记不重建路径", () => {
    const { root } = fixture();
    checkReadOnly(root, () => {
      insertWord(root, "car");
      insertWord(root, "car");
      insertWord(root, "");
    });
  }],
  ["插入 · 两万个连续字符", () => {
    const root = createNode();
    const word = "v".repeat(20000);
    insertWord(root, word);
    let n = root;
    for (let i = 0; i < word.length; i++) {
      assert.equal(n.word, null);
      assert.equal(n.children.size, 1);
      n = n.children.get("v");
    }
    assert.equal(n.word, word);
    assert.equal(n.children.size, 0);
  }],

  ["定位 · 空树与空前缀", () => {
    const empty = createNode();
    const { root } = fixture();
    assert.ok(findPrefixNode(empty, "") === empty);
    assert.equal(findPrefixNode(empty, "a"), null);
    assert.ok(findPrefixNode(root, "") === root);
  }],
  ["定位 · 中途节点与完整词都要返回原引用", () => {
    const { root, c, ca, car } = fixture();
    checkReadOnly(root, () => {
      assert.ok(findPrefixNode(root, "c") === c);
      assert.ok(findPrefixNode(root, "ca") === ca);
      assert.ok(findPrefixNode(root, "car") === car);
    });
  }],
  ["定位 · 遇到缺边不能建新节点", () => {
    const { root } = fixture();
    checkReadOnly(root, () => {
      for (const p of ["q", "cz", "card", "carton"]) {
        assert.equal(findPrefixNode(root, p), null);
      }
    });
  }],
  ["定位 · 深链上的最后一个节点", () => {
    const { root, word, last } = chain();
    assert.ok(findPrefixNode(root, word) === last);
    assert.equal(findPrefixNode(root, word + "x"), null);
  }],

  ["查词 · 空串与仅有路径的前缀", () => {
    const { root } = fixture();
    for (const w of ["", "b", "bi", "c", "cu"]) assert.equal(hasWord(root, w), false);
    assert.equal(hasWord(createNode(), ""), false);
  }],
  ["查词 · 内部完整词和叶子都有效", () => {
    const { root } = fixture();
    checkReadOnly(root, () => {
      for (const w of ["ca", "car", "cart", "cup", "z"]) assert.equal(hasWord(root, w), true);
      for (const w of ["cae", "art", "cats"]) assert.equal(hasWord(root, w), false);
    });
  }],
  ["查词 · 深链上只差最后一个字符", () => {
    const { root, word } = chain();
    assert.equal(hasWord(root, word), true);
    assert.equal(hasWord(root, word.slice(1)), false);
  }],

  ["建议 · 插入顺序、长度顺序和字典序不同", () => {
    const { root } = fixture();
    checkReadOnly(root, () => {
      assert.deepEqual(suggest(root, "c", 6), ["ca", "cab", "car", "cart", "cat", "cup"]);
      assert.deepEqual(suggest(root, "ca", 4), ["ca", "cab", "car", "cart"]);
      assert.deepEqual(suggest(root, "car", 1), ["car"]);
    });
  }],
  ["建议 · 空前缀和超大上限", () => {
    const { root } = fixture();
    assert.deepEqual(suggest(root, "", Number.MAX_SAFE_INTEGER),
      ["as", "bin", "ca", "cab", "car", "cart", "cat", "cup", "z"]);
    assert.deepEqual(suggest(root, "", 2), ["as", "bin"]);
  }],
  ["建议 · 非法上限、缺边、空树", () => {
    const { root } = fixture();
    checkReadOnly(root, () => {
      for (const limit of [0, -1, 1.5, "2", NaN, Infinity, null, undefined]) {
        assert.deepEqual(suggest(root, "ca", limit), []);
      }
      assert.deepEqual(suggest(root, "carp", 2), []);
      assert.deepEqual(suggest(createNode(), "", 5), []);
    });
  }],
  ["建议 · 返回列表独立，不污染下一次查找", () => {
    const { root } = fixture();
    checkReadOnly(root, () => {
      const first = suggest(root, "car", 3);
      const second = suggest(root, "car", 3);
      assert.notEqual(first, second);
      assert.deepEqual(first, ["car", "cart"]);
      first.pop();
      assert.deepEqual(second, ["car", "cart"]);
      assert.deepEqual(suggest(root, "car", 3), ["car", "cart"]);
    });
  }],
  ["建议 · 只展开目标子树，凑满就停", () => {
    const { root, c } = fixture();
    const forbidden = { get() { throw new Error("访问了无需展开的分支"); } };
    root.children.set("b", new Proxy(root.children.get("b"), forbidden));
    c.children.set("u", new Proxy(c.children.get("u"), forbidden));
    assert.deepEqual(suggest(root, "c", 2), ["ca", "cab"]);
  }],
  ["建议 · 深链与长前缀", () => {
    const { root, word } = chain();
    assert.deepEqual(suggest(root, "", 1), [word]);
    assert.deepEqual(suggest(root, word.slice(0, -1), 3), [word]);
  }],
];

function runTests() {
  let passed = 0;
  for (const [name, test] of tests) {
    try {
      test();
      passed++;
      console.log("PASS " + name);
    } catch (error) {
      console.error("FAIL " + name + "\n  " + error.message.slice(0, 360));
    }
  }
  console.log("\n" + passed + "/" + tests.length + " tests passed");
  if (passed !== tests.length) process.exitCode = 1;
}

if (require.main === module) runTests();

module.exports = { createNode, insertWord, findPrefixNode, hasWord, suggest };
