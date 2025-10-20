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
      callback(currentNode.data);
    }
  }

  inOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("callback needs to be a function!");
    }

    this._inOrderForEach(callback, this.root);
  }

  _inOrderForEach(callback, root) {
    if (root === null) return;
    this._inOrderForEach(callback, root.left);
    callback(root.data);
    this._inOrderForEach(callback, root.right);
  }

  preOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("callback needs to be a function!");
    }

    this._preOrderForEach(callback, this.root);
  }
  _preOrderForEach(callback, root) {
    if (root === null) return;
    callback(root.data);
    this._preOrderForEach(callback, root.left);
    this._preOrderForEach(callback, root.right);
  }

  postOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("callback needs to be a function!");
    }

    this._postOrderForEach(callback, this.root);
  }
  _postOrderForEach(callback, root) {
    if (root === null) return;
    this._postOrderForEach(callback, root.left);
    this._postOrderForEach(callback, root.right);
    callback(root.data);
  }

  height(value) {
    let node = this.find(value);
    if (node === null) return node;
    return this._height(node);
  }
  _height(root) {
    if (root === null) return 0;
    if ((root.left === null) & (root.right === null)) return 0;
    return Math.max(this._height(root.left), this._height(root.right)) + 1;
  }

  depth(value) {
    return this._depth(value, this.root);
  }
  _depth(value, root) {
    if (root === null) return null;
    if (root.data > value) {
      const left = this._depth(value, root.left);
      if (left !== null) return left + 1;
      return left;
    }
    if (root.data < value) {
      const right = this._depth(value, root.right);
      if (right !== null) return right + 1;
      return right;
    }
    return 0;
  }

  isBalanced() {
    // Recursion, postOrder.
    if (this.root === null) return false; //Or is a non-existing tree balanced?

    if (this._isBalanced(this.root) === false) return false;
    return true;
  }
  _isBalanced(root) {
    if (root === null) return 0;

    const left = this._isBalanced(root.left);
    const right = this._isBalanced(root.right);
    if (left === false || right === false || Math.abs(left - right) > 1)
      return false;
    return Math.max(left, right) + 1;
  }

  rebalance() {
    const array = [];
    const fun = (item) => {
      array.push(item);
    };

    this.inOrderForEach(fun);

    this.root = buildTree(array);
  }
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
