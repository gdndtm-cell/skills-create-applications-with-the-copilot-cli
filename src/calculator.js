#!/usr/bin/env node

// Supports addition (+), subtraction (-), multiplication (* or ×), and division (/ or ÷).
function calculate(left, operator, right) {
  switch (operator) {
    case "+":
      return left + right;
    case "-":
      return left - right;
    case "*":
    case "×":
      return left * right;
    case "/":
    case "÷":
      if (right === 0) {
        throw new Error("Cannot divide by zero.");
      }
      return left / right;
    default:
      throw new Error(`Unsupported operation "${operator}".`);
  }
}

function main(args) {
  if (args.length !== 3) {
    throw new Error("Usage: node src/calculator.js <number> <+|-|*|/|×|÷> <number>");
  }

  const [leftInput, operator, rightInput] = args;
  if (leftInput.trim() === "" || rightInput.trim() === "") {
    throw new Error("Both operands must be valid numbers.");
  }

  const left = Number(leftInput);
  const right = Number(rightInput);
  if (!Number.isFinite(left) || !Number.isFinite(right)) {
    throw new Error("Both operands must be finite numbers.");
  }

  console.log(calculate(left, operator, right));
}

if (require.main === module) {
  try {
    main(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

module.exports = { calculate };
