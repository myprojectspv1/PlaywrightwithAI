let scores = [10, 20, 30, 40, 50];
let grades = scores.map(score => score > 40 ? "Pass" : "Fail");

console.log(grades); // Output: ["Fail", "Fail", "Fail", "Fail", "Pass"]
