class Node {
  data = null;
  left = null;
  right = null;
  constructor(d = null) {
    this.data = d;
  }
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

  insert(value) {
    if (this.root === null) {
      this.root = new Node(value);
      return;
    }

    let currentNode = this.root;
    while (true) {
      if (currentNode.data == value) break;
      if (currentNode.data > value) {
        if (currentNode.left !== null) {
          currentNode = currentNode.left;
          continue;
        }
        currentNode.left = new Node(value);
      } else {
        if (currentNode.right !== null) {
          currentNode = currentNode.right;
          continue;
        }
        currentNode.right = new Node(value);
      }
    }
  }

  deleteItem(value) {
    this.root = this._deleteItem(value, this.root);
  }

  _deleteItem(value, root) {
    if (root === null) return root;

    if (root.data > value) {
      root.left = this._deleteItem(value, root.left);
    } else if (root.data < value) {
      root.right = this._deleteItem(value, root.right);
    } else {
      // We have found the node to remove.
      // One or no children.
      if (root.left === null) {
        return root.right;
      }
      if (root.right === null) {
        return root.left;
      }

      // Two children, first find successor
      let successor = root.right;
      while (successor !== null && successor.left !== null) {
        successor = successor.left;
      }
      root.data = successor.data;
      root.right = this._deleteItem(successor.data, root.right);
    }
    return root;
  }

  find(value) {
    let currentNode = this.root;

    while (currentNode !== null) {
      if (currentNode.data === value) {
        break;
      }
      if (currentNode.data > value) {
        currentNode = currentNode.left;
      } else {
        currentNode = currentNode.right;
      }
    }
    return currentNode;
  }

  levelOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("callback needs to be a function!");
    }

    if (this.root === null) return;

    const queue = [this.root];
    while (queue.length > 0) {
      let currentNode = queue.shift();
      if (currentNode.left !== null) {
        queue.push(currentNode.left);
      }
      if (currentNode.right !== null) {
        queue.push(currentNode.right);
      }
      callback(currentNode);
    }
  }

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

  const centerIndex = Math.floor(array.length / 2);

  const node = new Node(array[centerIndex]);
  node.left = buildTree(array.splice(0, centerIndex));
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
