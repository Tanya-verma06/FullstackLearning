let main = ["A", "B", "C"];
let feature = ["A", "B", "D", "E"];

let merged = [...new Set([...main, ...feature])];

console.log(merged);
// Output: [ 'A', 'B', 'C', 'D', 'E' ]