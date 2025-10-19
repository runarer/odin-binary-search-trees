class Node {
  data = null;
  left = null;
  right = null;
}

class Tree {
  root = null;

  constructor(array) {
    // Remove duplicates and sort it
    const uniqAndSorted = array
      .filter((item, index, self) => self.indexOf(item) === index)
      .sort((a, b) => a - b);

    this.root = buildTree(uniqAndSorted);
  }

  insert(value) {} // 4
  deleteItem(value) {} // 4
  find(value) {} // 5
  levelOrderForEach(callback) {} // 6
  inOrderForEach(callback) {} // 7
  preOrderForEach(callback) {} // 7
  postOrderForEach(callback) {} // 7
  height(value) {} // 8
  depth(value) {} // 9
  isBalanced() {} // 10
  rebalance() {} // 11
}

/**
 * This will build the tree using recursion.
 */
function buildTree(array) {
  if (array === undefined || array.length == 0) return null;
  //if (array.length == 1) return new Node(array[0]);
  const centerIndex = Math.floor(array.length / 2);
  const node = new Node();
  node.left = buildTree(array.splice(0, centerIndex));
  node.data = array[0];
  node.right = buildTree(array.splice(1));
  return node;
}

const prettyPrint = (node, prefix = "", isLeft = true) => {
  if (node === null) {
    return;
  }
  if (node.right !== null) {
    prettyPrint(node.right, `${prefix}${isLeft ? "│   " : "    "}`, false);
  }
  console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.data}`);
  if (node.left !== null) {
    prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
  }
};

export { prettyPrint, Tree };
