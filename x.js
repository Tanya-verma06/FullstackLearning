let main = ["A", "B", "C"];
let feature = [...main, "D", "E"];

main = [...feature];

console.log(main);
// Output: [ 'A', 'B', 'C', 'D', 'E' ]