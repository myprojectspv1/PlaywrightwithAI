let results = ["pass", "fail", "pass", "error", "fail"];

results.indexOf("pass"); // returns 0
results.indexOf("fail"); // returns 1

results.lastIndexOf("pass"); // returns 2   
console.log("Index of error: ", results.lastIndexOf("error"));
results.includes("error"); // returns true
console.log("Index of pass: ", results.includes("passeum"));