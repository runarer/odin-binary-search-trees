import { prettyPrint, Tree } from "./binary.js";

function printOrders(tree) {
  console.log("\n\nTree in 'level order'");
  try {
    const fun = (data) => {
      console.log(data);
    };
    tree.levelOrderForEach(fun);
  } catch (err) {
    console.log(err);
  }

  console.log("\n\nTree in 'in order'");
  try {
    const fun = (data) => {
      console.log(data);
    };
    tree.inOrderForEach(fun);
  } catch (err) {
    console.log(err);
  }

  console.log("\n\nTree in 'pre order'");
  try {
    const fun = (data) => {
      console.log(data);
    };
    tree.preOrderForEach(fun);
  } catch (err) {
    console.log(err);
  }

  console.log("\n\nTree in 'post order'");
  try {
    const fun = (data) => {
      console.log(data);
    };
    tree.postOrderForEach(fun);
  } catch (err) {
    console.log(err);
  }
}

const randomNumbers = (() => {
  const length = 20;
  const min = 1;
  const max = 100;
  const numbers = [];

  for (let i = 0; i < length; i++) {
    numbers.push(Math.floor(Math.random() * (max - min + 1)) + min);
  }
  return numbers;
})();

const tree = new Tree(randomNumbers);
prettyPrint(tree.root);

console.log(`\n\nIs tree balanced? ${tree.isBalanced()}`);

printOrders(tree);

console.log("\n\nAdding 10 random numbers");
for (let i = 0; i < 10; i++) {
  tree.insert(Math.floor(Math.random() * (1000 - 101 + 1)) + 101);
}
console.log(`Is tree balanced? ${tree.isBalanced()}`);

console.log("\nRebalancing tree");
tree.rebalance();
console.log(`Is tree balanced? ${tree.isBalanced()}`);

printOrders(tree);
