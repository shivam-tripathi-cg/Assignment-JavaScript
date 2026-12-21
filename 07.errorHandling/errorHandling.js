// Section 1: What is an Error?

// q1
// Output:
// Start
// ReferenceError: studentName is not defined
// ("End" will not print because the program crashes at line 2)

// q2
// An error in JavaScript is a problem or bug in the code that stops it from running properly or gives the wrong result.
// Learning to find and fix errors is important because bugs happen constantly in real-world coding, and debugging helps keep applications reliable and functional.

// q3
console.log("Application started");
console.log(score);
console.log("Application ended");
// Output:
// Application started
// ReferenceError: score is not defined

// q4
// Wrong version:
let myName = "Shivam";
console.log(myname); // ReferenceError: myname is not defined

// Corrected version:
let myNameFixed = "Shivam";
console.log(myNameFixed);

// q5
// Wrong version:
displayResult();
// Full Error: ReferenceError: displayResult is not defined

// Fixed version:
function displayResult() {
  console.log("Result displayed successfully");
}
displayResult();


// Section 2: Types of Errors

// q1
// Output: 20
// (Because division happens before addition: 10 + (20 / 2) = 10 + 10 = 20)

// q2
// 1. Syntax Error: Breaking JavaScript grammar rules (e.g., missing a closing bracket: console.log("Hi";).
// 2. Runtime Error: Code looks valid, but crashes while running (e.g., calling a function that doesn't exist: runTask();).
// 3. Logical Error: Code runs without crashing, but produces the wrong answer (e.g., adding instead of subtracting: let diff = 10 + 5;).

// q3
// Syntax Error program:
// console.log("Hello"
// Error message: SyntaxError: missing ) after argument list

// ReferenceError program:
console.log(totalPrice);
// Error message: ReferenceError: totalPrice is not defined

// q4
// TypeError using null:
let user = null;
console.log(user.name);
// Error message: TypeError: Cannot read properties of null (reading 'name')

// RangeError using .toFixed():
let num = 5.5;
console.log(num.toFixed(150));
// Error message: RangeError: toFixed() digits argument must be between 0 and 100

// q5
let numbers = [10, 20, 30, 40];

// Wrong loop (skips 10):
for (let i = 1; i < numbers.length; i++) {
  console.log(numbers[i]);
}
// Wrong Output: 20, 30, 40

// Correct loop:
for (let i = 0; i < numbers.length; i++) {
  console.log(numbers[i]);
}
// Correct Output: 10, 20, 30, 40


// Section 3: Reading Error Messages

// q1
// Error type: ReferenceError
// Problem: discount is not defined
// Line number: Line 9 (in script.js)

// q2
// Reading the full error message saves time instead of guessing what went wrong.
// Three important pieces of info:
// 1. The type of error (e.g., TypeError, ReferenceError)
// 2. A description of what went wrong
// 3. The exact file name and line number where it happened

// q3
console.log(city);
// Error message:
// Uncaught ReferenceError: city is not defined
//     at script.js:1
// Error type: ReferenceError
// Description: city is not defined
// Location: script.js at line 1

// q4
let data = null;
console.log(data.id);
// Full error: Uncaught TypeError: Cannot read properties of null (reading 'id')
// Explanation:
// - TypeError: Indicates a value is not of the expected type.
// - Cannot read properties of null: We tried to access an object property on 'null'.
// - (reading 'id'): Specifically, the code failed while looking for '.id'.

// q5
// Broken version:
let price = 100;
console.log(pric);
// Error message: ReferenceError: pric is not defined

// Fixed version:
let itemPrice = 100;
console.log(itemPrice);


// Section 4: try…catch (Basic)

// q1
// Output:
// Something went wrong
// Program continues

// q2
// try...catch is used to handle runtime errors gracefully so the entire program doesn't crash.
// When an error happens inside the try block, JavaScript immediately stops executing the rest of the try block and jumps straight to the catch block.

// q3
try {
  console.log(username);
} catch (error) {
  console.log("Username is not defined");
}

// q4
try {
  let emptyValue = null;
  emptyValue.toUpperCase();
} catch (error) {
  console.log(error.message);
}

// q5
try {
  let result = parseInt("Hello");
  if (isNaN(result)) {
    throw new Error("Invalid number");
  }
} catch (error) {
  console.log("Please enter a valid number");
}
console.log("Program keeps running smoothly.");


// Section 5: try…catch…finally

// q1
// Output:
// Finally runs
// From try

// q2
// We use finally for cleanup tasks (like closing files or hiding a loading spinner) that must happen no matter what.
// Even if there is a return inside try or an error is re-thrown in catch, JavaScript still executes the finally block before exiting the function or crashing.

// q3
function getMessage() {
  try {
    return "Hello from try";
  } finally {
    console.log("Cleanup done");
  }
}
console.log(getMessage());
// Output order:
// 1. Cleanup done
// 2. Hello from try

// q4
try {
  try {
    console.log(notDeclared);
  } catch (err) {
    console.log("Catch block ran, re-throwing...");
    throw err;
  } finally {
    console.log("Finally block still ran!");
  }
} catch (outerErr) {
  console.log("Caught the re-thrown error outside.");
}
// Output order:
// 1. Catch block ran, re-throwing...
// 2. Finally block still ran!
// 3. Caught the re-thrown error outside.

// q5
try {
  console.log("Task started");
  let x = y + 5; // Intentional error
} catch (error) {
  console.log("An error occurred:", error.message);
} finally {
  console.log("Task finished");
}


// Section 6: throw – Creating Your Own Errors

// q1
// Output:
// Caught: Invalid input

// q2
// The throw keyword lets us create custom errors manually.
// Programmers use it when the code syntax is fine, but the data or logic breaks business rules (like entering a negative age or dividing by zero).

// q3
try {
  let marks = parseInt("ABC");
  if (isNaN(marks)) {
    throw "Invalid marks";
  }
} catch (error) {
  console.log(error);
}

// q4
function divide(a, b) {
  if (b === 0) {
    throw "Cannot divide by zero";
  }
  return a / b;
}

try {
  console.log(divide(10, 0));
} catch (error) {
  console.log(error);
}

// q5
function checkAge(age) {
  if (age < 0 || age > 120) {
    throw "Age must be between 0 and 120";
  }
  return "Valid age";
}

try {
  checkAge(-5);
} catch (error) {
  console.log("Test 1 (-5):", error);
}

try {
  checkAge(150);
} catch (error) {
  console.log("Test 2 (150):", error);
}


// Section 7: The Error Object

// q1
// Output:
// ReferenceError
// x is not defined

// q2
// The built-in Error object gives details about what went wrong.
// Main properties:
// - name: The category/type of the error (e.g., TypeError).
// - message: A human-readable description of the problem.
// - stack: Shows the exact chain of function calls and line numbers leading to the error.

// q3
try {
  let a = 10;
  a();
} catch (error) {
  console.log("Name:", error.name);
  console.log("Message:", error.message);
}

// q4
try {
  let val = 12.34;
  val.toFixed(200);
} catch (error) {
  console.log(error.name);
  console.log(error.message);
}

// q5
// ReferenceError block:
try {
  console.log(ghostVar);
} catch (error) {
  console.log(error.name + ":", error.message);
}

// TypeError block:
try {
  let count = 42;
  count.toLowerCase();
} catch (error) {
  console.log(error.name + ":", error.message);
}


// Section 8: Debugging Techniques

// q1
// Console output:
// Normal log text: Total calculated
// Yellow warning icon/text: Value is missing
// Red error icon/text: Calculation failed

// q2
// - console.log(): General info and tracking variable values.
// - console.warn(): Alerts for non-critical issues (like missing optional data).
// - console.error(): Highlights serious failures or broken logic.
// - debugger: A statement that pauses JavaScript execution right at that line when DevTools is open so you can inspect variables live.

// q3
let sum = 0;
console.log("Initial sum:", sum);

sum += 45;
console.log("After adding 45:", sum);

sum += 55;
console.log("After adding 55:", sum);

sum += 65;
console.log("Final sum after adding 65:", sum);

// q4
let discountCode = "";
let cartTotal = 0;

if (!discountCode) {
  console.warn("Warning: No discount code applied.");
}

if (cartTotal <= 0) {
  console.error("Error: Cannot checkout with an empty cart.");
}

// q5
function calculateBonus(salary) {
  let bonus