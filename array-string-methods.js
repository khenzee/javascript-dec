// list of common array methods

const fruits = ["apple", "banana", "orange", "grape", "kiwi"];

fruits.push("mango"); // adds an element to the end of the array and returns the new length

console.log(fruits); // ["apple", "banana", "orange", "grape", "kiwi", "mango"]

fruits.pop(); // removes the last element from the array and returns that element
console.log(fruits); // ["apple", "banana", "orange", "grape", "kiwi"]

fruits.shift(); // removes the first element from the array and returns that element
console.log(fruits); // ["banana", "orange", "grape", "kiwi"]

fruits.unshift("strawberry"); // adds an element to the beginning of the array and returns the new length
console.log(fruits); // ["strawberry", "banana", "orange", "grape", "kiwi"]

fruits.splice(2, 1); // removes 1 element at index 2 and returns the removed elements
console.log(fruits); // ["strawberry", "banana","grape", "kiwi"]
console.log(fruits.splice(2, 1)); // ["orange"]

fruits.slice(1, 3); // returns a shallow copy of a portion of the array from index 1 to index 3 (not including index 3)
console.log(fruits.slice(1, 3)); // ["banana", "grape"]



// search & check methods

const numbers = [1, 2, 3, 4, 5, 3];

console.log(numbers.includes(3)); // true
console.log(numbers.indexOf(3)); // 2
console.log(numbers.lastIndexOf(3)); // 5


// find methods

const people = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 30 },
  { name: "Charlie", age: 35 }
];

console.log(people.find((person) =>{ return person.age === 30})); // { name: "Bob", age: 30 }
console.log(people.findIndex((person) =>{ return person.age === 30})); // 1

//iteration methods

const numbers2 = [1, 2, 3, 4, 5];

numbers2.forEach((number) => {
  console.log(number * 2); // 2, 4, 6, 8, 10
});

numbers2.map((number) => {
  return number * 2; // returns a new array with the results of calling a provided function on every element in the calling array
})