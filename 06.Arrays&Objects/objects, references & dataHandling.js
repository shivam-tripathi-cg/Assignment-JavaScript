//q1
let score = 85;
let newScore = score;
newScore = 95;
console.log(score, newScore);

//q2
let student = { name: "Chetan", age: 21 };
let temp = student;
temp.name = "Rohan";
console.log(student, temp);

//q3
let marks = [70, 80, 90];
let copyMarks = marks;
copyMarks.push(95);
console.log(marks, copyMarks);

//q4
let city = "Pune";
let newCity = city;
newCity = "Mumbai";
console.log(city, newCity);

//q5
var a = 40;
var b = a;
b = 60;
console.log(a);
console.log(b);

//q6
var obj1 = { name: "Priya" };
var obj2 = obj1;
obj2.name = "Sneha";
console.log(obj1.name);

//q7
// Value datatypes store actual data directly in memory (e.g., 85), while reference datatypes store a memory address pointing to the data on the heap (e.g., { name: "Priya" }).

//q8
function updateNumber(num) {
  num = 100;
}
let n = 50;
updateNumber(n);
console.log(n);

//q9
function updateStudent(stu) {
  stu.marks = 95;
}
let sObj = { name: "Amit", marks: 80 };
updateStudent(sObj);
console.log(sObj);

//q10
function addLanguage(arr) {
  arr.push("JavaScript");
}
let langs = ["Python", "C++"];
addLanguage(langs);
console.log(langs);

//q11
function reassignObj(obj) {
  obj = { name: "New Object" };
}
let origObj = { name: "Original" };
reassignObj(origObj);
console.log(origObj);

//q12
function change(x) {
  x = 200;
}
var num = 50;
change(num);
console.log(num);

//q13
function update(obj) {
  obj.city = "Delhi";
}
var person = { city: "Jaipur" };
update(person);
console.log(person.city);

//q14
// JavaScript passes arguments by value, but for objects that value is a reference copy (call by sharing), so mutating properties affects the shared object while reassigning the parameter only changes the local reference.

//q15
let user = { name: "Meera" };
user.name = "Ananya";
console.log(user);

//q16
let colors = ["Red", "Blue"];
colors.push("Green");
console.log(colors);

//q17
let studentFrozen = { name: "Kiran", marks: 88 };
Object.freeze(studentFrozen);
studentFrozen.marks = 99;
studentFrozen.city = "Surat";
console.log(studentFrozen);

//q18
let numbers = [10, 20, 30];
Object.freeze(numbers);
try {
  numbers.push(40);
  numbers[0] = 99;
} catch (e) {}
console.log(numbers);

//q19
var str = "Hello";
str[0] = "h";
console.log(str);

//q20
var book = { title: "JS" };
Object.freeze(book);
try {
  book.title = "JavaScript";
  book.pages = 300;
} catch (e) {}
console.log(book);

//q21
// Mutable data can be changed in place after creation (arrays/objects), while immutable data cannot be altered directly (primitives/frozen objects); Object.freeze() makes top-level object properties non-writable and non-configurable.

//q22
let studentObj = { name: "Aarav", age: 20, grade: "A" };
console.log(Object.keys(studentObj));

//q23
let itemObj = { title: "Notebook", price: 60, inStock: true };
console.log(Object.values(itemObj));

//q24
let courseObj = { title: "JS", level: "Beginner", weeks: 4 };
for (let [key, val] of Object.entries(courseObj)) {
  console.log(key, val);
}

//q25
let targetA = { a: 1, b: 2 };
let sourceB = { b: 3, c: 4 };
let merged = Object.assign({}, targetA, sourceB);
console.log(merged);

//q26
var car = {
  brand: "Tata",
  model: "Nexon",
  info: function () {
    console.log(this.brand + " " + this.model);
  },
};
car.info();

//q27
var userCheck = { name: "Rohan", age: 22 };
console.log("name" in userCheck);
console.log("city" in userCheck);

//q28
// Inside an object method, `this` refers to the object on which the method is called, e.g., `const dog = { name: "Bruno", bark() { return this.name; } }; dog.bark();`.

//q29
let s1 = { name: "Neha", marks: 82 };
let s1Copy = Object.assign({}, s1);
s1Copy.marks = 94;
console.log(s1, s1Copy);

//q30
let profile = { name: "Dev", role: "Frontend" };
let profileCopy = { ...profile };
profileCopy.name = "Karan";
console.log(profile, profileCopy);

//q31
let arr1 = [10, 20, 30];
let arr1Copy = arr1.slice();
arr1Copy.push(40);
console.log(arr1, arr1Copy);

//q32
let numsArr = [5, 10, 15];
let numsCopy = [...numsArr];
numsCopy[0] = 50;
console.log(numsArr, numsCopy);

//q33
var obj1CopyTest = { x: 10 };
var obj2CopyTest = Object.assign({}, obj1CopyTest);
obj2CopyTest.x = 20;
console.log(obj1CopyTest.x);
console.log(obj2CopyTest.x);

//q34
var aArr = [1, 2, 3];
var bArr = [...aArr];
bArr.push(4);
console.log(aArr);
console.log(bArr);

//q35
// Assignment (`=`) copies the reference to the same object, while `Object.assign({}, obj)` and `{ ...obj }` create a new shallow copy object with copied top-level properties.

//q36
let cityPerson = { name: "Diya", age: 22, city: "Ahmedabad" };
let jsonText = JSON.stringify(cityPerson);
console.log(jsonText);

//q37
let parsedPerson = JSON.parse(jsonText);
console.log(parsedPerson.name);

//q38
let originalData = { item: "Pen", qty: 2 };
let asJson = JSON.stringify(originalData);
let parsedData = JSON.parse(asJson);
parsedData.qty = 5;
console.log(originalData, parsedData);

//q39
let manualJson = '{"name":"Vikram","marks":89}';
let parsedManual = JSON.parse(manualJson);
console.log(parsedManual.marks);

//q40
var studentJson = { name: "Sneha", marks: 91 };
var strJson = JSON.stringify(studentJson);
console.log(strJson);

//q41
var jsonStr = '{"name":"Ravi","age":23}';
var objParsed = JSON.parse(jsonStr);
console.log(objParsed.name);

//q42
// A JS object is an in-memory structure supporting methods and functions, whereas JSON is a strict text data-interchange format with double-quoted keys/strings and cannot serialize executable functions.

//q43
let nestedObj1 = { name: "Arjun", address: { city: "Surat", pin: 395001 } };
let shallow1 = Object.assign({}, nestedObj1);
shallow1.address.city = "Vadodara";
console.log(nestedObj1);

//q44
let nestedObj2 = { name: "Arjun", address: { city: "Surat", pin: 395001 } };
let deep2 = JSON.parse(JSON.stringify(nestedObj2));
deep2.address.city = "Rajkot";
console.log(nestedObj2);

//q45
let objWithArr = { team: "Alpha", members: ["A", "B"] };
let shallowArrObj = { ...objWithArr };
shallowArrObj.members.push("C");
console.log(objWithArr);

//q46
let baseNested = { title: "Project", meta: { owner: "Sam", version: 1 } };
let shallowCompare = { ...baseNested };
let deepCompare = JSON.parse(JSON.stringify(baseNested));
shallowCompare.meta.version = 2;
deepCompare.meta.owner = "Alex";
console.log(baseNested, shallowCompare, deepCompare);

//q47
var original = { name: "Priya", address: { city: "Surat" } };
var shallow = Object.assign({}, original);
shallow.address.city = "Ahmedabad";
console.log(original.address.city);

//q48
var originalDeep = { name: "Priya", address: { city: "Surat" } };
var deep = JSON.parse(JSON.stringify(originalDeep));
deep.address.city = "Rajkot";
console.log(originalDeep.address.city);

//q49
// Shallow copy duplicates only top-level properties (nested references are shared), while deep copy clones nested structures independently; use deep copy when modifying nested data must not affect the original.

//q50
let stuNested = { name: "Riya", address: { city: "Pune", pincode: 411001 } };
console.log(stuNested.address.city);

//q51
let studentsList = [
  { name: "Aman", marks: 80 },
  { name: "Pooja", marks: 90 },
  { name: "Nikhil", marks: 85 },
];
console.log(studentsList[1].name);

//q52
studentsList.push({ name: "Tanya", marks: 92 });
studentsList[0].marks = 84;
console.log(studentsList);

//q53
let batch = {
  batchName: "Sem1",
  students: [
    { name: "Ishaan", marks: 78 },
    { name: "Maya", marks: 86 },
  ],
};
console.log(batch.students[0].name);

//q54
var studentPred = { name: "Rohan", address: { city: "Pune", pincode: 411001 } };
console.log(studentPred.address.city);
studentPred.address.city = "Mumbai";
console.log(studentPred.address.city);

//q55
var studentsPred = [
  { name: "Meera", marks: 88 },
  { name: "Kabir", marks: 76 },
];
studentsPred.push({ name: "Ananya", marks: 92 });
console.log(studentsPred[2].name);

//q56
// A nested object is an object inside another object; arrays of objects represent structured records (like users, products, or orders) in real-life apps such as e-commerce carts.

//q57
let bookObj = { title: "Clean Code", publisher: { name: "Prentice Hall", year: 2008 } };
console.log(bookObj.publisher.name);

//q58
var order = {
  orderId: 101,
  customer: { name: "Kabir", address: { city: "Pune", pincode: 411001 } },
};
order.customer.address.city = "Hyderabad";
order.customer.address.landmark = "HITEC City";
console.log(order);

//q59
var hotel = {
  name: "Sea View",
  location: { city: "Goa", pincode: 403001, state: "Goa" },
};
delete hotel.location.pincode;
console.log(hotel);

//q60
var movie = {
  title: "Inception",
  details: { director: "Nolan", year: 2010 },
};
movie.details.year = 2010;
movie.details.rating = 8.8;
console.log(movie.details);

//q61
var product = { id: 501, info: { brand: "Sony", price: 45000 } };
delete product.info.price;
console.log(product.info.brand);
console.log(product.info.price);

//q62
let booksArr = [
  { title: "Book 1", price: 200 },
  { title: "Book 2", price: 300 },
  { title: "Book 3", price: 250 },
  { title: "Book 4", price: 400 },
];
console.log(booksArr[2].title);

//q63
var products = [
  { name: "Laptop", price: 50000 },
  { name: "Mobile", price: 20000 },
  { name: "Tablet", price: 15000 },
];
products.push({ name: "Smartwatch", price: 8000 });
products[0].price = 55000;
console.log(products);

//q64
var movies = [
  { title: "Interstellar", rating: 8.6 },
  { title: "Inception", rating: 8.8 },
  { title: "Tenet", rating: 7.5 },
  { title: "Dunkirk", rating: 7.8 },
  { title: "Gravity", rating: 8.7 },
];
let topMovies = movies
  .filter((m) => m.rating >= 8)
  .sort((a, b) => b.rating - a.rating);
console.log(topMovies);

//q65
var cars = [
  { brand: "Hyundai", price: 900000 },
  { brand: "Tata", price: 750000 },
  { brand: "Honda", price: 1100000 },
  { brand: "Maruti", price: 650000 },
];
cars.sort((a, b) => a.price - b.price);
console.log(cars);

//q66
var courses = [
  { name: "HTML", fees: 3000 },
  { name: "CSS", fees: 2500 },
  { name: "JavaScript", fees: 5000 },
  { name: "React", fees: 7000 },
];
let totalFees = courses.reduce((acc, c) => acc + c.fees, 0);
let avgFees = totalFees / courses.length;
console.log(totalFees, avgFees);

//q67
var books = [
  { title: "Atomic Habits", price: 400 },
  { title: "Deep Work", price: 350 },
];
books.push({ title: "Ikigai", price: 300 });
books[0].price = 450;
console.log(books[2].title);
console.log(books[0].price);

//q68
var orders = [
  { id: 1, amount: 1500 },
  { id: 2, amount: 2200 },
  { id: 3, amount: 1800 },
];
var result = [];
for (var i = 0; i < orders.length; i++) {
  if (orders[i].amount > 1600) {
    result.push(orders[i]);
  }
}
console.log(result.length);

//q69
let library = {
  name: "City Library",
  books: [
    { title: "1984", author: "George Orwell" },
    { title: "Sapiens", author: "Yuval Noah Harari" },
  ],
};
console.log(library.books[1].author);

//q70
var store = {
  name: "Tech World",
  customers: [
    { name: "Ravi", city: "Delhi" },
    { name: "Sneha", city: "Jaipur" },
    { name: "Harsh", city: "Mumbai" },
  ],
};
console.log(store.customers[1].city);

//q71
var shop = {
  shopName: "Gadget Hub",
  items: [
    { name: "Mouse", price: 800 },
    { name: "Keyboard", price: 1500 },
    { name: "Monitor", price: 12000 },
  ],
};
shop.items[1].price = 1800;
console.log(shop.items);

//q72
var college = {
  name: "Code Institute",
  batches: [
    { id: "A1", strength: 30 },
    { id: "B1", strength: 25 },
  ],
};
college.batches[1].strength = 28;
console.log(college.batches[1].id);
console.log(college.batches[1].strength);

//q73
var platform = {
  name: "LearnHub",
  courses: [
    { title: "Python", duration: 40 },
    { title: "Java", duration: 50 },
    { title: "C++", duration: 45 },
  ],
};
var total = 0;
for (var i = 0; i < platform.courses.length; i++) {
  total += platform.courses[i].duration;
}
console.log(total);

//q74
var productsFilter = [
  { name: "Headphones", price: 2500 },
  { name: "Smartwatch", price: 8000 },
  { name: "Speaker", price: 3500 },
  { name: "Camera", price: 22000 },
  { name: "Powerbank", price: 1500 },
];
let filteredSortedProducts = productsFilter
  .filter((p) => p.price < 20000)
  .sort((a, b) => a.price - b.price);
console.log(filteredSortedProducts);

//q75
var moviesList = [
  { title: "Avatar", rating: 7.8 },
  { title: "Endgame", rating: 8.4 },
  { title: "Joker", rating: 8.4 },
  { title: "Tenet", rating: 7.4 },
  { title: "Dune", rating: 8.0 },
];
let highRatedTitles = [...moviesList]
  .sort((a, b) => b.rating - a.rating)
  .filter((m) => m.rating >= 8)
  .map((m) => m.title);
console.log(highRatedTitles);