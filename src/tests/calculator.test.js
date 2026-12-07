const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const path = require("node:path");
const test = require("node:test");
const { calculate } = require("../calculator");

const calculatorPath = path.resolve(__dirname, "../calculator.js");

test("calculates the four examples shown in the image", () => {
  assert.equal(calculate(2, "+", 3), 5);
  assert.equal(calculate(10, "-", 4), 6);
  assert.equal(calculate(45, "*", 2), 90);
  assert.equal(calculate(20, "/", 5), 4);
});

test("supports negative and decimal operands", () => {
  assert.equal(calculate(-2.5, "+", 1), -1.5);
  assert.equal(calculate(-8, "-", -3), -5);
  assert.equal(calculate(-2, "*", 3.5), -7);
  assert.equal(calculate(7.5, "/", -2.5), -3);
});

test("supports the multiplication and division symbols from the calculator image", () => {
  assert.equal(calculate(6, "×", 7), 42);
  assert.equal(calculate(42, "÷", 7), 6);
});

test("divides zero and rejects division by zero", () => {
  assert.equal(calculate(0, "/", 5), 0);
  assert.throws(() => calculate(5, "/", 0), /Cannot divide by zero/);
  assert.throws(() => calculate(5, "÷", 0), /Cannot divide by zero/);
});

test("rejects unsupported operations", () => {
  assert.throws(() => calculate(2, "%", 3), /Unsupported operation/);
});

test("CLI prints the result for a valid calculation", () => {
  const result = spawnSync(process.execPath, [calculatorPath, "2", "+", "3"], {
    encoding: "utf8",
  });

  assert.equal(result.status, 0);
  assert.equal(result.stdout, "5\n");
  assert.equal(result.stderr, "");
});

test("CLI reports invalid arguments and division by zero", () => {
  const missingArguments = spawnSync(process.execPath, [calculatorPath, "2", "+"], {
    encoding: "utf8",
  });
  assert.equal(missingArguments.status, 1);
  assert.match(missingArguments.stderr, /Usage:/);

  const invalidNumber = spawnSync(process.execPath, [calculatorPath, "NaN", "+", "3"], {
    encoding: "utf8",
  });
  assert.equal(invalidNumber.status, 1);
  assert.match(invalidNumber.stderr, /finite numbers/);

  const divisionByZero = spawnSync(process.execPath, [calculatorPath, "5", "/", "0"], {
    encoding: "utf8",
  });
  assert.equal(divisionByZero.status, 1);
  assert.match(divisionByZero.stderr, /Cannot divide by zero/);
});
