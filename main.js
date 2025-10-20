import { prettyPrint, Tree } from "./binary.js";

let tree = new Tree([
  1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 81, 2, 12, 6345, 324, 786, 45, 123, 32,
  1122,
]);

console.log("Base tree");
prettyPrint(tree.root);

const insertValue1 = 34;
const insertValue2 = 1221;
console.log(
  `\n\nInsert values: ${insertValue1} ${insertValue1} ${insertValue2}`
);
tree.insert(insertValue1);
tree.insert(insertValue1);
tree.insert(insertValue2);
prettyPrint(tree.root);

tree.deleteItem(8);
tree.deleteItem(302);
tree.deleteItem(5);
prettyPrint(tree.root);

// console.log(tree.find(12));
// console.log(tree.find(786));
// console.log(tree.find(450));

// try {
//   const fun = (node) => {
//     console.log(node.data);
//   };
//   tree.levelOrderForEach(fun);
// } catch (err) {
//   console.log(err);
// }

// try {
//   const fun = (data) => {
//     console.log(data);
//   };
//   tree.inOrderForEach(fun);
// } catch (err) {
//   console.log(err);
// }

// try {
//   const fun = (data) => {
//     console.log(data);
//   };
//   tree.preOrderForEach(fun);
// } catch (err) {
//   console.log(err);
// }

// try {
//   const fun = (data) => {
//     console.log(data);
//   };
//   tree.postOrderForEach(fun);
// } catch (err) {
//   console.log(err);
// }

// console.log(tree.height(7));
// console.log(tree.height(700));
// console.log(tree.height(12));

// console.log(tree.depth(7));
// console.log(tree.depth(100));
// console.log(tree.depth(12));
console.log(tree.isBalanced());
tree.rebalance();
console.log(tree.isBalanced());
prettyPrint(tree.root);
