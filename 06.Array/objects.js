// Section 1: What Is an Object?

// Q1
const book = {
  title: "JavaScript Essentials",
  author: "Shivam Tripathi",
  pages: 240
};
console.log(book);

// Q2
const sampleItem = {
  label: "Active Plan",
  cost: 499,
  isActive: true
};
console.log(sampleItem);

// Q3
const person = {
  name: "Aarav",
  age: 21,
  isStudent: true,
  hobbies: ["Coding", "Reading", "Cricket"],
  address: {
    city: "Ahmedabad",
    state: "Gujarat"
  }
};
console.log(person);

// Q4
const fullProfile = {
  username: "shivam_dev",
  level: 3,
  verified: true,
  skills: ["HTML", "CSS", "JavaScript"],
  meta: {
    role: "Frontend Lead",
    batch: "Sem 1"
  },
  greet() {
    return "Hello, " + this.username;
  }
};
console.log(fullProfile.greet());

// Q5
const student = {
  name: "Jenil",
  getGreeting() {
    return "Welcome, " + this.name + "!";
  }
};
console.log(student.getGreeting());

// Section 2: Why Do We Need Objects?

// Q1
const rahulProfile = {
  name: "Rahul",
  age: 20,
  city: "Delhi"
};
console.log(rahulProfile);

// Q2
const product = {
  name: "Wireless Mouse",
  price: 799,
  availability: true
};
console.log(product);

// Q3: Using an object groups related data under one variable name, which keeps code cleaner, easier to pass around, and simpler to maintain than dozens of separate variables.

// Q4
const studentInfo = {
  name: "Mahir",
  rollNo: 14,
  course: "Web Dev"
};
const bookInfo = {
  title: "Clean Code",
  author: "Robert C. Martin",
  pages: 464
};
console.log(studentInfo, bookInfo);

// Q5
const brand = "Toyota";
const model = "Corolla";
const year = 2022;
const color = "White";
const price = 1850000;

const car = {
  brand: brand,
  model: model,
  year: year,
  color: color,
  price: price
};
console.log(car);

// Section 3: Creating Objects

// Q1
const studentLiteral = {
  name: "Yashvi",
  age: 19,
  grade: "A"
};
console.log(studentLiteral);

// Q2
const dynamicObj = new Object();
dynamicObj.title = "Task Manager";
dynamicObj.priority = "High";
dynamicObj.completed = false;
console.log(dynamicObj);

// Q3
function Car(brand, model) {
  this.brand = brand;
  this.model = model;
}
const car1 = new Car("Honda", "City");
const car2 = new Car("Hyundai", "Verna");
console.log(car1, car2);

// Q4
const empLiteral = {
  name: "Rohan",
  role: "Developer",
  salary: 45000
};

function Employee(name, role, salary) {
  this.name = name;
  this.role = role;
  this.salary = salary;
}
const empConstructor = new Employee("Rohan", "Developer", 45000);
console.log(empLiteral, empConstructor);

// Q5
function Student(name, marks) {
  this.name = name;
  this.marks = marks;
}
const studentList = [
  new Student("Priyesha", 88),
  new Student("Arjun", 79),
  new Student("Bhavya", 92)
];
console.log(studentList);

// Section 4: Accessing Object Properties

// Q1
const studentAccess = {
  name: "Jenil",
  age: 20
};
console.log(studentAccess.name);
console.log(studentAccess.age);

// Q2
const userPrefs = {
  "favorite color": "Blue",
  theme: "Dark"
};
console.log(userPrefs["favorite color"]);

// Q3
const keyToRead = "age";
console.log(studentAccess[keyToRead]);

// Q4
const laptop = {
  brand: "Lenovo",
  ram: "16GB",
  storage: "512GB SSD",
  os: "Linux",
  isTouch: false
};
console.log(laptop.brand, laptop["ram"], laptop.storage, laptop["os"], laptop.isTouch);

// Q5
const propVar = "brand";
// Correct way: uses bracket notation so JavaScript evaluates propVar ("brand")
console.log(laptop[propVar]);
// Incorrect way: dot notation looks for a literal property named "propVar" and returns undefined
console.log(laptop.propVar);

// Section 5: Adding New Properties

// Q1
const course = {
  title: "JS Basics",
  duration: "4 weeks"
};
course.level = "Beginner";
console.log(course);

// Q2
course["start date"] = "2026-12-01";
console.log(course);

// Q3
const profile = {};
profile.name = "Shivam";
profile.city = "Kalol";
profile.role = "Student";
profile.active = true;
console.log(profile);

// Q4
const studentAdd = {
  name: "Mahir"
};
studentAdd.age = 20;
studentAdd["roll number"] = 22;
console.log(studentAdd);

// Q5
const itemBox = {};
itemBox.width = 10;
itemBox.height = 20;
itemBox["unit type"] = "cm";
itemBox["fragile item"] = false;
console.log(itemBox);

// Section 6: Updating Property Values

// Q1
const studentUpdate = {
  name: "Yashvi",
  age: 19
};
studentUpdate.age = 20;
console.log(studentUpdate);

// Q2
const settings = {
  volume: 50,
  "auto save": false
};
settings.volume = 75;
settings["auto save"] = true;
console.log(settings);

// Q3
const order = {
  id: 101,
  status: "Pending",
  amount: 1200
};
console.log("Before update:", order);
order.status = "Shipped";
order.amount = 1350;
console.log("After update:", order);

// Q4
const counter = {
  count: 10
};
counter.count = "Ten";
console.log(counter.count, typeof counter.count); // Dynamically changes to string "Ten"

// Q5
const account = {
  owner: "Aarav",
  balance: 5000
};
function updateBalance(obj, newBalance) {
  obj.balance = newBalance;
}
updateBalance(account, 8500);
console.log(account);

// Section 7: Deleting Properties

// Q1
const studentDel = {
  name: "Jenil",
  age: 20,
  tempNote: "Check ID"
};
delete studentDel.tempNote;
console.log(studentDel);

// Q2
const resultMissing = delete studentDel.nonExistentProp;
console.log(resultMissing); // Returns true without throwing an error

// Q3
const carDel = {
  brand: "Tata",
  model: "Nexon",
  year: 2023,
  color: "Grey"
};
delete carDel.year;
delete carDel.color;
console.log(carDel);

// Q4
function deleteIfExists(obj, propName) {
  if (propName in obj) {
    delete obj[propName];
  }
}
deleteIfExists(carDel, "model");
console.log(carDel);

// Q5
const sampleObj = {
  a: 1,
  b: 2
};
delete sampleObj.b;
console.log(sampleObj.b); // Accessing a deleted property returns undefined

// Section 8: Objects Can Store Anything

// Q1
const playlist = {
  name: "Focus Coding",
  tracks: ["Lo-Fi 1", "Synth Wave", "Rain Beats"]
};
console.log(playlist.tracks);

// Q2
const school = {
  name: "SU Campus",
  principal: {
    name: "Dr. Mehta",
    experienceYears: 15
  }
};
console.log(school.principal);

// Q3
const gadget = {
  name: "Mechanical Keyboard",
  colors: ["Black", "White", "Silver"],
  manufacturer: {
    company: "KeyCraft",
    country: "India"
  }
};
console.log(gadget);

// Q4
const rectangle = {
  width: 12,
  height: 5,
  getSummary() {
    return "Area is " + (this.width * this.height);
  }
};
console.log(rectangle.getSummary());

// Q5
const devProject = {
  title: "Portfolio v1",
  version: 1,
  tags: ["HTML", "CSS", "JS"],
  repo: {
    platform: "GitHub",
    isPublic: true
  },
  describe() {
    return this.title + " (v" + this.version + ") on " + this.repo.platform;
  }
};
console.log(devProject.describe());
console.log(devProject.tags[0], devProject.repo.isPublic);

// Section 9: Methods & the this Keyword

// Q1
const notifier = {
  sendPing() {
    console.log("System check complete.");
  }
};
notifier.sendPing();

// Q2
const userThis = {
  name: "Shivam",
  showName() {
    console.log(this.name);
  }
};
userThis.showName();

// Q3
const studentDetailsObj = {
  name: "Priyesha",
  marks: 86,
  getDetails() {
    return {
      name: this.name,
      marks: this.marks
    };
  }
};
console.log(studentDetailsObj.getDetails());

// Q4
const examStudent = {
  name: "Mahir",
  marks: 62,
  hasPassed() {
    return this.marks >= 40;
  }
};
console.log(examStudent.hasPassed());

// Q5
const citizen = {
  firstName: "Rohan",
  lastName: "Patel",
  age: 22,
  getFullName() {
    return this.firstName + " " + this.lastName;
  },
  isAdult() {
    return this.age >= 18;
  }
};
console.log(citizen.getFullName(), citizen.isAdult());

// Section 10: Looping Through an Object

// Q1
const scoreBoard = {
  math: 90,
  science: 85,
  english: 88
};
for (let key in scoreBoard) {
  console.log(key);
}

// Q2
for (let key in scoreBoard) {
  console.log(scoreBoard[key]);
}

// Q3
for (let key in scoreBoard) {
  console.log(key + ": " + scoreBoard[key]);
}

// Q4
let propCount = 0;
for (let key in scoreBoard) {
  propCount++;
}
console.log("Total properties:", propCount);

// Q5
const mixedRecord = {
  name: "Yashvi",
  age: 20,
  score: 94,
  city: "Surat",
  active: true
};
for (let key in mixedRecord) {
  if (typeof mixedRecord[key] === "number") {
    console.log(key + ": " + mixedRecord[key]);
  }
}

// Section 11: Nested Objects

// Q1
const studentNested = {
  name: "Arjun",
  address: {
    city: "Vadodara",
    pincode: "390001"
  }
};
console.log(studentNested);

// Q2
console.log(studentNested.address.city);

// Q3
const company = {
  name: "RenderX Labs",
  address: {
    city: "Ahmedabad",
    pincode: "380015"
  },
  employees: ["Jenil", "Mahir", "Yashvi"]
};
console.log(company);

// Q4
for (let key in studentNested.address) {
  console.log(key + ": " + studentNested.address[key]);
}

// Q5
const deepObj = {
  level1: {
    level2: {
      level3: {
        secretCode: "ALPHA-42"
      }
    }
  }
};
console.log(deepObj.level1.level2.level3.secretCode);

// Section 12: Array of Objects

// Q1
const studentsArr = [
  { name: "Jenil", marks: 82 },
  { name: "Mahir", marks: 91 },
  { name: "Priyesha", marks: 77 }
];
console.log(studentsArr[0].name);

// Q2
for (let i = 0; i < studentsArr.length; i++) {
  console.log(studentsArr[i].name + " - " + studentsArr[i].marks);
}

// Q3
const productsArr = [
  { name: "Notebook", price: 60 },
  { name: "Pen", price: 15 },
  { name: "Backpack", price: 1200 }
];
for (let i = 0; i < productsArr.length; i++) {
  console.log(productsArr[i].name);
}

// Q4
let topper = studentsArr[0];
for (let i = 1; i < studentsArr.length; i++) {
  if (studentsArr[i].marks > topper.marks) {
    topper = studentsArr[i];
  }
}
console.log("Top student:", topper.name, topper.marks);

// Q5
const fiveStudents = [
  { name: "A", marks: 80 },
  { name: "B", marks: 70 },
  { name: "C", marks: 90 },
  { name: "D", marks: 85 },
  { name: "E", marks: 75 }
];
let totalMarksSum = 0;
for (let i = 0; i < fiveStudents.length; i++) {
  totalMarksSum += fiveStudents[i].marks;
}
console.log("Average marks:", totalMarksSum / fiveStudents.length);

// Section 13: Objects vs Arrays

// Q1: Storing a single user profile with named fields like { username: "shivam", role: "admin", loggedIn: true } is a great fit for an object.

// Q2: Storing a sequence of daily temperatures like [31, 34, 29, 30, 35] or a list of tasks in order is best done with an array.

// Q3
const singleBook = {
  title: "Eloquent JavaScript",
  author: "Marijn Haverbeke",
  pages: 472
};
const threeBooks = [
  { title: "Book 1", author: "Author 1" },
  { title: "Book 2", author: "Author 2" },
  { title: "Book 3", author: "Author 3" }
];
console.log(singleBook, threeBooks);

// Q4: Objects store data as named key-value pairs (best for describing one entity's attributes), whereas arrays store ordered lists indexed by numbers (best for collections of items in sequence).

// Q5: Use an array for a list of employees because it preserves an ordered collection of items you can iterate through, and use an object for details of one employee because each attribute (name, department, salary) has a distinct meaning accessed by key.

// Section 14: Checking Properties & Getting Keys / Values

// Q1
const personCheck = {
  name: "Bhavya",
  age: 21
};
console.log("age" in personCheck);

// Q2
console.log(Object.keys(personCheck));

// Q3
console.log(Object.values(personCheck));
console.log(Object.entries(personCheck));

// Q4
function printIfExists(obj, key) {
  if (key in obj) {
    console.log(obj[key]);
  } else {
    console.log("Not found");
  }
}
printIfExists(personCheck, "age");
printIfExists(personCheck, "email");

// Q5
const configObj = {
  host: "localhost",
  port: 3000,
  ssl: false
};
console.log("Number of properties:", Object.keys(configObj).length);

// Section 15: Complete Example

// Q1
const studentScores1 = {
  name: "Jenil",
  scores: [78, 85, 90],
  getTotal() {
    let total = 0;
    for (let i = 0; i < this.scores.length; i++) {
      total += this.scores[i];
    }
    return total;
  }
};
console.log(studentScores1.getTotal());

// Q2
const studentScores2 = {
  name: "Mahir",
  scores: [80, 88, 76, 92, 84],
  getAverage() {
    if (this.scores.length === 0) return 0;
    let sum = 0;
    for (let i = 0; i < this.scores.length; i++) {
      sum += this.scores[i];
    }
    return sum / this.scores.length;
  }
};
console.log(studentScores2.getAverage());

// Q3
const studentStats = {
  name: "Yashvi",
  scores: [90, 85, 95, 80],
  getSummary() {
    let total = 0;
    for (let i = 0; i < this.scores.length; i++) {
      total += this.scores[i];
    }
    return {
      total: total,
      average: total / this.scores.length
    };
  }
};
console.log(studentStats.getSummary());

// Q4
const studentHighest = {
  name: "Priyesha",
  scores: [74, 93, 81, 88],
  getHighestScore() {
    let max = this.scores[0];
    for (let i = 1; i < this.scores.length; i++) {
      if (this.scores[i] > max) {
        max = this.scores[i];
      }
    }
    return max;
  }
};
console.log(studentHighest.getHighestScore());

// Q5
const studentGrader = {
  name: "Arjun",
  scores: [84, 79, 88, 81],
  getAverage() {
    let sum = 0;
    for (let i = 0; i < this.scores.length; i++) {
      sum += this.scores[i];
    }
    return sum / this.scores.length;
  },
  getGrade() {
    const avg = this.getAverage();
    if (avg >= 80) return "A";
    if (avg >= 60) return "B";
    return "C";
  }
};
console.log("Average:", studentGrader.getAverage(), "Grade:", studentGrader.getGrade());

// Section 16: Common Mistakes

// Q1
const sampleUser = {
  username: "coder_01",
  role: "student"
};
const dynamicKey = "username";
// Wrong way: looks for property literally named "dynamicKey"
console.log(sampleUser.dynamicKey);
// Correct way: evaluates dynamicKey variable
console.log(sampleUser[dynamicKey]);

// Q2
const spacedObj = {
  "full name": "Shivam Tripathi"
};
console.log(spacedObj["full name"]);

// Q3: Object property order isn't meant to be relied upon like an ordered list, especially because integer-like keys are sorted in ascending order before other keys.
const orderDemo = {
  "10": "ten",
  "2": "two",
  name: "test"
};
console.log(Object.keys(orderDemo)); // ["2", "10", "name"]

// Q4
// Incorrect way: arrow function does not bind its own `this` to the object
const wrongThisObj = {
  name: "Test",
  sayName: () => {
    console.log(this.name);
  }
};
wrongThisObj.sayName();

// Correct way: regular method shorthand binds `this` to the calling object
const rightThisObj = {
  name: "Test",
  sayName() {
    console.log(this.name);
  }
};
rightThisObj.sayName();

// Q5
// Buggy snippet mistakes:
// 1. Accessing a key with spaces using dot notation (obj.first name -> syntax error)
// 2. Using a variable key with dot notation (obj.k instead of obj[k])
// 3. Using an arrow function when expecting `this` to reference the object

const fixedSnippetObj = {
  "first name": "Aarav",
  points: 50,
  showPoints() {
    return this.points;
  }
};
const k = "points";
console.log(fixedSnippetObj["first name"]);
console.log(fixedSnippetObj[k]);
console.log(fixedSnippetObj.showPoints());