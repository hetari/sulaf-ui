// Red-black interval tree. It finds the items whose vertical span crosses a range.
// Items that start at the same `low` share one node, in a list sorted by `high`.

const RED = 0;
const BLACK = 1;
type NodeColor = typeof RED | typeof BLACK;

const REMOVE = 0;
const PRESERVE = 1;
type NodeOperation = typeof REMOVE | typeof PRESERVE;

type ListNode = { index: number; high: number; next: ListNode | null };

type TreeNode = {
  max: number;
  low: number;
  high: number;
  color: NodeColor;
  parent: TreeNode;
  right: TreeNode;
  left: TreeNode;
  list: ListNode;
};

type Tree = { root: TreeNode; size: number };

export type IntervalTree = {
  insert: (low: number, high: number, index: number) => void;
  remove: (index: number) => void;
  search: (low: number, high: number, onCallback: (index: number, low: number) => void) => void;
  readonly size: number;
};

const NIL: TreeNode = {
  low: 0,
  max: 0,
  high: 0,
  // Missing children count as black.
  color: BLACK,
  parent: undefined as unknown as TreeNode,
  right: undefined as unknown as TreeNode,
  left: undefined as unknown as TreeNode,
  list: undefined as unknown as ListNode,
};
NIL.parent = NIL;
NIL.left = NIL;
NIL.right = NIL;

function addInterval(treeNode: TreeNode, high: number, index: number) {
  let node: ListNode | null = treeNode.list;
  let prev: ListNode | undefined;

  while (node) {
    if (node.index === index) return false;
    if (high > node.high) break;
    prev = node;
    node = node.next;
  }

  if (prev) prev.next = { index, high, next: prev.next };
  else treeNode.list = { index, high, next: node };
  return true;
}

function removeInterval(treeNode: TreeNode, index: number): NodeOperation | undefined {
  let node: ListNode | null = treeNode.list;
  if (node.index === index) {
    if (node.next === null) return REMOVE;
    treeNode.list = node.next;
    return PRESERVE;
  }

  let prev: ListNode = node;
  node = node.next;
  while (node !== null) {
    if (node.index === index) {
      prev.next = node.next;
      return PRESERVE;
    }
    prev = node;
    node = node.next;
  }
}

function updateMax(node: TreeNode) {
  const max = node.high;
  if (node.left === NIL && node.right === NIL) node.max = max;
  else if (node.left === NIL) node.max = Math.max(node.right.max, max);
  else if (node.right === NIL) node.max = Math.max(node.left.max, max);
  else node.max = Math.max(node.left.max, node.right.max, max);
}

function updateMaxUp(node: TreeNode) {
  let x = node;
  while (x.parent !== NIL) {
    updateMax(x.parent);
    x = x.parent;
  }
}

function rotateLeft(tree: Tree, x: TreeNode) {
  if (x.right === NIL) return;
  const y = x.right;
  x.right = y.left;
  if (y.left !== NIL) y.left.parent = x;
  y.parent = x.parent;

  if (x.parent === NIL) tree.root = y;
  else if (x === x.parent.left) x.parent.left = y;
  else x.parent.right = y;

  y.left = x;
  x.parent = y;
  updateMax(x);
  updateMax(y);
}

function rotateRight(tree: Tree, x: TreeNode) {
  if (x.left === NIL) return;
  const y = x.left;
  x.left = y.right;
  if (y.right !== NIL) y.right.parent = x;
  y.parent = x.parent;

  if (x.parent === NIL) tree.root = y;
  else if (x === x.parent.right) x.parent.right = y;
  else x.parent.left = y;

  y.right = x;
  x.parent = y;
  updateMax(x);
  updateMax(y);
}

function replaceNode(tree: Tree, x: TreeNode, y: TreeNode) {
  if (x.parent === NIL) tree.root = y;
  else if (x === x.parent.left) x.parent.left = y;
  else x.parent.right = y;
  y.parent = x.parent;
}

function fixRemove(tree: Tree, node: TreeNode) {
  let x = node;
  let w: TreeNode;

  // `x` can be `NIL`. Its parent is set while a node is removed.
  while (x !== tree.root && x.color === BLACK) {
    if (x === x.parent.left) {
      w = x.parent.right;
      if (w.color === RED) {
        w.color = BLACK;
        x.parent.color = RED;
        rotateLeft(tree, x.parent);
        w = x.parent.right;
      }
      if (w.left.color === BLACK && w.right.color === BLACK) {
        w.color = RED;
        x = x.parent;
      } else {
        if (w.right.color === BLACK) {
          w.left.color = BLACK;
          w.color = RED;
          rotateRight(tree, w);
          w = x.parent.right;
        }
        w.color = x.parent.color;
        x.parent.color = BLACK;
        w.right.color = BLACK;
        rotateLeft(tree, x.parent);
        x = tree.root;
      }
    } else {
      w = x.parent.left;
      if (w.color === RED) {
        w.color = BLACK;
        x.parent.color = RED;
        rotateRight(tree, x.parent);
        w = x.parent.left;
      }
      if (w.right.color === BLACK && w.left.color === BLACK) {
        w.color = RED;
        x = x.parent;
      } else {
        if (w.left.color === BLACK) {
          w.right.color = BLACK;
          w.color = RED;
          rotateLeft(tree, w);
          w = x.parent.left;
        }
        w.color = x.parent.color;
        x.parent.color = BLACK;
        w.left.color = BLACK;
        rotateRight(tree, x.parent);
        x = tree.root;
      }
    }
  }

  x.color = BLACK;
}

function minimumTree(node: TreeNode) {
  let current = node;
  while (current.left !== NIL) current = current.left;
  return current;
}

function fixInsert(tree: Tree, node: TreeNode) {
  let current = node;
  let y: TreeNode;

  while (current.parent.color === RED) {
    if (current.parent === current.parent.parent.left) {
      y = current.parent.parent.right;
      if (y.color === RED) {
        current.parent.color = BLACK;
        y.color = BLACK;
        current.parent.parent.color = RED;
        current = current.parent.parent;
      } else {
        if (current === current.parent.right) {
          current = current.parent;
          rotateLeft(tree, current);
        }
        current.parent.color = BLACK;
        current.parent.parent.color = RED;
        rotateRight(tree, current.parent.parent);
      }
    } else {
      y = current.parent.parent.left;
      if (y.color === RED) {
        current.parent.color = BLACK;
        y.color = BLACK;
        current.parent.parent.color = RED;
        current = current.parent.parent;
      } else {
        if (current === current.parent.left) {
          current = current.parent;
          rotateRight(tree, current);
        }
        current.parent.color = BLACK;
        current.parent.parent.color = RED;
        rotateLeft(tree, current.parent.parent);
      }
    }
  }
  tree.root.color = BLACK;
}

export function createIntervalTree(): IntervalTree {
  const tree: Tree = { root: NIL, size: 0 };
  const nodes = new Map<number, TreeNode>();

  return {
    insert(low, high, index) {
      let x = tree.root;
      let y = NIL;

      while (x !== NIL) {
        y = x;
        if (low === y.low) break;
        x = low < x.low ? x.left : x.right;
      }

      if (low === y.low && y !== NIL) {
        if (!addInterval(y, high, index)) return;
        y.high = Math.max(y.high, high);
        updateMax(y);
        updateMaxUp(y);
        nodes.set(index, y);
        tree.size++;
        return;
      }

      const z: TreeNode = {
        low,
        high,
        max: high,
        color: RED,
        parent: y,
        left: NIL,
        right: NIL,
        list: { index, high, next: null },
      };

      if (y === NIL) {
        tree.root = z;
      } else {
        if (z.low < y.low) y.left = z;
        else y.right = z;
        updateMaxUp(z);
      }

      fixInsert(tree, z);
      nodes.set(index, z);
      tree.size++;
    },

    remove(index) {
      const z = nodes.get(index);
      if (z === undefined) return;
      nodes.delete(index);

      const result = removeInterval(z, index);
      if (result === undefined) return;
      if (result === PRESERVE) {
        z.high = z.list.high;
        updateMax(z);
        updateMaxUp(z);
        tree.size--;
        return;
      }

      let y = z;
      let originalYColor = y.color;
      let x: TreeNode;

      if (z.left === NIL) {
        x = z.right;
        replaceNode(tree, z, z.right);
      } else if (z.right === NIL) {
        x = z.left;
        replaceNode(tree, z, z.left);
      } else {
        y = minimumTree(z.right);
        originalYColor = y.color;
        x = y.right;

        if (y.parent === z) {
          x.parent = y;
        } else {
          replaceNode(tree, y, y.right);
          y.right = z.right;
          y.right.parent = y;
        }

        replaceNode(tree, z, y);
        y.left = z.left;
        y.left.parent = y;
        y.color = z.color;
      }

      updateMax(x);
      updateMaxUp(x);

      if (originalYColor === BLACK) fixRemove(tree, x);
      // `NIL` is shared, so it must not keep a node of this tree alive.
      NIL.parent = NIL;
      tree.size--;
    },

    search(low, high, onCallback) {
      const stack = [tree.root];
      while (stack.length > 0) {
        const node = stack.pop();
        if (!node || node === NIL || low > node.max) continue;
        if (node.left !== NIL) stack.push(node.left);
        // Every node on the right starts at `node.low` or later.
        if (node.right !== NIL && node.low <= high) stack.push(node.right);
        if (node.low <= high && node.high >= low) {
          let current: ListNode | null = node.list;
          while (current !== null) {
            if (current.high >= low) onCallback(current.index, node.low);
            current = current.next;
          }
        }
      }
    },

    get size() {
      return tree.size;
    },
  };
}
