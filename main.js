import { prettyPrint, Tree } from "./binary.js";

let tree = new Tree([
  1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 81, 2, 12, 6345, 324, 786, 45, 123, 32,
  1122,
]);
//console.log(tree);
prettyPrint(tree.root);
