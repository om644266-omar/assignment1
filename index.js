// 1. Convert the string "123" to a number and add 7. (0.5 Grade)
// • Output Example: 130
let str = "123";
let num = 7;

console.log(Number(str) + num);
console.log(parseInt(str) + num);

// 2. Check if the given variable is falsy and return "Invalid" if it is. (0.5 Grade)
// • Input Example: 0
// • Output Example: "Invalid"

function checkFalsy(val) {
  if (!val) {
    return "Invalid";
  }
  return "Valid";
}
// console.log(checkFalsy(0));

// 3. Use for loop to print all numbers between 1 and 10, skipping even numbers using continue (0.5 Grade) • Output Example:1, 3, 5, 7, 9

for (let i = 1; i <= 10; i += 2) {
  console.log(i);
}

// 4. Create an array of numbers and return only the even numbers using filter method. (0.5 Grade) • Input Example: [1, 2, 3, 4, 5]
// • Output Example: [2,4]

const arr = [1, 2, 3, 4];
const result = arr.filter((ele) => {
  if (ele % 2 == 0) {
    return ele;
  }
});
console.log(result);

//5. Use the spread operator to merge two arrays, then return the merged array. (0.5 Grade)
// • Input Example: [1, 2, 3], [4, 5, 6]
// • Output Example: [1, 2, 3, 4, 5, 6]

function mergeArrays(arr1, arr2) {
  return [...arr1, ...arr2];
}
const array1 = [1, 2, 3];
const array2 = [4, 5, 6];
const mergedArray = mergeArrays(array1, array2);
console.log(mergedArray);

// 6. Use a switch statement to return the day of the week given a number (1 = Sunday ...., 7 = Saturday). (0.5 Grade)
// • Input Example: 2
// • Output Example: “Monday”

const day = 2;
switch (day) {
  case 1:
    console.log("Sunday");
    break;
  case 2:
    console.log("Monday");
    break;
  case 3:
    console.log("Tuesday");
    break;
  case 4:
    console.log("Wednesday");
    break;
  case 5:
    console.log("Thursday");
    break;
  case 6:
    console.log("firday");
    break;
  case 7:
    console.log("Saturday");
    break;
}
// 7. Create an array of strings and return their lengths using map method (0.5 Grade)
// • Input: ["a", "ab", "abc"]
// • Output Example: [1, 2, 3]

const arr3 = ["a", "ab", "abc"];
const len = arr3.map((str) => str.length);
console.log(len);

// 8. Write a function that checks if a number is divisible by 3 and 5. (0.5 Grade)
// • Input Example: 15
// • Output Example: “Divisible by both”
const check = () => {
  const input = 15;
  if (input % 3 === 0 && input % 5 === 0) {
    console.log("“Divisible by both”");
  }
};
check();
// 9. Write a function using arrow syntax to return the square of a number (0.5 Grade)
// • Input Example: 5
// • Output Example: 25

const squareNumber = (num) => {
  return num * num;
};
console.log(squareNumber(5));

// 10.Write a function that destructures an object to extract values and returns a formatted string. (0.5 Grade)
// • Input Example: const person = {name: 'John', age: 25}
// • Output Example: 'John is 25 years old'

const person = { name: "John", age: 25 };
function formatPerson({ name, age }) {
  return `${name} is ${age} years old`;
}
console.log(formatPerson(person));

// 11.Write a function that accepts multiple parameters (two or more) and returns their sum. (0.5 Grade) • Input Example: 1, 2, 3, 4, 5
// • Output Example: 15

const sum = (...numbers) => {
  let sum = 0;
  for (let num of numbers) {
    sum += num;
  }
  return sum;
};
console.log(sum(1, 2, 3, 4, 5));

// 12. Write a function that returns a promise which resolves after 3 seconds with a 'Success' message. (0.5 Grade) • Output Example: “Success”

const promise = new Promise((resolve) => {
  setTimeout(() => {
    console.log("“Success”");
  }, 3000);
  resolve();
});

// 13. Write a function to find the largest number in an array. (0.5 Grade)
// • Input Example: [1, 3, 7, 2, 4]
// • Output Example: 7

function largNumber(arr) {
  let largest = arr[0];

  for (let num of arr) {
    if (num > largest) {
      largest = num;
    }
  }
  return largest;
}
console.log(largNumber([1, 3, 7, 2, 4]));

// 14. Write a function that takes an object and returns an array containing only its keys. (0.5 Grade) • Input Example: name: "John", age: 30}
// • Output Example: ["name", "age"]

const person2 = { name: "John", age: 30 };
function getKeys(obj) {
  return Object.keys(obj);
}
console.log(getKeys(person));

// 5. Write a function that splits a string into an array of words based on spaces. (0.5 Grade) • Input: "The quick brown fox"
// • Output: ["The", "quick", "brown", "fox"]

function splitWords(str) {
  return str.split(" ");
}
console.log(splitWords("The quick brown fox"));

console.log("#".repeat(10));

// 1. What is the difference between forEach and for...of? When would you use each? (0.5 Grade)
/*
Soultion: 1) forEach is an array method used to execute a function on each element of an array, while for...of is a loop used to iterate over iterable objects such as arrays and strings.
 2) In forEach, you cannot use break or continue to stop or skip iterations, but in for...of you can use break and continue.
 3) forEach uses a callback function, while for...of uses a simpler loop syntax similar to traditional loops.
 4) forEach is used when you want to perform an operation on every element of an array, while for...of is used when you need more control over the loop.
*/

// 2. What is hoisting and what is the Temporal Dead Zone (TDZ)? Explain with examples. (0.5 Grade)
/*
 Solution:
Hoisting:
Hoisting is a JavaScript behavior where variable and function declarations are moved to the top of their scope before the code runs. This means you can sometimes use a variable before it is declared.
///// EXAMPLES
console.log(x); // undefined
var x = 5;
 Temporal Dead Zone (TDZ): The Temporal Dead Zone is the time between entering a scope and declaring a variable with let or const. During this time, the variable cannot be accessed.
 ///// EXAMPLES
console.log(y); // Error
let y = 10;
*/

// 3. What are the main differences between == and ===? (0.5 Grade)
/*
Soultion:
1) == is the loose equality operator, which compares values after type coercion, meaning it converts types if they are different.
2) === is the strict equality operator, which compares both value and type without converting types.
///// EXAMPLES
5 == "5"   // true  (type coerced)
5 === "5"  // false (different types)
*/

// 4. Explain how try-catch works and why it is important in async operations. (0.5 Grade
/*
Soultion:
1) The try block is used to wrap code that might throw an error, and the catch block handles the error if it occurs.
2) This prevents the program from crashing and allows you to handle errors gracefully.
*/

// 5. What’s the difference between type conversion and coercion? Provide examples of each. (0.5 Grade)
/* 
Soultion:
1) Type Conversion is when you manually convert a value from one type to another using functions like String(), Number(), or Boolean().
2) Type Coercion is when JavaScript automatically converts types during operations
*/
