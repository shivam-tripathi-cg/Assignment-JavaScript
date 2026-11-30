// 1. push()

// Q1
let colors = ["Red", "Blue", "Green"];
colors.push("Yellow", "Purple");
console.log(colors);

// Q2
let emptyNums = [];
emptyNums.push(5);
emptyNums.push(10);
emptyNums.push(15);
console.log(emptyNums);

// Q3
let stationery = ["Pen", "Book"];
stationery.push("Eraser", "Scale");
console.log(stationery);

// Q4: push() adds the new element(s) at the end of the array.
// Q5: Yes, push() mutates the original array directly by appending elements to its end and returns the new length.

// 2. pop()

// Q1
let nums = [10, 20, 30, 40, 50];
let removed1 = nums.pop();
let removed2 = nums.pop();
console.log(nums);
console.log(removed1, removed2);

// Q2
let colorList = ["Red", "Blue", "Green"];
let lastColor = colorList.pop();
console.log(colorList);
console.log(lastColor);

// Q3
let values = [100, 200, 300, 400];
let poppedVal = values.pop();
console.log(poppedVal);
console.log(values);

// Q4: pop() returns the element that was removed from the end of the array.
// Q5: Calling pop() on an empty array leaves the array unchanged and returns undefined.

// 3. unshift()

// Q1
let webTech = ["CSS", "JavaScript"];
webTech.unshift("HTML");
console.log(webTech);

// Q2
let numbers = [20, 30];
numbers.unshift(5, 10);
console.log(numbers);

// Q3
let cities = [];
cities.unshift("Ahmedabad");
cities.unshift("Surat");
cities.unshift("Rajkot");
console.log(cities);

// Q4: unshift() adds the new element(s) at the beginning (index 0) of the array.
// Q5: Yes, unshift() can take multiple arguments separated by commas and inserts all of them together at the start in the same order they were passed.

// 4. shift()

// Q1
let cityNames = ["Mumbai", "Delhi", "Pune", "Jaipur"];
let removedCity = cityNames.shift();
console.log(cityNames);
console.log(removedCity);

// Q2
let arrShift = [10, 20, 30, 40];
let firstOut = arrShift.shift();
let secondOut = arrShift.shift();
console.log(arrShift);
console.log(firstOut, secondOut);

// Q3
let fruits = ["Apple", "Banana", "Mango"];
let firstFruit = fruits.shift();
console.log(firstFruit);
console.log(fruits);

// Q4: shift() removes an element from the beginning of the array, whereas pop() removes an element from the end.
// Q5: shift() returns the removed first element (or undefined if the array is empty).

// 5. indexOf()

// Q1
let fruitBasket = ["Apple", "Banana", "Mango", "Orange", "Grapes", "Kiwi"];
console.log(fruitBasket.indexOf("Mango"));
console.log(fruitBasket.indexOf("Papaya"));

// Q2
let letters = ["A", "B", "C", "B", "D"];
console.log(letters.indexOf("B"));

// Q3
let students = ["Shivam", "Jenil", "Mahir", "Yashvi"];
console.log(students.indexOf("Shivam"));

// Q4: It returns -1.
// Q5: It returns the index of the first matching occurrence from left to right.

// 6. lastIndexOf()

// Q1
let repeatedArr = [1, 2, 5, 3, 5, 4, 5];
console.log(repeatedArr.lastIndexOf(5));

// Q2
let chars = ["X", "Y", "Z", "Y", "X"];
console.log(chars.lastIndexOf("Y"));
console.log(chars.lastIndexOf("X"));

// Q3
let numList = [10, 25, 30, 25, 40];
console.log(numList.lastIndexOf(25));

// Q4: indexOf() searches from the start (left to right) for the first match, while lastIndexOf() searches backward from the end (right to left) for the last match.
// Q5: When you need the position of the most recent or final occurrence of a duplicate value in an array.

// 7. includes()

// Q1
let friends = ["Jenil", "Mahir", "Arjun", "Rohan"];
if (friends.includes("Mahir")) {
  console.log("Mahir is in the friends list.");
} else {
  console.log("Mahir is not in the friends list.");
}

// Q2
let checkNums = [11, 22, 33, 44];
console.log(checkNums.includes(33));
console.log(checkNums.includes(55));

// Q3
let subjects = ["Math", "Science", "English", "Computer"];
console.log(subjects.includes("Computer"));
console.log(subjects.includes("History"));

// Q4: includes() returns a boolean value (true if found, false otherwise).
// Q5: Yes, it uses strict equality (===) to check both numbers and strings (and is case-sensitive for strings).

// 8. reverse()

// Q1
let revNums = [1, 2, 3, 4, 5];
console.log("Before:", revNums);
revNums.reverse();
console.log("After:", revNums);

// Q2
let alpha = ["A", "B", "C", "D"];
alpha.reverse();
console.log(alpha);

// Q3
let places = ["Gandhinagar", "Vadodara", "Bhavnagar", "Jamnagar"];
places.reverse();
console.log(places);

// Q4: It modifies the original array directly.
// Q5: "In-place" means the operation rearranges elements directly within the existing array's memory without creating a separate copy.

// 9. sort() – Basic Version

// Q1
let studentNames = ["Yashvi", "Arjun", "Jenil", "Mahir", "Bhavya"];
studentNames.sort();
console.log(studentNames);

// Q2
let animals = ["Dog", "Cat", "Elephant", "Ant"];
animals.sort();
console.log(animals);

// Q3
let unsortedNums = [40, 100, 5, 25];
unsortedNums.sort();
console.log(unsortedNums);

// Q4: By default, sort() converts elements to strings and compares their UTF-16 code units lexicographically ("100" comes before "25" because '1' < '2').
// Q5: Yes, sort() mutates the original array in-place.

// 10. join()

// Q1
let languages = ["JavaScript", "Python", "C++", "Java"];
console.log(languages.join(" | "));

// Q2
let stack = ["HTML", "CSS", "JavaScript"];
console.log(stack.join(" - "));

// Q3
let favSubjects = ["Data Structures", "Backend Development", "Databases"];
console.log(favSubjects.join(" / "));

// Q4: It uses a comma (",") as the default separator.
// Q5: join() returns a string.

// 11. concat()

// Q1
let firstHalf = [1, 2, 3];
let secondHalf = [4, 5, 6];
let combined = firstHalf.concat(secondHalf);
console.log("Combined:", combined);
console.log("Original 1:", firstHalf);
console.log("Original 2:", secondHalf);

// Q2
let arr1 = [1, 2];
let arr2 = [3, 4];
console.log(arr1.concat(arr2));

// Q3
let a = [10];
let b = [20];
let c = [30];
console.log(a.concat(b, c));

// Q4: No, concat() does not modify the original arrays; it returns a brand new merged array.
// Q5: Yes, you can pass multiple arrays as comma-separated arguments to a single concat() call.

// 12. slice()

// Q1
let sliceArr1 = [5, 10, 15, 20, 25, 30];
console.log(sliceArr1.slice(2, 5));

// Q2
let sliceArr2 = [10, 20, 30, 40, 50];
let slicedPart = sliceArr2.slice(1, 4);
console.log("New array:", slicedPart);
console.log("Original array:", sliceArr2);

// Q3
let sixNums = [10, 20, 30, 40, 50, 60];
console.log(sixNums.slice(0, 3));

// Q4: No, slice() returns a shallow copy of the selected portion without altering the original array.
// Q5: If the second argument is omitted, slice() extracts all elements from the start index through the end of the array.

// 13. splice()

// Q1
let peers = ["Jenil", "Mahir", "Arjun"];
peers.splice(1, 0, "Krishna");
console.log(peers);

// Q2
let spliceNums = [10, 20, 30, 40, 50];
spliceNums.splice(1, 2, 99);
console.log(spliceNums);

// Q3
let hundreds = [100, 200, 300];
hundreds.splice(1, 1, 250);
console.log(hundreds);

// Q4: slice() extracts a non-destructive copy of part of an array, whereas splice() modifies the original array directly by adding, removing, or replacing elements.
// Q5: Yes, splice() changes the original array in-place.

// 14. toString()

// Q1
let movies = ["Inception", "Interstellar", "The Dark Knight", "Dune"];
console.log(movies.toString());

// Q2
let digits = [1, 2, 3, 4];
console.log(digits.toString());

// Q3
let courseSubjects = ["JavaScript", "Node.js", "MongoDB"];
console.log(courseSubjects.toString());

// Q4: toString() always joins elements with a comma and accepts no arguments, while join() lets you specify any custom separator string.
// Q5: A comma (",").

// 15. fill()

// Q1
let fillSix = [1, 2, 3, 4, 5, 6];
fillSix.fill(10);
console.log(fillSix);

// Q2
let fillZeros = [1, 2, 3, 4, 5];
fillZeros.fill(0);
console.log(fillZeros);

// Q3
let greetArr = new Array(4).fill("Hello");
console.log(greetArr);

// Q4: Yes, fill() mutates the original array directly.
// Q5: Yes, by passing optional start and end index arguments like array.fill(value, start, end).