const assert = require("assert");
const { exercise1Answer, snakeRemove, addTurtle, greetingCheck } = require("./exercises");

// ========== Tests for Exercise 1 ==========
assert.strictEqual(
  exercise1Answer,
  "Wait...",
  "Exercise 1: The program should print 'Wait...'"
);

// ========== Tests for Exercise 2 (remove 'snake') ==========
assert.deepStrictEqual(
  snakeRemove,
  ["dog", "cat", "hamster", "parrot"],
  "Exercise 2: snakeRemove should be the pets array with 'snake' removed"
);

// ========== Tests for Exercise 2 (add 'turtle' to the beginning) ==========
assert.deepStrictEqual(
  addTurtle,
  ["turtle", "dog", "cat", "hamster", "parrot", "snake"],
  "Exercise 2: addTurtle should be the pets array with 'turtle' added to the beginning"
);

// ========== Tests for Exercise 3 ==========
assert.strictEqual(
  greetingCheck,
  "Greeting detected!",
  "Exercise 3: greetingCheck should be 'Greeting detected!' when 'Hello' is in the message"
);

console.log("\u2705 All tests passed!");
