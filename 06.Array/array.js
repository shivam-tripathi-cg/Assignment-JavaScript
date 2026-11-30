// 1. What Is an Array?
// Q1: An array in JavaScript is an ordered, list-like object used to store multiple values in a single variable.
// Q2: Index.
// Q3: 0.
// Q4: 30
// Q5: 3

// 2. Creating Arrays
// Q1: Using Array Literal ([]) and using the Array constructor (new Array()).
// Q2: Array Literal ([]) is recommended.

// Q3
let students = ["Jenil", "Mahir", "Priyesha", "Yashvi"];

// Q4
let marks = new Array(85, 90, 78);

// Q5: The "new" keyword.

// 3. Accessing Values in an Array
// Q1: Square brackets with the index number (e.g., arrayName[index]).
// Q2: "Jenil"
// Q3: "Priyesha"
// Q4: undefined

// Q5
let colors = ["Red", "Green", "Blue"];
console.log(colors[0]);

// 4. Updating Values
// Q1: By accessing the specific index using square brackets and assigning a new value with the = operator.

// Q2
let studentMarks = [80, 75, 90];
studentMarks[1] = 95;

// Q3: [80, 95, 90]
console.log(studentMarks);

// Q4: False.
// Q5: Yes. JavaScript will place the value at that higher index and fill all the skipped positions in between with empty slots (creating a sparse array).

// 5. Array Length
// Q1: length
// Q2: 4
// Q3: 0
// Q4: It dynamically tracks the number of items in an array, making it easy to loop through arrays of any size without hardcoding limits.
// Q5: It is a property (no parentheses needed).

// 6. Looping Through Arrays
// Q1: for loop and while loop (along with for...of).
// Q2: i < array.length
// Q3: After accessing/using the array element, right before the closing brace of the while loop.

// Q4
for (let i = 0; i < students.length; i++) {
  console.log(students[i]);
}

// Q5: The loop runs one extra time and attempts to access an out-of-bounds index (array[array.length]), which returns undefined.

// Q6
let subject = ["Math", "Science", "English"];
for (let sub of subject) {
  console.log(sub);
}

// Q7: It is cleaner, shorter, and eliminates the need to manually manage an index counter variable.
// Q8: It throws a ReferenceError because indexOf is not a standalone function (it should be colors.indexOf(color), plus there is a missing closing parenthesis).

// 7. Adding Elements to Arrays
// Q1: push()
// Q2: unshift()

// Q3
let nums = [1, 2, 3];
nums.push(4);
console.log(nums); // [1, 2, 3, 4]

// Q4
nums.unshift(0);
console.log(nums); // [0, 1, 2, 3, 4]

// Q5: True.

// 8. Removing Elements
// Q1: pop()
// Q2: shift()

// Q3
let numbersList = [100, 200, 300, 400, 500];
numbersList.pop(); // Removes 500; array becomes [100, 200, 300, 400]

// Q4
numbersList.shift(); // Removes 100; remaining array is [200, 300, 400]

// Q5: Both methods modify the original array AND return the element that was removed.

// 9. Searching in Arrays
// Q1: The first index at which the searched value is found.
// Q2: -1
// Q3: 1
// Q4: -1

// Q5
console.log(students.indexOf("Priyesha"));

// 10. Array with Different Data Types
// Q1: Yes.

// Q2
const data = [100, "Hello", true, null];

// Q3: Using the typeof operator on each element (e.g., typeof data[i]).
// Q4: "number"
// Q5: "boolean"

// 11. Array of Arrays (Matrix) - 2D Arrays
// Q1
const matrix4x2 = [
  [1, 2],
  [3, 4],
  [5, 6],
  [7, 8]
];
for (let i = 0; i < matrix4x2.length; i++) {
  console.log(matrix4x2[i][1]);
}

// Q2
const marksMatrix = [
  [85, 90, 78],
  [70, 75, 80],
  [88, 82, 95],
  [60, 65, 70]
];
console.log(marksMatrix[2]);

// Q3
const matrix3x4 = [
  [1, 2, 3, 4],
  [5, 6, 7, 8],
  [9, 10, 11, 12]
];
let totalElements = matrix3x4.length * matrix3x4[0].length;
console.log(totalElements);

// Q4
const matrix3x3 = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];
matrix3x3[1][1] = 0;
console.log(matrix3x3);

// Q5
console.log(matrix3x3[0][matrix3x3[0].length - 1]);

// 12. Real-World Example
// Q1: It represents the inner array containing all the subject marks for the current student at index i.
// Q2: Using marks.length makes the loop dynamic so it automatically adapts if more students are added or removed later.
// Q3: studentMarks[2] will evaluate to undefined, causing total (number + undefined) to become NaN, and avg to become NaN.

// 13. Common Mistakes
// Q1: undefined
// Q2: The comment/intent is flawed if trying to overwrite the last item, or if misunderstood, arr[arr.length] adds a new element at the end rather than modifying existing bounds.
// Q3
let arrFix = [10, 20, 30];
arrFix[arrFix.length - 1] = 40;
console.log(arrFix);

// Q4: A sparse array is an array with empty/uninitialized slots between elements. Example: let a = [1, 2]; a[5] = 10; (indices 2, 3, 4 become empty slots).
// Q5: False (it simply returns undefined).
// Q6: Arrays use numbered indices to store ordered collections, whereas objects use named keys (properties) to store key-value pairs.

// 14. Practice Exercises
// Q1
const practiceNumbers = [12, 7, 18, 25, 4, 9, 30];
for (let i = 0; i < practiceNumbers.length; i++) {
  if (practiceNumbers[i] % 2 === 0) {
    console.log(practiceNumbers[i]);
  }
}

// Q2
const cities = ["Ahmedabad", "Surat", "Rajkot", "Vadodara", "Bhavnagar"];
for (let i = cities.length - 1; i >= 0; i--) {
  console.log(cities[i]);
}

// Q3
const scores = [12, 45, 7, 89, 23];
let largest = -Infinity;
let secondLargest = -Infinity;
for (let i = 0; i < scores.length; i++) {
  if (scores[i] > largest) {
    secondLargest = largest;
    largest = scores[i];
  } else if (scores[i] > secondLargest && scores[i] !== largest) {
    secondLargest = scores[i];
  }
}
console.log(secondLargest);

// Q4
const practiceColors = ["Red", "Blue", "Green", "Yellow"];
practiceColors.push("Purple");
practiceColors.unshift("Black");
console.log(practiceColors);

// Q5
const sumMatrix = [
  [10, 20, 30],
  [40, 50, 60]
];
let matrixSum = 0;
for (let i = 0; i < sumMatrix.length; i++) {
  for (let j = 0; j < sumMatrix[i].length; j++) {
    matrixSum += sumMatrix[i][j];
  }
}
console.log(matrixSum);

// Q6
const checkMarks = [45, 67, 89, 32, 76, 91, 54];
let countAbove50 = 0;
for (let i = 0; i < checkMarks.length; i++) {
  if (checkMarks[i] > 50) {
    countAbove50++;
  }
}
console.log(countAbove50);

// Q7
const diagMatrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];
for (let i = 0; i < diagMatrix.length; i++) {
  console.log(diagMatrix[i][i]);
}

// 15. Multiple Choice Questions
// Q1: d) 20
// Q2: c) arr.unshift(5)
// Q3: c) -1
// Q4: c) Arrays can store mixed data types
// Q5: b) [1, 2, 4]
// Q6: d) 60
// Q7: b) string

// 16-A Mini Assignment 1: Shopping Cart Calculator
const cart = [
  ["Laptop", 45000, 1],
  ["Mouse", 800, 2],
  ["Keyboard", 1500, 1],
  ["Headphones", 2500, 1]
];

let grandTotal = 0;

for (let i = 0; i < cart.length; i++) {
  let product = cart[i][0];
  let price = cart[i][1];
  let qty = cart[i][2];
  let itemTotal = price * qty;
  grandTotal += itemTotal;

  console.log("Product: " + product);
  console.log("Price: " + price);
  console.log("Quantity: " + qty);
  console.log("Item Total: " + itemTotal);
}

console.log("Grand Total: " + grandTotal);

if (grandTotal > 50000) {
  let finalAmount = grandTotal - (grandTotal * 0.10);
  console.log("Final Payable Amount (after 10% discount): " + finalAmount);
}

// 16-B Mini Assignment 2: Classroom Attendance Tracker
const attendance = [
  ["Jenil", ["P", "P", "A", "P", "P"]],
  ["Mahir", ["P", "A", "P", "P", "A"]],
  ["Yashvi", ["P", "P", "P", "P", "P"]],
  ["Arjun", ["A", "A", "P", "P", "A"]]
];

let maxAttendance = -1;
let topStudent = "";

for (let i = 0; i < attendance.length; i++) {
  let name = attendance[i][0];
  let records = attendance[i][1];
  let present = 0;
  let absent = 0;

  for (let j = 0; j < records.length; j++) {
    if (records[j] === "P") {
      present++;
    } else {
      absent++;
    }
  }

  let percentage = (present / records.length) * 100;
  let status = percentage >= 75 ? "Good" : "Low Attendance";

  if (percentage > maxAttendance) {
    maxAttendance = percentage;
    topStudent = name;
  }

  console.log("Name: " + name);
  console.log("Present: " + present);
  console.log("Absent: " + absent);
  console.log("Attendance: " + percentage + "%");
  console.log("Status: " + status);
}

console.log("Highest Attendance: " + topStudent);

// 16-C Mini Assignment 3: Movie Rating Analyzer
const movies = [
  ["Inception", [9, 8, 9, 10, 8]],
  ["Avatar", [7, 8, 7, 6, 8]],
  ["Interstellar", [10, 9, 9, 10, 9]],
  ["Joker", [8, 7, 8, 9, 8]]
];

let highestAvg = -1;
let bestMovie = "";

for (let i = 0; i < movies.length; i++) {
  let title = movies[i][0];
  let ratings = movies[i][1];
  let sum = 0;

  for (let j = 0; j < ratings.length; j++) {
    sum += ratings[j];
  }

  let avg = sum / ratings.length;
  let verdict = "";

  if (avg >= 9) {
    verdict = "Excellent";
  } else if (avg >= 7) {
    verdict = "Good";
  } else {
    verdict = "Average";
  }

  if (avg > highestAvg) {
    highestAvg = avg;
    bestMovie = title;
  }

  console.log("Movie: " + title);
  console.log("Ratings: " + ratings.join(" "));
  console.log("Average Rating: " + avg);
  console.log("Verdict: " + verdict);
}

console.log("Highest Rated Movie: " + bestMovie);

// 16-D Mini Assignment 4: Temperature of the Week
const temperatures = [
  ["Monday", 32],
  ["Tuesday", 35],
  ["Wednesday", 30],
  ["Thursday", 28],
  ["Friday", 33],
  ["Saturday", 36],
  ["Sunday", 31]
];

let highestTemp = -Infinity;
let highestDay = "";
let lowestTemp = Infinity;
let lowestDay = "";
let tempSum = 0;

for (let i = 0; i < temperatures.length; i++) {
  let day = temperatures[i][0];
  let temp = temperatures[i][1];

  console.log(day + ": " + temp);
  tempSum += temp;

  if (temp > highestTemp) {
    highestTemp = temp;
    highestDay = day;
  }

  if (temp < lowestTemp) {
    lowestTemp = temp;
    lowestDay = day;
  }

  if (temp >= 35) {
    console.log("Heat Alert on " + day);
  }
}

console.log("Highest: " + highestTemp + " on " + highestDay);
console.log("Lowest: " + lowestTemp + " on " + lowestDay);
console.log("Average Temperature: " + (tempSum / temperatures.length).toFixed(2));

// 17. JavaScript Matrix (2D Array) Additional Practice Questions

// Q1
var m1 = [
  [10, 20, 30, 40],
  [50, 60, 70, 80],
  [90, 11, 22, 33]
];
let row1 = [];
for (let j = 0; j < m1[0].length; j++) {
  row1.push(m1[0][j]);
}
console.log(row1.join(" "));

// Q2
var m2 = [
  [10, 20, 30],
  [40, 50, 60],
  [70, 80, 90],
  [11, 22, 33]
];
let col2 = [];
for (let i = 0; i < m2.length; i++) {
  col2.push(m2[i][1]);
}
console.log(col2.join(" "));

// Q3
var m3 = [
  [10, 20, 30, 40],
  [50, 60, 70, 80],
  [90, 11, 22, 33],
  [44, 55, 66, 77]
];
let primaryDiag = [];
for (let i = 0; i < m3.length; i++) {
  primaryDiag.push(m3[i][i]);
}
console.log(primaryDiag.join(" "));

// Q4
var m4 = [
  [10, 20, 30, 40],
  [50, 60, 70, 80],
  [90, 11, 22, 33],
  [44, 55, 66, 77]
];
let secondaryDiag = [];
for (let i = 0; i < m4.length; i++) {
  secondaryDiag.push(m4[i][m4.length - 1 - i]);
}
console.log(secondaryDiag.join(" "));

// Q5
var m5 = [
  [10, 20, 30, 40],
  [50, 60, 70, 80],
  [90, 11, 22, 33]
];
let lastRow = [];
let lastRowIdx = m5.length - 1;
for (let j = 0; j < m5[lastRowIdx].length; j++) {
  lastRow.push(m5[lastRowIdx][j]);
}
console.log(lastRow.join(" "));

// Q6
var m6 = [
  [10, 20, 30],
  [40, 50, 60],
  [70, 80, 90],
  [11, 22, 33]
];
let col1 = [];
for (let i = 0; i < m6.length; i++) {
  col1.push(m6[i][0]);
}
console.log(col1.join(" "));

// Q7
var m7 = [
  [10, 20, 30],
  [40, 50, 60],
  [70, 80, 90]
];
let boundary = [];
let rows7 = m7.length;
let cols7 = m7[0].length;

for (let j = 0; j < cols7; j++) boundary.push(m7[0][j]);
for (let i = 1; i < rows7; i++) boundary.push(m7[i][cols7 - 1]);
for (let j = cols7 - 2; j >= 0; j--) boundary.push(m7[rows7 - 1][j]);
for (let i = rows7 - 2; i >= 1; i--) boundary.push(m7[i][0]);

console.log(boundary.join(" "));

// Q8
var m8 = [
  [10, 20, 30],
  [40, 50, 60],
  [70, 80, 90]
];
let reverseRows = [];
for (let i = 0; i < m8.length; i++) {
  for (let j = m8[i].length - 1; j >= 0; j--) {
    reverseRows.push(m8[i][j]);
  }
}
console.log(reverseRows.join(" "));

// Q9
var m9 = [
  [10, 20, 30],
  [40, 50, 60],
  [70, 80, 90]
];
let colByCol = [];
for (let j = 0; j < m9[0].length; j++) {
  for (let i = 0; i < m9.length; i++) {
    colByCol.push(m9[i][j]);
  }
}
console.log(colByCol.join(" "));

// Q10
var m10 = [
  [10, 20, 30],
  [40, 50, 60],
  [70, 80, 90]
];
let spiral = [];
let top = 0, bottom = m10.length - 1;
let left = 0, right = m10[0].length - 1;

while (top <= bottom && left <= right) {
  for (let j = left; j <= right; j++) spiral.push(m10[top][j]);
  top++;

  for (let i = top; i <= bottom; i++) spiral.push(m10[i][right]);
  right--;

  if (top <= bottom) {
    for (let j = right; j >= left; j--) spiral.push(m10[bottom][j]);
    bottom--;
  }

  if (left <= right) {
    for (let i = bottom; i >= top; i--) spiral.push(m10[i][left]);
    left++;
  }
}
console.log(spiral.join(" "));