/**
 * Simple Smoke Test
 * Run this to verify the dev push pipeline is working
 */

const tests = [
  {
    name: "Basic arithmetic check",
    test: () => 2 + 2 === 4,
  },
  {
    name: "String concatenation check",
    test: () => "hello" + " " + "world" === "hello world",
  },
  {
    name: "Array operation check",
    test: () => [1, 2, 3].length === 3,
  },
  {
    name: "Environment check",
    test: () => typeof process !== "undefined",
  },
];

console.log("🚀 Running Smoke Tests...\n");

let passed = 0;
let failed = 0;

tests.forEach((t) => {
  try {
    if (t.test()) {
      console.log(`✅ PASS: ${t.name}`);
      passed++;
    } else {
      console.log(`❌ FAIL: ${t.name}`);
      failed++;
    }
  } catch (error) {
    console.log(`❌ FAIL: ${t.name} - ${error.message}`);
    failed++;
  }
});

console.log(`\n📊 Results: ${passed} passed, ${failed} failed`);

if (failed > 0) {
  console.log("\n❌ Smoke test FAILED");
  process.exit(1);
} else {
  console.log("\n✅ Smoke test PASSED - Pipeline is working!");
  process.exit(0);
}
