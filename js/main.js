console.log("Hello, Rafik");
console.log("hi");   
// console.log
// console.log("Hello, World!");
// console.log("hi")
// console.log(25)

// variables (let, const, var)
// (js => var)
// (ES6 => let, const)
// var studentName = "Hassan";
// var studentName;
// console.log(studentName);
// var studentName = "Hassan";
// console.log(studentName);
// console.log(studentName);
// console.log(studentName);
// console.log(studentName);
// console.log(studentName);
// console.log(studentName);
// console.log(studentName);
// console.log(studentName);
// console.log(studentName);
// console.log(studentName);
// console.log(studentName);
// console.log(studentName);
// console.log(studentName);
// console.log(studentName);
// console.log(studentName);
// console.log(studentName);
// console.log(studentName);
// const studentName = "Hassan";
// studentName = "Manal";
// console.log(studentName);
// studentName = "Mohamed";
// console.log(studentName);
// var bouns = 2000;
// console.log("Hassan", 7000 + bouns);
// console.log("manal", 10000 + bouns);
// console.log("mohamed", 15000 + bouns);
// console.log("farag", 20000 + bouns);

// naming
// camelCase
// let addBounsCompHand = "NBA";

// Data Types
// Primitives
// 1. String '' "" ``
// (js => '' "")
// (ES6 => ``)
// let student = "Hassan";
// console.log(typeof student);
// const student = 'Manal';
// const greeting = 'Hello, World!';
// const Greeting = "Hello, World!";
// const h = 'hi';
// const H = 'hi';
// 2. Number
// let age = "30";
// console.log(age);
// console.log(typeof age);
// console.log('hi');
// console.log('hi');
// 3. Boolean
// let isLogin = true;
// 4. Null
// const num = null;
// console.log(num);
// 5. Undefined
// let num;
// console.log(typeof num);
// 6. Symbol (ES6)
// 7. BigInt (ES11)
// const x = 32;
// const mohamed = 25;
// console.log(mohamed);
// not defined

// Non-Primitives (Reference Types)
// 1. Object
// const student = {
//     name: "hassan"
// }

// 2. Array
// const students = ["Hassan", "Manal", "Mohamed", "Farag"];

// 3. Function
// function greet() {
//     console.log("Hello from function!");
// }
// greet()
// 4. arraw function
// function greet(username) {
//     return username;
// }
// const greet = (username) => username;

// console.log(greet("Hassan"));
// console.log(greet("manal"));
// operators
// Arithmetic Operators
// NaN Not a Number
// let a = '5';
// let b = 3;
// let c = a - b;
// console.log(typeof a);
// console.log(typeof b);
// console.log(c, typeof c);
// console.log(a - b);
// console.log(a / b);
// console.log(a * b);
// console.log(a % b);
// console.log(a ** b);

// comparison Operators
// =
// == comparison (value)
// === comparison (value and type)
// == is used to compare values, while === is used to compare both value and type.
// == / ===
// console.log(5 == 5);
// console.log(5 == '5');
// console.log(5 === '5');
// != comparison (value)
// !== comparison (value and type)
// console.log(5 !== '5');
// < less than
// console.log(5 < 10);
// > greater than
// console.log(10 > 5);
// <= less than or equal to
// console.log(5 <= 5);
// >= greater than or equal to
// console.log(10 >= 5);

// Logical Operators
// && (AND) => all conditions must be true
// const student1 = "Hanan";
// const student2 = "ALi";
// const student3;
// if (student1 === "Hanan" && student2 === "ALi" && student3 === "Marwa") {
//     console.log("all conditions are true");
// }
// || (OR) => at least one condition must be true
// const student1 = "Hassan";
// const student2 = "Manal";
// if (student1 === "ali" || student2 === "Mona" || student1 === "Hassan") {
//     console.log("nnnnnnnnnnnnnnnnnn");
// }
// ! (NOT)
// truthy and falsy values
// Falsy values: false, 0, "", null, undefined, NaN
// Truthy values: everything else
// const value = '';
// console.log(typeof !value);
// console.log(!value);

// non-primitive data types (Reference Types)
// 1. Object
// 2. Array
// 3. Function

// conditional statements
// 1- if statement (if / else - else if)
// if (condation) {
//     // code to execute if condition is true
// } else {

// }

// const age = 55;
// if (age >= 18) {
//     console.log("You are an adult.");
// } else {
//     console.log("You are a boy.");
// }

// if (age < 18) {
//     console.log("School.");
// } else if (age >= 18 && age <= 23) {
//     console.log("university.");
// } else if (age >= 65) {
//     console.log("retired.");
// } else {
//     console.log("work.");
// }

// 2- switch statement (switch / case - default)
// switch (expression) {
//     case case1:
//         // code to execute if expression matches case 1
//         break;
//     case case2:
//         // code to execute if expression matches case 2
//         break;
//     case case3:
//         // code to execute if expression matches case 3
//         break;
//     default:
//         // code to execute if expression does not match any case
// }

// let day = "sunday";
// console.log(day)
// switch (day) {
//     case "sunday":
//     case "monday":
//         console.log("أول يوم في الاسبوع");
//         break;
//     case "friday":
//         console.log("أول يوم اجازه");
//         break;
//     case "saturday":
//         console.log("أخر يوم اجازه");
//         break;
//     default:
//         console.log("يوم عادي");
// }

// loop
// javascript
// 1- for loop
// () {} []

// for (initialization; condition; increment / decrement) {
//     // code to execute
//     console.log("Hello, World!");
// }

// i++ ++i
// let i = 3;
// i = i + 1;
// console.log(i);

// i-- --i
// let i = 22;
// i = i - 1;
// console.log(--i)
// console.log(i--)
// console.log(i)

// let i = 1;
// console.log(i);
// console.log(++i)
// console.log(++i)
// console.log(i)

// console.log(i)
// console.log(i++)
// console.log(i)
// console.log(i++)
// console.log(i)

// console.log(++i)
// let i = 0;
// console.log(i + 2);
// console.log(i + 2);
// console.log(i + 2);
// console.log(i + 2);
// console.log("-----------------")
// console.log(i += 2);
// console.log(i += 2);
// console.log(i += 2);
// console.log(i += 2);
// i = i + 2
// i++
// ++i

// for (let i = 0; i <= 6;) {
//     i += 3
//     console.log("i =", i);
//     console.log("hi")
// }
// 2- while loop
// while (condition) {
//     // code to execute
//     console.log("Hello, World!");
// }
// let i = 0;
// while (i < 5) {
//     console.log("i =", i);
//     i++;
// }
// 3- do while loop
// do {
//     // code to execute
// } while (condition);
// let i = 10000000000000;
// do {
//     console.log("i =", i);
//     i++;
// } while (i < 5);
// es6
// 4- for in loop
// 5- for of loop

// array methods
// 6- forEach loop
// 7- map loop
// 8- filter loop
// 9- reduce loop

// Primitive Data Types (by value)
// 1. String
// 2. Number
// 3. Boolean
// 4. Null
// 5. Undefined
// Non Primitive Data Types (by Reference)
// 1. Object
// let object = {
//     key: "value"
// }
// let person = {
//     name: "manal",
//     age: 20,
//     city: "Cairo",
//     programming: true
// }
// delete person.age;
// console.log(person);
// 2. Array
// let students = ["hsassan", "manal", "mohamed", "farag", null,
//     { name: "Hassan", age: 25 }, ["Ali", "Hanan", "Marwa"]];
// console.log(students[6][1])
// 3. Function
// function greet() {
//     let x = 'hi';
//     let y = 'there';
//     // console.log(x, 'x from function');
//     return x + y;
// }
// console.log(greet());
// ... rest operator
// function greet(...args) {
//     return Hello, ${args}!;
// }
// console.log(greet('Hassan', 25, 'nba', true, ['test']));
// console.log(greet('manal', 20));
// console.log(greet('mohamed', 22));

// let x = 10;
// let y = x;
// // y = 10
// y = 20

// console.log(x);
// console.log(y);
// reference => 10210020011
// x = 10210020011
// y = x // y = 10210020011
// z = 10210020011
// let x = {name: "Hassan"};
// let y = x;
// let z = y;
// let a = y;

// // y = 
// y.name = 'manal';
// z.name = 'mohamed';
// a.name = 'farag';

// console.log(x.name); 
// console.log(y.name);
// console.log(z.name);
// console.log(a.name);
// let arr1 = [1, 2, 3];
// let arr2 = arr1;

// arr2[0] = 100;
// console.log(arr1);
// console.log(arr2);

// let x = 'ahmed'
// let y = 'ahmed';
// let z = 'ahmed';
// y = 'mohamed';
// console.log(x) // ahmed
// console.log(y) // mohamed
// console.log(z) // ahmed

// let a = 25;
// let b = a;
// let c= b;
// c = 30;

// console.log(a) // 25
// console.log(b) // 25
// console.log(c) // 30

// objects
// this keyword IN objects
// this keyword refers to the current object
// // object literal
// let person = {
//     name: "manal",
//     age: 20,
//     city: "Cairo",
//     programming: true,
//     greet: function () {
//         return Hello, my name is ${this.name} and I am ${this.age} years old. I live in ${this.city}. Programming: ${this.programming};
//     },
//     hobbies: ["reading", "coding", "gaming"],
//     address: {
//         street: "123 Main St",
//         zip: "12345"
//     }
// }
// console.log(person.greet());
// Es6 constructor function
// function Person(userName, age, city, programming, friend = 'mohamed') {
//     this.name = userName;
//     this.age = age;
//     this.city = city;
//     this.programming = programming;
//     this.friend = friend;
//     this.greet = function () {
//         return Hello, my name is ${this.name} and I am ${this.age} years old. I live in ${this.city}. Programming: ${this.programming} and friend ${this.friend};
//     };
// }

// const person1 = new Person("Hassan", 25, "Cairo", true, 'ali');
// const person2 = new Person("Manal", 20, "Alexandria", false);
// const person3 = new Person("Mohamed", 22, "Giza", true);
// const person4 = new Person("Mohamed", 30, "alex", false);

// console.log(person1);
// console.log(person1.greet());
// console.log(person2.greet());
// class
// const user = {
//     name: 'ali',
//     age: 30,
// }
// console.log(user.name);
// console.log(user['age']);

// user.name = 'Hassan';
// user['age'] = 25;
// console.log(user.name);
// console.log(user['age']);
// user.city = 'Cairo';
// console.log(user);

// delete user.age;
// console.log(user);

// Array
// const students = ["Hassan", "Manal", "Mohamed", "Farag"];
// length
// console.log(students.length);

// push
// students.push("Ali");
// pop
// students.pop();
// students.pop();
// students.pop();
// students.push("somia")
// students.push("ahmed")
// shift
// students.shift()
// students.shift()
// students.shift()
// console.log(students);
// unshift
// students.unshift("Ali");
// console.log(students);
// console.log(students.length);
// const students = ["Hassan", "Manal", "Mohamed", "Farag"];
// students.splice(0, 3, "Ali");
// splice (start, deleteCount, add)
// console.log(students);
// const x = "didididididii"
// const y = "yyyyyyyyy"
// const letters = ["a", "b", "c", "d", "e"];
// letters.splice(1, 2, x, y);
// console.log(letters);
// letters.concat(["Ali", "Hanan", "Marwa"]);
// console.log(letters);
// // console.log(newLetters);
// const someOfArray = letters.slice(1, 3)
// console.log(letters);
// console.log(someOfArray);
// const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// const newNumbers = numbers.map((n) => n * 2);
// const numbersFilter = numbers.filter(n => n > 3);
// numbers.filter((n) => n > 3);
// console.log(numbers);
// console.log(numbersFilter);
// const newArray = numbers.every((n) => n < 0);
// const newArray = numbers.some((n) => n > 0);
// const newArray = numbers.join('/');
// const newArray = numbers.toString();
// console.log(newArray);
// console.log(typeof newArray);

// mutating methods => push pop shift unshift splice
// non-mutating methods concat slice map filter reduce join find findIndex every

// string methods
const str = "JAvascript is a programming Language";
// console.log(str.length);
// console.log(str.toUpperCase());
// console.log(str.toLowerCase());
// console.log(str.charAt(16));
// console.log(str.indexOf("a"));
// console.log(str.lastIndexOf("a"));
// console.log(str.includes("z"));
// let line = "frontend";
// let line2 = line.toLowerCase();
// console.log(line);
// console.log(line2);
// console.log(line.startsWith("frontend"));
// console.log(line.endsWith("developer"));
// console.log(line.substring(9, 19));
// console.log(line.slice(7));
// substr (slice)
// console.log(line.replace("r", "M>>>>"));
// console.log(line.replaceAll("r", "M>>>>"));

// console.log(line.repeat(2));
// let link = "https://www.google.com ";
// let toArray = link.split(".");
// console.log(link.split(''))
// let string1 = 'Hello, World!';
// let string2 = 'JavaScript is awesome!';
// console.log(string1.concat('----', 'test'));
// let raw = '                  Hello, World!         saldkj';
// console.log(raw);
// console.log(raw.trim());
// console.log(raw.trimStart());
// console.log(raw.trimEnd());
// let n = 3;
// console.log(n);
// console.log(n.toFixed(2));
// console.log(n.toString());
// console.log(Number.isInteger(55.565));
// console.log(Number.isNaN(NaN));

// Math Methods
// console.log(Math.PI);
// console.log(Math.floor(5.9));
// console.log(Math.ceil(5.1));
// console.log(Math.round(9.7));
// console.log(Math.random());
// console.log(Math.max(5, 33, 15, 20));
// console.log(Math.min(6, 10, 2, 20));

// Date Methods
const now = new Date();
// console.log(now);
// console.log(now.getFullYear());
// console.log(now.getMonth());
// console.log(now.getDate());
// console.log(now.getDay());
// console.log(now.getHours());
// console.log(now.getMinutes());
// console.log(now.getSeconds());
// let d = new Date("2025-05-02");
// console.log(d.getDay());

// console.log(d);