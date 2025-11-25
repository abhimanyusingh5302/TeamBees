
const assert = require("assert");
const { execSync } = require("child_process");

function run(expr) {
  return execSync(`node cron-parser.js "${expr}"`).toString();
}

let out1 = run("*/15 0 1,15 * 1-5 /usr/bin/find");

assert(out1.includes("minute        0 15 30 45"));
assert(out1.includes("hour          0"));
assert(out1.includes("day of month  1 15"));
assert(out1.includes("day of week   1 2 3 4 5"));
assert(out1.includes("command       /usr/bin/find"));

console.log("Test 1 passed.");

let out2 = run("*/30 * * * 1-3 echo test");

assert(out2.includes("minute        0 30"));
assert(out2.includes("day of week   1 2 3"));
assert(out2.includes("command       echo test"));

console.log("Test 2 passed.");

let out3 = run("10-12,20 * * * * mycmd");

assert(out3.includes("minute        10 11 12 20"));
assert(out3.includes("command       mycmd"));

console.log("Test 3 passed.");

console.log("\nAll tests passed successfully!");
