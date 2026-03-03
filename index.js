// 1 Convert the string "123" to a number and add 7.
let str = "123";
console.log(7 + +str);
// ! 2 Check if the given variable is falsy and return "Invalid" if it is.
let num = 0;
if (!num) {
  console.log("Invalid");
}
// ? 3 Use for loop to print all numbers between 1 and 10, skipping even numbers using continue
for (let i = 0; i < 10; i++) {
  if (i % 2 === 0) {
    continue;
  }
  console.log(i);
}
// 4 Create an array of numbers and return only the even numbers using filter method.
let arr = [1, 2, 3, 4, 5];
console.log(arr.filter((value) => value % 2 === 0));
// ! 5 Use the spread operator to merge two arrays, then return the merged array.
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let merged = [...arr1, ...arr2];
console.log(merged);
// ? 6 Use a switch statement to return the day of the week given a number (1 = Sunday ...., 7 = Saturday).
function day(num) {
  switch (num) {
    case 1:
      return "Sunday";
    case 2:
      return "Monday";
    case 3:
      return "Tuesday";
    case 4:
      return "Wednesday";
    case 5:
      return "Thursday";
    case 6:
      return "Friday";
    case 7:
      return "Saturday";
  }
}
console.log(day(2));
// 7 Create an array of strings and return their lengths using map method
let arrMap = ["a", "ab", "abc"];
console.log(arrMap.map((value, index, array) => value.length));
// ! 8 Write a function that checks if a number is divisible by 3 and 5.
function divisible(num) {
  if (num % 3 == 0 && num % 5 == 0) {
    console.log("Divisible by 3 and 5");
  } else if (num % 5 == 0) {
    console.log("Divisible by 5");
  } else if (num % 3 == 0) {
    console.log("Divisible by 3");
  } else {
    console.log("Not divisible by 3 or 5");
  }
}
divisible(15);
// ? 9 Write a function using arrow syntax to return the square of a number
const square = (num) => num * num;
console.log(square(5));
// 10 Write a function that destructures an object to extract values and returns a formatted string.
const person = { name: "John", age: 30 };
const { name, age } = person;
function personDetelis(name, age) {
  console.log(`${name} is ${age} years old`);
}
personDetelis(name, age);
// ! 11 Write a function that accepts multiple parameters (two or more) and returns their sum.

function sum() {
  let sum = 0;
  for (let i = 0; i < arguments.length; i++) {
    sum += arguments[i];
  }
  return sum;
}
console.log(sum(1, 2, 3, 4, 5));
// ? 12 Write a function that returns a promise which resolves after 3 seconds with a 'Success' message.
function delaySuccsesMessage() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Success");
    }, 3000);
  });
}
delaySuccsesMessage().then((message) => {
  console.log(message);
});
// ???????

// 13 Write a function to find the largest number in an array.
function largestNum(arr) {
  let largest = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > largest) {
      largest = arr[i];
    }
  }
  console.log("The largest number in the array is: " + largest);
}
largestNum([1, 3, 7, 2, 4]);
//!  14 Write a function that takes an object and returns an array containing only its keys.
function keyObject(object) {
  return Object.keys(object);
}
let object = { name: "John", age: 30 };
console.log(keyObject(object));

//? 15 Write a function that splits a string into an array of words based on spaces.
function splitFromArray(arr) {
  return arr.split(" ");
}
let string = "The quick brown fox";
console.log(splitFromArray(string));
//////////////////////////////////!
// ? 1 What is the difference between forEach and for...of? When would you use each?

// const numbers = [1, 2, 3, 4];
// numbers.forEach(function (num) {
//   if (num === 2) console.log(num);
// });
// ❌  break

// ❌  continue

// ❌  return

// for (const num of numbers) {
//   if (num === 2) return;
//   console.log(num);
// }

// ✔  break

// ✔  continue

// ✔  return
////////////////////////////////////!

// ? 2 What is hoisting and what is the Temporal Dead Zone (TDZ)? Explain with examples. (0.5 Grade)
// the hoisting is a JavaScript mechanism where variables and functions are moved to the top of their current scope before code execution.
console.log("hoisting = " + hoisting);
var hoisting = 10;

// The TDZ is a temporary zone in JavaScript where variables and functions are not accessible before they are declared.
// console.log("hoisting = " + hoisting);
// let hoisting = 10;

////////////////////////////////////!

//? 3 What are the main differences between == and ===? (0.5 Grade)

// The main difference between == and === is that == performs type coercion, while === does not.
if (10 == "10") {
  console.log(true);
}
if (10 === "10") {
  //different type
  console.log(true);
}
////////////////////////////////////!
// ? 4. Explain how try-catch works and why it is important in async operations.
// try...catch is used to handle errors in JavaScript so the program does not stop unexpectedly.
// When using async/await, an error may occur such as a failed internet connection or a rejected Promise.
// try...catch prevents the application from crashing and allows errors to be handled in an organized way.
// the api take more time to return the data so we use try catch to handle the error

try {
  console.log(x); // متغير غير معرف → خطأ
} catch (error) {
  console.log("erorr");
}

//////////////////////////////!

// ? 5. What’s the difference between type conversion and coercion? Provide examples of each. (0.5 Grade)
// the Conversion of string to number by developer

let stringWord = "123";
let Conversion = Number(str);
console.log(typeof Conversion);
// the Coercion of string to number by JS
let stringWord2 = "10";
let Coercion = stringWord2 * 10;
console.log(Coercion);
