// Section 1: Primitive Types vs Reference Types

// Q1
let num1 = 25;
let num2 = num1;
num2 = 50;
console.log(num1, num2);
// Primitive numbers copy their actual value into a separate memory spot, so changing num2 does not affect num1.

// Q2
let greeting1 = "Hello";
let greeting2 = greeting1;
greeting2 = "Goodbye";
console.log(greeting1, greeting2);
// They no longer share the same value because greeting2 was reassigned to a new string while greeting1 stayed "Hello".

// Q3
let isReady = true;
let isReadyCopy = isReady;
isReadyCopy = false;
console.log(isReady, isReadyCopy);
// Primitive values are copied by value into independent variables rather than linked to one shared slot.

// Q4
let scoreA = 10;
let scoreB = scoreA;
scoreB = 30;
console.log(scoreA, scoreB);
// Storing a value puts the direct data inside the variable itself.
// Storing a reference puts a memory address (pointer) inside the variable that points to data stored elsewhere.

// Section 2: Objects Are Stored by Reference

// Q1
let student1 = { name: "Aarav", age: 20 };
let student2 = student1;
console.log(student1, student2);
// Each variable holds a reference (memory address) pointing to the same single object in heap memory.

// Q2
let laptopSpec = { brand: "Dell", ram: "16GB", ssd: "512GB" };
let refA = laptopSpec;
let refB = laptopSpec;
refB.ram = "32GB";
console.log(laptopSpec);
// All three variables point to the exact same object, so modifying ram via refB is visible through laptopSpec.

// Q3
var student = { name: "Vikram", age: 19 };
var temp = student;
// Memory situation:
// The object { name: "Vikram", age: 19 } lives once in heap memory at some address (say #101).
// Both `student` and `temp` hold that same reference (#101), not two separate copies of the object.

// Q4
let bookObj = { title: "JS Notes", pages: 120, rating: 4.5 };
let bRef1 = bookObj;
let bRef2 = bookObj;
let bRef3 = bookObj;
bRef1.pages = 150;
bRef2.rating = 4.8;
bRef3.title = "JS Notes Updated";
console.log(bRef1);

// Section 3: Copying Objects Does NOT Create a New Object

// Q1
let item1 = { name: "Notebook", marks: 80 };
let item2 = item1;
item2.marks = 95;
console.log(item1, item2);
// No new object was created; item2 just received a reference to the existing object.

// Q2
let gadget1 = { type: "Mouse", price: 600 };
let gadget2 = gadget1;
gadget2.price = 750;
console.log(gadget1, gadget2);
// Only 1 object exists in memory after the assignment.

// Q3
let objA = { city: "Ahmedabad" };
let objB = objA;
objB = { city: "Surat" };
console.log(objA, objB);
// The original object { city: "Ahmedabad" } remains untouched and still referenced by objA, while objB now points to a brand new object.

// Q4
let x = 10;
let y = x;
y = 20;

let p = { val: 10 };
let q = p;
q.val = 20;

console.log("Primitive:", x, y);
console.log("Object:", p.val, q.val);
// For primitives, = copies the actual value itself, whereas for objects, = copies the reference pointing to the object.

// Section 4: Changes Through Any Reference Affect the Same Object

// Q1
let rec1 = { name: "Rohan", marks: 70 };
let r1 = rec1;
let r2 = rec1;
r1.name = "Rohan Patel";
r2.marks = 88;
console.log(rec1);

// Q2
var s1 = { name: "Arvind", marks: 78 };
var s2 = s1;
s1.marks = 85;
s2.name = "Arvind Kumar";
console.log(s1, s2);

// Q3
let stObj = { name: "Priya", course: "HTML", marks: 75 };
let stRef1 = stObj;
let stRef2 = stObj;
let stRef3 = stObj;
stRef1.name = "Priya Shah";
stRef2.course = "JavaScript";
stRef3.marks = 91;
console.log(stRef1);

// Q4
let doc1 = { title: "Draft", version: 1 };
let doc2 = doc1;
doc2.version = 2;
doc2 = { title: "New Doc", version: 1 };
console.log(doc1, doc2);
// Only changing `doc2.version = 2` affected the original object; reassigning `doc2` to a new object only changed which object `doc2` points to.

// Section 5: Real Life Example (CodingGita)

// Q1
let profileMain = { name: "Jenil", course: "Frontend", marks: 82 };
let displayScreen = profileMain;
displayScreen.marks = 90;
console.log(profileMain, displayScreen);

// Q2
let cgStudent = { name: "Mahir", course: "JS Basics", marks: 74 };
let portalView = cgStudent;
let mentorView = cgStudent;
portalView.course = "Fullstack JS";
mentorView.marks = 86;
console.log(cgStudent);

// Q3
let baseProfile = { name: "Yashvi", course: "Web Dev", marks: 80 };
let refOne = baseProfile;
let refTwo = baseProfile;
refOne.name = "Yashvi Patel";
refTwo.marks = 94;
console.log(baseProfile);

// Q4
let studentRecord = { name: "Arjun", course: "Node.js", marks: 68 };
let resultDisplay = studentRecord;
resultDisplay.marks = 81;
console.log("Main profile:", studentRecord);
// Both variables point to the same object in memory, so updating marks via resultDisplay changes the shared object seen by studentRecord.

// Section 6: Arrays Behave the Same Way

// Q1
let numsArr1 = [1, 2, 3];
let numsArr2 = numsArr1;
numsArr2.push(4);
console.log(numsArr1, numsArr2);
// This proves arrays are also stored and passed by reference, so both variables point to the same array.

// Q2
let colorsArr = ["Red", "Green", "Blue"];
let colorsRef = colorsArr;
colorsRef[0] = "Yellow";
console.log(colorsArr);
// The change appears in colorsArr because colorsRef references the exact same array in memory.

// Q3
let listA = [10, 20, 30];
let listB = listA;
listA.push(40);
listB.pop();
console.log(listA, listB);
// Only 1 array exists in memory.

// Q4
let scoresArr1 = [50, 60, 70];
let scoresArr2 = scoresArr1;
scoresArr1[1] = 65;
scoresArr2.push(80);
console.log(scoresArr1);

// Section 7: How to Truly Copy an Object

// Q1
let origStudent = { name: "Bhavya", marks: 85 };
let copyStudent = {
  name: origStudent.name,
  marks: origStudent.marks
};
copyStudent.marks = 96;
console.log(origStudent, copyStudent);

// Q2
let originalCar = { brand: "Tata", year: 2022 };
let copiedCar = {};
copiedCar.brand = originalCar.brand;
copiedCar.year = originalCar.year;
copiedCar.brand = "Mahindra";
copiedCar.year = 2025;
console.log("Original:", originalCar);
console.log("Copy:", copiedCar);

// Q3
let baseItem = { title: "Pen", qty: 5 };
let refCopy = baseItem;
refCopy.qty = 12;
console.log("After ref change:", baseItem);

let manualCopy = {
  title: baseItem.title,
  qty: baseItem.qty
};
manualCopy.title = "Marker";
manualCopy.qty = 2;
console.log("Original after manual copy change:", baseItem);
console.log("Manual copy:", manualCopy);

// Q4
function cloneObject(obj) {
  return {
    name: obj.name,
    role: obj.role
  };
}
let dev1 = { name: "Shivam", role: "Student" };
let dev2 = cloneObject(dev1);
dev2.role = "Intern";
console.log(dev1, dev2);

// Section 9: Common Mistakes

// Q1
let mistakeSource = { topic: "Objects", done: false };
let mistakeAlias = mistakeSource;
mistakeAlias.done = true;
console.log("Mistake (shared):", mistakeSource, mistakeAlias);

let fixedSource = { topic: "Objects", done: false };
let fixedCopy = {
  topic: fixedSource.topic,
  done: fixedSource.done
};
fixedCopy.done = true;
console.log("Fixed (independent):", fixedSource, fixedCopy);

// Q2
let arrMistake1 = [1, 2, 3];
let arrMistake2 = arrMistake1;
arrMistake2.push(4);
console.log("Mistake (shared array):", arrMistake1, arrMistake2);

let arrOrig = [1, 2, 3];
let arrManualCopy = [];
for (let i = 0; i < arrOrig.length; i++) {
  arrManualCopy.push(arrOrig[i]);
}
arrManualCopy.push(99);
console.log("Original array:", arrOrig);
console.log("Independent array copy:", arrManualCopy);

// Q3
let userOne = { name: "Kabir", age: 20 };
let userTwo = { name: "Kabir", age: 20 };
console.log(userOne === userTwo);
// Strict equality compares object references (memory addresses), not their contents, and these are two separate objects in memory.

// Q4
function boostMarks(studentObj) {
  studentObj.marks = studentObj.marks + 10;
}
let learner = { name: "Neha", marks: 72 };
boostMarks(learner);
console.log(learner);
// The parameter receives a reference to the same object, so mutating its property inside the function updates the original object in memory.